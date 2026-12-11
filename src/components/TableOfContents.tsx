"use client";

import clsx from "clsx";
import { useEffect, useRef, useState } from "react";

export type TocHeading = { id: string; text: string; depth: 2 | 3 };

/** A heading this close to the top of the window (in px) is the current one. */
const READ_LINE = 120;

/** The id of the section being read: the last heading above the read line. */
function useCurrentHeading(headings: TocHeading[]) {
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((element) => element !== null);
    let frame = 0;

    const update = () => {
      frame = 0;
      const root = document.documentElement;
      // At the very bottom the last sections can't reach the read line.
      if (window.innerHeight + window.scrollY >= root.scrollHeight - 2) {
        setCurrent(elements.at(-1)?.id);
        return;
      }
      let id: string | undefined;
      for (const element of elements) {
        if (element.getBoundingClientRect().top > READ_LINE) break;
        id = element.id;
      }
      setCurrent(id);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [headings]);

  return current;
}

const Links = ({
  headings,
  current,
  onNavigate,
}: {
  headings: TocHeading[];
  current?: string;
  onNavigate?: () => void;
}) => (
  <ol className="border-l border-gray-700">
    {headings.map((heading) => (
      <li key={heading.id}>
        <a
          href={`#${heading.id}`}
          aria-current={heading.id === current ? "location" : undefined}
          onClick={onNavigate}
          className={clsx(
            // 40 px rows in the bar's menu (touch); 32 px in the sidebar.
            "-ml-px block border-l border-transparent py-1.5 pr-2 text-gray-400 transition-colors hover:text-gray-100 aria-[current=location]:border-blue-400 aria-[current=location]:text-gray-100 max-lg:py-2.5",
            heading.depth === 3 ? "pl-7" : "pl-4",
          )}
        >
          {heading.text}
        </a>
      </li>
    ))}
  </ol>
);

/**
 * The article's sections. The links are plain anchors, so they work before
 * (and without) JavaScript; the script only marks the section being read.
 *
 * From lg: a sticky sidebar beside the article, ending on the navbar's right
 * line. Narrower screens: a sticky bar that names the current section and
 * opens the list.
 */
export const TableOfContents = ({ headings }: { headings: TocHeading[] }) => {
  const current = useCurrentHeading(headings);
  const menu = useRef<HTMLDetailsElement>(null);
  const currentText = headings.find((h) => h.id === current)?.text;

  return (
    <nav
      aria-label="On this page"
      className="not-prose sticky top-3 z-20 my-8 text-sm lg:absolute lg:inset-y-0 lg:left-full lg:my-0 lg:ml-24 lg:w-48"
    >
      <details
        ref={menu}
        className="group relative rounded-2xl border border-gray-700/60 bg-gray-800 shadow-lg shadow-black/30 lg:hidden"
      >
        <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
          {/* On a phone the current section needs the room: the label stays
              for screen readers. */}
          <span
            className={clsx(
              "shrink-0 text-[13px] font-medium text-gray-400",
              currentText && "max-sm:sr-only",
            )}
          >
            On this page
          </span>
          <span className="truncate text-gray-100">{currentText}</span>
          <svg
            aria-hidden="true"
            className="ml-auto h-4 w-4 shrink-0 text-gray-400 transition-transform group-open:rotate-180 motion-reduce:transition-none"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 9l6 6l6 -6" />
          </svg>
        </summary>
        <div className="absolute inset-x-0 top-full mt-2 max-h-[60vh] overflow-y-auto rounded-2xl border border-gray-700/60 bg-gray-800 p-4 shadow-lg shadow-black/30">
          <Links
            headings={headings}
            current={current}
            onNavigate={() => menu.current?.removeAttribute("open")}
          />
        </div>
      </details>

      <div className="sticky top-8 hidden max-h-[calc(100vh-4rem)] overflow-y-auto lg:block">
        <p className="mb-3 text-[13px] font-medium text-gray-400">
          On this page
        </p>
        <Links headings={headings} current={current} />
      </div>
    </nav>
  );
};
