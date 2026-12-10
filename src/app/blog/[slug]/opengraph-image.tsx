import { ARTICLES, getArticleBySlug } from "@/data/articles";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Article by Michal Dohnal";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const article = getArticleBySlug((await params).slug);
  return renderOgImage({ eyebrow: "Blog", title: article?.title ?? "Blog" });
}
