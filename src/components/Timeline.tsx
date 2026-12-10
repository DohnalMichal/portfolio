import type { ReactNode } from "react";

interface TimelineEntry {
  title: string;
  content: ReactNode;
}

/**
 * Scroll-linked timeline with zero JavaScript. The track is a CSS view
 * timeline (`--timeline`, see globals.css): the progress line grows so that
 * its tip stays on a fixed reading line, and each dot lights up as it crosses
 * that same line, so tip and dots always agree. Browsers without
 * scroll-driven animations show the completed line.
 */
export const Timeline = ({ data }: { data: TimelineEntry[] }) => (
  <div className="font-sans w-full bg-gray-900 md:px-10">
    <div className="mx-auto max-w-7xl">
      <p className="max-w-sm text-sm text-gray-300 md:text-base">
        What I&apos;ve been up to:
      </p>
    </div>

    <div className="timeline relative mx-auto max-w-7xl pb-20">
      {data.map((item) => (
        <div
          key={item.title}
          className="flex justify-start pt-10 first:pt-8 md:gap-10 md:pt-40 first:md:pt-20"
        >
          <div className="top-40 z-40 flex max-w-xs flex-col items-center self-start md:w-full md:flex-row lg:max-w-sm">
            <div
              aria-hidden="true"
              className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full bg-gray-950 md:left-3"
            >
              <div className="timeline-dot h-4 w-4 rounded-full border p-2" />
            </div>
            <h2 className="hidden text-nowrap text-xl font-bold text-gray-100 md:block md:pl-20 md:text-4xl">
              {item.title}
            </h2>
          </div>

          <div className="relative z-50 w-full pl-20 pr-4 md:pl-4">
            <h2 className="mb-4 block text-left text-2xl font-bold text-gray-100 md:hidden">
              {item.title}
            </h2>
            {item.content}
          </div>
        </div>
      ))}
      <div className="pointer-events-none absolute bottom-20 left-8 top-0 w-[2px] overflow-hidden bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-200 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] md:left-8 dark:via-neutral-700">
        <div className="timeline-progress absolute inset-x-0 top-0 h-full w-[2px] rounded-full bg-gradient-to-t from-purple-500 from-[0%] via-blue-500 via-[10%] to-transparent" />
      </div>
    </div>
  </div>
);
