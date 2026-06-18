import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomeFeed from "@/components/HomeFeed";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <section className="mx-auto w-full max-w-6xl px-5 pb-14 pt-16 sm:px-8 sm:pt-24">
        <p className="text-xs font-medium uppercase tracking-[0.32em] text-[var(--color-accent)]">
          The Journal
        </p>
        <h1 className="mt-4 max-w-3xl font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-[var(--color-ink)] sm:text-6xl">
          Ideas worth the read.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-ink-soft)]">
          Essays, research and field notes from Delta Institutions — on markets,
          learning, and the craft of building things that last.
        </p>
      </section>

      <main className="flex-1">
        <HomeFeed />
      </main>

      <Footer />
    </div>
  );
}
