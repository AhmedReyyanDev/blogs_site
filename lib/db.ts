import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

export interface Post {
  id: number;
  title: string;
  author: string;
  content: string;
  created_at: string;
}

const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, "blog.db");

// Reuse a single connection across hot reloads in development.
const globalForDb = globalThis as unknown as { db?: Database.Database };

const db =
  globalForDb.db ??
  new Database(dbPath);

db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

if (process.env.NODE_ENV !== "production") {
  globalForDb.db = db;
}

export function getPosts(): Post[] {
  return db
    .prepare("SELECT * FROM posts ORDER BY datetime(created_at) DESC, id DESC")
    .all() as Post[];
}

export function getPost(id: number): Post | undefined {
  return db.prepare("SELECT * FROM posts WHERE id = ?").get(id) as
    | Post
    | undefined;
}

export function createPost(input: {
  title: string;
  author: string;
  content: string;
}): Post {
  const result = db
    .prepare(
      "INSERT INTO posts (title, author, content) VALUES (@title, @author, @content)"
    )
    .run(input);
  return getPost(Number(result.lastInsertRowid))!;
}

export default db;
