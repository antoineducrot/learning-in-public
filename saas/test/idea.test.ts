import assert from "node:assert/strict";
import { test } from "node:test";
import { archiveIdea, createIdea } from "../src/domain/idea.ts";
import {
	parseBoardId,
	parseIdeaId,
	parseMemberId,
	parseOrganizationId,
} from "../src/domain/ids.ts";

function must<T, E>(r: { ok: true; value: T } | { ok: false; error: E }): T {
	if (!r.ok) throw new Error("expected ok");
	return r.value;
}
const base = () => ({
	id: must(parseIdeaId("i1")),
	orgId: must(parseOrganizationId("o1")),
	boardId: must(parseBoardId("b1")),
	authorId: must(parseMemberId("m1")),
	description: "d",
});

test("ids reject empty and odd characters", () => {
	assert.deepEqual(parseBoardId(""), {
		ok: false,
		error: { kind: "empty-id" },
	});
	assert.equal(parseBoardId("a b").ok, false);
});
test("title is trimmed and validated", () => {
	assert.equal(createIdea({ ...base(), title: "   " }).ok, false);
	assert.equal(createIdea({ ...base(), title: "x".repeat(121) }).ok, false);
	assert.equal(must(createIdea({ ...base(), title: "  hi " })).title, "hi");
});
test("only author or admin archives; no double archive", () => {
	const idea = must(createIdea({ ...base(), title: "t" }));
	const other = must(parseMemberId("m2"));
	assert.equal(archiveIdea(idea, other, "member").ok, false);
	const archived = must(archiveIdea(idea, other, "admin"));
	assert.deepEqual(archiveIdea(archived, other, "admin"), {
		ok: false,
		error: { kind: "already-archived" },
	});
});
test("compile-time: ids of different kinds are not interchangeable", () => {
	const org = must(parseOrganizationId("o1"));
	// @ts-expect-error an OrganizationId is not a BoardId
	const b: ReturnType<
		typeof must<import("../src/domain/ids.ts").BoardId, unknown>
	> = org;
	void b;
	// @ts-expect-error a raw string is not a MemberId
	archiveIdea(must(createIdea({ ...base(), title: "t" })), "m1", "admin");
});
