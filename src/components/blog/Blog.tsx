import Link from "next/link";
import { articles } from "@/data/blog";
import ScrollReveal from "@/components/ui/ScrollReveal";
export default function Blog() {
  return (
    <section id="blog" className="px-6 py-32">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <ScrollReveal>
          <div className="mb-16 max-w-2xl">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
              Research & Insights
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
              Research & <span className="text-cyan-400">Tech Blog.</span>
            </h2>

            <p className="mt-6 max-w-md leading-7 text-gray-400">
              Research, technical explorations, and knowledge sharing across
              cybersecurity, digital forensics, and software engineering.
            </p>
          </div>

          {/* Articles */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, index) => (
              <ScrollReveal key={article.number} delay={index * 0.12}>
                <Link
                  href={`/blog/${article.slug}`}
                  key={article.number}
                  className="group flex h-full min-h-[320px] flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-white/[0.04] hover:shadow-[0_0_30px_rgba(34,211,238,0.08)] active:translate-y-0 active:border-cyan-400/60 active:bg-cyan-400/[0.06]"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <span className="text-sm tracking-widest text-cyan-400">
                      / {article.number}
                    </span>

                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">
                      {article.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold text-white transition-colors group-hover:text-cyan-400 group-active:text-cyan-400">
                    {article.title.en}
                  </h3>

                  <p className="mt-4 line-clamp-3 min-h-[84px] text-sm leading-7 text-gray-400">
                    {article.description.en}
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="text-xs text-gray-500">
                      {article.date}
                    </span>

                    <span className="text-xs text-cyan-400">
                      {article.readTime}
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
