import type { ReactNode } from "react";
import { CopyButton } from "./CopyButton";

/**
 * A macOS-style window for code and terminal sessions: traffic lights, a
 * centred title and a copy button in the title bar. Rendered on the server;
 * only the copy button hydrates.
 *
 * The title bar is the figure's caption. The figure is named by `label` (or
 * the title), so the copy button's text doesn't become part of its name.
 */
export const WindowFrame = ({
  title,
  label,
  copyText,
  children,
}: {
  /** Shown centred in the title bar. */
  title?: string;
  /** The window's accessible name. Defaults to the title. */
  label?: string;
  /** What the copy button puts on the clipboard. */
  copyText: string;
  children: ReactNode;
}) => (
  <figure
    aria-label={label ?? title}
    className="not-prose my-10 overflow-hidden rounded-xl border border-gray-700 bg-[#1d1f21] shadow-2xl shadow-black/50 lg:-mx-20"
  >
    <figcaption className="grid grid-cols-[4rem_1fr_4rem] items-center border-b border-gray-700/80 bg-gray-800/80 px-4 py-2.5">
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
