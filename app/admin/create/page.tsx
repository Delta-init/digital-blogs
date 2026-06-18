"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AuthGuard from "@/components/AuthGuard";
import Navbar from "@/components/Navbar";
import BlogForm from "@/components/BlogForm";

function CreateView() {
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
          New article
        </h1>
        <BlogForm mode="create" />
      </main>
    </div>
  );
}

export default function CreatePage() {
  return (
    <AuthGuard>
      <CreateView />
    </AuthGuard>
  );
}
