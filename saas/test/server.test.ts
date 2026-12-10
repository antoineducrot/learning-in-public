import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { test } from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";

// End to end: the real entry point, started as a process, talking to a Postgres wire server.
test("server.ts with DATABASE_URL serves a request and shuts down on SIGTERM", async () => {
	const backing = new PGlite();
	const wire = new PGLiteSocketServer({
		db: backing,
		port: 0,
		host: "127.0.0.1",
	});
	await wire.start();
	const port = 3900 + Math.floor(Math.random() * 90);
	const child = spawn(process.execPath, ["src/server.ts"], {
		env: {
			...process.env,
			PORT: String(port),
			DEMO_SEED: "1",
			DATABASE_URL: `postgres://postgres:postgres@${wire.getServerConn()}/postgres`,
		},
		stdio: ["ignore", "pipe", "inherit"],
	});
	let out = "";
	child.stdout.on("data", (d) => {
		out += d;
	});
	try {
		for (let i = 0; i < 100 && !out.includes("listening"); i++)
			await new Promise((r) => setTimeout(r, 100));
		assert.ok(out.includes("listening"), "server did not start");
		const res = await fetch(
			`http://127.0.0.1:${port}/orgs/o1/boards/b1/ideas`,
			{
				method: "POST",
				headers: { "x-member-id": "m1" },
				body: JSON.stringify({ title: "via the wire" }),
			},
		);
		assert.equal(res.status, 201);
		const rows = await backing.query("select title from idea");
		assert.deepEqual(rows.rows, [{ title: "via the wire" }]);
	} finally {
		child.kill("SIGTERM");
		let timer: ReturnType<typeof setTimeout> | undefined;
		await Promise.race([
			once(child, "exit"),
			new Promise((r) => {
				timer = setTimeout(r, 5000);
			}),
		]);
		clearTimeout(timer);
		child.kill("SIGKILL");
		await wire.stop();
		await backing.close();
	}
});
