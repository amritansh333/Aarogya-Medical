import { ImageResponse } from "next/og";

export const alt = "Aarogya Medical - Pharmacy in Kanpur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F7FAF8", color: "#142B45", padding: "70px", position: "relative" }}>
        <div style={{ position: "absolute", right: "-120px", bottom: "-160px", width: "520px", height: "520px", borderRadius: "260px", background: "#087F5B", opacity: 0.12 }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div style={{ width: "64px", height: "64px", borderRadius: "18px", background: "#087F5B", color: "white", display: "flex", alignItems: "center", justifyItems: "center", justifyContent: "center", fontSize: "34px", fontWeight: 800 }}>+</div>
            <div style={{ display: "flex", flexDirection: "column" }}><div style={{ fontSize: "30px", fontWeight: 800 }}>Aarogya Medical</div><div style={{ fontSize: "16px", color: "#718078", letterSpacing: "3px" }}>COMMUNITY PHARMACY</div></div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}><div style={{ fontSize: "72px", lineHeight: 1, fontWeight: 800, maxWidth: "850px" }}>Care close to home.</div><div style={{ marginTop: "22px", fontSize: "28px", color: "#087F5B", fontWeight: 700 }}>Medicine information · Kanpur, Uttar Pradesh</div></div>
        </div>
      </div>
    ),
    { ...size },
  );
}
