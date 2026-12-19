import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/portfolio";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0A0B",
          color: "#EDEDEF",
          padding: "72px",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: 20,
              fontWeight: 500,
              color: "#A1A1A8",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {PROFILE.location}
          </span>
          <span
            style={{
              fontSize: 18,
              fontWeight: 500,
              color: "#EDEDEF",
              border: "1px solid rgba(255,255,255,0.16)",
              borderRadius: 999,
              padding: "10px 22px",
              backgroundColor: "#111113",
            }}
          >
            2,064 · Top 1.89% · 50+ days
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
            }}
          >
            {PROFILE.name}
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#A1A1A8",
              maxWidth: 920,
              lineHeight: 1.4,
            }}
          >
            {PROFILE.heroSubtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 20,
            color: "#8B8B94",
          }}
        >
          <span>C++17</span>
          <span>·</span>
          <span>Python 3</span>
          <span>·</span>
          <span>SQL</span>
          <span>·</span>
          <span>Git</span>
          <span>·</span>
          <span>GitHub</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
