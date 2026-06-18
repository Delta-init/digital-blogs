"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search } from "lucide-react";
import { Post } from "@/types";
import { formatDate, excerpt, readingTime } from "@/lib/format";
import BlogCard from "@/components/BlogCard";

export default function HomeFeed() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [tags, setTags] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch("/api/blogs").then((r) => (r.ok ? r.json() : [])),
      fetch("/api/blogs/tags").then((r) => (r.ok ? r.json() : {})),
    ])
      .then(([blogData, tagData]) => {
        if (!active) return;
        setPosts(Array.isArray(blogData) ? blogData : []);
        setTags(
          tagData && typeof tagData === "object"
            ? (tagData as Record<string, number>)
            : {},
        );
      })
      .catch(() => {})
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const topTags = useMemo(
    () =>
      Object.entries(tags)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([t]) => t),
    [tags],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const matchesTag = !activeTag || p.tags?.includes(activeTag);
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q));
      return matchesTag && matchesQuery;
    });
  }, [posts, query, activeTag]);

  const [featured, ...rest] = filtered;

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[16/10] rounded-[var(--radius-card)] bg-[var(--color-paper-deep)]" />
              <div className="mt-5 h-3 w-24 rounded bg-[var(--color-paper-deep)]" />
              <div className="mt-3 h-5 w-3/4 rounded bg-[var(--color-paper-deep)]" />
              <div className="mt-2 h-4 w-full rounded bg-[var(--color-paper-deep)]" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
      {/* Controls */}
      <div className="mb-12 flex flex-col gap-5 border-b border-[var(--color-line)] pb-6">
        <div className="relative max-w-md">
          <Search
            size={17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-ink-faint)]"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            className="w-full rounded-full border border-[var(--color-line)] bg-[var(--color-surface)] py-3 pl-11 pr-4 text-sm text-[var(--color-ink)] outline-none transition-colors placeholder:text-[var(--color-ink-faint)] focus:border-[var(--color-ink)]"
          />
        </div>

        {topTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveTag(null)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                !activeTag
                  ? "bg-[var(--color-ink)] text-[var(--color-paper)]"
                  : "border border-[var(--color-line)] text-[var(--color-ink-soft)] hover:border-[var(--color-ink)]"
              }`}
            >
              All
            </button>
            {topTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag === activeTag ? null : tag)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                  activeTag === tag
                    ? "bg-[var(--color-accent)] text-white"
                    : "border border-[var(--color-line)] text-[var(--color-ink-soft)] hover:border-[var(--color-ink)]"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[var(--radius-card)] border border-dashed border-[var(--color-line)] py-28 text-center">
          <p className="font-serif text-2xl text-[var(--color-ink)]">
            Nothing here yet
          </p>
          <p className="mt-2 text-sm text-[var(--color-ink-faint)]">
            {query || activeTag
              ? "Try a different search or tag."
              : "New essays are on the way."}
          </p>
        </div>
      ) : (
        <>
          {/* Featured */}
          {featured && (
            <Link
              href={`/blog/${featured._id}`}
              className="group mb-16 grid gap-8 md:grid-cols-2 md:items-center animate-fade-up"
            >
              <div className="relative aspect-[16/11] overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-paper-deep)]">
                {featured.photo && (
                  <Image
                    src={featured.photo}
                    alt={featured.title}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-x-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-ink-faint)]">
                  <span className="text-[var(--color-accent)]">Featured</span>
                  {featured.tags?.[0] && <span>{featured.tags[0]}</span>}
                  <span>{formatDate(featured.createdAt)}</span>
                </div>
                <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight tracking-tight text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)] sm:text-4xl">
                  {featured.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-[var(--color-ink-soft)]">
                  {featured.description || excerpt(featured.content, 200)}
                </p>
                <div className="mt-5 text-sm text-[var(--color-ink-faint)]">
                  By{" "}
                  <span className="text-[var(--color-ink)]">
                    {featured.author}
                  </span>{" "}
                  · {readingTime(featured.content)}
                </div>
              </div>
            </Link>
          )}

          {/* Grid */}
          {rest.length > 0 && (
            <div className="grid gap-x-10 gap-y-14 border-t border-[var(--color-line)] pt-14 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <BlogCard key={post._id} post={post} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
