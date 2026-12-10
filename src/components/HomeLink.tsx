import { getImageProps } from "next/image";
import Link from "next/link";

export const HomeLink = () => {
  // getImageProps keeps next/image optimization (AVIF/WebP, srcset) without
  // shipping the client-side <Image> component.
  const { props } = getImageProps({
    src: "/me.jpeg",
    width: 30,
    height: 30,
    alt: "Author photo",
    loading: "eager",
  });
  return (
    <Link
      href="/"
      className="flex items-center justify-center space-x-2 text-sm text-white"
    >
      {/* biome-ignore lint/performance/noImgElement: props come from next/image getImageProps */}
      <img
        {...props}
        alt={props.alt}
        className="scale-100 rounded-full object-cover blur-0 transition duration-500"
      />
      <span className="font-inter text-nowrap font-bold">Michal Dohnal</span>
    </Link>
  );
};
