"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Post } from "@/types";
import AuthGuard from "@/components/AuthGuard";
import Navbar from "@/components/Navbar";
import BlogForm from "@/components/BlogForm";

function EditView({ id }: { id: string }) {
  const [post, setPost] = useState<Post | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  useEffect(() => {
    let active = true;
    fetch(`/api/blogs/${id}`)
      .then(async (r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then((data) => {
        if (!active) return;
        setPost(data);
        setStatus("ready");
      })
      .catch(() => active && setStatus("error"));
    return () => {
      active = false;
    };
  }, [id]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-3xl px-5 py-10 sm:px-8">
        <Link
          href="/admin/dashboard"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-ink-faint)] transition-colors hover:text-[var(--color-ink)]"
        >
          <ArrowLeft size={16} /> Back to dashboard
        </Link>
        <h1 className="mb-10 mt-6 font-serif text-4xl font-semibold tracking-tight text-[var(--color-ink)]">
          Edit article
        </h1>

        {status === "loading" && (
          <div className="flex justify-center py-28 text-[var(--color-ink-faint)]">
            <Loader2 className="animate-spin" size={24} />
          </div>
        )}
        {status === "error" && (
          <p className="py-20 text-center text-[var(--color-ink-soft)]">
            Could not load this article.
          </p>
        )}
        {status === "ready" && post && <BlogForm mode="edit" post={post} />}
      </main>
    </div>
  );
}

export default function EditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  return (
    <AuthGuard>
      <EditView id={id} />
    </AuthGuard>
  );
}
