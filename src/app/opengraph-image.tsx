import { ImageResponse } from "next/og";
import { markPath, wordPath } from "@/components/layout/logo";

export const alt = "Veltrix: sites e cardápios para o seu negócio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#ffffff",
      }}
    >
      <div style={{ display: "flex", padding: "110px 80px 0" }}>
        <svg width="960" height="218" viewBox="82 356 1374 312">
          <path d={markPath} fill="#1251fd" />
          <path d={wordPath} fill="#0a0a0a" fillRule="evenodd" />
        </svg>
      </div>
      <div
        style={{
          display: "flex",
          padding: "56px 80px",
          fontSize: 52,
          background: "#1251fd",
          color: "#ffffff",
        }}
      >
        Sites e cardápios para o seu negócio
      </div>
    </div>,
    size,
  );
}
