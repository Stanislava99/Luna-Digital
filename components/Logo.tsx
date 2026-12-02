import Link from "next/link";
import { CHIMNEY, LUNA_CLIP, LUNA_D, MARK_VIEWBOX, MOON_D, PANE_SIZE, ROOF_D, WINDOW_PANES, WORD_VIEWBOX } from "@/lib/brand";

/* Crescent moon with a house tucked inside and one lit window. */
export function LogoMark(_props: { gradient?: boolean } = {}) {
  return (
    <svg viewBox={MARK_VIEWBOX} className="logo__mark" aria-hidden="true">
      <path className="logo__moon" d={MOON_D} />
      <path className="logo__roof" d={ROOF_D} />
      <rect className="logo__roof-fill" {...CHIMNEY} />
      <g className="logo__window">
        {WINDOW_PANES.map((p) => (
          <rect key={`${p.x}-${p.y}`} {...p} width={PANE_SIZE} height={PANE_SIZE} rx="2" />
        ))}
      </g>
    </svg>
  );
}

/* "LUNA" is drawn as strokes (its A has no crossbar, like the artwork); "DIGITAL" is set in Montserrat. */
export function Wordmark() {
  return (
    <span className="logo__word">
      <svg viewBox={WORD_VIEWBOX} aria-hidden="true">
        <defs>
          <clipPath id="luna-cap">
            <rect {...LUNA_CLIP} />
          </clipPath>
        </defs>
        <g clipPath="url(#luna-cap)" className="logo__luna">
          {LUNA_D.map((d) => <path key={d} d={d} />)}
        </g>
        <text x="368" y="914" textLength="527" lengthAdjust="spacing" className="logo__digital">DIGITAL</text>
      </svg>
    </span>
  );
}

export function Logo({ href = "/" }: { href?: string; gradient?: boolean }) {
  return (
    <Link href={href} className="logo" aria-label="Luna Digital home">
      <LogoMark />
      <Wordmark />
    </Link>
  );
}
