import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Surya Valley Sr. Sec. Public School, Jaipur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #4A101E 0%, #6D1B2D 55%, #3B0C17 100%)",
          padding: "56px",
          position: "relative",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            border: "3px solid #D4AF37",
            borderRadius: "24px",
            padding: "40px",
          }}
        >
          <div
            style={{
              width: "110px",
              height: "110px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "999px",
              background: "#FDF8F0",
              border: "4px solid #D4AF37",
              color: "#6D1B2D",
              fontSize: "44px",
              fontWeight: 900,
              marginBottom: "24px",
            }}
          >
            SV
          </div>

          <div
            style={{
              display: "flex",
              color: "#F3D37A",
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "4px",
              textTransform: "uppercase",
              marginBottom: "14px",
            }}
          >
            CBSE AFFILIATED • EST. 2008 • JAIPUR
          </div>

          <div
            style={{
              display: "flex",
              color: "#FDF8F0",
              fontSize: "52px",
              fontWeight: 800,
              textAlign: "center",
              lineHeight: 1.15,
              marginBottom: "18px",
            }}
          >
            Surya Valley Sr. Sec. Public School
          </div>

          <div
            style={{
              display: "flex",
              color: "#F5E6D3",
              fontSize: "24px",
              textAlign: "center",
            }}
          >
            Admissions 2026–27 • Syllabus • Exam Center • Smart Student Portal
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}