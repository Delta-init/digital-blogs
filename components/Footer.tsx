import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] bg-[var(--color-paper-deep)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 text-sm text-[var(--color-ink-faint)] sm:flex-row sm:px-8">
        <div className="flex items-baseline gap-2">
          <span className="font-serif text-lg font-semibold text-[var(--color-ink)]">
            Delta
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em]">
            Institutions
          </span>
        </div>
        <p>© {new Date().getFullYear()} Delta Institutions. All rights reserved.</p>
        <Link
          href="/admin/login"
          className="transition-colors hover:text-[var(--color-ink)]"
        >
          Admin
        </Link>
      </div>
    </footer>
  );
}
