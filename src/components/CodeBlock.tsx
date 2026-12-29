/**
 * Code or a terminal session, plain black on white like the rest of the page.
 * Code scrolls sideways; a terminal session is mostly prose, so it wraps,
 * except for table rows, which only line up unwrapped.
 */
export const CodeBlock = ({
  code,
  title,
  wrap = false,
}: {
  code: string;
  title?: string;
  wrap?: boolean;
}) => (
  <figure className="code">
    {title && <figcaption>{title}</figcaption>}
    {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region needs keyboard access */}
    <pre tabIndex={0} className={wrap ? "wrap" : undefined}>
      <code>
        {wrap
          ? code.split("\n").map((line, i) => (
              <span
                // biome-ignore lint/suspicious/noArrayIndexKey: lines are positional
                key={i}
                className={line.startsWith("|") ? "row" : undefined}
              >
                {line}
                {"\n"}
              </span>
            ))
          : code}
      </code>
    </pre>
  </figure>
);
