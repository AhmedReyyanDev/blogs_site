import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import {
  deleteArticle,
  getArticleById,
  updateArticle,
  type ArticleStatus,
} from "@/lib/db";
import { sanitizeArticleHtml } from "@/lib/sanitize";

export const dynamic = "force-dynamic";

function normalizeStatus(value: unknown): ArticleStatus {
  return value === "published" ? "published" : "draft";
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const { id } = await params;
  const article = getArticleById(Number(id));
  if (!article) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }
  return NextResponse.json(article);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await params;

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

  const updated = updateArticle(Number(id), {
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

  if (!updated) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  return NextResponse.json(updated);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const { id } = await params;
  const ok = deleteArticle(Number(id));
  if (!ok) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
