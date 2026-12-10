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
    "I am Michal Dohnal, a Frontend Developer. I build interactive web applications with React, Next.js, TypeScript, and Tailwind CSS.",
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
  knowsAbout: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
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
  { text: "web" },
  { text: "apps" },
  { text: "with" },
];

const ROTATING_WORDS = [
  { text: "React.", className: "text-blue-500" },
  { text: "Next.js.", className: "text-blue-500" },
  { text: "Tailwind CSS.", className: "text-blue-500" },
];

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen antialiased">
      <JsonLd data={STRUCTURED_DATA} />
      <div className="mx-auto mt-10 max-w-5xl px-8 md:mt-20">
        <TypewriterRotating
          className="min-h-12 text-gray-100 md:min-h-20 lg:min-h-24"
          stableWords={STABLE_WORDS}
          rotatingWords={ROTATING_WORDS}
          typeSpeed={40}
          deleteSpeed={50}
          delayBetweenWords={2000}
          asElement="h1"
        />

        <p className="mt-8 max-w-2xl text-sm leading-loose tracking-wide text-gray-300 md:text-base">
          I am Michal Dohnal, a Frontend Developer. I build interactive web
          applications with React, Next.js, TypeScript, and Tailwind CSS. For
          example, I optimized insurance application forms and built map-editing
          tools.
        </p>
      </div>
      <div className="mx-auto mt-10 max-w-5xl px-8 md:mt-20">
        <h2 className="font-bold text-gray-300 sm:text-lg md:text-2xl lg:text-3xl">
          Work experience
        </h2>
        <WorkExperience items={WORK_EXPERIENCE_ITEMS} />
      </div>

      <div className="mx-auto mt-10 max-w-5xl px-8 md:mt-20">
        <h2
          id="projects"
          className="font-bold text-gray-300 sm:text-lg md:text-2xl lg:text-3xl"
        >
          Projects
        </h2>
        <ProjectsCards items={PROJECTS} />
      </div>
    </main>
  );
}
