import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Types } from "mongoose";
import type { Metadata } from "next";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { connectDB } from "@/lib/mongodb";
import { Blog } from "@/lib/models/Blog";
import { serializeBlog } from "@/lib/serializers/blog";
import type { Post } from "@/types";
import { formatDate, readingTime, excerpt } from "@/lib/format";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type PageProps = { params: Promise<{ id: string }> };

async function getPost(id: string): Promise<Post | null> {
  if (!Types.ObjectId.isValid(id)) return null;
  try {
    await connectDB();
    const blog = await Blog.findById(id).populate(
      "authorId",
      "name profession link createdAt updatedAt",
    );
    if (!blog) return null;
    return serializeBlog(blog) as Post;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) return { title: "Article not found | Delta Institutions" };
  return {
    title: `${post.title} | Delta Institutions`,
    description: post.description || excerpt(post.content),
    openGraph: {
      title: post.title,
      description: post.description || excerpt(post.content),
      images: post.photo ? [{ url: post.photo }] : undefined,
      type: "article",
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-ink-faint)] transition-colors hover:text-[var(--color-ink)]"
          >
            <ArrowLeft size={16} /> Back to journal
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-ink-faint)]">
            {post.tags?.map((tag) => (
              <span key={tag} className="text-[var(--color-accent)]">
                {tag}
              </span>
            ))}
            <span>{formatDate(post.createdAt)}</span>
            <span>· {readingTime(post.content)}</span>
          </div>

          <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-[var(--color-ink)] sm:text-5xl">
            {post.title}
          </h1>

          {post.description && (
            <p className="mt-5 text-xl leading-relaxed text-[var(--color-ink-soft)]">
              {post.description}
            </p>
          )}

          {/* Author */}
          <div className="mt-8 flex items-center gap-3 border-y border-[var(--color-line)] py-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-ink)] font-serif text-lg text-[var(--color-paper)]">
              {post.author?.charAt(0).toUpperCase() || "A"}
            </div>
            <div className="text-sm">
              {post.authorDetails?.link ? (
                <a
                  href={post.authorDetails.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--color-ink)] hover:text-[var(--color-accent)]"
                >
                  {post.author} <ExternalLink size={13} />
                </a>
              ) : (
                <span className="font-semibold text-[var(--color-ink)]">
                  {post.author}
                </span>
              )}
              {post.authorDetails?.profession && (
                <p className="text-[var(--color-ink-faint)]">
                  {post.authorDetails.profession}
                </p>
              )}
            </div>
          </div>

          {post.photo && (
            <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-paper-deep)]">
              <Image
                src={post.photo}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>
          )}

          <div
            className="prose-article mt-12"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="mt-16 border-t border-[var(--color-line)] pt-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-accent)] hover:underline"
            >
              <ArrowLeft size={16} /> Read more from the journal
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
