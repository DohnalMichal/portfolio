import Link from "next/link";
import type { ReactNode } from "react";
import { type SimpleIcon, siGithub } from "simple-icons/icons";
import { cn } from "@/utils/cn";
import { HoverHighlight } from "./HoverHighlight";
import { Icon } from "./Icon";

type Item = {
  title: string;
  description: string;
  /** Path of a blog article about the project, e.g. "/blog/my-article". */
  article?: string;
  link?: string;
  github?: string;
  icons: SimpleIcon[];
};

type Props = {
  items: Item[];
  className?: string;
  /** Heading level for card titles, so the page outline never skips a level. */
  headingLevel?: "h2" | "h3";
};

export const ProjectsCards = ({
  items,
  className,
  headingLevel: Heading = "h3",
}: Props) => (
  <div
    className={cn(
      // Two by two, the cards on the page's edge lines: each item's p-2
      // (the hover highlight's margin) reaches past them.
      "relative -mx-2 mt-6 grid grid-cols-1 md:grid-cols-2",
      className,
    )}
  >
    {items.map((item) => (
      <div
        key={item.title}
        role="none"
        data-hover-item
        className="group relative block h-full w-full p-2"
      >
        <Card>
          <div className="flex h-full flex-col justify-between">
            <div>
              <Heading className="text-xl font-semibold text-gray-100">
                {item.title}
              </Heading>

              <p className="mt-3 text-base leading-7 text-gray-400">
                {item.description}
              </p>
              <div className="mt-4 flex flex-row gap-2">
                {item.icons.map((tech) => (
                  <Icon
                    key={tech.title}
                    icon={tech}
                    size={16}
                    className="text-gray-400"
                  />
                ))}
              </div>
            </div>
            {/* The first link sits 2 rem under the icons, the rest 0.5 rem apart. */}
            <div className="flex flex-col gap-2 pt-8">
              {item.article && (
                <Link
                  href={item.article}
                  aria-label={`${item.title} — read the article`}
                  className="group flex max-w-fit flex-row items-center gap-2 text-sm text-gray-400 hover:text-gray-100"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" />
                    <path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" />
                  </svg>
                  <span aria-hidden="true">Read the article</span>
                </Link>
              )}
              {item.link && (
                <Link
                  href={item.link}
                  aria-label={`${item.title} — view live (opens in new tab)`}
                  className="group flex max-w-fit flex-row items-center gap-2 text-sm text-gray-400 hover:text-gray-100"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                  <span aria-hidden="true">View live</span>
                </Link>
              )}
              {item.github && (
                <Link
                  href={item.github}
                  aria-label={`${item.title} — view source on GitHub (opens in new tab)`}
                  className="group flex max-w-fit flex-row items-center gap-2 text-sm text-gray-400 hover:text-gray-100"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon icon={siGithub} size={16} decorative />
                  <span aria-hidden="true">View source</span>
                </Link>
              )}
            </div>
          </div>
        </Card>
      </div>
    ))}
    <HoverHighlight className="rounded-3xl bg-gray-700/[0.8]" />
  </div>
);

export const Card = ({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) => {
  return (
    <div
      className={cn(
        "relative z-20 h-full w-full overflow-hidden rounded-2xl border border-gray-700/60 bg-gray-800 p-6 sm:p-8",
        className,
      )}
    >
      <div className="relative z-50 h-full">
        <div className="h-full">{children}</div>
      </div>
    </div>
  );
};
