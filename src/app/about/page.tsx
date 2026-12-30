import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { JsonLd } from "@/components/JsonLd";
import { AUTHOR_NAME, pageMetadata, SITE_URL, SOCIAL_LINKS } from "@/lib/site";
import { lower } from "@/lib/lower";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "About Michal Dohnal, a senior software engineer who builds with AI agents: how it started, and life away from the screen.",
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

export default function AboutPage() {
  return (
    <main id="main-content" className="home">
      <JsonLd data={STRUCTURED_DATA} />
      <h1>it started with a book from my father.</h1>
      <p className="intro">
        {lower(
          "It was called “Creating Websites for Complete Beginners”, and I was in elementary school. I kept coding all through my school years, the last four of them at a technical high school in Brno, where I specialized in graphics and web design.",
        )}
      </p>
      <p className="intro">
        {lower(
          "Then I studied informatics at Masaryk University: algorithms, data structures, C, C#, Java, Python and Haskell. I took a developer job on the side, and after three semesters the job won. I have been building software professionally since 2021.",
        )}
      </p>
      <p className="intro">
        {lower(
          "Now I work with AI agents: I write the brief, they write the code, and I check the result.",
        )}
      </p>
      <p className="intro">
        {lower(
          "I used to row at national level. These days I lift weights, ride a Kawasaki Ninja 650 and take my coffee seriously.",
        )}
      </p>
      <Contact />
    </main>
  );
}
