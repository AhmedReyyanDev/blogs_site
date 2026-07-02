# blogs_site

A clean, modern **blogging platform** built with **Next.js (App Router) + TypeScript + Tailwind CSS**, using **SQLite** (via `better-sqlite3`) for persistence.

## Features

- **Reading site** – clean home page with a featured article + grid, and distraction-free article pages
- **Admin panel** (`/admin`) – password-protected dashboard to create, edit, publish/unpublish and delete articles
- **Rich text editor** (TipTap) – headings, bold/italic/underline/strike, lists, quotes, code blocks, text alignment, **links**, and **images** (upload or by URL)
- **Image uploads** – stored locally and served via an API route
- **Ad slots** – placeholder ad units in the sidebar (skyscraper + sidebar) and a bottom leaderboard, ready for your ad network snippet
- Content is sanitized on save (defense-in-depth against stored XSS)

## Getting started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The admin panel is at [http://localhost:3000/admin](http://localhost:3000/admin) (you'll be redirected to `/login`).

## Configuration

Copy `.env.example` to `.env.local` and adjust:

- `ADMIN_PASSWORD` – password for the admin login (default `admin123`)
- `SESSION_SECRET` – secret used to sign the admin session cookie

## Scripts

- `npm run dev` – start the dev server (hot reload)
- `npm run build` – production build
- `npm run start` – run the production build
- `npm run lint` – run ESLint

## Project structure

- `app/(site)/` – public reading site (home + article pages) with ad-slot layout
- `app/admin/` – protected admin dashboard and article editor pages
- `app/login/` – admin login
- `app/api/` – REST API
  - `articles` – list/create/update/delete articles
  - `admin/login`, `admin/logout` – auth
  - `upload`, `uploads/[name]` – image upload + serving
- `components/` – `Editor` (TipTap), `ArticleForm`, `AdSlot`, etc.
- `lib/` – `db` (SQLite), `auth`, `sanitize`, `uploads`, `format`
- `data/` – local SQLite database + uploaded images (gitignored)
