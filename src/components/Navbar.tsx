import Link from "next/link";
import { LINKS } from "@/data/links";
import { ActionButton } from "./ActionButton";
import { HomeLink } from "./HomeLink";
import { MobileMenu } from "./MobileMenu";

export const Navbar = () => {
  return (
    <div className="relative z-[100] mx-auto flex max-w-5xl flex-row items-center justify-between px-8 py-8 sm:justify-between">
      {/* Desktop nav */}
      <nav
        aria-label="Main navigation"
        className="hidden flex-row items-center space-x-8 rounded-2xl border border-gray-700/60 bg-gray-800 px-4 py-2 md:flex"
      >
        <HomeLink />
        {LINKS.map((link) => (
          <Link
            className="group relative block p-2 text-sm text-white"
            key={link.href}
            href={link.href}
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 block h-full w-full rounded-xl bg-gray-700 opacity-0 transition-opacity delay-200 duration-150 group-hover:opacity-100 group-hover:delay-0"
            />
            <div className="relative z-20 text-white">{link.label}</div>
          </Link>
        ))}
      </nav>

      <ActionButton
        className="hidden h-[54px] md:flex"
        href="/Michal-Dohnal-CV.pdf"
        download="Michal-Dohnal-CV.pdf"
      >
        Download CV
      </ActionButton>

      {/* Mobile header row */}
      <div className="flex w-full justify-between md:hidden">
        <HomeLink />
        <MobileMenu
          cvButton={
            <ActionButton
              className="mt-10 h-[54px] md:hidden"
              href="/Michal-Dohnal-CV.pdf"
              download="Michal-Dohnal-CV.pdf"
            >
              Download CV
            </ActionButton>
          }
        />
      </div>
    </div>
  );
};
