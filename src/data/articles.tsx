import { readFileSync } from "node:fs";
import path from "node:path";
import type { ArticleImages } from "@/components/Markdown";
import { IMAGES as FLAT_IN_3D_IMAGES } from "@/content/blog/building-a-3d-twin-of-my-flat-with-ai/images";

export type Article = {
  id: number;
  slug: string;
  date: string;
  title: string;
  description: string;
};

const FLAT_IN_3D = "building-a-3d-twin-of-my-flat-with-ai";

// TODO: Move to Strapi
export const ARTICLES: Article[] = [
  {
    id: 1,
    date: "2024-04-10T00:00:00Z",
    title: "Operator Precedence of Nullish Coalescing and Ternary Operators",
    slug: "operator-precedence-nullish-coalescing-ternary",
    description:
      "How operator precedence changes the result when you combine nullish coalescing and ternary operators in JavaScript.",
  },
  {
    id: 2,
    date: "2024-07-15T00:00:00Z",
    title: "Preventing Text Overflow in Flex Layouts with Unknown Width",
    slug: "preventing-text-overflow-flex-layouts",
    description:
      "A quick fix for text overflow when flex items have unknown or dynamic widths.",
  },
  {
    id: 3,
    date: "2026-12-10T00:00:00Z",
    title: "Building a 3D Twin of My Flat with an AI Agent",
    slug: FLAT_IN_3D,
    description:
      "How I planned, prompted and steered Claude Code to build a low-poly 3D model of my flat that follows the real sun and switches my real lamps: the brief, the workflow, the mistakes and the numbers.",
  },
];

/**
 * Longer articles live as Markdown files in `src/content/blog/<slug>/index.md`,
 * with their screenshots beside them. They are read when the page is
 * prerendered at build time.
 */
const ARTICLE_FILES: Record<string, ArticleImages> = {
  [FLAT_IN_3D]: FLAT_IN_3D_IMAGES,
};

function readArticleFile(slug: string): string {
  return readFileSync(
    path.join(process.cwd(), "src/content/blog", slug, "index.md"),
    "utf8",
  );
}

