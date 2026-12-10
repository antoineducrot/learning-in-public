## 2026-12-10 — Round 12 (14:05): repo reorganisation (no new topic this round)

**Why this and not rank 4:** the repo still held five large catch-all files (journal 438 lines, topic-map 290, sources 138, method 133, decisions 54). A human or agent looking for "what did I decide about X" had to scan hundreds of lines, which defeats the point of an agent-readable workspace (topic T16). Rank 4 can wait one session; the cost of searching grows with every round.

**Method:** a small script splits each file on its second-level headings, one file per entry, with a short `README.md` index per folder. Files were removed from the old paths (git sees them as new files; history of the old monoliths stays in earlier commits).

**Structure — Why:** folders-with-index (`journal/`, `decisions/`, `sources/`, `topic-map/`, `method/`) instead of the alternative of keeping one file with a table of contents, because a TOC still forces loading the whole file and keeps merge conflicts when parallel routines write. Small root files (`roadmap.md`, `topics.md`, `manifesto.md`) stay single files: they are short, read whole, and are the entry points.

**Prediction / test:** I predicted that renaming would break links. A link checker (every relative markdown link resolved on disk) found 2 broken links after the split (relative paths inside moved files); fixed; re-run shows 0 broken.

**Mistake noted:** file names generated from headings are long and truncated (e.g. `...-how-to-order-topics-replaces-whatever-i.md`). Acceptable for now; future entries should use short hand-written names.

**Topic changes:** none to the topic map — pure workspace change. Rank 4 stays next. Open question: should a link checker become part of a repo-level check (like `verify` in saas/)? Candidate for a later session.
