import type { Element, ElementContent } from "hast";
import type { StaticImageData } from "next/image";
import ReactMarkdown, { type Components } from "react-markdown";
import { ArticleImage } from "./ArticleImage";
import { CodeBlock } from "./CodeBlock";
import { Terminal } from "./Terminal";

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

const TITLE = /title="([^"]*)"/;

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
        <div
          className={
            layout === "pair"
              ? "not-prose my-10 grid gap-4 sm:grid-cols-2 lg:-mx-20"
              : "not-prose my-10 lg:-mx-20"
          }
        >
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
    // ```terminal title="…" renders as a terminal window, not a code block.
    pre({ node, children, ...props }) {
      const code = node?.children[0];
      if (
        code?.type === "element" &&
        code.tagName === "code" &&
        Array.isArray(code.properties.className) &&
        code.properties.className.includes("language-terminal")
      ) {
        const title = TITLE.exec(code.data?.meta ?? "")?.[1];
        return (
          <Terminal code={textOf(code).replace(/\n$/, "")} title={title} />
        );
      }
      return <pre {...props}>{children}</pre>;
    },
    code({ className, children, node: _node, ...props }) {
      const match = /language-(\w+)/.exec(className || "");

      if (!match) {
        // Inline code — no language class present
        return (
          <code className={className} {...props}>
            {children}
          </code>
        );
      }

      // Fenced code block — always has a language-xxx className
      return (
        <CodeBlock
          language={match[1]}
          code={String(children).replace(/\n$/, "")}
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
    <ReactMarkdown components={componentsFor(images)}>{content}</ReactMarkdown>
  );
};
