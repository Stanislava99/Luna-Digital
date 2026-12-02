/* Brand logo geometry and colours, shared by the site logo, favicon, apple icon and share image.
   Coordinates are traced from the logo artwork. */

export const BRAND = {
  navy: "#050b1f",
  cream: "#fbecd8",
  amber: "#f2b851",
  white: "#ffffff",
};

/* Crescent + house mark. Use with viewBox MARK_VIEWBOX. */
export const MARK_VIEWBOX = "418 262 414 376";
export const MOON_D = "M690 274A188 188 0 1 0 695 622A177 177 0 1 1 690 274Z";
export const ROOF_D = "M538 542L670 452L818 552";
export const ROOF_WIDTH = 17;
export const CHIMNEY = { x: 749, y: 458, width: 28, height: 56 };
export const WINDOW_PANES = [
  { x: 647, y: 530 },
  { x: 675, y: 530 },
  { x: 647, y: 558 },
  { x: 675, y: 558 },
];
export const PANE_SIZE = 23;

/* "LUNA" strokes, clipped to the cap band LUNA_CLIP. Use with viewBox WORD_VIEWBOX. */
export const WORD_VIEWBOX = "266 698 730 222";
export const LUNA_CLIP = { x: 260, y: 703, width: 740, height: 115 };
export const LUNA_STROKE = 22;
export const LUNA_D = [
  "M286 690V807H398",
  "M479 690V767A40 40 0 0 0 519 807H537A40 40 0 0 0 577 767V690",
  "M666 830V708L774 813V690",
  "M846 832L916 696L986 832",
];
