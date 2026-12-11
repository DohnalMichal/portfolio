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
  "About Michal Dohnal, a Frontend Developer: how I started programming, my education, my career so far, and what I do outside of coding.";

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
  { text: "Frontend" },
  { text: "Developer." },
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
        <div className="flex flex-col text-base leading-7 text-gray-300 md:text-lg md:leading-8">
          <TypewriterRotating
            stableWords={STABLE_WORDS}
            typeSpeed={40}
            asElement="h1"
            className="mt-10 max-w-2xl text-gray-100 md:mt-0"
          />
          <p className="mt-6 max-w-[38rem] md:mt-8">
            Hi, I am Michal, a Frontend Developer with a background in{" "}
            <strong>React</strong>, <strong>TypeScript</strong>, and modern web
            technologies. I started programming in elementary school, when my
            father gave me a book titled
            <i>&quot;Tvorba WWW stránek pro úplné začátečníky&quot;</i>{" "}
            (Creating Websites for Complete Beginners). The book taught me the
            basics of web development and made me even more interested in
            computers and programming. This book and my love for video games
            made me sure that I wanted to become a programmer.
          </p>
          <p className="mt-6 max-w-[38rem]">
            I learned the basics of programming and technology at the Secondary
            Technical School Purkyňova. In my later years there, I specialized
            in Graphics and Web Design. After graduating, I studied Informatics
            at <strong>Masaryk University</strong> and completed courses in
            Python, Haskell, and C programming. During this time, I did an
            internship at <strong>IBM</strong>. There, I helped build components
            for internal dashboards and improved my programming fundamentals.
          </p>
          <p className="mt-6 max-w-[38rem]">
            My career started with part-time React development while I was still
            at university. Later, I moved to full-time frontend development. I
            worked in teams on projects such as online map editing tools,
            Progressive Web Apps, and insurance web forms. I worked for
            companies such as MapTiler, Direct Pojišťovna, and InQool. There, I
            focused on practical solutions and a better user experience.
          </p>
          <p className="mt-6 max-w-[38rem]">
            Outside of coding, I am a home barista. I was a national-level
            rower, then moved to amateur bodybuilding and later to powerlifting.
            I ride a Kawasaki Ninja 650, and I love to travel. These hobbies
            shape my attention to detail, perseverance, and creativity, both at
            work and in my personal life.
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
