import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Michal Dohnal, Senior Software Engineer";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: "Michal Dohnal",
    title: "I build web apps with React, Next.js and Tailwind CSS.",
  });
}
