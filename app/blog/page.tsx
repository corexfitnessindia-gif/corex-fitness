import Link from "next/link";
import { Footer, Header } from "@/components/site-header";

const posts = [
  ["How to build a home gym that lasts", "Equipment guide", "Launch article coming soon"],
  ["The difference commercial steel makes", "Behind the build", "Launch article coming soon"],
  ["Strength programming for beginners", "Training", "Launch article coming soon"],
];

export default function Blog() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-5 py-12 md:px-10">
        <p className="eyebrow">The CoreX journal</p>
        <h1 className="mt-3 font-display text-5xl md:text-7xl">TRAIN BETTER.</h1>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {posts.map(([title, category, status]) => (
            <article className="group rounded-2xl bg-white/5 p-6" key={title}>
              <div className="h-44 rounded-xl bg-gradient-to-br from-[#4b0007] to-[#161616]" />
              <p className="mt-5 text-[10px] uppercase tracking-wider text-red">{category}</p>
              <h2 className="mt-2 font-display text-2xl">{title}</h2>
              <p className="mt-5 text-sm text-white/60">{status}</p>
              <Link href="/support" className="mt-5 inline-block text-xs font-bold uppercase text-white/60 group-hover:text-red">
                Ask CoreX for guidance →
              </Link>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
