import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site-config";
import { getSiteUrl } from "@/lib/site-url";

export const alt = `${siteConfig.name} · ${siteConfig.studies}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The ZK hexagon, traced from src/images/logo/zk-light-new.png at its original 1024px scale.
const LOGO_WIDTH = 537;
const LOGO_HEIGHT = 606;
const LOGO_PATH =
  "M0 148.5L260 0V154.5L90.5 418.5L260 515.5V606L0 457.5V414L176.5 138.5L0 239ZM277 0L356.5 45V296L469 110L537 148.5L436.5 303L537 457.5L469 496.5L356.5 325.5V561L277 606ZM0 259.5L125 187.5L0 381ZM260 187V496L114.5 412.5ZM374 55.5L454 101L374 234ZM537 180V426L457 303ZM374 384.5L454 505L374 551Z";

const EDGE = "1px solid rgba(255, 255, 255, 0.10)";
const GUTTER = 112;
const HEADER_HEIGHT = 112;
const FOOTER_HEIGHT = 92;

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

/** Mirrors the live layout: a hairline column between two empty gutters. */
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
        <div style={{ width: GUTTER, borderRight: EDGE }} />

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
              borderBottom: EDGE,
            }}
          >
            <svg
              width={(64 * LOGO_WIDTH) / LOGO_HEIGHT}
              height={64}
              viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`}
            >
              <path d={LOGO_PATH} fill="#ffffff" />
            </svg>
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
              {siteConfig.studies}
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

        <div style={{ width: GUTTER, borderLeft: EDGE }} />

        <Crosshair left={GUTTER} top={HEADER_HEIGHT} />
        <Crosshair left={size.width - GUTTER} top={HEADER_HEIGHT} />
        <Crosshair left={GUTTER} top={size.height - FOOTER_HEIGHT} />
        <Crosshair left={size.width - GUTTER} top={size.height - FOOTER_HEIGHT} />
      </div>
    ),
    { ...size },
  );
}
