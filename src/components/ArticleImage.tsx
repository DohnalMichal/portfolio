import { getImageProps, type StaticImageData } from "next/image";
import { lower } from "@/lib/lower";

/** Images at least this wide (px) may leave the text column for the full page. */
const WIDE = 1600;

/** `sizes` for each place an image can have; see `.figures` in globals.css. */
const SIZES = {
  wide: "(min-width: 1168px) 1088px, calc(100vw - 3rem)",
  column: "(min-width: 736px) 640px, calc(100vw - 3rem)",
  pair: "(min-width: 736px) 312px, calc(100vw - 3rem)",
} as const;

type Props = {
  image: StaticImageData;
  alt: string;
  caption?: string;
  layout?: "single" | "pair";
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
  const place =
    layout === "pair" ? "pair" : image.width >= WIDE ? "wide" : "column";
  const { props } = getImageProps({
    src: image,
    alt,
    sizes: SIZES[place],
    ...(eager ? { loading: "eager", fetchPriority: "high" } : {}),
  });
  return (
    <figure className={place}>
      {/* biome-ignore lint/performance/noImgElement: props come from next/image getImageProps */}
      <img {...props} alt={alt} />
      {caption && <figcaption>{lower(caption)}</figcaption>}
    </figure>
  );
};
