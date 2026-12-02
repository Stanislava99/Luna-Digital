import { ImageResponse } from "next/og";
import { LunaArt, MarkArt } from "@/components/BrandArt";
import { BRAND } from "@/lib/brand";

/* Share image for links on WhatsApp, Facebook, LinkedIn, X and Google Discover. */
export const alt = "Luna Digital · Booking websites for holiday rentals and small businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 80px",
          background: `radial-gradient(circle at 85% 15%, #16204a 0%, ${BRAND.navy} 60%)`,
          color: BRAND.white,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          <MarkArt width={92} height={84} />
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <LunaArt width={200} />
            <div style={{ display: "flex", fontSize: 17, letterSpacing: 15.5, color: BRAND.white }}>DIGITAL</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 82, lineHeight: 1.05, letterSpacing: -2, fontFamily: "serif", color: BRAND.cream }}>
            Booking websites for holiday rentals
          </div>
          <div style={{ fontSize: 30, color: "#a9aec4" }}>Online booking · Airbnb &amp; Booking.com calendar sync</div>
        </div>
        <div style={{ fontSize: 28, color: BRAND.amber, fontWeight: 600 }}>lunadigital.pro</div>
      </div>
    ),
    size,
  );
}
