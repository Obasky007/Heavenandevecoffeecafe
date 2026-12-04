import { ImageResponse } from "next/og";

export const alt = "Heaven & Eve Coffee Café, Lagos";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f4efe6",
          color: "#1a120c",
          padding: "52px",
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
            border: "2px solid rgba(26,18,12,0.18)",
            borderRadius: "28px",
            background: "linear-gradient(145deg, #f8f3eb 0%, #ebe2d2 100%)",
          }}
        >
          <div
            style={{
              fontSize: 24,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "#6b4d36",
              marginBottom: 24,
            }}
          >
            Ketu · Lagos
          </div>
          <div
            style={{
              fontSize: 76,
              fontWeight: 600,
              letterSpacing: "-0.04em",
            }}
          >
            HEAVEN &amp; EVE
          </div>
          <div
            style={{
              fontSize: 28,
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              marginTop: 18,
              color: "#4a3528",
            }}
          >
            Coffee Café
          </div>
          <div
            style={{
              width: 80,
              height: 2,
              background: "#b85c3b",
              marginTop: 34,
            }}
          />
          <div
            style={{
              fontSize: 24,
              color: "#6b4d36",
              marginTop: 24,
            }}
          >
            Coffee, food &amp; a little escape.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
