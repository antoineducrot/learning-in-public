import {
	type BoardId,
	err,
	type IdeaId,
	type MemberId,
	type OrganizationId,
	ok,
	type Result,
} from "./ids.ts";

export type Role = "admin" | "member";

export type Idea =
	| {
			status: "open";
			id: IdeaId;
			orgId: OrganizationId;
			boardId: BoardId;
			authorId: MemberId;
			title: string;
			description: string;
	  }
	| {
			status: "archived";
			id: IdeaId;
			orgId: OrganizationId;
			boardId: BoardId;
			authorId: MemberId;
			title: string;
			description: string;
			archivedBy: MemberId;
	  };

export type IdeaError =
	| { kind: "title-empty" }
	| { kind: "title-too-long"; max: number }
	| { kind: "already-archived" }
	| { kind: "not-allowed"; role: Role };

const MAX_TITLE = 120;

export function createIdea(
	input: Omit<Extract<Idea, { status: "open" }>, "status" | "title"> & {
		title: string;
	},
): Result<Idea, IdeaError> {
	const title = input.title.trim();
	if (title.length === 0) return err({ kind: "title-empty" });
	if (title.length > MAX_TITLE)
		return err({ kind: "title-too-long", max: MAX_TITLE });
	return ok({ ...input, title, status: "open" });
}

export function archiveIdea(
	idea: Idea,
	by: MemberId,
	role: Role,
): Result<Idea, IdeaError> {
	if (role !== "admin" && idea.authorId !== by)
		return err({ kind: "not-allowed", role });
	if (idea.status === "archived") return err({ kind: "already-archived" });
	return ok({ ...idea, status: "archived", archivedBy: by });
}

// Exhaustiveness: adding a new IdeaError kind without handling it here fails typecheck.
export function describeError(e: IdeaError): string {
	switch (e.kind) {
		case "title-empty":
			return "Title is required.";
		case "title-too-long":
			return "Title is longer than " + e.max + " characters.";
		case "already-archived":
			return "Idea is already archived.";
		case "not-allowed":
			return "Role " + e.role + " cannot do this.";
		default: {
			const _never: never = e;
			return _never;
		}
	}
}
