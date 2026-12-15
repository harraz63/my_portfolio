import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getProfile } from "@/data/profile";

const { name, role } = getProfile("en");
const stack = "TypeScript, Node.js and PostgreSQL";
export const alt = `${name}, ${role} | ${stack}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const card = await readFile(
    join(process.cwd(), "src/app/[lang]/portfolio-card.png"),
    "base64",
  );

  return new ImageResponse(
    <div
      style={{
        ...size,
        display: "flex",
        alignItems: "center",
        background: "#faf9f6",
        color: "#191a1b",
        borderTop: "10px solid #fa571c",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", paddingLeft: 72, width: 650 }}>
        <div style={{ fontSize: 78, fontWeight: 700, lineHeight: 1.05, letterSpacing: -3 }}>
          {name}
        </div>
        <div style={{ fontSize: 40, color: "#e34b12", marginTop: 24 }}>{role}</div>
        <div style={{ fontSize: 24, marginTop: 32 }}>{stack}</div>
      </div>
      {/* Use only the illustration on the right side of the original card. */}
      <div style={{ display: "flex", width: 550, height: 620, overflow: "hidden" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src={`data:image/png;base64,${card}`} width={1200} height={630}
          style={{ position: "absolute", right: 0, bottom: 0 }} />
      </div>
    </div>,
    size,
  );
}
