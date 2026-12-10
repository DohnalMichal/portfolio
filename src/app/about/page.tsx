import Image from "next/image";
import Link from "next/link";
import { siGithub, siLinkedin } from "simple-icons";
import { Icon } from "@/components/Icon";
import { Timeline } from "@/components/Timeline";
import { TypewriterRotating } from "@/components/TypeWriterEffect";
import { TIMELINE_DATA } from "@/data/timeline";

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
  return (
    <main className="min-h-screen antialiased">
      <div className="relative mx-auto flex max-w-5xl flex-col justify-between space-y-10 px-8 md:mt-20 md:flex-row md:space-x-10 md:space-y-0">
        <div className="flex flex-col text-sm leading-loose tracking-wide text-gray-300 md:text-base">
          <TypewriterRotating
            stableWords={STABLE_WORDS}
            typeSpeed={40}
            asElement="h1"
            className="mt-10 max-w-2xl md:min-h-24"
          />
          <p className="mt-4 max-w-2xl md:mt-20">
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
          <p className="mt-8 max-w-2xl">
            I learned the basics of programming and technology at the Secondary
            Technical School Purkyňova. In my later years there, I specialized
            in Graphics and Web Design. After graduating, I studied Informatics
            at <strong>Masaryk University</strong> and completed courses in
            Python, Haskell, and C programming. During this time, I did an
            internship at <strong>IBM</strong>. There, I helped build components
            for internal dashboards and improved my programming fundamentals.
          </p>
          <p className="mt-8 max-w-2xl">
            My career started with part-time React development while I was
            still at university. Later, I moved to full-time frontend
            development. I worked in teams on projects such as online map
            editing tools, Progressive Web Apps, and insurance web forms. I
            worked for companies such as MapTiler, Direct Pojišťovna, and
            InQool. There, I focused on practical solutions and a better user
            experience.
          </p>
          <p className="mt-8 max-w-2xl">
            Outside of coding, I am a home barista. I was a national-level
            rower, then moved to amateur bodybuilding and later to
            powerlifting. I ride a Kawasaki Ninja 650, and I love to travel.
            These hobbies shape my attention to detail, perseverance, and
            creativity, both at work and in my personal life.
          </p>
        </div>

        <div className="order-first md:order-last">
          <Image
            src="/me.jpeg"
            width={200}
            height={200}
            alt="Michal Dohnal"
            className="rounded-2xl"
          />
          <div className="mt-4 flex flex-row justify-start space-x-4 md:justify-center">
            <Link
              href="https://www.linkedin.com/in/michal-dohnal/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-gray-300"
            >
              <Icon icon={siLinkedin} size={24} />
            </Link>
            <Link
              href="https://github.com/DohnalMichal"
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
