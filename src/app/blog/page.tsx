import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES } from "@/data/articles";
import { formatDate } from "@/lib/date";
import { pageMetadata } from "@/lib/site";
import { lower } from "@/lib/lower";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description:
    "Articles by Michal Dohnal: building a 3D twin of my flat with AI agents, and notes on JavaScript and CSS.",
  path: "/blog",
});

const NEWEST_FIRST = ARTICLES.toSorted((a, b) => b.date.localeCompare(a.date));

export default function BlogPage() {
  return (
    <main id="main-content" className="blog">
      <h1>blog</h1>
      <ul>
        {NEWEST_FIRST.map(({ slug, title, date }) => (
          <li key={slug}>
            <time dateTime={date}>{lower(formatDate(date))}</time>
            <h2>
              <Link href={`/blog/${slug}`}>{lower(title)}</Link>
            </h2>
          </li>
        ))}
      </ul>
    </main>
  );
}
