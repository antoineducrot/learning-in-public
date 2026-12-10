import assert from "node:assert/strict";
import { after, test } from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { buildApp } from "../src/api/app.ts";
import { makeLogger } from "../src/infra/log.ts";
import { migrate } from "../src/infra/migrate.ts";

const db = new PGlite();
await migrate(db, new URL("../migrations", import.meta.url).pathname);
await db.exec("insert into organization values ('o1','One'),('o2','Two')");
await db.exec(
	"insert into member values ('o1','m1','admin'),('o2','m2','member')",
);
await db.exec("insert into board values ('o1','b1','B1'),('o2','b2','B2')");
const app = buildApp(db);
const post = (path: string, body: unknown, member = "m1", raw = false) =>
	app.request(path, {
		method: "POST",
		headers: { "x-member-id": member, "content-type": "application/json" },
		body: raw ? (body as string) : JSON.stringify(body),
	});

test("201 and the row exists, tenant-scoped", async () => {
	const res = await post("/orgs/o1/boards/b1/ideas", {
		title: "  Dark mode ",
		description: "please",
	});
	assert.equal(res.status, 201);
	const { id } = (await res.json()) as { id: string };
	const row = await db.query(
		"select title from idea where org_id='o1' and id=$1",
		[id],
	);
	assert.equal((row.rows[0] as { title: string }).title, "Dark mode");
});
test("every failure uses the same error shape", async () => {
	const cases: [Response | Promise<Response>, number, string][] = [
		[post("/orgs/o1/boards/b1/ideas", { title: "  " }), 422, "title-empty"],
		[post("/orgs/o1/boards/b1/ideas", {}), 400, "invalid"],
		[post("/orgs/o1/boards/b1/ideas", { title: 5 }), 400, "invalid"],
		[post("/orgs/o1/boards/b1/ideas", "{nope", "m1", true), 400, "invalid"],
		[
			post("/orgs/o1/boards/b1/ideas", { title: "x".repeat(121) }),
			422,
			"title-too-long",
		],
		[post("/orgs/o1/boards/zzz/ideas", { title: "t" }), 404, "not-found"],
		[post("/orgs/o1/boards/b2/ideas", { title: "t" }), 404, "not-found"],
		[post("/orgs/o1/boards/b1/ideas", { title: "t" }, "m2"), 404, "not-found"],
		[post("/orgs/o1/boards/b1/ideas", { title: "t" }, ""), 400, "invalid"],
	];
	for (const [p, status, code] of cases) {
		const res = await p;
		const body = (await res.json()) as {
			error: { code: string; message: string };
		};
		assert.equal(res.status, status, code);
		assert.equal(body.error.code, code);
		assert.equal(typeof body.error.message, "string");
		assert.deepEqual(Object.keys(body), ["error"]);
	}
});

// PGlite keeps the event loop alive: without close() the process idles ~10 s after the last test.
after(() => db.close());

test("each request writes one JSON access line without user content", async () => {
	const lines: string[] = [];
	const logged = buildApp(
		db,
		makeLogger((l) => lines.push(l)),
	);
	const res = await logged.request("/orgs/o1/boards/b1/ideas", {
		method: "POST",
		headers: { "x-member-id": "m1", "x-request-id": "req-1" },
		body: JSON.stringify({ title: "Secret idea title" }),
	});
	assert.equal(res.headers.get("x-request-id"), "req-1");
	assert.equal(lines.length, 1);
	const l = JSON.parse(lines[0] as string);
	assert.equal(l.requestId, "req-1");
	assert.equal(l.status, res.status);
	assert.equal(l.route, "/orgs/:orgId/boards/:boardId/ideas");
	assert.equal(l.orgId, "o1");
	assert.ok(!lines[0]?.includes("Secret idea title"));
});
test("an unexpected exception is logged but not leaked", async () => {
	const lines: string[] = [];
	const broken = buildApp(
		{ transaction: () => Promise.reject(new Error("db exploded")) } as never,
		makeLogger((l) => lines.push(l)),
	);
	const res = await broken.request("/orgs/o1/boards/b1/ideas", {
		method: "POST",
		headers: { "x-member-id": "m1" },
		body: JSON.stringify({ title: "x" }),
	});
	assert.equal(res.status, 500);
	assert.ok(!(await res.text()).includes("exploded"));
	assert.ok(
		lines.some(
			(l) => l.includes('"level":"error"') && l.includes("db exploded"),
		),
	);
});
test("unknown routes use the same error shape", async () => {
	const res = await app.request("/nope");
	assert.equal(res.status, 404);
	assert.deepEqual(await res.json(), {
		error: { code: "not-found", message: "route not found" },
	});
});
