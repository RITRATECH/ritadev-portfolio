import { Suspense } from "react";
import { notFound } from "next/navigation";
import ArticleReader from "@/components/blog/ArticleReader";
import { articles } from "@/data/blog";

type BlogPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

async function BlogArticleContent({ params }: BlogPageProps) {
  const { slug } = await params;

  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return <ArticleReader article={article} />;
}

export default function BlogArticlePage({ params }: BlogPageProps) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#050505] text-cyan-400">
          Loading article...
        </main>
      }
    >
      <BlogArticleContent params={params} />
    </Suspense>
  );
}
