import { highlight } from "@/lib/highlight";
import { columnChars, WindowFrame } from "./WindowFrame";

const FONT = "Menlo, Consolas, monospace";
const BASE = "#c5c8c6";
const TAB_SIZE = 4;
/** A snippet this short reads better without line numbers. */
const MIN_NUMBERED_LINES = 3;
/** The line-number column from sm: 2.25em wide plus 1em before the code. */
const GUTTER_EM = 3.25;

/** Characters in the longest line, a tab counting as `TAB_SIZE`. */
const longestLine = (code: string) =>
  Math.max(
    ...code
      .split("\n")
      .map((line) => line.replaceAll("\t", " ".repeat(TAB_SIZE)).length),
  );

/**
 * A code block in a window, highlighted at build time with the colours of
 * Prism's atomDark and numbered lines (from three lines up). Long lines scroll
 * sideways inside the window instead of wrapping; a block whose longest line
 * doesn't fit the text column gets a wide window.
 */
export const CodeBlock = async ({
  language,
  code,
  title,
}: {
  language: string;
  code: string;
  /** From the fence's meta, e.g. ```tsx title="example.tsx". */
  title?: string;
}) => {
  const lines = await highlight(code, language);
  const numbered = lines.length >= MIN_NUMBERED_LINES;

  return (
    <WindowFrame
      title={title ?? language}
      label={title ?? `${language} code`}
      copyText={code}
      wide={longestLine(code) > columnChars(numbered ? GUTTER_EM : 0)}
    >
      <pre
        className="overflow-x-auto p-4 sm:p-5"
        style={{
          color: BASE,
          textShadow: "0 1px rgba(0, 0, 0, 0.3)",
          fontFamily: FONT,
          fontSize: "0.875rem",
          lineHeight: 1.5,
          direction: "ltr",
          textAlign: "left",
          whiteSpace: "pre",
          wordSpacing: "normal",
          wordBreak: "normal",
          tabSize: TAB_SIZE,
          hyphens: "none",
        }}
      >
        <code style={{ whiteSpace: "pre", fontFamily: FONT }}>
          {lines.map((line, i) => (
            <span
              // biome-ignore lint/suspicious/noArrayIndexKey: lines are positional
              key={i}
              style={{ display: "block", width: "100%" }}
            >
              {numbered && (
                // Narrower on phones, where every character of code counts.
                <span
                  className="linenumber inline-block min-w-[1.5em] select-none pr-[0.75em] text-right sm:min-w-[2.25em] sm:pr-[1em]"
                  style={{ color: "#7C7C7C" }}
                >
                  {i + 1}
                </span>
              )}
              {line.map((token, j) => (
                <span
                  // biome-ignore lint/suspicious/noArrayIndexKey: tokens are positional
                  key={j}
                  style={
                    token.color && token.color.toLowerCase() !== BASE
                      ? { color: token.color }
                      : undefined
                  }
                >
                  {token.content}
                </span>
              ))}
              {i < lines.length - 1 && <span>{"\n"}</span>}
            </span>
          ))}
        </code>
      </pre>
    </WindowFrame>
  );
};
