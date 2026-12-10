import type { ReactNode } from "react";
import { type HighlightedLine, highlight } from "@/lib/highlight";
import { CopyButton } from "./CopyButton";

type Block =
  | { kind: "command"; text: string }
  | { kind: "prompt"; lines: string[] }
  | { kind: "claude"; text: string }
  | { kind: "output"; lines: string[]; markdown: boolean };

const PROMPT = /^>(?: |$)/;
const CAT_MARKDOWN = /^cat\s+\S+\.md$/;

/**
 * Splits a ```terminal block into what the window shows:
 *
 *   $ command   a shell command
 *   > text      what was typed into the AI agent (consecutive lines form one prompt)
 *   ⏺ text      the agent's answer or action
 *   anything    output; after `$ cat <file>.md` it is highlighted as Markdown
 *               (and a `>` there is a Markdown quote, not a prompt)
 */
function parseTerminal(code: string): Block[] {
  const blocks: Block[] = [];
  let markdown = false;
  for (const line of code.split("\n")) {
    const last = blocks.at(-1);
    if (line.startsWith("$ ")) {
      const text = line.slice(2);
      markdown = CAT_MARKDOWN.test(text.trim());
      blocks.push({ kind: "command", text });
    } else if (!markdown && PROMPT.test(line)) {
      const text = line.slice(2);
      if (last?.kind === "prompt") last.lines.push(text);
      else blocks.push({ kind: "prompt", lines: [text] });
    } else if (!markdown && line.startsWith("⏺ ")) {
      blocks.push({ kind: "claude", text: line.slice(2) });
    } else if (last?.kind === "output") {
      last.lines.push(line);
    } else {
      blocks.push({ kind: "output", lines: [line], markdown });
    }
  }
  return blocks;
}

/** The copy button copies the prompt if the block has one, otherwise the output. */
function copyText(blocks: Block[]): string {
  const prompts = blocks.flatMap((b) =>
    b.kind === "prompt" ? [b.lines.join("\n")] : [],
  );
  if (prompts.length > 0) return prompts.join("\n\n");
  return blocks
    .flatMap((b) => (b.kind === "output" ? [b.lines.join("\n")] : []))
    .join("\n")
    .trim();
}

/**
 * How a line wraps in a narrow window: plain text wraps, a line behind a
 * two-character marker (`$ `, `> `, `⏺ `, `- `) wraps under its own text, and
 * a table row never wraps (the window scrolls sideways instead).
 */
const WRAP = {
  wrap: "whitespace-pre-wrap break-words",
  hang: "whitespace-pre-wrap break-words pl-[2ch] -indent-[2ch]",
  none: "whitespace-pre",
} as const;

const wrapFor = (text: string): keyof typeof WRAP =>
  text.startsWith("|") ? "none" : text.startsWith("- ") ? "hang" : "wrap";

const Line = ({
  children,
  wrap = "wrap",
}: {
  children: ReactNode;
  wrap?: keyof typeof WRAP;
}) => <span className={`block min-h-[1lh] ${WRAP[wrap]}`}>{children}</span>;

const Highlighted = ({ lines }: { lines: HighlightedLine[] }) =>
  lines.map((line, i) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: lines are positional
    <Line key={i} wrap={wrapFor(line.map((token) => token.content).join(""))}>
      {line.map((token, j) => (
        <span
          // biome-ignore lint/suspicious/noArrayIndexKey: tokens are positional
          key={j}
          style={token.color ? { color: token.color } : undefined}
        >
          {token.content}
        </span>
      ))}
    </Line>
  ));

/**
 * A terminal window for prompts and agent sessions, rendered on the server.
 * Only the copy button hydrates.
 */
export const Terminal = async ({
  code,
  title,
}: {
  code: string;
  title?: string;
}) => {
  const blocks = parseTerminal(code);
  const highlighted = await Promise.all(
    blocks.map((b) =>
      b.kind === "output" && b.markdown
        ? highlight(b.lines.join("\n"), "markdown")
        : null,
    ),
  );

  return (
    <figure
      aria-label={title ? undefined : "Terminal"}
      className="not-prose my-10 overflow-hidden rounded-xl border border-gray-700 bg-[#1d1f21] shadow-2xl shadow-black/50 lg:-mx-20"
    >
      <div className="grid grid-cols-[4rem_1fr_4rem] items-center border-b border-gray-700/80 bg-gray-800/80 px-4 py-2.5">
        <div aria-hidden="true" className="flex gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <figcaption className="truncate text-center font-mono text-xs text-gray-400">
          {title}
        </figcaption>
        <div className="flex justify-end">
          <CopyButton code={copyText(blocks)} />
        </div>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[0.8125rem] leading-6 text-gray-400 sm:p-5 sm:text-sm">
        <code>
          {blocks.map((block, i) => {
            switch (block.kind) {
              case "command":
                return (
                  // biome-ignore lint/suspicious/noArrayIndexKey: blocks are positional
                  <Line key={i} wrap="hang">
                    <span className="select-none text-[#28c840]">$ </span>
                    <span className="text-gray-100">{block.text}</span>
                  </Line>
                );
              case "prompt":
                return (
                  <span
                    // biome-ignore lint/suspicious/noArrayIndexKey: blocks are positional
                    key={i}
                    className="my-2 block rounded-lg border border-[#d97757]/50 bg-white/[0.03] px-3 py-2"
                  >
                    {block.lines.map((text, j) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: lines are positional
                      <Line key={j} wrap="hang">
                        <span
                          aria-hidden="true"
                          className="select-none text-[#d97757]"
                        >
                          {j === 0 ? "> " : "  "}
                        </span>
                        <span className="text-gray-50">{text}</span>
                      </Line>
                    ))}
                  </span>
                );
              case "claude":
                return (
                  // biome-ignore lint/suspicious/noArrayIndexKey: blocks are positional
                  <Line key={i} wrap="hang">
                    <span
                      aria-hidden="true"
                      className="select-none text-[#A8FF60]"
                    >
                      ⏺{" "}
                    </span>
                    <span className="text-gray-200">{block.text}</span>
                  </Line>
                );
              case "output": {
                const lines = highlighted[i];
                return lines ? (
                  // biome-ignore lint/suspicious/noArrayIndexKey: blocks are positional
                  <Highlighted key={i} lines={lines} />
                ) : (
                  block.lines.map((text, j) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: lines are positional
                    <Line key={`${i}-${j}`} wrap={wrapFor(text)}>
                      {text}
                    </Line>
                  ))
                );
              }
            }
          })}
        </code>
      </pre>
    </figure>
  );
};
