import { test } from "node:test";
import assert from "node:assert/strict";
import { openDb, projectsFor, naiveGetProject } from "./schema.ts";

function seed(opts?: { foreignKeys?: boolean }) {
  const db = openDb(opts);
  db.exec(`
    INSERT INTO org VALUES ('A','Acme'),('B','Bolt');
    INSERT INTO member VALUES ('A','m1','a@x.io'),('B','m1','b@x.io'),('B','m2','c@x.io');
  `);
  return db;
}

test("scoped repository only sees its own org", () => {
  const db = seed();
  projectsFor(db, "A").create("p1", "m1", "A-secret");
  projectsFor(db, "B").create("p1", "m1", "B-plan"); // same project id in two orgs is legal
  assert.deepEqual(projectsFor(db, "A").list().map((r) => r.title), ["A-secret"]);
  assert.deepEqual(projectsFor(db, "B").list().map((r) => r.title), ["B-plan"]);
});

test("naive id-only lookup leaks across tenants (the bug I predicted)", () => {
  const db = seed();
  projectsFor(db, "A").create("p1", "m1", "A-secret");
  projectsFor(db, "B").create("p1", "m1", "B-plan");
  // Which org does the id-only query return? It silently picks one: ambiguous AND leaky.
  const row = naiveGetProject(db, "p1") as { title: string };
  assert.ok(["A-secret", "B-plan"].includes(row.title));
});

test("DB refuses a project in org A owned by a member of org B", () => {
  const db = seed();
  assert.throws(() => projectsFor(db, "A").create("p2", "m2", "x"), /FOREIGN KEY/);
});

test("fail-open default: with foreign_keys OFF the same insert succeeds", () => {
  const db = seed({ foreignKeys: false });
  projectsFor(db, "A").create("p2", "m2", "x"); // no throw: m2 only exists in org B
  assert.equal(projectsFor(db, "A").list().length, 1);
});

test("node:sqlite default for foreign_keys", () => {
  const db = new (openDb().constructor as any)(":memory:");
  const v = db.prepare("PRAGMA foreign_keys").get();
  console.log("DEFAULT foreign_keys =", JSON.stringify(v));
});
