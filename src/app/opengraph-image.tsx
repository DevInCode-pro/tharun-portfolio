import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

// Generates the Open Graph social preview card dynamically.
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
          backgroundColor: "#F4F4F4",
          color: "#0F172A",
          padding: "72px",
          fontFamily: "system-ui, sans-serif",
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
              fontSize: 24,
              fontWeight: 600,
              color: "#64748B",
            }}
          >
            tharundev.dev · CIT Chennai
          </span>
          <span
            style={{
              fontSize: 20,
              fontWeight: 600,
              color: "#0F172A",
              border: "2px solid #CBD5E1",
              borderRadius: 999,
              padding: "10px 22px",
              backgroundColor: "#FFFFFF",
            }}
          >
            LeetCode 2,064 · Top 1.89%
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Hey, I&apos;m Tharun.
          </div>
          <div
            style={{
              fontSize: 34,
              color: "#475569",
              maxWidth: 920,
              lineHeight: 1.35,
            }}
          >
            CS-adjacent student at CIT Chennai, into algorithms, IoT, and AI.
            Looking for internships and collabs.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 22,
            color: "#64748B",
          }}
        >
          <span>C++17</span>
          <span>·</span>
          <span>Python 3</span>
          <span>·</span>
          <span>SQL</span>
          <span>·</span>
          <span>IoT Hardware</span>
          <span>·</span>
          <span>Cloud &amp; AI</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
