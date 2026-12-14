import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ProjectsCards } from "@/components/ProjectsCards";
import { TypewriterRotating } from "@/components/TypeWriterEffect";
import { WorkExperience } from "@/components/WorkExperience";
import { PROJECTS } from "@/data/projects";
import { WORK_EXPERIENCE_ITEMS } from "@/data/workExperience";
import {
  AUTHOR_NAME,
  DEFAULT_DESCRIPTION,
  pageMetadata,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/lib/site";

// Search snippet = the page's own intro sentence (DEFAULT_DESCRIPTION is too
// short for a useful result snippet on the home page).
export const metadata: Metadata = pageMetadata({
  description:
    "I am Michal Dohnal, a Senior Software Engineer on the Design System team at Custom Ink. I build the React components, design tokens and tooling that product teams ship with, and I connect them to Figma and to AI coding tools.",
  path: "/",
});

const currentRole = WORK_EXPERIENCE_ITEMS[0];

const PERSON = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: AUTHOR_NAME,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/me.jpeg`,
  jobTitle: currentRole.role,
  worksFor: { "@type": "Organization", name: currentRole.company },
  knowsAbout: [
    "Design systems",
    "Design tokens",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Figma",
    "Web accessibility",
  ],
  sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.github],
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    PERSON,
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

const STABLE_WORDS = [
  { text: "I" },
  { text: "build" },
  { text: "design" },
  { text: "systems" },
  { text: "with" },
];

const ROTATING_WORDS = [
  // The first word is the heading's text for crawlers, screen readers and
  // reduced motion; the rest rotate after it.
  { text: "AI.", className: "text-blue-500" },
  { text: "React.", className: "text-blue-500" },
  { text: "TypeScript.", className: "text-blue-500" },
  { text: "Figma.", className: "text-blue-500" },
  { text: "Claude Code.", className: "text-blue-500" },
  { text: "everything.", className: "text-blue-500" },
];

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen antialiased">
      <JsonLd data={STRUCTURED_DATA} />
      <div className="mx-auto mt-10 max-w-5xl px-8 md:mt-20">
        <TypewriterRotating
          className="text-gray-100"
          stableWords={STABLE_WORDS}
          rotatingWords={ROTATING_WORDS}
          typeSpeed={40}
          deleteSpeed={50}
          delayBetweenWords={2000}
          asElement="h1"
        />

        <p className="mt-6 max-w-[38rem] text-base leading-7 text-gray-300 md:text-lg md:leading-8">
          I am Michal Dohnal, a Senior Software Engineer on the Design System
          team at Custom Ink. I build the React components, design tokens and
          tooling that product teams ship with, and I connect them to Figma and
          to AI coding tools. Before that I built online map-editing tools,
          Progressive Web Apps and insurance forms with React, Next.js and
          TypeScript.
        </p>
      </div>
      <div className="mx-auto mt-16 max-w-5xl px-8 md:mt-24">
        <h2 className="text-2xl font-bold tracking-tight text-gray-100 md:text-3xl">
          Work experience
        </h2>
        <WorkExperience items={WORK_EXPERIENCE_ITEMS} />
      </div>

      <div className="mx-auto mt-16 max-w-5xl px-8 md:mt-24">
        <h2
          id="projects"
          className="scroll-mt-8 text-2xl font-bold tracking-tight text-gray-100 md:text-3xl"
        >
          Projects
        </h2>
        <ProjectsCards items={PROJECTS} />
      </div>
    </main>
  );
}
