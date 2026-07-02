import Link from "next/link";
import { getPosts } from "@/lib/db";

export const dynamic = "force-dynamic";

function formatDate(value: string): string {
  const date = new Date(value.replace(" ", "T") + "Z");
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function HomePage() {
  const posts = getPosts();

  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold tracking-tight">Latest posts</h1>
      <p className="mb-8 text-slate-500">
        Thoughts, stories and ideas from the community.
      </p>

      {posts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-slate-500">No posts yet.</p>
          <Link
            href="/posts/new"
            className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            Write the first post
          </Link>
        </div>
      ) : (
        <ul className="space-y-4">
          {posts.map((post) => (
            <li key={post.id}>
              <Link
                href={`/posts/${post.id}`}
                className="block rounded-xl border border-slate-200 bg-white p-6 transition hover:border-indigo-300 hover:shadow-sm"
              >
                <h2 className="text-xl font-semibold text-slate-900">
                  {post.title}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  By {post.author} · {formatDate(post.created_at)}
                </p>
                <p className="mt-3 line-clamp-2 text-slate-600">
                  {post.content}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
