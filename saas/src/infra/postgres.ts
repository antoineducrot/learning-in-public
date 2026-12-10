import postgres from "postgres";
import type { Db, Queryable } from "./db.ts";

// Production-side implementation of Db over a network Postgres (postgres.js). Not wired into server.ts yet.
export function connectPostgres(url: string, max = 5): Db {
	const sql = postgres(url, { max, onnotice: () => {} });
	const wrap = (q: postgres.Sql | postgres.TransactionSql): Queryable => ({
		async query<R>(text: string, params: unknown[] = []) {
			const rows = await q.unsafe(
				text,
				params as postgres.ParameterOrJSON<never>[],
			);
			return { rows: [...rows] as R[] };
		},
		async exec(text: string) {
			await q.unsafe(text);
		},
	});
	return {
		...wrap(sql),
		transaction: <T>(fn: (tx: Queryable) => Promise<T>) =>
			sql.begin((tx) => fn(wrap(tx))) as unknown as Promise<T>,
		close: () => sql.end(),
	};
}
