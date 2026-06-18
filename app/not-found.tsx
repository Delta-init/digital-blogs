import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <p className="font-serif text-7xl font-semibold text-[var(--color-ink)]">
        404
      </p>
      <p className="mt-4 text-lg text-[var(--color-ink-soft)]">
        We couldn’t find that page.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-medium text-[var(--color-paper)] transition-transform hover:-translate-y-0.5"
      >
        Back to journal
      </Link>
    </div>
  );
}
