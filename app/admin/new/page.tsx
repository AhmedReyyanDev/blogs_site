import ArticleForm from "@/components/ArticleForm";

export const dynamic = "force-dynamic";

export default function NewArticlePage() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold tracking-tight">New article</h1>
      <ArticleForm mode="new" />
    </div>
  );
}
