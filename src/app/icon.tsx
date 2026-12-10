import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#6D1B2D",
          borderRadius: "14px",
          border: "3px solid #D4AF37",
          color: "#FDF8F0",
          fontSize: "28px",
          fontWeight: 800,
          letterSpacing: "1px",
        }}
      >
        SV
      </div>
    ),
    { ...size }
  );
}