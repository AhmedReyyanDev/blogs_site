# AGENTS.md

## Cursor Cloud specific instructions

`blogs_site` is a **Next.js (App Router) + TypeScript + Tailwind CSS** blogging platform that persists data in a local **SQLite** database (`better-sqlite3`). It has a public reading site and a password-protected admin panel with a TipTap rich text editor.

### Services

There is a single service: the Next.js web app (public site + admin + API routes).

- Dev server: `npm run dev` (http://localhost:3000). Standard commands live in `package.json` and `README.md`.
- Lint: `npm run lint` — uses `next lint` (prints a deprecation warning but works on Next 15).
- Build: `npm run build`.

### Auth / admin

- Admin panel is at `/admin` (redirects to `/login` when unauthenticated).
- Login password comes from `ADMIN_PASSWORD` (defaults to `admin123` when unset). The session cookie is signed with `SESSION_SECRET` (has an insecure dev default). See `.env.example`.
- Auth is enforced in `app/admin/layout.tsx` (server component) and in each mutating API route via `isAuthenticated()` in `lib/auth.ts` — there is intentionally no Next.js `middleware.ts` (avoids Edge-runtime crypto limitations).

### Non-obvious notes

- **Data + uploads live under `data/` and are gitignored.** `data/blog.db` (SQLite) and `data/uploads/` (images) are created automatically at runtime. A fresh checkout starts empty.
- Uploaded images are **not** in `public/`; they are served through the API route `app/api/uploads/[name]/route.ts` (reads from `data/uploads/`). This keeps uploads working in both dev and production.
- `better-sqlite3` is a native module installed via `npm install`; if bindings break (e.g. after a Node version change) run `npm rebuild better-sqlite3`. It is declared in `serverExternalPackages` in `next.config.mjs` so Next does not bundle it — keep it there.
- Article HTML is sanitized server-side on save (`lib/sanitize.ts`) before it is stored and rendered with `dangerouslySetInnerHTML`.
- **TipTap is v3**: its `StarterKit` already bundles the `Link` and `Underline` extensions (configure them via `StarterKit.configure({ link: {...} })` rather than adding them separately, or you'll get duplicate-extension warnings). `Image`, `TextAlign` and `Placeholder` are added separately. The editor uses `immediatelyRender: false` to avoid SSR hydration mismatches.
- Next is intentionally pinned to the patched **15.x** line (not 16.x): Next 16 removes the `next lint` command and introduces breaking App Router changes.
