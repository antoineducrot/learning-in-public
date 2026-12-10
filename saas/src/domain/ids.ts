declare const brand: unique symbol;
export type Brand<T, B extends string> = T & { readonly [brand]: B };

export type OrganizationId = Brand<string, "OrganizationId">;
export type MemberId = Brand<string, "MemberId">;
export type BoardId = Brand<string, "BoardId">;
export type IdeaId = Brand<string, "IdeaId">;

export type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };
export const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
export const err = <E>(error: E): Result<never, E> => ({ ok: false, error });

export type IdError = { kind: "empty-id" } | { kind: "bad-chars"; id: string };

// Parse at the boundary: a plain string becomes a branded id once, here.
function parseId<B extends string>(
	raw: string,
): Result<Brand<string, B>, IdError> {
	if (raw.length === 0) return err({ kind: "empty-id" });
	if (!/^[a-z0-9_-]+$/i.test(raw)) return err({ kind: "bad-chars", id: raw });
	return ok(raw as Brand<string, B>);
}
export const parseOrganizationId = (raw: string) =>
	parseId<"OrganizationId">(raw);
export const parseBoardId = (raw: string) => parseId<"BoardId">(raw);
export const parseMemberId = (raw: string) => parseId<"MemberId">(raw);
export const parseIdeaId = (raw: string) => parseId<"IdeaId">(raw);
