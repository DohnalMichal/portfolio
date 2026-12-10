import { beamsSvg } from "@/lib/beams";

export const dynamic = "force-static";

export function GET() {
  return new Response(beamsSvg(), {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
