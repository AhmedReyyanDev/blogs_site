import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

export type ArticleStatus = "draft" | "published";

export interface Article {
  id: number;
  title: string;
  slug: string;
  author: string;
  excerpt: string;
  cover_image: string | null;
  content: string;
  status: ArticleStatus;
  created_at: string;
  updated_at: string;
  published_at: string | null;
}

const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, "blog.db");

// Reuse a single connection across hot reloads in development.
const globalForDb = globalThis as unknown as { db?: Database.Database };

const db = globalForDb.db ?? new Database(dbPath);

db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS articles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    author TEXT NOT NULL,
    excerpt TEXT NOT NULL DEFAULT '',
    cover_image TEXT,
    content TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'draft',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    published_at TEXT
  );
`);

if (process.env.NODE_ENV !== "production") {
  globalForDb.db = db;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

function uniqueSlug(base: string, ignoreId?: number): string {
  const root = base || "article";
  let candidate = root;
  let n = 1;
  while (true) {
    const existing = db
      .prepare("SELECT id FROM articles WHERE slug = ?")
      .get(candidate) as { id: number } | undefined;
    if (!existing || existing.id === ignoreId) return candidate;
    n += 1;
    candidate = `${root}-${n}`;
  }
}

export function getPublishedArticles(): Article[] {
  return db
    .prepare(
      "SELECT * FROM articles WHERE status = 'published' ORDER BY datetime(published_at) DESC, id DESC"
    )
    .all() as Article[];
}

export function getAllArticles(): Article[] {
  return db
    .prepare("SELECT * FROM articles ORDER BY datetime(updated_at) DESC, id DESC")
    .all() as Article[];
}

export function getArticleBySlug(slug: string): Article | undefined {
  return db.prepare("SELECT * FROM articles WHERE slug = ?").get(slug) as
    | Article
    | undefined;
}

export function getArticleById(id: number): Article | undefined {
  return db.prepare("SELECT * FROM articles WHERE id = ?").get(id) as
    | Article
    | undefined;
}

export interface ArticleInput {
  title: string;
  author: string;
  excerpt: string;
  cover_image: string | null;
  content: string;
  status: ArticleStatus;
}

export function createArticle(input: ArticleInput): Article {
  const slug = uniqueSlug(slugify(input.title));
  const publishedAt =
    input.status === "published" ? "datetime('now')" : "NULL";
  const stmt = db.prepare(`
    INSERT INTO articles (title, slug, author, excerpt, cover_image, content, status, published_at)
    VALUES (@title, @slug, @author, @excerpt, @cover_image, @content, @status, ${publishedAt})
  `);
  const result = stmt.run({ ...input, slug });
  return getArticleById(Number(result.lastInsertRowid))!;
}

export function updateArticle(id: number, input: ArticleInput): Article | undefined {
  const current = getArticleById(id);
  if (!current) return undefined;

  const slug =
    slugify(input.title) === current.slug ||
    current.title === input.title
      ? current.slug
      : uniqueSlug(slugify(input.title), id);

  // Set published_at the first time an article becomes published.
  let publishedAtSql = "published_at";
  if (input.status === "published" && !current.published_at) {
    publishedAtSql = "datetime('now')";
  } else if (input.status === "draft") {
    publishedAtSql = "published_at"; // keep original timestamp, still hidden while draft
  }

  db.prepare(
    `
    UPDATE articles
    SET title = @title,
        slug = @slug,
        author = @author,
        excerpt = @excerpt,
        cover_image = @cover_image,
        content = @content,
        status = @status,
        updated_at = datetime('now'),
        published_at = ${publishedAtSql}
    WHERE id = @id
  `
  ).run({ ...input, slug, id });

  return getArticleById(id);
}

export function deleteArticle(id: number): boolean {
  const result = db.prepare("DELETE FROM articles WHERE id = ?").run(id);
  return result.changes > 0;
}

export default db;
