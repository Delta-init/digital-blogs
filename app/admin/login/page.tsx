"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, Lock } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // If already signed in, skip to dashboard.
  useEffect(() => {
    fetch("/api/auth/verify")
      .then((r) => {
        if (r.ok) router.replace("/admin/dashboard");
      })
      .catch(() => {});
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (res.ok) {
        router.push("/admin/dashboard");
        router.refresh();
      } else {
        setError("Invalid credentials. Please try again.");
        setLoading(false);
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-5">
      <div className="absolute right-5 top-5">
        <ThemeToggle />
      </div>
      <Link
        href="/"
        className="mb-10 flex items-baseline gap-2"
      >
        <span className="font-serif text-3xl font-semibold tracking-tight text-[var(--color-ink)]">
          Delta
        </span>
        <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[var(--color-ink-faint)]">
          Institutions
        </span>
      </Link>

      <div className="w-full max-w-sm rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-8 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-ink)] text-[var(--color-paper)]">
            <Lock size={17} />
          </div>
          <div>
            <h1 className="font-serif text-xl font-semibold text-[var(--color-ink)]">
              Admin sign in
            </h1>
            <p className="text-xs text-[var(--color-ink-faint)]">
              Restricted to editors
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-ink-faint)]">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              className="w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-ink)]"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-ink-faint)]">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              className="w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-ink)]"
            />
          </div>

          {error && (
            <p className="text-sm text-[var(--color-accent)]">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--color-ink)] py-2.5 text-sm font-medium text-[var(--color-paper)] transition-opacity disabled:opacity-60"
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            Sign in
          </button>
        </form>
      </div>

      <Link
        href="/"
        className="mt-8 text-sm text-[var(--color-ink-faint)] transition-colors hover:text-[var(--color-ink)]"
      >
        ← Back to journal
      </Link>
    </div>
  );
}
