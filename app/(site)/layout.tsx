import Link from "next/link";
import AdSlot from "@/components/AdSlot";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold tracking-tight">
            Blogs<span className="text-indigo-600">Site</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>
            <Link href="/admin" className="hover:text-slate-900">
              Admin
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-6xl flex-1 gap-8 px-6 py-10">
        {/* Left skyscraper ad — shown on very wide screens */}
        <aside className="hidden w-40 shrink-0 2xl:block">
          <div className="sticky top-24">
            <AdSlot label="Ad" height="h-[600px]" />
          </div>
        </aside>

        <main className="min-w-0 flex-1">{children}</main>

        {/* Right sidebar ad — shown on large screens */}
        <aside className="hidden w-[300px] shrink-0 lg:block">
          <div className="sticky top-24 space-y-6">
            <AdSlot label="Advertisement" height="h-64" />
            <AdSlot label="Sponsored" height="h-96" />
          </div>
        </aside>
      </div>

      {/* Bottom leaderboard ad */}
      <div className="mx-auto w-full max-w-6xl px-6 pb-10">
        <AdSlot label="Advertisement" height="h-28" />
      </div>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-8 text-center text-sm text-slate-400">
          Built with Next.js · blogs_site
        </div>
      </footer>
    </div>
  );
}
