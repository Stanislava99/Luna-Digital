/* Logo pieces drawn with plain SVG attributes (no CSS classes), for the generated
   apple icon and share image, which render outside the page and its stylesheet. */
import { BRAND, CHIMNEY, LUNA_CLIP, LUNA_D, LUNA_STROKE, MARK_VIEWBOX, MOON_D, PANE_SIZE, ROOF_D, ROOF_WIDTH, WINDOW_PANES, WORD_VIEWBOX } from "@/lib/brand";

export function MarkArt({ width, height, moon = BRAND.cream, house = BRAND.white }: { width: number; height: number; moon?: string; house?: string }) {
  return (
    <svg width={width} height={height} viewBox={MARK_VIEWBOX}>
      <path d={MOON_D} fill={moon} />
      <path d={ROOF_D} fill="none" stroke={house} strokeWidth={ROOF_WIDTH} />
      <rect x={CHIMNEY.x} y={CHIMNEY.y} width={CHIMNEY.width} height={CHIMNEY.height} fill={house} />
      {WINDOW_PANES.map((p) => (
        <rect key={`${p.x}-${p.y}`} x={p.x} y={p.y} width={PANE_SIZE} height={PANE_SIZE} rx={2} fill={BRAND.amber} />
      ))}
    </svg>
  );
}

/* Just the LUNA letters (the DIGITAL line is set as text by the caller). */
export function LunaArt({ width, color = BRAND.white }: { width: number; color?: string }) {
  const [, , vw] = WORD_VIEWBOX.split(" ").map(Number);
  const height = Math.round((width * LUNA_CLIP.height) / vw);
  return (
    <svg width={width} height={height} viewBox={`266 ${LUNA_CLIP.y} ${vw} ${LUNA_CLIP.height}`}>
      {LUNA_D.map((d) => (
        <path key={d} d={d} fill="none" stroke={color} strokeWidth={LUNA_STROKE} />
      ))}
    </svg>
  );
}
