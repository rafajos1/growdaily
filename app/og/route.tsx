import { ImageResponse } from "next/og";

export const runtime = "edge";

const clip = (s: string | null, max: number) => (s ?? "").slice(0, max);

/** Social preview images (1200×630) in GrowDaily's look: gray-white ground, navy type, a teal accent. */
export function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const title = clip(params.get("title"), 80) || "GrowDaily";
  const subtitle = clip(params.get("subtitle"), 140);
  const color = /^#[0-9a-f]{6}$/i.test(params.get("color") ?? "") ? params.get("color")! : "#19a7c2";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f3f6f9", padding: "72px 80px", color: "#0f1b2d" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 36, fontWeight: 800 }}>
          <svg width="56" height="56" viewBox="0 0 30 30">
            <rect width="30" height="30" rx="7" fill="#0f1b2d" />
            <path d="M9 21 L9 13 L15 10 M15 21 L15 15 L21 12" stroke="#19a7c2" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          GrowDaily
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: title.length > 40 ? 64 : 80, fontWeight: 800, letterSpacing: -2, lineHeight: 1.05 }}>{title}</div>
          {subtitle && <div style={{ display: "flex", fontSize: 34, color: "#3d4a5c", lineHeight: 1.3 }}>{subtitle}</div>}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#556273" }}>
          <div style={{ width: 64, height: 8, borderRadius: 4, background: color }} />
          Fractional AI and agile delivery · growdaily.ai
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800" } },
  );
}
