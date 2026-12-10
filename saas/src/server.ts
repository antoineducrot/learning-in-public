import { PGlite } from "@electric-sql/pglite";
import { serve } from "@hono/node-server";
import { buildApp } from "./api/app.ts";
import type { Db } from "./infra/db.ts";
import { makeLogger, stdoutSink } from "./infra/log.ts";
import { migrate } from "./infra/migrate.ts";
import { connectPostgres } from "./infra/postgres.ts";

// Entry point. PORT (default 3000). Database: DATABASE_URL (network Postgres, e.g. a pooled Neon URL),
// else DATA_DIR (local PGlite directory), else in-memory PGlite.
// MIGRATE_DATABASE_URL (a direct, non-pooled URL) is used for migrations when set: Neon's docs say
// schema migrations belong on direct connections. DEMO_SEED=1 inserts one org/member/board.
const log = makeLogger(stdoutSink);
const migrationsDir = new URL("../migrations", import.meta.url).pathname;
const appUrl = process.env.DATABASE_URL;
let db: Db;
if (appUrl) {
	const direct = connectPostgres(process.env.MIGRATE_DATABASE_URL ?? appUrl, 1);
	await migrate(direct, migrationsDir);
	if (process.env.DEMO_SEED === "1") await seed(direct);
	await direct.close();
	db = connectPostgres(appUrl);
} else {
	db = new PGlite(process.env.DATA_DIR);
	await migrate(db, migrationsDir);
	if (process.env.DEMO_SEED === "1") await seed(db);
}
async function seed(d: Db) {
	await d.exec(
		"insert into organization values ('o1','Demo') on conflict do nothing; insert into member values ('o1','m1','admin') on conflict do nothing; insert into board values ('o1','b1','Ideas') on conflict do nothing",
	);
}
const port = Number(process.env.PORT ?? 3000);
const server = serve({ fetch: buildApp(db, log).fetch, port }, () =>
	log({ level: "info", msg: "listening", port }),
);

// Close the DB on shutdown: an unclosed PGlite keeps the process alive (round 18).
for (const sig of ["SIGINT", "SIGTERM"] as const) {
	process.on(sig, () => {
		log({ level: "info", msg: "shutting down", signal: sig });
		server.close(() => void db.close());
	});
}
