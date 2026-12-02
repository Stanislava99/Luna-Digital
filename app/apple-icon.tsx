import { ImageResponse } from "next/og";
import { MarkArt } from "@/components/BrandArt";
import { BRAND } from "@/lib/brand";

/* Home-screen icon for iPhone, also a PNG fallback for crawlers that skip SVG favicons. */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: BRAND.navy }}>
        <MarkArt width={132} height={120} />
      </div>
    ),
    size,
  );
}
