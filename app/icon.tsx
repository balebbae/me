import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Kaisei Decol 400 subset containing only "c" and "b" (Google Fonts &text=cb); re-download if the letters change.
const kaiseiDecol = readFile(join(process.cwd(), "assets/kaisei-decol-cb.ttf"));

export default async function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#ffffff",
          fontFamily: "Kaisei Decol",
          fontSize: 44,
          lineHeight: 1,
        }}
      >
        cb
      </div>
    ),
    { ...size, fonts: [{ name: "Kaisei Decol", data: await kaiseiDecol, weight: 400 }] },
  );
}
