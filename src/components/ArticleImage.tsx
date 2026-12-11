import { getImageProps, type StaticImageData } from "next/image";

/**
 * `sizes` for an article image. The text column is 608 px wide; from `lg` up
 * figures reach 4 rem past it on each side (736 px, the left one on the
 * navbar's line). Two images side by side share that width with a 1 rem gap
 * and stack below `sm`.
 */
const SIZES = {
  single:
    "(min-width: 1024px) 736px, (min-width: 672px) 608px, calc(100vw - 4rem)",
  pair: "(min-width: 1024px) 360px, (min-width: 672px) 296px, (min-width: 640px) calc(50vw - 2.5rem), calc(100vw - 4rem)",
} as const;

type Props = {
  image: StaticImageData;
  alt: string;
  caption?: string;
  layout?: keyof typeof SIZES;
  /** The article's first image is likely the largest paint: load it at once. */
  eager?: boolean;
};

/**
 * A screenshot in an article, optimized by next/image (AVIF/WebP, srcset)
 * without shipping the client-side <Image> component.
 */
export const ArticleImage = ({
  image,
  alt,
  caption,
  layout = "single",
  eager = false,
}: Props) => {
  const { props } = getImageProps({
    src: image,
    alt,
    sizes: SIZES[layout],
    ...(eager ? { loading: "eager", fetchPriority: "high" } : {}),
  });
  return (
    <figure className="m-0">
      {/* biome-ignore lint/performance/noImgElement: props come from next/image getImageProps */}
      <img
        {...props}
        alt={alt}
        className="h-auto w-full rounded-xl border border-gray-700/60 bg-gray-900"
      />
      {caption && (
        <figcaption className="mt-3 text-center text-sm leading-relaxed text-gray-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
