import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

let photo: Promise<string> | undefined;
const getPhoto = () => {
  photo ??= readFile(join(process.cwd(), "public/me.jpeg")).then(
    (buf) => `data:image/jpeg;base64,${buf.toString("base64")}`,
  );
  return photo;
};

/** Shared Open Graph / Twitter card, rendered at build time for every route. */
export async function renderOgImage({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  const src = await getPhoto();
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "72px 80px",
        background:
          "linear-gradient(135deg, #111827 0%, #111827 55%, #1e1b4b 100%)",
        color: "#f3f4f6",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
          maxWidth: 760,
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#3b82f6" }}>
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 40 ? 56 : 72,
            fontWeight: 700,
            lineHeight: 1.15,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#9ca3af" }}>
          michaldohnal.dev
        </div>
      </div>
      {/* biome-ignore lint/performance/noImgElement: rendered by Satori, not the browser */}
      <img
        src={src}
        width={280}
        height={280}
        alt=""
        style={{ borderRadius: 9999, border: "6px solid #1f2937" }}
      />
    </div>,
    OG_SIZE,
  );
}
