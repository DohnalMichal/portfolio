import { highlight } from "@/lib/highlight";
import { CopyButton } from "./CopyButton";

const FONT = "Menlo, Consolas, monospace";
const BASE = "#c5c8c6";

/**
 * Server-rendered, build-time highlighted code block. Markup and inline
 * styles mirror what react-syntax-highlighter (Prism, atomDark, line numbers)
 * produced, so the block looks identical; only the copy button hydrates.
 */
export const CodeBlock = async ({
  language,
  code,
}: {
  language: string;
  code: string;
}) => {
  const lines = await highlight(code, language);

  return (
    <div className="relative w-full rounded-lg p-4 font-mono text-sm">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between py-2">
          <div className="ml-auto">
            <CopyButton code={code} />
          </div>
        </div>
      </div>

      <section aria-label={`${language} code`}>
        <div
          style={{
            color: BASE,
            textShadow: "0 1px rgba(0, 0, 0, 0.3)",
            fontFamily: FONT,
            direction: "ltr",
            textAlign: "left",
            whiteSpace: "pre",
            wordSpacing: "normal",
            wordBreak: "normal",
            lineHeight: 1.5,
            tabSize: 4,
            hyphens: "none",
            padding: 0,
            margin: 0,
            overflow: "auto",
            borderRadius: "0.3em",
            background: "transparent",
            fontSize: "0.875rem",
          }}
        >
          <code style={{ whiteSpace: "pre", fontFamily: FONT }}>
            {lines.map((line, i) => (
              <span
                // biome-ignore lint/suspicious/noArrayIndexKey: lines are positional
                key={i}
                style={{
                  backgroundColor: "transparent",
                  display: "block",
                  width: "100%",
                }}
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
        </div>
      </section>
    </div>
  );
};
