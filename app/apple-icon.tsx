import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/*
  Apple touch icon, generated at build from the brand icon SVG: the horse
  mark on a charcoal ground with comfortable padding, since iOS rounds the
  corners itself.
*/
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const svg = await readFile(
    join(process.cwd(), "public", "logos", "twe-icon-reversed.svg")
  );
  const src = `data:image/svg+xml;base64,${svg.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#2E2B28",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={124} height={102} alt="" />
      </div>
    ),
    size
  );
}
