import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { lower } from "@/lib/lower";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

/** Shared Open Graph / Twitter card, rendered at build time for every route. */
export async function renderOgImage(title: string) {
  const font = await readFile(
    join(process.cwd(), "src/assets/Brygada1918-Regular.ttf"),
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#fff",
          color: "#000",
          fontFamily: "Brygada 1918",
        }}
      >
        <div style={{ display: "flex", fontSize: 32 }}>michal dohnal</div>
        <div
          style={{
            display: "flex",
            fontSize: 84,
            lineHeight: 1.05,
            letterSpacing: "-0.025em",
          }}
        >
          {lower(title)}
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: "Brygada 1918", data: font }] },
  );
}
