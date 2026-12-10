// The only database surface the app may depend on. PGlite (tests, local) satisfies it structurally;
// a network Postgres driver will implement it for production (D16).
export type Rows<R> = { rows: R[] };
export interface Queryable {
	query<R = Record<string, unknown>>(
		sql: string,
		params?: unknown[],
	): Promise<Rows<R>>;
	exec(sql: string): Promise<unknown>;
}
export interface Db extends Queryable {
	transaction<T>(fn: (tx: Queryable) => Promise<T>): Promise<T>;
	close(): Promise<void>;
}
