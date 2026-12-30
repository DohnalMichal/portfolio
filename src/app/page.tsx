import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { Entries } from "@/components/Entries";
import { JsonLd } from "@/components/JsonLd";
import { PROJECTS, WORK } from "@/data/home";
import {
  AUTHOR_NAME,
  DEFAULT_DESCRIPTION,
  HEADLINE,
  pageMetadata,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/lib/site";
import { lower } from "@/lib/lower";

export const metadata: Metadata = pageMetadata({
  description: DEFAULT_DESCRIPTION,
  path: "/",
});

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: AUTHOR_NAME,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/me.jpeg`,
      jobTitle: "Senior Software Engineer",
      worksFor: { "@type": "Organization", name: "Custom Ink" },
      knowsAbout: [
        "AI agents",
        "Model Context Protocol",
        "Claude Code",
        "Design systems",
        "TypeScript",
        "React",
        "Next.js",
      ],
      sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.github],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function Home() {
  return (
    <main id="main-content" className="home">
      <JsonLd data={STRUCTURED_DATA} />
      <h1>{lower(HEADLINE).replace("AI agents", "AI\u00a0agents")}</h1>
      <p className="intro">
        {lower(
          "I am a senior software engineer at Custom Ink. I orchestrate multi-agent workflows end to end: context engineering, parallel subagents and human-in-the-loop review, from first brief to production.",
        )}
      </p>
      <Entries title="Work" items={WORK} />
      <Entries title="Projects" items={PROJECTS} />
      <Contact />
    </main>
  );
}
