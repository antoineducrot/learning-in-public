import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { PGlite } from "@electric-sql/pglite";

// Forward-only migrator: applies migrations/NNNN_*.sql in order, once each, each in a transaction.
export async function migrate(db: PGlite, dir: string): Promise<string[]> {
	await db.exec(
		"create table if not exists schema_migration (name text primary key)",
	);
	const applied = new Set(
		(
			await db.query<{ name: string }>("select name from schema_migration")
		).rows.map((r) => r.name),
	);
	const ran: string[] = [];
	for (const name of readdirSync(dir)
		.filter((f) => /^\d{4}_.*\.sql$/.test(f))
		.sort()) {
		if (applied.has(name)) continue;
		await db.transaction(async (tx) => {
			await tx.exec(readFileSync(join(dir, name), "utf8"));
			await tx.query("insert into schema_migration (name) values ($1)", [name]);
		});
		ran.push(name);
	}
	return ran;
}

// Run one unit of work as the limited app role, scoped to one organization.
// SET LOCAL ends with the transaction, so a reused connection cannot leak the tenant.
export async function asTenant<T>(
	db: PGlite,
	orgId: string,
	fn: (tx: { query: PGlite["query"] }) => Promise<T>,
): Promise<T> {
	return db.transaction(async (tx) => {
		await tx.exec("set local role app_user");
		await tx.query("select set_config('app.org_id', $1, true)", [orgId]);
		return fn(tx);
	});
}
