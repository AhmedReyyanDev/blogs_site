# blogs_site

A simple, modern blog built with **Next.js (App Router) + TypeScript + Tailwind CSS**, using **SQLite** (via `better-sqlite3`) for persistence.

## Features

- List blog posts on the home page
- Create a new post (title, author, content)
- View an individual post
- Data persisted locally in `data/blog.db` (SQLite)

## Getting started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` – start the dev server (hot reload)
- `npm run build` – production build
- `npm run start` – run the production build
- `npm run lint` – run ESLint

## Project structure

- `app/` – Next.js App Router pages and API routes
  - `app/page.tsx` – home page (post list)
  - `app/posts/new/page.tsx` – create post form
  - `app/posts/[id]/page.tsx` – view a post
  - `app/api/posts/route.ts` – REST API (`GET` list, `POST` create)
- `lib/db.ts` – SQLite connection and queries
- `data/` – local SQLite database (gitignored)
