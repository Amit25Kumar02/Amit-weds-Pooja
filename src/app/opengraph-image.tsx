import { ImageResponse } from "next/og";
import { weddingConfig } from "@/config/wedding";
import { THEME_PRESETS } from "@/lib/themes";
import { formatDateReadable } from "@/lib/utils";

export const runtime = "edge";
export const alt = `${weddingConfig.groomName} weds ${weddingConfig.brideName} Wedding Invitation`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OgImage() {
  const theme = THEME_PRESETS[weddingConfig.themePreset] ?? THEME_PRESETS["maroon-gold"];
  const readableDate =
    formatDateReadable(weddingConfig.weddingDate, "en") ??
    "Tarikh jald hi ghoshit ki jayegi";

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
          background: `linear-gradient(135deg, ${theme.primaryDark} 0%, ${theme.primary} 50%, ${theme.primaryDark} 100%)`,
          color: theme.surface,
          padding: "40px",
          position: "relative",
        }}
      >
        {/* Phulkari Double Border */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: "100%",
            border: `4px solid ${theme.accent}`,
            borderRadius: "28px",
            padding: "36px",
            backgroundColor: "rgba(255, 248, 231, 0.06)",
          }}
        >
          {/* Ganesh / Shubh Emblem */}
          <div
            style={{
              fontSize: "24px",
              letterSpacing: "4px",
              color: theme.accentLight,
              marginBottom: "14px",
            }}
          >
            || SHRI GANESHAYA NAMAH ||
          </div>

          <div
            style={{
              fontSize: "22px",
              textTransform: "uppercase",
              letterSpacing: "6px",
              color: theme.surface,
              marginBottom: "24px",
            }}
          >
            Ram Ram • Shubh Vivah Nimantran
          </div>

          <div
            style={{
              fontSize: "74px",
              fontWeight: 700,
              color: theme.accentLight,
              lineHeight: 1.1,
              textAlign: "center",
            }}
          >
            {weddingConfig.groomName}
          </div>

          <div
            style={{
              fontSize: "30px",
              margin: "10px 0",
              color: theme.surface,
              letterSpacing: "4px",
            }}
          >
            weds
          </div>

          <div
            style={{
              fontSize: "74px",
              fontWeight: 700,
              color: theme.accentLight,
              lineHeight: 1.1,
              textAlign: "center",
            }}
          >
            {weddingConfig.brideName}
          </div>

          <div
            style={{
              marginTop: "28px",
              padding: "12px 32px",
              borderRadius: "999px",
              border: `2px solid ${theme.accent}`,
              backgroundColor: "rgba(0,0,0,0.22)",
              fontSize: "24px",
              color: theme.surface,
            }}
          >
            {readableDate}
          </div>

          <div
            style={{
              display: "flex",
              marginTop: "22px",
              fontSize: "20px",
              color: theme.accentLight,
            }}
          >
            {`Var Paksh: ${weddingConfig.varPaksh.familyName} • ${weddingConfig.hashtag}`}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
