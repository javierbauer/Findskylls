import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Montañismo.com — Equipo de Alpinismo en Español";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0c0a09",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Mountain silhouette */}
        <svg
          width="1200"
          height="400"
          viewBox="0 0 1200 400"
          style={{ position: "absolute", bottom: 0, left: 0 }}
        >
          <path
            d="M0,400 L200,180 L320,280 L500,80 L650,200 L800,120 L950,230 L1100,100 L1200,180 L1200,400 Z"
            fill="#1c1917"
          />
          <path
            d="M0,400 L150,260 L300,320 L450,200 L580,300 L720,230 L850,300 L1000,250 L1200,320 L1200,400 Z"
            fill="#292524"
          />
        </svg>

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
            zIndex: 1,
            paddingBottom: "80px",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
              <path d="M26 4 L46 44 H6 Z" fill="#f97316" opacity="0.9" />
              <path d="M26 4 L40 44 H12 Z" fill="#ea580c" opacity="0.6" />
              <path d="M12 44 L26 20 L40 44 Z" fill="#0c0a09" opacity="0.35" />
            </svg>
            <span style={{ fontSize: 44, fontWeight: 900, color: "#f5f5f4", letterSpacing: "-1px" }}>
              Montañismo.com
            </span>
          </div>

          <div
            style={{
              display: "flex",
              gap: "8px",
              marginTop: "4px",
            }}
          >
            <div
              style={{
                background: "#f97316",
                color: "#fff",
                fontSize: 13,
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: "4px",
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              Equipo Técnico
            </div>
            <div
              style={{
                background: "#292524",
                color: "#a8a29e",
                fontSize: 13,
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: "4px",
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              Reseñas Reales
            </div>
            <div
              style={{
                background: "#292524",
                color: "#a8a29e",
                fontSize: 13,
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: "4px",
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              Alta Montaña
            </div>
          </div>

          <p
            style={{
              fontSize: 22,
              color: "#a8a29e",
              marginTop: "8px",
              textAlign: "center",
              maxWidth: "700px",
              lineHeight: 1.4,
            }}
          >
            Arneses · Crampones · Piolets · Chaquetas técnicas
          </p>
        </div>
      </div>
    ),
    { ...size }
  );
}
