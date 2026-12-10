import assert from "node:assert/strict";
import { after, test } from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";
import type { Db } from "../src/infra/db.ts";
import { asTenant, migrate } from "../src/infra/migrate.ts";
import { connectPostgres } from "../src/infra/postgres.ts";

// Same assertions, two implementations of Db: in-process PGlite and postgres.js over the Postgres wire protocol.
const dir = new URL("../migrations", import.meta.url).pathname;
const backing = new PGlite();
const server = new PGLiteSocketServer({
	db: backing,
	port: 0,
	host: "127.0.0.1",
});
await server.start();
const url = `postgres://postgres:postgres@${server.getServerConn()}/postgres`;
const wire = connectPostgres(url, 1);
const drivers: [string, () => Db][] = [
	["pglite", () => new PGlite()],
	["postgres.js", () => wire],
];
after(async () => {
	await wire.close();
	await server.stop();
	await backing.close();
});

for (const [name, make] of drivers) {
	test(`${name}: migrate, tenant isolation and composite FK behave the same`, async () => {
		const db = make();
		assert.deepEqual(await migrate(db, dir), ["0001_init.sql"]);
		assert.deepEqual(await migrate(db, dir), []);
		await db.exec(
			"insert into organization values ('o1','One'),('o2','Two'); insert into member values ('o1','m1','admin'),('o2','m2','member'); insert into board values ('o1','b1','B1'),('o2','b2','B2')",
		);
		const idea = "insert into idea values ($1,$2,$3,$4,'t','d','open',null)";
		await assert.rejects(
			() =>
				asTenant(db, "o1", (tx) => tx.query(idea, ["o1", "i1", "b2", "m1"])),
			/foreign key|violates/,
		);
		await asTenant(db, "o1", (tx) => tx.query(idea, ["o1", "i1", "b1", "m1"]));
		const seen = await asTenant(db, "o2", (tx) =>
			tx.query("select * from idea"),
		);
		assert.equal(seen.rows.length, 0);
		const mine = await asTenant(db, "o1", (tx) =>
			tx.query<{ id: string }>("select id from idea"),
		);
		assert.deepEqual(
			mine.rows.map((r) => r.id),
			["i1"],
		);
		if (name === "pglite") await db.close();
	});
}
