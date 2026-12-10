import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { rmSync, writeFileSync } from "node:fs";
import { test } from "node:test";

// Meta-test: the import guard of ADR 0005 must really fire. A guard I have never seen fail is a rumour.
// Biome's stdin mode did not report lint errors reliably, so the probe is a real temporary file.
function lintDomain(source: string) {
	const file = "src/domain/zz-probe-" + process.pid + ".ts";
	writeFileSync(file, source);
	try {
		return spawnSync("pnpm", ["exec", "biome", "lint", file], {
			encoding: "utf8",
		});
	} finally {
		rmSync(file, { force: true });
	}
}

test("domain may not import node: modules", () => {
	const r = lintDomain(
		'import { readFileSync } from "node:fs";\nexport const x = readFileSync;\n',
	);
	assert.notEqual(r.status, 0);
	assert.match(r.stdout + r.stderr, /noRestrictedImports/);
});
test("domain may not import infra", () => {
	const r = lintDomain(
		'import { newIdeaId } from "../infra/clock.ts";\nexport const y = newIdeaId;\n',
	);
	assert.notEqual(r.status, 0);
});
test("domain may import itself", () => {
	const r = lintDomain(
		'import type { IdeaId } from "./ids.ts";\nexport type T = IdeaId;\n',
	);
	assert.equal(r.status, 0, r.stdout + r.stderr);
});

test("only the entry point and infra may name a concrete database driver", async () => {
	const { readdirSync, readFileSync } = await import("node:fs");
	const root = new URL("../src/", import.meta.url).pathname;
	const files = (readdirSync(root, { recursive: true }) as string[]).filter(
		(f) => f.endsWith(".ts"),
	);
	const offenders = files.filter(
		(f) =>
			!f.startsWith("infra/") &&
			f !== "server.ts" &&
			/@electric-sql\/pglite/.test(readFileSync(root + f, "utf8")),
	);
	assert.deepEqual(offenders, []);
});
