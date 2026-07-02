import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost } from "@/lib/db";

export const dynamic = "force-dynamic";

function formatDate(value: string): string {
  const date = new Date(value.replace(" ", "T") + "Z");
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = getPost(Number(id));

  if (!post) {
    notFound();
  }

  return (
    <article>
      <Link
        href="/"
        className="text-sm font-medium text-indigo-600 hover:underline"
      >
        ← Back to all posts
      </Link>
      <h1 className="mt-4 text-4xl font-bold tracking-tight">{post.title}</h1>
      <p className="mt-2 text-sm text-slate-500">
        By {post.author} · {formatDate(post.created_at)}
      </p>
      <div className="mt-8 whitespace-pre-wrap leading-relaxed text-slate-800">
        {post.content}
      </div>
    </article>
  );
}
