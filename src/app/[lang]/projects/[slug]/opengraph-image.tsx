import { ImageResponse } from "next/og";
import { getProject, projectSlugs } from "@/content/projects";
import { profile } from "@/data/profile";

export const alt = `Backend case study by ${profile.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

// Text is always English: the bundled font has no Arabic glyphs.
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject("en", slug);
  if (!project) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#faf9f6",
        color: "#191a1b",
        borderTop: "14px solid #fa571c",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 104,
            height: 104,
            borderRadius: 28,
            ...project.iconStyle,
          }}
        >
          <div style={{ fontSize: 60, fontWeight: 700 }}>
            {project.title[0]}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ fontSize: 28, color: "#535557" }}>
            {project.context}
          </div>
          <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: -2 }}>
            {project.title}
          </div>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 38,
          lineHeight: 1.35,
          color: "#33352f",
          maxWidth: 1000,
        }}
      >
        {project.highlight}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", gap: 12 }}>
          {project.stack.slice(0, 5).map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                fontSize: 24,
                padding: "8px 18px",
                borderRadius: 10,
                border: "2px solid #dcdcd7",
                background: "white",
              }}
            >
              {item}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 28, fontWeight: 700 }}>
          {profile.name}
        </div>
      </div>
    </div>,
    size,
  );
}
