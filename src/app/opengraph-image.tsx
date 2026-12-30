import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site-config";

export const alt = `${siteConfig.name} · Computer Engineering, Universitas Indonesia`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const EDGE = "1px solid #27272a";
const RAIL = 96;

/** Same grid as the site: two rails, and rules that cross the whole width. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          backgroundColor: "#09090b",
          color: "#f4f4f5",
          fontFamily: "Geist, sans-serif",
        }}
      >
        <div style={{ position: "absolute", top: 0, bottom: 0, left: RAIL, borderLeft: EDGE }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, right: RAIL, borderRight: EDGE }} />

        <div
          style={{
            height: 120,
            padding: `0 ${RAIL + 40}px`,
            display: "flex",
            alignItems: "center",
            borderBottom: EDGE,
          }}
        >
          <svg
            width="87"
            height="40"
            viewBox="0 0 104 48"
            fill="none"
            stroke="#a1a1aa"
            strokeWidth="5"
            strokeMiterlimit="10"
          >
            <path d="M4 6.5H40L8 41.5H44" />
            <path d="M59 4V44" />
            <path d="M98 5L62 27" />
            <path d="M74 20L98 43" />
          </svg>
        </div>

        <div
          style={{
            flex: 1,
            padding: `0 ${RAIL + 40}px`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div style={{ fontSize: 68, lineHeight: 1.1, letterSpacing: "-0.02em" }}>{siteConfig.name}</div>
          <div style={{ marginTop: 20, fontSize: 30, color: "#a1a1aa" }}>{siteConfig.role}</div>
          <div style={{ marginTop: 8, fontSize: 26, color: "#82828c" }}>Universitas Indonesia</div>
        </div>

        <div
          style={{
            height: 104,
            padding: `0 ${RAIL + 40}px`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: EDGE,
            fontSize: 24,
            color: "#a1a1aa",
          }}
        >
          <span>{new URL(siteConfig.url).host}</span>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 11, height: 11, borderRadius: 9999, backgroundColor: "#34d399" }} />
            <span>{siteConfig.availability}</span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
