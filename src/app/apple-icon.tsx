import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0A0A0B",
          borderRadius: 40,
          color: "#EDEDEF",
          fontSize: 68,
          fontWeight: 600,
          fontFamily: "system-ui, sans-serif",
          letterSpacing: "-0.04em",
          position: "relative",
        }}
      >
        TD
        <div
          style={{
            position: "absolute",
            top: 34,
            right: 34,
            width: 16,
            height: 16,
            borderRadius: 999,
            backgroundColor: "#5B8CFF",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
