import { notFound } from "next/navigation";
import ArticleForm from "@/components/ArticleForm";
import { getArticleById } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = getArticleById(Number(id));

  if (!article) {
    notFound();
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Edit article</h1>
      <ArticleForm mode="edit" article={article} />
    </div>
  );
}
