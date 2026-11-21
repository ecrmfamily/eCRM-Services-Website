import { readFileSync } from "node:fs";
import { join } from "node:path";

import { ImageResponse } from "next/og";

const logoSrc = `data:image/png;base64,${readFileSync(join(process.cwd(), "public/logo.png")).toString("base64")}`;

export const alt = "eCRM Services — Software for the way your business works.";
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
          justifyContent: "space-between",
          background: "#141414",
          color: "#ffffff",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <img src={logoSrc} width={84} height={84} alt="" />
          <div style={{ marginLeft: 20, fontSize: 32, fontWeight: 700 }}>
            eCRM Services
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 900 }}>
            Software for the way your business works.
          </div>
          <div style={{ marginTop: 24, fontSize: 28, color: "#D5DCE3" }}>
            Custom software, apps, and business products
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
