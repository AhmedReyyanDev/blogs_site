import { NextResponse } from "next/server";
import { createPost, getPosts } from "@/lib/db";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json(getPosts());
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { title, author, content } = (body ?? {}) as Record<string, unknown>;

  if (
    typeof title !== "string" ||
    typeof author !== "string" ||
    typeof content !== "string" ||
    !title.trim() ||
    !author.trim() ||
    !content.trim()
  ) {
    return NextResponse.json(
      { error: "title, author and content are required." },
      { status: 400 }
    );
  }

  const post = createPost({
    title: title.trim(),
    author: author.trim(),
    content: content.trim(),
  });

  return NextResponse.json(post, { status: 201 });
}
