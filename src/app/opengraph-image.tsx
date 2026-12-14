import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Michal Dohnal, Senior Software Engineer, Design Systems";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: "Michal Dohnal",
    title: "I build design systems with AI, React, TypeScript and Figma.",
  });
}
