import { ImageResponse } from "next/og";
import { labs, projects } from "@/data/projects";
import { notes } from "@/data/notes";
import { siteConfig } from "@/data/site-config";

export const alt = `${siteConfig.name} · Computer Engineering, Universitas Indonesia`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function Crosshair({ top, left }: { top: number; left: number }) {
  return (
    <div
      style={{
        position: "absolute",
        top: top - 7,
        left: left - 7,
        width: 15,
        height: 15,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 15,
          height: 1,
          backgroundColor: "#8a8a94",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 1,
          height: 15,
          backgroundColor: "#8a8a94",
        }}
      />
    </div>
  );
}

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#09090b",
          color: "#fafafa",
          display: "flex",
          position: "relative",
          padding: 40,
          fontFamily: "Geist, sans-serif",
        }}
      >
        <Crosshair top={40} left={40} />
        <Crosshair top={40} left={1160} />
        <Crosshair top={590} left={40} />
        <Crosshair top={590} left={1160} />

        <div
          style={{
            width: "100%",
            height: "100%",
            border: "1px solid #27272a",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Top CAD header strip */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "20px 36px",
              borderBottom: "1px solid #27272a",
              fontSize: 16,
              letterSpacing: "0.08em",
              color: "#8a8a94",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <svg
                width="44"
                height="20"
                viewBox="0 0 104 48"
                fill="none"
                stroke="#fafafa"
                strokeWidth="7"
                strokeMiterlimit="10"
              >
                <path d="M4 7H40L8 41H44" />
                <path d="M59 4V44" />
                <path d="M98 5L62 27" />
                <path d="M74 20L98 43" />
              </svg>
              <span>FIG_OG // REV_01</span>
            </div>
            <span>6.36° S · 106.82° E · UTC+7</span>
          </div>

          {/* Main typographic sheet */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "0 48px",
              gap: 18,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                alignSelf: "flex-start",
                gap: 10,
                padding: "8px 16px",
                borderRadius: 9999,
                backgroundColor: "rgba(52, 211, 153, 0.12)",
                color: "#34d399",
                fontSize: 18,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 9999,
                  backgroundColor: "#34d399",
                }}
              />
              <span>{siteConfig.availability}</span>
            </div>

            <div
              style={{
                fontSize: 64,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "#fafafa",
              }}
            >
              {siteConfig.name}
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div style={{ fontSize: 28, color: "#d4d4d8" }}>
                Computer Engineering · UI
              </div>
              <div style={{ fontSize: 22, color: "#a1a1aa" }}>
                Systems, Network, Security &amp; Web
              </div>
            </div>
          </div>

          {/* Bottom title block */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "18px 36px",
              borderTop: "1px solid #27272a",
              fontSize: 16,
              letterSpacing: "0.04em",
              color: "#8a8a94",
            }}
          >
            <span>zakialkhairi.vercel.app</span>
            <span>
              {projects.length} Flagship Projects · {labs.length} Labs · {notes.length} Notes
            </span>
            <span>SCALE 1:1</span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
