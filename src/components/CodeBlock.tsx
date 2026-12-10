import { highlight } from "@/lib/highlight";
import { WindowFrame } from "./WindowFrame";

const FONT = "Menlo, Consolas, monospace";
const BASE = "#c5c8c6";

/**
 * A code block in a window, highlighted at build time with the colours of
 * Prism's atomDark and numbered lines. Long lines scroll sideways inside the
 * window instead of wrapping.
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

  return (
    <WindowFrame
      title={title ?? language}
      label={title ?? `${language} code`}
      copyText={code}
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
          tabSize: 4,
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
              <span
                className="linenumber"
                style={{
                  display: "inline-block",
                  minWidth: "2.25em",
                  paddingRight: "1em",
                  textAlign: "right",
                  userSelect: "none",
                  color: "#7C7C7C",
                }}
              >
                {i + 1}
              </span>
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
