import { getImageProps } from "next/image";
import Link from "next/link";
import { siGithub, siLinkedin } from "simple-icons";
import { LINKS } from "@/data/links";
import { SOCIAL_LINKS } from "@/lib/site";
import { Icon } from "./Icon";

export const Footer = () => {
  const { props: photo } = getImageProps({
    src: "/me.jpeg",
    width: 30,
    height: 30,
    alt: "Michal Dohnal",
  });
  return (
    <footer className="row-start-3 mt-20 flex flex-col flex-wrap items-center justify-center gap-6 pb-20">
      {/* The same lockup and link size as the navbar. */}
      <div className="flex flex-row items-center gap-2">
        {/* biome-ignore lint/performance/noImgElement: props come from next/image getImageProps */}
        <img {...photo} alt={photo.alt} className="rounded-full" />
        <span className="text-sm font-bold text-white">Michal Dohnal</span>
      </div>
      <div className="flex flex-row gap-4">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-sm text-gray-400 hover:text-gray-100"
          >
            {link.label}
          </Link>
        ))}
      </div>
      <p className="w-full max-w-fit border-t border-gray-700/60 pt-4 text-center text-[13px] text-gray-400">
        © {new Date().getFullYear()} Michal Dohnal. All rights reserved.
      </p>
      <div className="flex gap-6">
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
    </footer>
  );
};
