import type { Metadata } from "next";
import { getImageProps } from "next/image";
import Link from "next/link";
import { siGithub, siLinkedin } from "simple-icons";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Timeline } from "@/components/Timeline";
import { TypewriterRotating } from "@/components/TypeWriterEffect";
import { TIMELINE_DATA } from "@/data/timeline";
import { AUTHOR_NAME, pageMetadata, SITE_URL, SOCIAL_LINKS } from "@/lib/site";

const DESCRIPTION =
  "About Michal Dohnal, a Senior Software Engineer who builds Custom Ink’s design system: how I started programming, my education, my career so far, and life outside code.";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: DESCRIPTION,
  path: "/about",
});

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/about`,
  name: `About ${AUTHOR_NAME}`,
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: AUTHOR_NAME,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/me.jpeg`,
    sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.github],
  },
};

const STABLE_WORDS = [
  { text: "Hi!" },
  { text: "I" },
  { text: "am" },
  { text: "Michal", className: "text-blue-500" },
  { text: "Dohnal,", className: "text-blue-500" },
  { text: "a" },
  { text: "Senior" },
  { text: "Software" },
  { text: "Engineer." },
];

export default function AboutPage() {
  // Above the fold on mobile (order-first), so it loads eagerly.
  const { props: photo } = getImageProps({
    src: "/me.jpeg",
    width: 200,
    height: 200,
    alt: "Michal Dohnal",
    loading: "eager",
    fetchPriority: "high",
  });
  return (
    <main
      id="main-content"
      data-section="about"
      className="min-h-screen antialiased"
    >
      <JsonLd data={STRUCTURED_DATA} />
      <div className="relative mx-auto flex max-w-5xl flex-col justify-between space-y-10 px-8 md:mt-20 md:flex-row md:space-x-10 md:space-y-0">
        <div className="flex flex-col text-sm leading-loose tracking-wide text-gray-300 md:text-base">
          <TypewriterRotating
            stableWords={STABLE_WORDS}
            typeSpeed={40}
            asElement="h1"
            className="mt-10 max-w-2xl text-gray-100 md:mt-0"
          />
          <p className="mt-4 max-w-2xl md:mt-8">
            I am a Senior Software Engineer on the Design System team at{" "}
            <strong>Custom Ink</strong>. I build the <strong>React</strong>{" "}
            components, design tokens and tooling that product teams ship with,
            and I connect them to <strong>Figma</strong> and to AI coding tools,
            so a design turns into the right components in code. I care most
            about work that makes a whole team faster: quick CI, safe
            dependencies, accessible components, and conventions that people and
            AI agents can both follow.
          </p>
          <p className="mt-8 max-w-2xl">
            I started programming in elementary school, when my father gave me a
            book titled <i>“Tvorba WWW stránek pro úplné začátečníky”</i>{" "}
            (Creating Websites for Complete Beginners). That book and my love
            for video games made me sure I wanted to build software. I
            specialized in Graphics and Web Design at the Secondary Technical
            School Purkyňova, studied Informatics at{" "}
            <strong>Masaryk University</strong> (Python, Haskell and C), and
            interned at <strong>IBM</strong>, building components for internal
            dashboards.
          </p>
          <p className="mt-8 max-w-2xl">
            I began with part-time React work while still at university. At{" "}
            <strong>InQool</strong> I built frontends for clients such as
            Telekom SK and Národní knihovna ČR and introduced end-to-end
            testing. At <strong>MapTiler</strong> I helped build an online map
            editor and a Progressive Web App. At{" "}
            <strong>Direct Pojišťovna</strong> I built insurance forms with
            React and Next.js, cut LCP by 55%, and kept two design systems
            running side by side through a company rebrand. I also taught
            JavaScript and React at <strong>Coders Lab</strong>.
          </p>
          <p className="mt-8 max-w-2xl">
            Outside of coding, I am a home barista. I was a national-level
            rower, then moved to amateur bodybuilding and later to powerlifting.
            I ride a Kawasaki Ninja 650, and I love to travel. These hobbies
            taught me the perseverance and attention to detail I bring to my
            work.
          </p>
        </div>

        <div className="order-first md:order-last">
          {/* biome-ignore lint/performance/noImgElement: props come from next/image getImageProps */}
          <img
            {...photo}
            alt={photo.alt}
            className="rounded-xl border border-gray-700/60"
          />
          <div className="mt-4 flex flex-row justify-start space-x-4 md:justify-center">
            <Link
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-gray-300"
            >
              <Icon icon={siLinkedin} size={24} />
            </Link>
            <Link
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-gray-300"
            >
              <Icon icon={siGithub} size={24} />
            </Link>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-5xl px-8 md:mt-20">
        <Timeline data={TIMELINE_DATA} />
      </div>
    </main>
  );
}
