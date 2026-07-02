# AGENTS.md

## Cursor Cloud specific instructions

`blogs_site` is a **Next.js (App Router) + TypeScript + Tailwind CSS** blog web app that persists data in a local **SQLite** database (`better-sqlite3`).

### Services

There is a single service: the Next.js web app (frontend + API routes).

- Dev server: `npm run dev` (http://localhost:3000). Standard commands live in `package.json` and `README.md`.
- Lint: `npm run lint` — note this uses `next lint`, which prints a deprecation warning but still works on Next 15.
- Build: `npm run build`.

### Non-obvious notes

- The SQLite database file lives at `data/blog.db` and is created automatically on first DB access (`lib/db.ts`). The `data/*.db` files are gitignored, so a fresh checkout starts with an empty blog.
- `better-sqlite3` is a native module. It is compiled/installed via `npm install`; if you ever hit a native-binding error (e.g. after a Node version change), run `npm rebuild better-sqlite3`.
- `better-sqlite3` is listed in `serverExternalPackages` in `next.config.mjs` so Next does not try to bundle the native module. Keep it there.
- Next is intentionally pinned to the patched **15.x** line (not 16.x): Next 16 removes the `next lint` command and introduces breaking App Router changes.
