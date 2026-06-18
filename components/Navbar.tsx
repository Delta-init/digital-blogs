"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LogOut, PenLine, LayoutGrid, LogIn } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/verify")
      .then((r) => active && setIsAdmin(r.ok))
      .catch(() => {})
      .finally(() => active && setReady(true));
    return () => {
      active = false;
    };
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      setIsAdmin(false);
      router.push("/");
      router.refresh();
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-line)] bg-[var(--color-paper)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-serif text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
            Delta
          </span>
          <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[var(--color-ink-faint)] transition-colors group-hover:text-[var(--color-accent)]">
            Institutions
          </span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/"
            className="hidden rounded-full px-4 py-2 text-sm font-medium text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-ink)] sm:inline-block"
          >
            Journal
          </Link>

          <ThemeToggle />

          {ready && isAdmin ? (
            <>
              <Link
                href="/admin/dashboard"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-ink)]"
              >
                <LayoutGrid size={16} />
                <span className="hidden sm:inline">Dashboard</span>
              </Link>
              <Link
                href="/admin/create"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-ink)] px-4 py-2 text-sm font-medium text-[var(--color-paper)] transition-transform hover:-translate-y-0.5"
              >
                <PenLine size={16} />
                <span className="hidden sm:inline">Write</span>
              </Link>
              <button
                onClick={handleLogout}
                aria-label="Log out"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-ink-faint)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] px-4 py-2 text-sm font-medium text-[var(--color-ink-soft)] transition-colors hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
            >
              <LogIn size={16} />
              <span>Sign in</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
