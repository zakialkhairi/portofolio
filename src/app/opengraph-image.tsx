import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site-config";
import { getSiteUrl } from "@/lib/site-url";

export const alt = `${siteConfig.name} · Computer Engineering · Systems, Networking & Web`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const EDGE = "1px solid rgba(255, 255, 255, 0.10)";
const RAIL = 88;
const INNER_WIDTH = size.width - RAIL * 2;
const HATCH_HEIGHT = 36;
const HATCH_STEP = 12;

const HATCH_OFFSETS = Array.from(
  { length: Math.ceil((INNER_WIDTH + HATCH_HEIGHT) / HATCH_STEP) + 1 },
  (_, index) => -HATCH_HEIGHT + index * HATCH_STEP,
);

function HatchStrip({ edge }: { edge: "top" | "bottom" }) {
  return (
    <div
      style={{
        height: HATCH_HEIGHT,
        width: "100%",
        display: "flex",
        justifyContent: "center",
        ...(edge === "top" ? { borderBottom: EDGE } : { borderTop: EDGE }),
      }}
    >
      <svg
        width={INNER_WIDTH}
        height={HATCH_HEIGHT}
        viewBox={`0 0 ${INNER_WIDTH} ${HATCH_HEIGHT}`}
        fill="none"
      >
        {HATCH_OFFSETS.map((x) => (
          <line
            key={x}
            x1={x}
            y1={HATCH_HEIGHT}
            x2={x + HATCH_HEIGHT}
            y2={0}
            stroke="rgba(255, 255, 255, 0.065)"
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

/** Matches the site's hairline column architecture, diagonal hatch strips, and ZK monogram. */
export default function OpenGraphImage() {
  const host = new URL(getSiteUrl()).host;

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

        <Crosshair left={RAIL} top={HATCH_HEIGHT} />
        <Crosshair left={size.width - RAIL} top={HATCH_HEIGHT} />
        <Crosshair left={RAIL} top={size.height - HATCH_HEIGHT} />
        <Crosshair left={size.width - RAIL} top={size.height - HATCH_HEIGHT} />

        <HatchStrip edge="top" />

        <div
          style={{
            height: 108,
            padding: `0 ${RAIL + 44}px`,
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
            padding: `0 ${RAIL + 44}px`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div style={{ fontSize: 64, lineHeight: 1.1, letterSpacing: "-0.025em", color: "#f4f4f5" }}>
            {siteConfig.name}
          </div>
          <div style={{ marginTop: 22, fontSize: 28, lineHeight: 1.35, color: "#a1a1aa" }}>
            Computer Engineering · Systems, Networking &amp; Web
          </div>
        </div>

        <div
          style={{
            height: 84,
            padding: `0 ${RAIL + 44}px`,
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

        <HatchStrip edge="bottom" />
      </div>
    ),
    { ...size },
  );
}
