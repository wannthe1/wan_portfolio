import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const ogSize = { width: 1200, height: 630 };

/** Shared OpenGraph card renderer (system fonts only, so it never needs a network fetch). */
export function renderOg({ kicker, title, subtitle, tags }: { kicker: string; title: string; subtitle: string; tags: string[] }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#212121",
          backgroundImage:
            "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(255,255,255,0.08), transparent), linear-gradient(#2c2c2c 1px, transparent 1px), linear-gradient(90deg, #2c2c2c 1px, transparent 1px)",
          backgroundSize: "100% 100%, 48px 48px, 48px 48px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#e0e0e0" }}>
          <span style={{ color: "#ffffff", fontWeight: 700 }}>&lt;/&gt;</span>
          <span>{profile.nickname.toLowerCase()}.dev</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 26, color: "#e0e0e0" }}>{kicker}</div>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1000 }}>{title}</div>
          <div style={{ fontSize: 28, color: "#e0e0e0", maxWidth: 980, lineHeight: 1.35 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {tags.slice(0, 5).map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                fontSize: 22,
                padding: "8px 18px",
                borderRadius: 999,
                border: "1px solid #616161",
                background: "#212121",
                color: "#e0e0e0",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    ogSize,
  );
}
