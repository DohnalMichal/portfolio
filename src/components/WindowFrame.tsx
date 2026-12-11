import clsx from "clsx";
import type { ReactNode } from "react";
import { CopyButton } from "./CopyButton";

/**
 * How many characters of 14 px Menlo (0.602em each) fit on one line of a
 * window as wide as the 608 px text column: 608 px less the 2 px border and
 * 2 x 20 px padding is 40.4em. Text that needs more makes the window `wide`.
 */
export const columnChars = (gutterEm = 0) =>
  Math.floor((40.4 - gutterEm) / 0.602);

/**
 * A macOS-style window for code and terminal sessions: traffic lights, a
 * centred title and a copy button in the title bar. Rendered on the server;
 * only the copy button hydrates.
 *
 * The title bar is the figure's caption. The figure is named by `label` (or
 * the title), so the copy button's text doesn't become part of its name.
 *
 * A window stays on the text column unless it is `wide` (its longest line
 * doesn't fit there): from lg those reach 4rem past the column on each side,
 * as far as the article's images.
 */
export const WindowFrame = ({
  title,
  label,
  copyText,
  wide = false,
  children,
}: {
  /** Shown centred in the title bar. */
  title?: string;
  /** The window's accessible name. Defaults to the title. */
  label?: string;
  /** What the copy button puts on the clipboard. */
  copyText: string;
  /** Its longest line is longer than the text column (see `columnChars`). */
  wide?: boolean;
  children: ReactNode;
}) => (
  <figure
    aria-label={label ?? title}
    className={clsx(
      // Right under a heading it sits as close as a paragraph would.
      "not-prose my-10 overflow-hidden rounded-xl border border-gray-700/60 bg-[#1d1f21] [h2+&]:mt-4 [h3+&]:mt-4",
      wide && "lg:-mx-16",
    )}
  >
    {/* Same side padding as the code below, so the lights line up with it. */}
    <figcaption className="grid grid-cols-[4rem_1fr_4rem] items-center border-b border-gray-700/60 bg-gray-800/80 px-4 py-2.5 sm:px-5">
      <span aria-hidden="true" className="flex gap-2">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
      </span>
      <span className="truncate text-center font-mono text-xs text-gray-400">
        {title}
      </span>
      <span className="flex justify-end">
        <CopyButton code={copyText} />
      </span>
    </figcaption>
    {/* Darker than the frame so Atom Dark's grey (#7C7C7C: comments, line
        numbers) keeps the 4.5:1 contrast it had on the old code blocks. */}
    <div className="bg-[#0e0f11]">{children}</div>
  </figure>
);
