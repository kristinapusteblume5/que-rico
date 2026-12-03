import { notFound } from "next/navigation";
import { ArticleView } from "@/features/reading/article-view";
import { articles } from "@/lib/sample-data";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();
  return <ArticleView article={article} />;
}
