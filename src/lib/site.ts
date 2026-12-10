import type { Metadata } from "next";

export const SITE_URL = "https://www.michaldohnal.dev";
export const SITE_NAME = "Michal Dohnal's Portfolio";
export const AUTHOR_NAME = "Michal Dohnal";
export const DEFAULT_DESCRIPTION = "My projects, skills, and work experience.";
export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/michal-dohnal/",
  github: "https://github.com/DohnalMichal",
};

type PageMetadataInput = {
  /** Page title without the site suffix; omit for the home page. */
  title?: string;
  description: string;
  /** Absolute path of the page, e.g. "/about". */
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
};

/**
 * Builds the full per-route metadata. `openGraph` and `twitter` are replaced
 * (not merged) by child segments in Next.js, so every route spells them out.
 * Images come from each route's opengraph-image / twitter-image file.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
}: PageMetadataInput): Metadata {
  const fullTitle = title ? `${title} | ${AUTHOR_NAME}` : AUTHOR_NAME;
  return {
    title: title ?? { absolute: AUTHOR_NAME },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title: fullTitle,
      description,
      siteName: SITE_NAME,
      locale: "en_US",
      ...(type === "article" && publishedTime
        ? { publishedTime, authors: [SITE_URL] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
