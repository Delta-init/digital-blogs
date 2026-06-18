import Link from "next/link";
import Image from "next/image";
import { Post } from "@/types";
import { formatDate, excerpt, readingTime } from "@/lib/format";

export default function BlogCard({
  post,
  priority = false,
}: {
  post: Post;
  priority?: boolean;
}) {
  return (
    <article className="group flex flex-col">
      <Link
        href={`/blog/${post._id}`}
        className="relative block aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-paper-deep)]"
      >
        {post.photo ? (
          <Image
            src={post.photo}
            alt={post.title}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[var(--color-ink-faint)]">
            No image
          </div>
        )}
      </Link>

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-ink-faint)]">
          {post.tags?.[0] && (
            <span className="text-[var(--color-accent)]">{post.tags[0]}</span>
          )}
          <span>{formatDate(post.createdAt)}</span>
          <span>· {readingTime(post.content)}</span>
        </div>

        <h2 className="mt-3 font-serif text-2xl font-semibold leading-snug tracking-tight text-[var(--color-ink)]">
          <Link
            href={`/blog/${post._id}`}
            className="transition-colors group-hover:text-[var(--color-accent)]"
          >
            {post.title}
          </Link>
        </h2>

        <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
          {post.description || excerpt(post.content)}
        </p>

        <div className="mt-4 text-sm text-[var(--color-ink-faint)]">
          By <span className="text-[var(--color-ink)]">{post.author}</span>
        </div>
      </div>
    </article>
  );
}
