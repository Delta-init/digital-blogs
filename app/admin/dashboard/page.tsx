"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Pencil, Trash2, Plus, ExternalLink, Loader2 } from "lucide-react";
import { Post } from "@/types";
import { formatDate } from "@/lib/format";
import AuthGuard from "@/components/AuthGuard";
import Navbar from "@/components/Navbar";

function Dashboard() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const load = () =>
    fetch("/api/blogs")
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => setPosts(Array.isArray(data) ? data : []))
      .catch(() => {})
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this article permanently?")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/blogs/${id}`, { method: "DELETE" });
      if (res.ok) {
        setPosts((prev) => prev.filter((p) => p._id !== id));
      } else {
        alert("Failed to delete the article.");
      }
    } catch {
      alert("Failed to delete the article.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-line)] pb-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[var(--color-accent)]">
              Editor
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[var(--color-ink)]">
              Dashboard
            </h1>
            <p className="mt-1 text-sm text-[var(--color-ink-faint)]">
              {posts.length} {posts.length === 1 ? "article" : "articles"} published
            </p>
          </div>
          <Link
            href="/admin/create"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-ink)] px-5 py-2.5 text-sm font-medium text-[var(--color-paper)] transition-transform hover:-translate-y-0.5"
          >
            <Plus size={16} /> New article
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-28 text-[var(--color-ink-faint)]">
            <Loader2 className="animate-spin" size={24} />
          </div>
        ) : posts.length === 0 ? (
          <div className="rounded-[var(--radius-card)] border border-dashed border-[var(--color-line)] py-24 text-center">
            <p className="font-serif text-2xl text-[var(--color-ink)]">
              No articles yet
            </p>
            <p className="mt-2 text-sm text-[var(--color-ink-faint)]">
              Write your first one to get started.
            </p>
            <Link
              href="/admin/create"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-medium text-white"
            >
              <Plus size={16} /> New article
            </Link>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-[var(--color-line)]">
            {posts.map((post) => (
              <li
                key={post._id}
                className="flex items-center gap-4 py-5"
              >
                <div className="relative hidden h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-[var(--color-paper-deep)] sm:block">
                  {post.photo && (
                    <Image
                      src={post.photo}
                      alt={post.title}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-serif text-lg font-semibold text-[var(--color-ink)]">
                    {post.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--color-ink-faint)]">
                    {formatDate(post.createdAt)} · {post.author}
                    {post.tags?.length > 0 && ` · ${post.tags.join(", ")}`}
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  <Link
                    href={`/blog/${post._id}`}
                    target="_blank"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--color-ink-faint)] transition-colors hover:bg-[var(--color-paper-deep)] hover:text-[var(--color-ink)]"
                    aria-label="View article"
                  >
                    <ExternalLink size={16} />
                  </Link>
                  <Link
                    href={`/admin/edit/${post._id}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--color-ink-faint)] transition-colors hover:bg-[var(--color-paper-deep)] hover:text-[var(--color-ink)]"
                    aria-label="Edit article"
                  >
                    <Pencil size={16} />
                  </Link>
                  <button
                    onClick={() => handleDelete(post._id)}
                    disabled={deletingId === post._id}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--color-ink-faint)] transition-colors hover:bg-[var(--color-accent)]/10 hover:text-[var(--color-accent)] disabled:opacity-50"
                    aria-label="Delete article"
                  >
                    {deletingId === post._id ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Trash2 size={16} />
                    )}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <AuthGuard>
      <Dashboard />
    </AuthGuard>
  );
}
