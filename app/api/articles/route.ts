import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import {
  createArticle,
  getAllArticles,
  getPublishedArticles,
  type ArticleStatus,
} from "@/lib/db";
import { sanitizeArticleHtml } from "@/lib/sanitize";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const wantAll = searchParams.get("all") === "1";

  if (wantAll) {
    if (!(await isAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }
    return NextResponse.json(getAllArticles());
  }

  return NextResponse.json(getPublishedArticles());
}

function normalizeStatus(value: unknown): ArticleStatus {
  return value === "published" ? "published" : "draft";
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { title, author, excerpt, cover_image, content, status } = (body ??
    {}) as Record<string, unknown>;

  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof content !== "string" ||
    !content.trim()
  ) {
    return NextResponse.json(
      { error: "Title and content are required." },
      { status: 400 }
    );
  }

  const article = createArticle({
    title: title.trim(),
    author: typeof author === "string" && author.trim() ? author.trim() : "Admin",
    excerpt: typeof excerpt === "string" ? excerpt.trim() : "",
    cover_image:
      typeof cover_image === "string" && cover_image.trim()
        ? cover_image.trim()
        : null,
    content: sanitizeArticleHtml(content),
    status: normalizeStatus(status),
  });

  return NextResponse.json(article, { status: 201 });
}
