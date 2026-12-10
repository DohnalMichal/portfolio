import { readFileSync } from "node:fs";
import path from "node:path";
import type { ArticleImages } from "@/components/Markdown";
import { IMAGES as FLAT_IN_3D_IMAGES } from "@/content/blog/building-a-3d-twin-of-my-flat-with-ai/images";

export type Article = {
  id: number;
  slug: string;
  date: string;
  title: string;
  description: string;
};

const FLAT_IN_3D = "building-a-3d-twin-of-my-flat-with-ai";

// TODO: Move to Strapi
export const ARTICLES: Article[] = [
  {
    id: 1,
    date: "2024-04-10T00:00:00Z",
    title: "Operator Precedence of Nullish Coalescing and Ternary Operators",
    slug: "operator-precedence-nullish-coalescing-ternary",
    description:
      "How operator precedence changes the result when you combine nullish coalescing and ternary operators in JavaScript.",
  },
  {
    id: 2,
    date: "2024-07-15T00:00:00Z",
    title: "Preventing Text Overflow in Flex Layouts with Unknown Width",
    slug: "preventing-text-overflow-flex-layouts",
    description:
      "A quick fix for text overflow when flex items have unknown or dynamic widths.",
  },
  {
    id: 3,
    date: "2026-12-10T00:00:00Z",
    title: "Building a 3D Twin of My Flat with an AI Agent",
    slug: FLAT_IN_3D,
    description:
      "How I planned, prompted and steered Claude Code to build a low-poly 3D model of my flat that follows the real sun and switches my real lamps: the brief, the workflow, the mistakes and the numbers.",
  },
];

/**
 * Every article is a Markdown file, `src/content/blog/<slug>/index.md`, read
 * when its page is prerendered at build time. An article with screenshots
 * keeps them beside its file and lists them here.
 */
const ARTICLE_IMAGES: Record<string, ArticleImages> = {
  [FLAT_IN_3D]: FLAT_IN_3D_IMAGES,
};

function readArticleFile(slug: string): string {
  return readFileSync(
    path.join(process.cwd(), "src/content/blog", slug, "index.md"),
    "utf8",
  );
}

export function getArticleBySlug(slug: string) {
  const metadata = ARTICLES.find((article) => article.slug === slug);
  if (!metadata) return null;

  return {
    ...metadata,
    content: readArticleFile(slug),
    images: ARTICLE_IMAGES[slug] ?? {},
  };
}
