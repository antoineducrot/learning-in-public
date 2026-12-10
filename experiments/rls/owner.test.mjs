import { test } from "node:test";
import { PGlite } from "@electric-sql/pglite";
const titles = (r) => r.rows.map((x) => x.title);
async function setup(force) {
  const db = new PGlite();
  await db.exec([
    "CREATE ROLE owner_r NOLOGIN;",
    "CREATE ROLE bypass_r NOLOGIN BYPASSRLS;",
    "CREATE TABLE project (org_id text NOT NULL, id text NOT NULL, title text NOT NULL);",
    "INSERT INTO project VALUES ('A','p1','A-secret'),('B','p1','B-plan');",
    "ALTER TABLE project ENABLE ROW LEVEL SECURITY;",
    force ? "ALTER TABLE project FORCE ROW LEVEL SECURITY;" : "",
    "CREATE POLICY tenant ON project USING (org_id = current_setting('app.org_id', true));",
    "ALTER TABLE project OWNER TO owner_r;",
    "GRANT SELECT ON project TO bypass_r;",
    "SET app.org_id = 'A';",
  ].join("\n"));
  return db;
}
for (const force of [false, true]) {
  test("P16 non-superuser owner, FORCE=" + force, async () => {
    const db = await setup(force);
    await db.exec("SET ROLE owner_r");
    console.log("P16 owner FORCE=" + force + " sees:", titles(await db.query("SELECT title FROM project")));
  });
}
test("P17 BYPASSRLS role sees all", async () => {
  const db = await setup(true);
  await db.exec("SET ROLE bypass_r");
  console.log("P17 BYPASSRLS sees:", titles(await db.query("SELECT title FROM project")));
});
