import { DatabaseSync } from "node:sqlite";

// Multi-tenant schema where the database itself refuses cross-tenant references.
// Why composite keys: a plain FK (project.owner_id -> member.id) lets a row in org A
// point to a member of org B. Referencing (org_id, id) makes that impossible.
export function openDb(opts: { foreignKeys?: boolean } = {}): DatabaseSync {
  const db = new DatabaseSync(":memory:");
  db.exec(`PRAGMA foreign_keys = ${opts.foreignKeys === false ? "OFF" : "ON"}`);
  db.exec(`
    CREATE TABLE org (id TEXT PRIMARY KEY, name TEXT NOT NULL);
    CREATE TABLE member (
      org_id TEXT NOT NULL REFERENCES org(id),
      id TEXT NOT NULL,
      email TEXT NOT NULL,
      PRIMARY KEY (org_id, id)
    );
    CREATE TABLE project (
      org_id TEXT NOT NULL REFERENCES org(id),
      id TEXT NOT NULL,
      owner_id TEXT NOT NULL,
      title TEXT NOT NULL,
      PRIMARY KEY (org_id, id),
      FOREIGN KEY (org_id, owner_id) REFERENCES member(org_id, id)
    );
  `);
  return db;
}

// Repository: orgId is a required first parameter, so "forgot the filter" cannot compile.
export function projectsFor(db: DatabaseSync, orgId: string) {
  return {
    list: () => db.prepare("SELECT id, title FROM project WHERE org_id = ?").all(orgId),
    create: (id: string, ownerId: string, title: string) =>
      db.prepare("INSERT INTO project (org_id, id, owner_id, title) VALUES (?,?,?,?)").run(orgId, id, ownerId, title),
  };
}

// The naive version I expect to leak: queries by id only.
export const naiveGetProject = (db: DatabaseSync, id: string) =>
  db.prepare("SELECT * FROM project WHERE id = ?").get(id);
