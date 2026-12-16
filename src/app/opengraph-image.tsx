import { ImageResponse } from "next/og";

export const alt = "Sankalp Gupta — Full-Stack Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0A0A0A 0%, #111827 100%)",
          color: "#FFFFFF",
        }}
      >
        <div style={{ fontSize: 28, color: "#3B82F6", marginBottom: 24 }}>
          sankalpgupta0.vercel.app
        </div>
        <div style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.1 }}>Sankalp Gupta</div>
        <div style={{ fontSize: 40, color: "#A1A1AA", marginTop: 20 }}>
          Full-Stack Software Engineer
        </div>
        <div style={{ fontSize: 30, color: "#8B5CF6", marginTop: 40 }}>
          Node.js · TypeScript · React · NestJS · PostgreSQL · Redis
        </div>
      </div>
    ),
    { ...size }
  );
}
