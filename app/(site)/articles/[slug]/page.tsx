import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdSlot from "@/components/AdSlot";
import { getArticleBySlug } from "@/lib/db";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Not found" };
  return {
    title: article.title,
    description: article.excerpt || undefined,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article || article.status !== "published") {
    notFound();
  }

  return (
    <article>
      <Link
        href="/"
        className="text-sm font-medium text-indigo-600 hover:underline"
      >
        ← All articles
      </Link>

      <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight">
        {article.title}
      </h1>
      <p className="mt-3 text-sm text-slate-500">
        By {article.author} · {formatDate(article.published_at)}
      </p>

      {article.cover_image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={article.cover_image}
          alt={article.title}
          className="mt-6 max-h-[420px] w-full rounded-2xl object-cover"
        />
      )}

      <div
        className="prose prose-slate prose-lg mt-8 max-w-none prose-a:text-indigo-600 prose-img:rounded-xl"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />

      <div className="mt-12">
        <AdSlot label="Advertisement" height="h-28" />
      </div>
    </article>
  );
}
