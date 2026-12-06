"use client";

import Link from "next/link";
import { useState } from "react";
import type { BlogArticle } from "@/data/blog";

type ArticleReaderProps = {
  article: BlogArticle;
};

export default function ArticleReader({ article }: ArticleReaderProps) {
  const [language, setLanguage] = useState<"en" | "id">("en");

  const content = article.content[language];

  return (
    <main className="min-h-screen bg-[#050505] px-6 py-20 text-white">
      <div className="mx-auto max-w-4xl">
        {/* Back Navigation */}
        <Link
          href="/#blog"
          className="inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-cyan-400"
        >
          <span className="transition-transform duration-300 group-hover:-translate-x-1">
            ←
          </span>
          Back to Blog
        </Link>

        {/* Article Header */}
        <header className="mt-16 border-b border-white/10 pb-10">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
            {article.category}
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            {article.title[language]}
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-8 text-gray-400">
            {article.description[language]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-xs text-gray-500">
            <span>{article.date}</span>
            <span>•</span>
            <span>{article.readTime}</span>
          </div>
        </header>

        {/* Language Selector */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 py-6">
          <p className="text-sm text-gray-400">Article Language</p>

          <div className="flex gap-2">
            <button
              onClick={() => setLanguage("en")}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${
                language === "en"
                  ? "border-cyan-400 bg-cyan-400/10 text-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.10)]"
                  : "border-white/10 text-gray-400 hover:border-cyan-400/50 hover:bg-cyan-400/[0.05] hover:text-cyan-400"
              }`}
            >
              English
            </button>

            <button
              onClick={() => setLanguage("id")}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${
                language === "id"
                  ? "border-cyan-400 bg-cyan-400/10 text-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.10)]"
                  : "border-white/10 text-gray-400 hover:border-cyan-400/50 hover:bg-cyan-400/[0.05] hover:text-cyan-400"
              }`}
            >
              Indonesia
            </button>
          </div>
        </div>

        {/* Article Content */}
        <article className="py-12">
          <p className="mb-12 text-lg leading-9 text-gray-300">
            {content.introduction}
          </p>

          <div className="space-y-12">
            {content.sections.map((section, index) => (
              <section key={index}>
                <h2 className="mb-5 text-2xl font-semibold text-white md:text-3xl">
                  {section.heading}
                </h2>

                <div className="space-y-5">
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      key={paragraphIndex}
                      className="text-base leading-8 text-gray-400"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Conclusion */}
          <div className="mt-16 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.03] p-7">
            <h2 className="mb-4 text-xl font-semibold text-cyan-400">
              {language === "en" ? "Conclusion" : "Kesimpulan"}
            </h2>

            <p className="text-sm leading-8 text-gray-300">
              {content.conclusion}
            </p>
          </div>
        </article>

        {/* Footer Navigation */}
        <div className="border-t border-white/10 pt-8">
          <Link
            href="/#blog"
            className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-all duration-300 hover:translate-x-1 hover:text-cyan-400"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            Explore More Articles
          </Link>
        </div>
      </div>
    </main>
  );
}
