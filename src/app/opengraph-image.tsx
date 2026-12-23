import { ImageResponse } from "next/og";

export const alt = "Jonas — Software Developer Portfolio";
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
          padding: 48,
          backgroundColor: "#f5f1e8",
          color: "#111827",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "64px 72px",
            border: "1px solid #e9e9e4",
            borderRadius: 28,
            backgroundColor: "#fbfbf9",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: 4,
              color: "#6b7280",
            }}
          >
            JONAS
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: 999,
                backgroundColor: "#f59e0b",
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 32,
              fontSize: 76,
              lineHeight: 1.1,
              fontWeight: 700,
            }}
          >
            Software Developer
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 30,
              color: "#3f4755",
            }}
          >
            Building thoughtful web apps with Next.js, Supabase &amp; Prisma
          </div>
          <div
            style={{
              display: "flex",
              width: 96,
              height: 8,
              marginTop: 40,
              borderRadius: 999,
              backgroundColor: "#20d3c2",
            }}
          />
        </div>
      </div>
    ),
    size,
  );
}
