import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/*
  The Open Graph share image, composed at build in the brand system rather
  than a raw hero crop: the reversed lockup on charcoal, the strapline in
  Trajan beneath an orange rule, and the location line at the foot. 1200 by
  630, the standard share ratio.
*/
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "Tanglewood Equestrian. An exceptional experience for horse and rider. Shadfen Park Farm, Morpeth, Northumberland.";

export default async function OpenGraphImage() {
  const [logo, trajan] = await Promise.all([
    readFile(join(process.cwd(), "public", "logos", "twe-logo-reversed.svg")),
    readFile(join(process.cwd(), "public", "fonts", "TrajanPro-Regular.ttf")),
  ]);
  const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#2E2B28",
          fontFamily: "Trajan",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={560} height={197} alt="" />
        <div
          style={{
            marginTop: 44,
            width: 56,
            height: 2,
            backgroundColor: "#E65B2A",
          }}
        />
        <div
          style={{
            marginTop: 40,
            fontSize: 30,
            letterSpacing: 6,
            color: "#F5EFE6",
            textAlign: "center",
          }}
        >
          An exceptional experience for horse and rider
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 42,
            fontSize: 16,
            letterSpacing: 5,
            color: "#F0A07E",
          }}
        >
          Shadfen Park Farm, Morpeth, Northumberland
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Trajan", data: trajan, style: "normal", weight: 400 }],
    }
  );
}
