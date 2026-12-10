import type { PGlite } from "@electric-sql/pglite";
import { createIdea, type IdeaError, type Role } from "../domain/idea.ts";
import {
	err,
	type IdError,
	ok,
	parseBoardId,
	parseIdeaId,
	parseMemberId,
	parseOrganizationId,
	type Result,
} from "../domain/ids.ts";
import { asTenant } from "../infra/migrate.ts";

export type CreateIdeaInput = {
	orgId: string;
	boardId: string;
	memberId: string;
	title: unknown;
	description: unknown;
};
export type CreateIdeaError =
	| { kind: "invalid"; field: string; reason: string }
	| { kind: "not-found"; what: "board" | "member" }
	| IdeaError;

const bad = (field: string, e: IdError) =>
	err({ kind: "invalid", field, reason: e.kind } as const);

export async function createIdeaUseCase(
	db: PGlite,
	input: CreateIdeaInput,
): Promise<Result<{ id: string }, CreateIdeaError>> {
	const org = parseOrganizationId(input.orgId);
	if (!org.ok) return bad("orgId", org.error);
	const board = parseBoardId(input.boardId);
	if (!board.ok) return bad("boardId", board.error);
	const member = parseMemberId(input.memberId);
	if (!member.ok) return bad("memberId", member.error);
	if (typeof input.title !== "string")
		return err({ kind: "invalid", field: "title", reason: "must-be-string" });
	if (typeof input.description !== "string")
		return err({
			kind: "invalid",
			field: "description",
			reason: "must-be-string",
		});

	return asTenant(db, org.value, async (tx) => {
		const m = await tx.query<{ role: Role }>(
			"select role from member where org_id = $1 and id = $2",
			[org.value, member.value],
		);
		if (m.rows.length === 0)
			return err({ kind: "not-found", what: "member" } as const);
		const b = await tx.query(
			"select 1 from board where org_id = $1 and id = $2",
			[org.value, board.value],
		);
		if (b.rows.length === 0)
			return err({ kind: "not-found", what: "board" } as const);
		const parsedId = parseIdeaId(crypto.randomUUID());
		if (!parsedId.ok) return bad("id", parsedId.error);
		const id = parsedId.value;
		const idea = createIdea({
			id,
			orgId: org.value,
			boardId: board.value,
			authorId: member.value,
			title: input.title as string,
			description: input.description as string,
		});
		if (!idea.ok) return idea;
		await tx.query("insert into idea values ($1,$2,$3,$4,$5,$6,'open',null)", [
			org.value,
			id,
			board.value,
			member.value,
			idea.value.title,
			idea.value.description,
		]);
		return ok({ id });
	});
}
