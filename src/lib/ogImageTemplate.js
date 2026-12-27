import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
};

export const OG_IMAGE_CONTENT_TYPE = "image/png";

let cachedLogoDataUrl = null;

async function getLogoDataUrl() {
  if (cachedLogoDataUrl) return cachedLogoDataUrl;
  const logoBuffer = await readFile(join(process.cwd(), "src/app/icon1.png"));
  cachedLogoDataUrl = `data:image/png;base64,${logoBuffer.toString("base64")}`;
  return cachedLogoDataUrl;
}

export function cleanOgTitle(rawTitle) {
  if (!rawTitle) return "Inquisitive Mind Academy";
  return rawTitle
    .replace(/\s*\|\s*Inquisitive Mind Academy\s*$/i, "")
    .trim();
}

export async function renderShareImage({ title, subtitle, hideHeaderTitle = false }) {
  const logoSrc = await getLogoDataUrl();
  const displayTitle = title || "Inquisitive Mind Academy";
  const fontSize = displayTitle.length > 58 ? 44 : displayTitle.length > 42 ? 50 : 56;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#ffffff",
          backgroundImage:
            "radial-gradient(circle at 92% 8%, rgba(250, 204, 21, 0.35) 0%, transparent 52%), radial-gradient(circle at 8% 92%, rgba(254, 240, 138, 0.45) 0%, transparent 48%)",
          color: "#0f172a",
          fontFamily: "system-ui, sans-serif",
          borderTop: "14px solid #facc15",
          borderBottom: "14px solid #fef08a",
          borderLeft: "14px solid #fef08a",
          borderRight: "14px solid #fef08a",
        }}
      >
        {/* Top Brand Row: Logo (+ Academy Name when showing a page title) */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src={logoSrc}
            width={hideHeaderTitle ? 84 : 64}
            height={hideHeaderTitle ? 84 : 64}
            style={{
              borderRadius: "18px",
              border: "2px solid #fde047",
              marginRight: hideHeaderTitle ? "0px" : "20px",
            }}
          />
          {!hideHeaderTitle ? (
            <div
              style={{
                display: "flex",
                fontSize: "26px",
                fontWeight: "800",
                color: "#0f172a",
                letterSpacing: "-0.3px",
              }}
            >
              Inquisitive Mind Academy
            </div>
          ) : null}
        </div>

        {/* Main Title / Site Default Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            maxWidth: "1040px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: `${fontSize}px`,
              fontWeight: "900",
              lineHeight: 1.2,
              letterSpacing: "-0.8px",
              color: "#0f172a",
            }}
          >
            {displayTitle}
          </div>

          {subtitle ? (
            <div
              style={{
                display: "flex",
                marginTop: "24px",
                fontSize: "28px",
                fontWeight: "600",
                lineHeight: 1.35,
                color: "#854d0e",
              }}
            >
              {subtitle}
            </div>
          ) : null}
        </div>

        {/* Bottom Minimal Accent Bar */}
        <div
          style={{
            display: "flex",
            width: "140px",
            height: "6px",
            borderRadius: "999px",
            backgroundColor: "#eab308",
          }}
        />
      </div>
    ),
    {
      ...OG_IMAGE_SIZE,
    }
  );
}
