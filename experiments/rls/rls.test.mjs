import { test } from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";

async function setup() {
  const db = new PGlite();
  await db.exec([
    "CREATE TABLE org (id text PRIMARY KEY);",
    "CREATE TABLE project (org_id text NOT NULL REFERENCES org(id), id text NOT NULL, title text NOT NULL, PRIMARY KEY (org_id, id));",
    "INSERT INTO org VALUES ('A'),('B');",
    "INSERT INTO project VALUES ('A','p1','A-secret'),('B','p1','B-plan');",
    "ALTER TABLE project ENABLE ROW LEVEL SECURITY;",
    "CREATE POLICY tenant ON project USING (org_id = current_setting('app.org_id', true)) WITH CHECK (org_id = current_setting('app.org_id', true));",
    "CREATE ROLE app_user NOLOGIN;",
    "GRANT SELECT, INSERT, UPDATE ON project TO app_user;",
  ].join("\n"));
  return db;
}
const titles = (r) => r.rows.map((x) => x.title);

test("P11: owner/superuser bypasses RLS", async () => {
  const db = await setup();
  await db.exec("SET app.org_id = 'A'");
  console.log("P11 superuser sees:", titles(await db.query("SELECT title FROM project")));
});
test("P12: app_user: unset sees nothing, set sees own org", async () => {
  const db = await setup();
  await db.exec("SET ROLE app_user");
  console.log("P12 unset sees:", titles(await db.query("SELECT title FROM project")));
  await db.exec("SET app.org_id = 'A'");
  assert.deepEqual(titles(await db.query("SELECT title FROM project")), ["A-secret"]);
});
test("P13: WITH CHECK blocks insert into another org", async () => {
  const db = await setup();
  await db.exec("SET ROLE app_user; SET app.org_id = 'A'");
  await assert.rejects(db.query("INSERT INTO project VALUES ('B','p2','evil')"), /row-level security/);
});
test("P14: SET LOCAL vs plain SET", async () => {
  const db = await setup();
  await db.exec("SET ROLE app_user");
  await db.exec("BEGIN; SET LOCAL app.org_id = 'A'; COMMIT");
  console.log("P14 after SET LOCAL txn:", titles(await db.query("SELECT title FROM project")));
  await db.exec("SET app.org_id = 'A'");
  console.log("P14 after plain SET, connection reused:", titles(await db.query("SELECT title FROM project")));
});
test("P15: FORCE RLS makes owner obey", async () => {
  const db = await setup();
  await db.exec("ALTER TABLE project FORCE ROW LEVEL SECURITY; SET app.org_id = 'B'");
  console.log("P15 owner with FORCE sees:", titles(await db.query("SELECT title FROM project")));
});
