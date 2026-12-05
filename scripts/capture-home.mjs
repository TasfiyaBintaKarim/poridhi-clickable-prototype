/* Capture homepage screenshots and package them into a ZIP.
   Run: node scripts/capture-home.mjs
   Requires a dev server on http://localhost:5173/ */
import { chromium } from "playwright";
import { mkdirSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const OUT = join(ROOT, "screenshots");
const URL_BASE = "http://localhost:5173/";

if (!existsSync(OUT)) mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();

/* ---------- Desktop captures ---------- */
const desktop = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2,
});
const page = await desktop.newPage();

const errors = [];
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});
page.on("pageerror", (e) => errors.push(String(e)));

await page.goto(URL_BASE, { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(2500);

/* --- 1. Full page (entire homepage, stitched) --- */
await page.screenshot({
  path: join(OUT, "01-homepage-full.png"),
  fullPage: true,
});
console.log("captured 01-homepage-full.png");

/* --- 2. Viewport hero --- */
await page.screenshot({ path: join(OUT, "02-hero-viewport.png") });
console.log("captured 02-hero-viewport.png");

/* --- 3. Section-by-section capture --- */
const sections = [
  { name: "hero", selector: ".hero" },
  { name: "ecosystem", selector: ".section-muted" },
  { name: "tracks", selector: ".section" },
  { name: "features", selector: ".feature-split" },
  { name: "pricing-band", selector: ".pricing-band" },
  { name: "cta", selector: ".cta-panel" },
  { name: "footer", selector: ".footer" },
];

let index = 3;
for (const s of sections) {
  const el = await page.$(s.selector);
  if (!el) {
    console.log(`SKIP ${s.name} (${s.selector} not found)`);
    continue;
  }
  const num = String(index).padStart(2, "0");
  try {
    await el.screenshot({ path: join(OUT, `${num}-section-${s.name}.png`) });
    console.log(`captured ${num}-section-${s.name}.png`);
  } catch (e) {
    console.log(`SKIP ${s.name}: ${e.message}`);
  }
  index++;
}

/* ---------- Mobile capture ---------- */
const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
const mpage = await mobile.newPage();
await mpage.goto(URL_BASE, { waitUntil: "networkidle", timeout: 60000 });
await mpage.waitForTimeout(2000);

/* Detect horizontal overflow — a symptom of the topbar not fitting. */
const overflow = await mpage.evaluate(() => {
  const docW = document.documentElement.clientWidth;
  const offenders = [];
  for (const el of document.querySelectorAll("body *")) {
    const r = el.getBoundingClientRect();
    if (r.width === 0) continue;
    if (r.right > docW + 1) {
      offenders.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className && el.className.baseVal !== undefined
          ? el.className.baseVal
          : String(el.className || "")).slice(0, 50),
        right: Math.round(r.right),
      });
    }
  }
  return {
    docW,
    scrollW: document.documentElement.scrollWidth,
    offenders: offenders.slice(0, 12),
  };
});
console.log(
  `\nMobile viewport ${overflow.docW}px | scrollWidth ${overflow.scrollW}px`
);
if (overflow.scrollW > overflow.docW + 1) {
  console.log("  HORIZONTAL OVERFLOW DETECTED:");
  for (const o of overflow.offenders) {
    console.log(`    - ${o.tag}.${o.cls} right=${o.right}`);
  }
} else {
  console.log("  No horizontal overflow. Good.");
}

await mpage.screenshot({ path: join(OUT, "20-homepage-mobile.png"), fullPage: true });
console.log("captured 20-homepage-mobile.png");
await mpage.screenshot({ path: join(OUT, "21-hero-mobile.png") });
console.log("captured 21-hero-mobile.png");

await browser.close();

/* ---------- Package as ZIP ---------- */
const stage = join(ROOT, ".zip-stage");
if (!existsSync(stage)) mkdirSync(stage, { recursive: true });

/* Reuse the already-captured PNGs from OUT into the stage folder. */
const { readdirSync, copyFileSync } = await import("node:fs");
for (const f of readdirSync(OUT)) {
  if (f.endsWith(".png")) copyFileSync(join(OUT, f), join(stage, f));
}

const readme = [
  "Poridhi clickable prototype - homepage screenshots",
  "",
  "Captured from http://localhost:5173/ (Vite dev server).",
  "",
  "Files:",
  ...readdirSync(OUT)
    .filter((f) => f.endsWith(".png"))
    .sort()
    .map((f) => `  ${f}`),
  "",
  "01 = full stitched homepage at 1440x900 (2x scale)",
  "02 = above-the-fold hero at 1440x900",
  "03+ = individual sections",
  "20/21 = mobile at 390x844",
].join("\n");
writeFileSync(join(stage, "README.txt"), readme);

const zipPath = join(ROOT, "poridhi-homepage-screenshots.zip");
if (existsSync(zipPath)) {
  execFileSync("powershell", [
    "-NoProfile", "-Command", `Remove-Item -LiteralPath '${zipPath}' -Force`,
  ]);
}
execFileSync("powershell", [
  "-NoProfile",
  "-Command",
  `Compress-Archive -Path '${join(stage, "*")}' -DestinationPath '${zipPath}' -Force`,
]);

console.log("\nZIP written:", zipPath);
if (errors.length) {
  console.log("\nPage errors observed:");
  for (const e of errors.slice(0, 10)) console.log("  -", e);
} else {
  console.log("No console/page errors during capture.");
}
