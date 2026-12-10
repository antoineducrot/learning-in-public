## D10 — 2026-12-10 — How to enforce layer boundaries
- **Options:** (a) Biome `noRestrictedImports` overrides; (b) dependency-cruiser; (c) a hand-written test scanning imports; (d) prose in AGENTS.md only.
- **Criteria:** zero new dependency, runs inside `verify`, fails loudly with a message, catches deep relative paths.
- **Verdict:** (a). **Why:** already installed and run by `verify`; tested: it caught `node:fs`, `../infra/` and `../../src/infra/` imports. (b) is stronger on graphs but adds a dependency now; (c) is more code to maintain; (d) is not enforced.
- **Would change my mind if:** I need rules between sibling modules or cycle detection.
