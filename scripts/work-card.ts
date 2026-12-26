// Draws a work's picture (1280x640) from one of the HTML files in scripts/work-cards/:
//   node scripts/work-card.ts scripts/work-cards/hibikaeri.html public/images/hibikaeri.png
// The pictures are drawn rather than supplied, so every work on /made/ has the same layout
// and leaves the top right corner clear for the trim.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [source, target] = process.argv.slice(2);
if (!source || !target) {
  throw new Error("Usage: node scripts/work-card.ts <scripts/work-cards/name.html> <public/images/name.png>");
}
const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
if (!existsSync(chrome)) {
  throw new Error(`Chrome was not found at ${chrome}. Set CHROME to the path of a Chrome or Chromium binary.`);
}
execFileSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--window-size=1280,640",
    // Waits for the fonts, which the page loads from node_modules.
    "--virtual-time-budget=3000",
    `--screenshot=${resolve(target)}`,
    pathToFileURL(resolve(source)).href,
  ],
  { stdio: "ignore" },
);
