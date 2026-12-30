import type { Metadata } from "next";
import { lower } from "./lower";

export const SITE_URL = "https://www.michaldohnal.dev";
export const SITE_NAME = "Michal Dohnal's Portfolio";
export const AUTHOR_NAME = "Michal Dohnal";
/** The home page's title: the name, then the role recruiters search for. */
export const HOME_TITLE = `${AUTHOR_NAME} – Software Engineer Building with AI`;
export const HEADLINE =
  "I build software with AI agents, and tools that make them better at it.";
export const DEFAULT_DESCRIPTION =
  "Michal Dohnal is a senior software engineer who builds software with AI agents, and tools that make them better at it. Projects, work and writing.";
export const EMAIL = "hello@michaldohnal.dev";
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
  const fullTitle = lower(title ? `${title} | ${AUTHOR_NAME}` : HOME_TITLE);
  return {
    title: title ? lower(title) : { absolute: fullTitle },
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
