// Which colour palette the site uses. Tokens live in src/app/globals.css:
//   "lime"   → black + off-white + lime (dark)
//   "forest" → beige + forest green + electric purple (light, current)
export type Palette = "lime" | "forest";

export const PALETTE: Palette = "forest";

export const PALETTE_THEME_COLOR: Record<Palette, string> = {
  lime: "#0A0A0A",
  forest: "#EDE6D6",
};