export const ARTICLE_CONTENTS: Record<string, string> = {
  "operator-precedence-nullish-coalescing-ternary":
    "# Operator Precedence of Nullish Coalescing and Ternary Operators\n\n## The Problem\n\nToday, I learned that you must be careful when you combine the nullish coalescing operator (`??`) with the ternary operator (`? :`). You can combine them, but the result can be different from what you expect.\n\n> Note: I had this problem mostly because I did not fully understand operator precedence. If you do not know which operations JavaScript evaluates first, your code can easily behave in surprising ways. Operator precedence is important for reliable code, so take the time to learn it well.\n\n### Example\n\n```tsx\nlet result = 10 ?? true ? 20 : 30;\n```\n\nThis is a simplified example. At first, I expected the statement to evaluate to `10`, because `10` is not a nullish value (`null` or `undefined`).\n\nHowever, it evaluates to `20`.\n\n## Why is That?\n\nThis happens because the [nullish coalescing operator (`??`)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing) has a higher [operator precedence](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_Precedence) than the [conditional (ternary) operator (`? :`)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_Operator). This means that the `??` operator executes first.\n\nThe example evaluates like this:\n\n```tsx\nlet result = (10 ?? true) ? 20 : 30; // => 10 ? 20 : 30\n```\n\nBecause `10` is a [truthy](https://developer.mozilla.org/en-US/docs/Glossary/Truthy) value, the ternary operation (`10 ? 20 : 30`) evaluates to `20`.\n\n## The Solution\n\nTo get the expected result of `10`, wrap the ternary operation in parentheses:\n\n```tsx\nlet result = 10 ?? (true ? 20 : 30); // result = 10\n```\n\n## The Importance of Operator Precedence\n\nThe result was unexpected because JavaScript evaluated the nullish coalescing operator before the ternary operator. This shows why you must understand how JavaScript handles operator precedence. If you know which operations occur first, you can write code that is more predictable and easier to maintain.\n\n## Summary\n\nIf you combine the nullish coalescing operator with the ternary operator in JavaScript, operator precedence can give unexpected results. The nullish coalescing operator has a higher precedence, so it executes first. To get the correct result, wrap the ternary operation in parentheses. Most importantly, learn operator precedence well to avoid similar mistakes in the future.",
  "preventing-text-overflow-flex-layouts":
    '# Preventing Text Overflow in Flex Layouts with Unknown Width\n\n## Overview\n\nIn a flex layout, text can overflow its container. This is especially likely when the width of the container is unknown or changes with dynamic content. A common technique (some people call it a hack) helps to prevent this overflow:\n\n```css\n.flex-item {\n  flex-grow: 1; /* Allow the container to take available space */\n  min-width: 0; /* Prevent the container from expanding beyond its allowed width */\n}\n```\n\nSetting `flex-grow` lets items expand to fill unused space. Setting `min-width: 0` stops the container from growing so large that it forces other flex items (or the viewport) to resize in unexpected ways.\n\n## Why `min-width: 0`?\n\nBrowsers often give flex items a minimum width that is larger than zero, even if you do not set one. This can force items to take more space than you intend. The result is unpredictable text overflow or line breaks. If you set `min-width: 0`, the flex item can shrink within the available space in a more predictable way.\n\n## Examples\n\n### Example 1: A Simple Flex Layout with Overflowing Text\n\n```html\n<!DOCTYPE html>\n<html>\n  <head>\n    <style>\n      .container {\n        display: flex;\n        width: 300px;\n        border: 1px solid #ccc;\n      }\n      .flex-item {\n        flex-grow: 1;\n        min-width: 0;\n        background: #f3f3f3;\n        padding: 8px;\n        margin: 4px;\n        white-space: nowrap;\n        overflow: hidden;\n        text-overflow: ellipsis;\n      }\n    </style>\n  </head>\n  <body>\n    <div class="container">\n      <div class="flex-item">This is a very long text that might otherwise overflow beyond the box boundaries!</div>\n      <div class="flex-item">Another item</div>\n    </div>\n  </body>\n</html>\n```\n\nIn the code above:\n- The `.container` has a fixed width of `300px` to show the overflow behavior.\n- Each `.flex-item` uses `flex-grow` and `min-width: 0` to keep the text from overflowing.\n- `white-space: nowrap; overflow: hidden; text-overflow: ellipsis;` replaces overflowing text with an ellipsis.\n\n### Example 2: Dynamic Width with Responsive Flex Layout\n\n```html\n<!DOCTYPE html>\n<html>\n  <head>\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <style>\n      .container {\n        display: flex;\n        max-width: 600px;\n        margin: 0 auto;\n        border: 1px solid #ddd;\n      }\n      .flex-item {\n        flex-grow: 1;\n        min-width: 0;\n        padding: 16px;\n        border-right: 1px solid #ddd;\n        overflow: hidden;\n        text-overflow: ellipsis;\n        white-space: nowrap;\n      }\n      .flex-item:last-child {\n        border-right: none;\n      }\n    </style>\n  </head>\n  <body>\n    <h1>Responsive Flex Layout</h1>\n    <div class="container">\n      <div class="flex-item">Item 1: Lorem ipsum dolor sit amet, consectetur adipiscing elit.</div>\n      <div class="flex-item">Item 2: Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae.</div>\n      <div class="flex-item">Item 3: Praesent tincidunt purus id convallis viverra.</div>\n    </div>\n  </body>\n</html>\n```\n\nHere, the container has a maximum width of `600px`, but the design stays responsive. Each `.flex-item` can shrink or grow when the viewport size changes, and the text does not overflow.\n\n## Conclusion\n\nUsing `flex-grow: 1;` and `min-width: 0;` is a simple way to manage text overflow in flex layouts with dynamic or unknown widths. Some developers call it a hack, but it is a common best practice. It keeps your design flexible and your text readable, without unintended overflow.',
};

export function getArticleBySlug(slug: string) {
  // Combine data from ARTICLES and ARTICLE_CONTENTS
  const metadata = ARTICLES.find((article) => article.slug === slug);
  if (!metadata) return null;

  const images = ARTICLE_FILES[slug];
  const content = images ? readArticleFile(slug) : ARTICLE_CONTENTS[slug] || "";
  return { ...metadata, content, images: images ?? {} };
}
