import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { HEADLINE } from "@/lib/site";

export const alt = `Michal Dohnal. ${HEADLINE}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage(HEADLINE);
}
