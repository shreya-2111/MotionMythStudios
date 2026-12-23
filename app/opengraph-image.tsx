import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = "MotionMyth Studios — Where Creativity Never Sleeps";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#131318",
          padding: "60px 80px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Top Gold Accent Line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "8px",
            backgroundColor: "#B49963",
          }}
        />

        {/* Top Bar: Brand & Location */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                backgroundColor: "#1B1B20",
                border: "1px solid #47464C",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#B49963",
                fontSize: "26px",
                fontWeight: "bold",
              }}
            >
              M
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: "#EFE9D5",
                  textTransform: "uppercase",
                }}
              >
                MotionMyth
              </span>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.24em",
                  color: "#9E9683",
                  textTransform: "uppercase",
                }}
              >
                Studios
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 18px",
              borderRadius: "9999px",
              border: "1px solid #47464C",
              backgroundColor: "#1B1B20",
              fontSize: "14px",
              fontWeight: 600,
              color: "#E0C389",
            }}
          >
            {siteConfig.location.formatted}
          </div>
        </div>

        {/* Center Hero Block */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "920px" }}>
          <div
            style={{
              fontSize: "15px",
              fontWeight: 700,
              letterSpacing: "0.22em",
              color: "#B49963",
              textTransform: "uppercase",
            }}
          >
            {siteConfig.businessType}
          </div>
          <div
            style={{
              fontSize: "60px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
              color: "#EFE9D5",
            }}
          >
            {siteConfig.tagline}
          </div>
          <div style={{ fontSize: "20px", color: "#CCC6B3", lineHeight: 1.4, marginTop: "6px" }}>
            3D Visualisation • Motion Graphics • Video Editing • VFX • Social Media Content • Graphic Design
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #47464C",
            paddingTop: "24px",
            fontSize: "15px",
            color: "#9E9683",
          }}
        >
          <span>{siteConfig.contact.email}</span>
          <span style={{ color: "#E0C389", fontWeight: 700 }}>
            {siteConfig.isConfiguredDomain
              ? siteConfig.url.replace(/^https?:\/\//, "")
              : siteConfig.location.formatted}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

