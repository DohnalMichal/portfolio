import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Markdown } from "@/components/Markdown";
import { ARTICLES, getArticleBySlug } from "@/data/articles";
import { formatDate } from "@/lib/date";
import { AUTHOR_NAME, pageMetadata, SITE_URL } from "@/lib/site";

type ArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

// Every article is prerendered at build time; unknown slugs are a static 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const article = getArticleBySlug((await params).slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.description,
    path: `/blog/${article.slug}`,
    type: "article",
    publishedTime: article.date,
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;

  const article = getArticleBySlug(slug);

  if (!article) {
    return notFound();
  }

  const { date, content, images } = article;
  const url = `${SITE_URL}/blog/${slug}`;

  return (
    <main id="main-content" className="min-h-screen antialiased">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: article.title,
          description: article.description,
          datePublished: date,
          dateModified: date,
          url,
          mainEntityOfPage: url,
          image: `${url}/opengraph-image`,
          inLanguage: "en",
          author: {
            "@type": "Person",
            "@id": `${SITE_URL}/#person`,
            name: AUTHOR_NAME,
            url: `${SITE_URL}/`,
          },
        }}
      />
      <div className="mx-auto max-w-2xl px-8 py-16">
        <small className="border-l border-gray-500 pl-2 text-gray-500">
          <time dateTime={date}>{formatDate(date)}</time>
        </small>

        <article className="prose prose-invert relative mt-8 prose-headings:scroll-mt-20">
          <Markdown content={content} images={images} />
        </article>
      </div>
    </main>
  );
}
