import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site-config";
import { getSiteUrl } from "@/lib/site-url";

export const alt = `${siteConfig.name} · Computer Engineering · Systems, Networking & Web`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const EDGE = "1px solid rgba(255, 255, 255, 0.10)";
const GUTTER = 112;
const HATCH_STEP = 14;
const HEADER_HEIGHT = 112;
const FOOTER_HEIGHT = 92;

// Matches the 14px 315-degree page hatch in globals.css along the left and right side gutters.
const GUTTER_OFFSETS = Array.from(
  { length: Math.ceil((GUTTER + size.height) / HATCH_STEP) + 1 },
  (_, index) => -size.height + index * HATCH_STEP,
);

function SideGutter({ side }: { side: "left" | "right" }) {
  return (
    <div
      style={{
        width: GUTTER,
        height: "100%",
        display: "flex",
        flexShrink: 0,
        ...(side === "left" ? { borderRight: EDGE } : { borderLeft: EDGE }),
      }}
    >
      <svg
        width={GUTTER}
        height={size.height}
        viewBox={`0 0 ${GUTTER} ${size.height}`}
        fill="none"
      >
        {GUTTER_OFFSETS.map((x) => (
          <line
            key={x}
            x1={x}
            y1={size.height}
            x2={x + size.height}
            y2={0}
            stroke="rgba(255, 255, 255, 0.055)"
            strokeWidth="1"
          />
        ))}
      </svg>
    </div>
  );
}

function Crosshair({ left, top }: { left: number; top: number }) {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 11 11"
      fill="none"
      style={{ position: "absolute", left: left - 5, top: top - 5 }}
    >
      <line x1="5.5" y1="0" x2="5.5" y2="11" stroke="rgba(255, 255, 255, 0.24)" strokeWidth="1" />
      <line x1="0" y1="5.5" x2="11" y2="5.5" stroke="rgba(255, 255, 255, 0.24)" strokeWidth="1" />
    </svg>
  );
}

/** Mirrors the live layout: subtle diagonal side gutters framing a solid #09090b hairline column. */
export default function OpenGraphImage() {
  const host = new URL(getSiteUrl()).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          position: "relative",
          backgroundColor: "#09090b",
          color: "#f4f4f5",
          fontFamily: "Geist, sans-serif",
        }}
      >
        <SideGutter side="left" />

        <div
          style={{
            flex: 1,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#09090b",
          }}
        >
          <div
            style={{
              height: HEADER_HEIGHT,
              padding: "0 48px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: EDGE,
            }}
          >
            <svg
              width="87"
              height="40"
              viewBox="0 0 104 48"
              fill="none"
              stroke="#d4d4d8"
              strokeWidth="5"
              strokeMiterlimit="10"
            >
              <path d="M4 6.5H40L8 41.5H44" />
              <path d="M59 4V44" />
              <path d="M98 5L62 27" />
              <path d="M74 20L98 43" />
            </svg>
            <span style={{ fontSize: 22, color: "#82828c" }}>Universitas Indonesia</span>
          </div>

          <div
            style={{
              flex: 1,
              padding: "0 48px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div style={{ fontSize: 64, lineHeight: 1.12, letterSpacing: "-0.02em", color: "#f4f4f5" }}>
              {siteConfig.name}
            </div>
            <div style={{ marginTop: 22, fontSize: 28, lineHeight: 1.35, color: "#a1a1aa" }}>
              Computer Engineering · Systems, Networking &amp; Web
            </div>
          </div>

          <div
            style={{
              height: FOOTER_HEIGHT,
              padding: "0 48px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: EDGE,
              fontSize: 22,
              color: "#a1a1aa",
            }}
          >
            <span>{host}</span>
            <div style={{ display: "flex", alignItems: "center", gap: 12, color: "#d4d4d8" }}>
              <div style={{ width: 10, height: 10, borderRadius: 9999, backgroundColor: "#34d399" }} />
              <span>{siteConfig.availability}</span>
            </div>
          </div>
        </div>

        <SideGutter side="right" />

        <Crosshair left={GUTTER} top={HEADER_HEIGHT} />
        <Crosshair left={size.width - GUTTER} top={HEADER_HEIGHT} />
        <Crosshair left={GUTTER} top={size.height - FOOTER_HEIGHT} />
        <Crosshair left={size.width - GUTTER} top={size.height - FOOTER_HEIGHT} />
      </div>
    ),
    { ...size },
  );
}
