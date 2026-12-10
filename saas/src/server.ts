import { PGlite } from "@electric-sql/pglite";
import { serve } from "@hono/node-server";
import { buildApp } from "./api/app.ts";
import { makeLogger, stdoutSink } from "./infra/log.ts";
import { migrate } from "./infra/migrate.ts";

// Entry point: PORT (default 3000), DATA_DIR (default: in-memory), DEMO_SEED=1 inserts one org/member/board.
const log = makeLogger(stdoutSink);
const db = new PGlite(process.env.DATA_DIR);
await migrate(db, new URL("../migrations", import.meta.url).pathname);
if (process.env.DEMO_SEED === "1") {
	await db.exec(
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
