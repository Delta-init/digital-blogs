"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, UserPlus } from "lucide-react";
import { AuthorProfile, Post } from "@/types";
import Editor from "@/components/Editor";
import ImageUpload from "@/components/ImageUpload";
import { stripHtml } from "@/lib/format";

type Props = { mode: "create" | "edit"; post?: Post };

export default function BlogForm({ mode, post }: Props) {
  const router = useRouter();

  const [title, setTitle] = useState(post?.title ?? "");
  const [description, setDescription] = useState(post?.description ?? "");
  const [content, setContent] = useState(post?.content ?? "");
  const [photo, setPhoto] = useState(post?.photo ?? "");
  const [tags, setTags] = useState(post?.tags?.join(", ") ?? "");
  const [authorId, setAuthorId] = useState(post?.authorId ?? "");

  const [authors, setAuthors] = useState<AuthorProfile[]>([]);
  const [newAuthor, setNewAuthor] = useState({
    name: "",
    profession: "",
    link: "",
  });
  const [showAuthorForm, setShowAuthorForm] = useState(false);
  const [creatingAuthor, setCreatingAuthor] = useState(false);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadAuthors = () =>
    fetch("/api/users")
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => setAuthors(Array.isArray(data) ? data : []))
      .catch(() => {});

  useEffect(() => {
    loadAuthors();
  }, []);

  const handleCreateAuthor = async () => {
    if (!newAuthor.name || !newAuthor.profession || !newAuthor.link) {
      setError("Author needs a name, profession and link.");
      return;
    }
    setError("");
    setCreatingAuthor(true);
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAuthor),
      });
      if (!res.ok) throw new Error();
      const created = await res.json();
      await loadAuthors();
      setAuthorId(created._id);
      setNewAuthor({ name: "", profession: "", link: "" });
      setShowAuthorForm(false);
    } catch {
      setError("Unable to create author.");
    } finally {
      setCreatingAuthor(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim() || !stripHtml(content).trim() || !photo) {
      setError("Title, content and a cover image are required.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSaving(true);

    const payload: Partial<Post> = {
      title: title.trim(),
      description:
        description.trim() ||
        stripHtml(content).substring(0, 150) + "…",
      content,
      photo,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      author: "Admin",
      authorId: authorId || null,
    };

    try {
      const url =
        mode === "edit" && post ? `/api/blogs/${post._id}` : "/api/blogs";
      const res = await fetch(url, {
        method: mode === "edit" ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        if (res.status === 401) {
          router.push("/admin/login");
          return;
        }
        throw new Error();
      }
      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Could not save. Please try again.");
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      {error && (
        <div className="rounded-xl border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/5 px-4 py-3 text-sm text-[var(--color-accent)]">
          {error}
        </div>
      )}

      <Field label="Title">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="An unmissable headline"
          className="w-full bg-transparent font-serif text-3xl font-semibold tracking-tight text-[var(--color-ink)] outline-none placeholder:text-[var(--color-ink-faint)]"
        />
      </Field>

      <Field label="Cover image">
        <ImageUpload value={photo} onChange={setPhoto} />
      </Field>

      <Field label="Description" hint="Optional — auto-generated from content if left blank.">
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          placeholder="A short summary shown on cards and previews."
          className="w-full resize-none rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-3 text-[15px] text-[var(--color-ink)] outline-none transition-colors placeholder:text-[var(--color-ink-faint)] focus:border-[var(--color-ink)]"
        />
      </Field>

      <Field label="Content">
        <Editor value={content} onChange={setContent} />
      </Field>

      <Field label="Tags" hint="Comma separated, e.g. Markets, Research, Strategy">
        <input
          type="text"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="Markets, Research"
          className="w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-3 text-[15px] text-[var(--color-ink)] outline-none transition-colors placeholder:text-[var(--color-ink-faint)] focus:border-[var(--color-ink)]"
        />
      </Field>

      <Field label="Author">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={authorId ?? ""}
            onChange={(e) => setAuthorId(e.target.value)}
            className="rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-3 text-[15px] text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-ink)]"
          >
            <option value="">Admin (default)</option>
            {authors.map((a) => (
              <option key={a._id} value={a._id}>
                {a.name} — {a.profession}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setShowAuthorForm((s) => !s)}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-line)] px-4 py-3 text-sm font-medium text-[var(--color-ink-soft)] transition-colors hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
          >
            <UserPlus size={16} /> New author
          </button>
        </div>

        {showAuthorForm && (
          <div className="mt-4 grid gap-3 rounded-xl border border-[var(--color-line)] bg-[var(--color-paper-deep)]/40 p-4 sm:grid-cols-3">
            <input
              type="text"
              value={newAuthor.name}
              onChange={(e) =>
                setNewAuthor({ ...newAuthor, name: e.target.value })
              }
              placeholder="Name"
              className="rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] px-3 py-2.5 text-sm text-[var(--color-ink)] outline-none focus:border-[var(--color-ink)]"
            />
            <input
              type="text"
              value={newAuthor.profession}
              onChange={(e) =>
                setNewAuthor({ ...newAuthor, profession: e.target.value })
              }
              placeholder="Profession"
              className="rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] px-3 py-2.5 text-sm text-[var(--color-ink)] outline-none focus:border-[var(--color-ink)]"
            />
            <input
              type="text"
              value={newAuthor.link}
              onChange={(e) =>
                setNewAuthor({ ...newAuthor, link: e.target.value })
              }
              placeholder="Profile link (https://…)"
              className="rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] px-3 py-2.5 text-sm text-[var(--color-ink)] outline-none focus:border-[var(--color-ink)]"
            />
            <div className="sm:col-span-3">
              <button
                type="button"
                onClick={handleCreateAuthor}
                disabled={creatingAuthor}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-[var(--color-paper)] disabled:opacity-60"
              >
                {creatingAuthor ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Plus size={15} />
                )}
                Add author
              </button>
            </div>
          </div>
        )}
      </Field>

      <div className="flex items-center gap-4 border-t border-[var(--color-line)] pt-8">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-7 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60"
        >
          {saving && <Loader2 size={16} className="animate-spin" />}
          {mode === "edit" ? "Save changes" : "Publish article"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="text-sm font-medium text-[var(--color-ink-faint)] transition-colors hover:text-[var(--color-ink)]"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <label className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-ink-faint)]">
          {label}
        </label>
        {hint && (
          <span className="text-xs text-[var(--color-ink-faint)]">{hint}</span>
        )}
      </div>
      {children}
    </div>
  );
}
