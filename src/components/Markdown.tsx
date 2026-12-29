import type { Element, ElementContent, Root } from "hast";
import type { StaticImageData } from "next/image";
import ReactMarkdown, { type Components } from "react-markdown";
import { ArticleImage } from "./ArticleImage";
import { CodeBlock } from "./CodeBlock";
import { lower } from "@/lib/lower";

/** An article's images by the file name its Markdown uses, e.g. `![…](hero.webp)`. */
export type ArticleImages = Record<string, StaticImageData>;

const isBlank = (node: ElementContent) =>
  node.type === "text" && node.value.trim() === "";

const isImage = (node: ElementContent): node is Element =>
  node.type === "element" && node.tagName === "img";

const textOf = (node: Element) =>
  node.children
    .map((child) => (child.type === "text" ? child.value : ""))
    .join("");

/** All the text in a node, e.g. `Why min-width: 0?` for "Why `min-width: 0`?". */
const plainText = (node: ElementContent): string =>
  node.type === "text"
    ? node.value
    : node.type === "element"
      ? node.children.map(plainText).join("")
      : "";

/** `step-1-write-the-brief-first` for "Step 1: Write the Brief First". */
const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-") || "section";

/** Gives every section heading (h2, h3) an id, so sections can be linked to. */
const rehypeSections = () => (tree: Root) => {
  const seen = new Map<string, number>();
  for (const node of tree.children) {
    if (node.type !== "element") continue;
    if (node.tagName !== "h2" && node.tagName !== "h3") continue;
    const slug = slugify(plainText(node));
    const count = (seen.get(slug) ?? 0) + 1;
    seen.set(slug, count);
    node.properties.id = count === 1 ? slug : `${slug}-${count}`;
  }
};

const TITLE = /title="([^"]*)"/;

/** `tsx` for a ```tsx fence (react-markdown sets `className="language-tsx"`). */
const languageOf = (code: Element) => {
  const classes = code.properties.className;
  const name = Array.isArray(classes)
    ? classes.map(String).find((c) => c.startsWith("language-"))
    : undefined;
  return /^language-(\w+)/.exec(name ?? "")?.[1];
};

/** Lowercases the prose; code keeps its case. */
const rehypeLower = () => (tree: Root) => {
  const visit = (node: Root | ElementContent) => {
    if (node.type === "text") node.value = lower(node.value);
    else if ("children" in node) {
      if (node.type === "element" && node.tagName === "code") return;
      for (const child of node.children) visit(child as ElementContent);
    }
  };
  visit(tree);
};

function imageFrom(images: ArticleImages, src: unknown): StaticImageData {
  const image = typeof src === "string" ? images[src] : undefined;
  if (!image) {
    // Fails the build instead of shipping a broken image.
    throw new Error(
      `Article image "${String(src)}" is not in the article's image list`,
    );
  }
  return image;
}

function componentsFor(images: ArticleImages): Components {
  // Paragraphs render in document order, so the first image is seen first.
  let imagesSoFar = 0;
  return {
    // A paragraph holding only images is a figure, or a row of two.
    p({ node, children, ...props }) {
      const nodes: ElementContent[] = node?.children ?? [];
      const content = nodes.filter((child) => !isBlank(child));
      if (content.length === 0 || !content.every(isImage)) {
        return <p {...props}>{children}</p>;
      }
      const layout = content.length > 1 ? "pair" : "single";
      return (
        <div className={layout === "pair" ? "figures pair" : "figures"}>
          {content.map((img) => {
            const { src, alt, title } = img.properties;
            imagesSoFar += 1;
            return (
              <ArticleImage
                key={String(src)}
                image={imageFrom(images, src)}
                alt={String(alt ?? "")}
                caption={typeof title === "string" ? title : undefined}
                layout={layout}
                eager={imagesSoFar === 1}
              />
            );
          })}
        </div>
      );
    },
    // A fence's title comes from its meta, e.g. ```tsx title="example.tsx".
    pre({ node, children, ...props }) {
      const code = node?.children[0];
      if (code?.type !== "element" || code.tagName !== "code") {
        return <pre {...props}>{children}</pre>;
      }
      const text = textOf(code).replace(/\n$/, "");
      const title = TITLE.exec(code.data?.meta ?? "")?.[1];
      return (
        <CodeBlock
          code={text}
          title={title}
          wrap={languageOf(code) === "terminal"}
        />
      );
    },
  };
}

export const Markdown = ({
  content,
  images = {},
}: {
  content: string;
  images?: ArticleImages;
}) => {
  return (
    <ReactMarkdown
      components={componentsFor(images)}
      rehypePlugins={[rehypeSections, rehypeLower]}
    >
      {content}
    </ReactMarkdown>
  );
};
