"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import RichEditor from "@/components/Editor";
import type { Article, ArticleStatus } from "@/lib/db";

interface ArticleFormProps {
  mode: "new" | "edit";
  article?: Article;
}

export default function ArticleForm({ mode, article }: ArticleFormProps) {
  const router = useRouter();
  const coverInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState(article?.title ?? "");
  const [author, setAuthor] = useState(article?.author ?? "");
  const [excerpt, setExcerpt] = useState(article?.excerpt ?? "");
  const [coverImage, setCoverImage] = useState(article?.cover_image ?? "");
  const [content, setContent] = useState(article?.content ?? "");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function uploadCover(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Cover upload failed.");
      return;
    }
    const { url } = await res.json();
    setCoverImage(url);
  }

  async function save(status: ArticleStatus) {
    setError(null);
    if (!title.trim()) {
      setError("Please add a title.");
      return;
    }
    if (!content.trim() || content === "<p></p>") {
      setError("Please write some content.");
      return;
    }

    setBusy(true);
    const payload = {
      title,
      author,
      excerpt,
      cover_image: coverImage,
      content,
      status,
    };

    const res = await fetch(
      mode === "new" ? "/api/articles" : `/api/articles/${article!.id}`,
      {
        method: mode === "new" ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    setBusy(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Failed to save.");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="space-y-5">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="An amazing headline"
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Author</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Author name"
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Cover image</label>
          <div className="mt-1 flex gap-2">
            <input
              type="text"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="Image URL or upload →"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            />
            <button
              type="button"
              onClick={() => coverInputRef.current?.click()}
              className="shrink-0 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-100"
            >
              Upload
            </button>
            <input
              ref={coverInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={uploadCover}
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium">Excerpt</label>
          <textarea
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            rows={2}
            placeholder="A short summary shown on the home page."
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />
        </div>
      </div>

      {coverImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={coverImage}
          alt="Cover preview"
          className="max-h-48 rounded-lg border border-slate-200 object-cover"
        />
      )}

      <div>
        <label className="mb-1 block text-sm font-medium">Content</label>
        <RichEditor value={content} onChange={setContent} />
      </div>

      <div className="flex items-center gap-3 border-t border-slate-200 pt-5">
        <button
          onClick={() => save("published")}
          disabled={busy}
          className="rounded-lg bg-indigo-600 px-5 py-2.5 font-medium text-white transition hover:bg-indigo-700 disabled:opacity-60"
        >
          {busy ? "Saving…" : "Publish"}
        </button>
        <button
          onClick={() => save("draft")}
          disabled={busy}
          className="rounded-lg border border-slate-300 px-5 py-2.5 font-medium text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
        >
          Save as draft
        </button>
        <button
          onClick={() => router.push("/admin")}
          disabled={busy}
          className="ml-auto text-sm font-medium text-slate-500 hover:text-slate-700"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
