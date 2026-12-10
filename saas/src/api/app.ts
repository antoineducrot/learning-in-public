import type { PGlite } from "@electric-sql/pglite";
import { Hono } from "hono";
import { type CreateIdeaError, createIdeaUseCase } from "../app/create-idea.ts";
import { describeError } from "../domain/idea.ts";

// One error shape for the whole API: { error: { code, message, field? } }.
type ApiError = { error: { code: string; message: string; field?: string } };
const STATUS = {
	invalid: 400,
	"not-found": 404,
	"title-empty": 422,
	"title-too-long": 422,
	"already-archived": 409,
	"not-allowed": 403,
} as const;

function toApiError(e: CreateIdeaError): {
	status: 400 | 403 | 404 | 409 | 422;
	body: ApiError;
} {
	switch (e.kind) {
		case "invalid":
			return {
				status: 400,
				body: {
					error: {
						code: "invalid",
						message: e.field + ": " + e.reason,
						field: e.field,
					},
				},
			};
		case "not-found":
			return {
				status: 404,
				body: { error: { code: "not-found", message: e.what + " not found" } },
			};
		default:
			return {
				status: STATUS[e.kind],
				body: { error: { code: e.kind, message: describeError(e) } },
			};
	}
}

export function buildApp(db: PGlite) {
	const app = new Hono();
	// Placeholder identity until rank 10 (auth): the caller states its member id in a header.
	app.post("/orgs/:orgId/boards/:boardId/ideas", async (c) => {
		let body: unknown;
		try {
			body = await c.req.json();
		} catch {
			return c.json(
				{
					error: { code: "invalid", message: "body must be JSON" },
				} satisfies ApiError,
				400,
			);
		}
		const o =
			typeof body === "object" && body !== null
				? (body as Record<string, unknown>)
				: {};
		const r = await createIdeaUseCase(db, {
			orgId: c.req.param("orgId"),
			boardId: c.req.param("boardId"),
			memberId: c.req.header("x-member-id") ?? "",
			title: o.title,
			description: o.description ?? "",
		});
		if (r.ok) return c.json({ id: r.value.id }, 201);
		const e = toApiError(r.error);
		return c.json(e.body, e.status);
	});
	app.onError((_e, c) =>
		c.json(
			{
				error: { code: "internal", message: "unexpected error" },
			} satisfies ApiError,
			500,
		),
	);
	return app;
}
