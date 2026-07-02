import Link from "next/link";
import { getPublishedArticles } from "@/lib/db";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const articles = getPublishedArticles();
  const [featured, ...rest] = articles;

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-4xl font-bold tracking-tight">Latest articles</h1>
        <p className="mt-2 text-slate-500">
          Stories, ideas and deep dives worth your time.
        </p>
      </div>

      {articles.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-lg font-medium text-slate-700">No articles yet</p>
          <p className="mt-1 text-slate-500">
            Head to the admin panel to publish your first article.
          </p>
          <Link
            href="/admin"
            className="mt-5 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            Go to admin
          </Link>
        </div>
      ) : (
        <div className="space-y-10">
          {/* Featured article */}
          <Link
            href={`/articles/${featured.slug}`}
            className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-indigo-300 hover:shadow-md"
          >
            {featured.cover_image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={featured.cover_image}
                alt={featured.title}
                className="h-64 w-full object-cover"
              />
            )}
            <div className="p-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                Featured
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 group-hover:text-indigo-700">
                {featured.title}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                By {featured.author} · {formatDate(featured.published_at)}
              </p>
              {featured.excerpt && (
                <p className="mt-3 text-slate-600">{featured.excerpt}</p>
              )}
            </div>
          </Link>

          {/* Rest of the articles */}
          {rest.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2">
              {rest.map((article) => (
                <Link
                  key={article.id}
                  href={`/articles/${article.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-indigo-300 hover:shadow-md"
                >
                  {article.cover_image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={article.cover_image}
                      alt={article.title}
                      className="h-40 w-full object-cover"
                    />
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-700">
                      {article.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      By {article.author} · {formatDate(article.published_at)}
                    </p>
                    {article.excerpt && (
                      <p className="mt-2 line-clamp-3 text-sm text-slate-600">
                        {article.excerpt}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
