import { ImageResponse } from "next/og";

export const alt = "FirmaCode — Software que vira produto";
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
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          background: "#15161D",
          color: "#F5F2EA",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>
          Firma<span style={{ color: "#C8F23A" }}>Code</span>
        </div>
        <div style={{ display: "flex", marginTop: 40, fontSize: 88, fontWeight: 700, lineHeight: 1.1 }}>
          Software que vira produto
        </div>
        <div style={{ display: "flex", marginTop: 32, width: 320, height: 12, borderRadius: 6, background: "#C8F23A" }} />
        <div style={{ display: "flex", marginTop: 40, fontSize: 34, color: "#A9ABBD" }}>
          Produtos por assinatura, software sob medida e consultoria em TI
        </div>
      </div>
    ),
    size,
  );
}
