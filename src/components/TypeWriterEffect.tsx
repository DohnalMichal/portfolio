import type { JSX } from "react";
import { cn } from "@/utils/cn";

interface WordConfig {
  text: string;
  className?: string;
}

interface TypewriterProps {
  stableWords: WordConfig[];
  rotatingWords?: WordConfig[];
  className?: string;
  cursorClassName?: string;
  /**
   * Speed of typing each character
   * @default 100ms
   */
  typeSpeed?: number;
  /**
   * Speed of deleting each character
   * @default 50ms
   */
  deleteSpeed?: number;
  /**
   * Delay between typing and deleting
   * @default 2000ms
   */
  delayBetweenWords?: number;
  /**
   * Element to render as
   * @default "div"
   */
  asElement?: keyof JSX.IntrinsicElements;
}

const pct = (ms: number, total: number) =>
  `${((ms / total) * 100).toFixed(4)}%`;

const cssString = (text: string) =>
  `"${text.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;

/**
 * CSS-only typewriter. The stable sentence is in the server HTML and each
 * character is revealed by a one-shot `display` keyframe; rotating words are
 * typed and deleted by stepping `content` keyframes. Every change happens at
 * exactly the moment the old setTimeout loop made it. No JavaScript runs. Screen readers and crawlers get the
 * sentence once via a visually hidden copy; prefers-reduced-motion shows the
 * finished text without a cursor, as before.
 */
export const TypewriterRotating = ({
  stableWords,
  rotatingWords = [],
  className,
  cursorClassName,
  typeSpeed = 100,
  deleteSpeed = 50,
  delayBetweenWords = 2000,
  asElement: Element = "div",
}: TypewriterProps) => {
  const stableSentence = `${stableWords.map((word) => word.text).join(" ")} `;
  const staticText = `${stableSentence}${rotatingWords[0]?.text ?? ""}`.trim();

  // Rotation cycle: per word, type every char, hold, delete every char.
  // Each rotating word is one ::after whose `content` steps through every
  // typed/deleted state (one discrete animation per word, not per character,
  // so the browser has three animations to service instead of dozens).
  const wordStart: number[] = [];
  let cycle = 0;
  for (const word of rotatingWords) {
    wordStart.push(cycle);
    cycle +=
      word.text.length * typeSpeed +
      delayBetweenWords +
      word.text.length * deleteSpeed;
  }
  const rotationBegins = stableSentence.length * typeSpeed;

  const css: string[] = [];
  const rotating = rotatingWords.map((word, w) => {
    const len = word.text.length;
    const frames = [`0%{content:""}`];
    for (let j = 1; j <= len; j++) {
      frames.push(
        `${pct(wordStart[w] + j * typeSpeed, cycle)}{content:${cssString(word.text.slice(0, j))}}`,
      );
    }
    for (let k = 1; k <= len; k++) {
      frames.push(
        `${pct(wordStart[w] + len * typeSpeed + delayBetweenWords + k * deleteSpeed, cycle)}{content:${cssString(word.text.slice(0, len - k))}}`,
      );
    }
    css.push(
      `@keyframes tw-w${w}{${frames.join("")}}.tw-w${w}::after{animation:tw-w${w} ${cycle}ms step-end ${rotationBegins}ms infinite both}`,
    );
    return (
      <span
        key={word.text}
        data-text={word.text}
        className={cn(
          `tw-word tw-w${w}`,
          w === 0 && "tw-first",
          word.className,
        )}
      />
    );
  });

  let offset = 0;
  const stable = stableWords.map((word) => (
    <span key={word.text} className={cn(word.className)}>
      {[...`${word.text} `].map((char, i) => {
        offset += 1;
        return (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: characters are positional
            key={i}
            className="tw-char tw-stable"
            style={{ animationDelay: `${offset * typeSpeed}ms` }}
          >
            {char}
          </span>
        );
      })}
    </span>
  ));

  const styles = css.join("");
  const cursorClass = cn(
    "inline-block h-6 w-[4px] rounded-sm bg-blue-500 md:h-8 lg:h-10",
    cursorClassName,
  );
  // One invisible sizer per final state of the heading, all in one grid
  // cell: the heading has its largest size from the first paint, so the text
  // below never moves while it types (Lighthouse caught 0.15 CLS on /about at
  // 412px when the sentence wrapped). The text is CSS generated content, so
  // it isn't repeated in the DOM text that crawlers read.
  const sizerTexts = rotatingWords.length
    ? rotatingWords.map((word) => `${stableSentence}${word.text}`)
    : [stableSentence.trimEnd()];

  return (
    <Element
      className={cn(
        // The site's title scale (as /blog): 30, 36 and 48 px.
        "grid text-left text-3xl/[1.15] font-bold tracking-tight md:text-4xl/[1.15] lg:text-5xl/[1.1]",
        className,
      )}
    >
      {styles && (
        <style href={`tw-${styles.length}`} precedence="default">
          {styles}
        </style>
      )}
      <span className="sr-only">{staticText}</span>
      {sizerTexts.map((text) => (
        <span
          key={text}
          aria-hidden="true"
          data-text={text}
          className="tw-sizer invisible col-start-1 row-start-1"
        >
          <span className={cursorClass} />
        </span>
      ))}
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {stable}
        {rotating}
        <span className={cn("tw-cursor", cursorClass)} />
      </span>
    </Element>
  );
};
