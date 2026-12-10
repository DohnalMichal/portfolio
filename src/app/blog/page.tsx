import type { Metadata } from "next";
import { ArticleLink } from "@/components/ArticleLink";
import { ARTICLES, type Article } from "@/data/articles";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description:
    "Articles about frontend development: building a 3D twin of my flat with an AI agent, JavaScript operator precedence, CSS flex layouts, and other things I learned while building for the web.",
  path: "/blog",
});

const sortByDate = (a: Article, b: Article): number => {
  return new Date(b.date).getTime() - new Date(a.date).getTime();
};

export default function BlogPage() {
  return (
    <main id="main-content" className="min-h-screen antialiased">
      <div className="relative mx-auto flex max-w-5xl flex-col justify-start px-8 md:mt-20">
        <h1 className="text-left font-bold text-gray-100 sm:text-xl md:text-4xl lg:h-24 lg:text-5xl">
          Blog
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-loose tracking-wide text-gray-400 md:text-base">
          All my thoughts in one place.
        </p>
        <div className="mx-auto mt-20">
          <div className="flex max-w-3xl flex-col space-y-16">
            {ARTICLES.toSorted(sortByDate).map((article) => (
              <ArticleLink
                key={article.id}
                href={`/blog/${article.slug}`}
                date={article.date}
                title={article.title}
                description={article.description}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
