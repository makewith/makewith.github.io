import f1 from "@fontsource/zen-maru-gothic/files/zen-maru-gothic-japanese-700-normal-1.woff2?url";
import f3 from "@fontsource/zen-maru-gothic/files/zen-maru-gothic-japanese-700-normal-3.woff2?url";
import f4 from "@fontsource/zen-maru-gothic/files/zen-maru-gothic-japanese-700-normal-4.woff2?url";
import f5 from "@fontsource/zen-maru-gothic/files/zen-maru-gothic-japanese-700-normal-5.woff2?url";
import f7 from "@fontsource/zen-maru-gothic/files/zen-maru-gothic-japanese-700-normal-7.woff2?url";

// The Zen Maru Gothic 700 slices that hold the home page heading's characters. The heading is the largest text on
// the first screen, so a swap from the fallback face shows there most; preloading just these slices lets it arrive
// in time. hero-fonts.test.ts fails when the tagline or the font version changes which slices are needed.
export const heroFontFiles: Record<string, string> = {
  "zen-maru-gothic-japanese-700-normal-1.woff2": f1,
  "zen-maru-gothic-japanese-700-normal-3.woff2": f3,
  "zen-maru-gothic-japanese-700-normal-4.woff2": f4,
  "zen-maru-gothic-japanese-700-normal-5.woff2": f5,
  "zen-maru-gothic-japanese-700-normal-7.woff2": f7,
};
