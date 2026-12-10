import assert from "node:assert/strict";
import { after, test } from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { asTenant, migrate } from "../src/infra/migrate.ts";

// One PGlite per file (start-up ~1.2 s); each test truncates and reseeds as superuser.
const dir = new URL("../migrations", import.meta.url).pathname;
const shared = new PGlite();
const ready = migrate(shared, dir);
// PGlite keeps the event loop alive: without close() the process idles ~10 s after the last test.
after(() => shared.close());
async function fresh() {
	await ready;
	const db = shared;
	await db.exec("truncate idea, board, member, organization cascade");
	await db.exec("insert into organization values ('o1','One'),('o2','Two')");
	await db.exec(
		"insert into member values ('o1','m1','admin'),('o2','m2','member')",
	);
	await db.exec("insert into board values ('o1','b1','B1'),('o2','b2','B2')");
	return db;
}
const idea = "insert into idea values ($1,$2,$3,$4,'t','d','open',null)";

test("migrations are applied once", async () => {
	const db = new PGlite();
	assert.deepEqual(await migrate(db, dir), ["0001_init.sql"]);
	assert.deepEqual(await migrate(db, dir), []);
	await db.close();
});
test("composite FK refuses an idea on another org's board", async () => {
	const db = await fresh();
	await assert.rejects(
		() => asTenant(db, "o1", (tx) => tx.query(idea, ["o1", "i1", "b2", "m1"])),
		/foreign key|violates/,
	);
	await asTenant(db, "o1", (tx) => tx.query(idea, ["o1", "i1", "b1", "m1"]));
});
test("RLS hides other orgs and blocks writing into them", async () => {
	const db = await fresh();
	await asTenant(db, "o1", (tx) => tx.query(idea, ["o1", "i1", "b1", "m1"]));
	const seen = await asTenant(db, "o2", (tx) => tx.query("select * from idea"));
	assert.equal(seen.rows.length, 0);
	await assert.rejects(
		() => asTenant(db, "o2", (tx) => tx.query(idea, ["o1", "i9", "b1", "m1"])),
		/row-level security/,
	);
});
test("no tenant set means no rows (fail closed)", async () => {
	const db = await fresh();
	await asTenant(db, "o1", (tx) => tx.query(idea, ["o1", "i1", "b1", "m1"]));
	const rows = await db.transaction(async (tx) => {
		await tx.exec("set local role app_user");
		return tx.query("select * from idea");
	});
	assert.equal(rows.rows.length, 0);
});
test("archived requires archived_by (check constraint)", async () => {
	const db = await fresh();
	await assert.rejects(
		() =>
			db.query(
				"insert into idea values ('o1','i2','b1','m1','t','d','archived',null)",
			),
		/check/,
	);
});
