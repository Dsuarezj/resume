import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { launchBrowser } from "./browser.mjs";
import { resumeDesigns } from "./designs.mjs";

const siteDirectory = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const screenshotsDirectory = resolve(siteDirectory, "screenshots", "mobile");
const mobileViewport = { width: 390, height: 844 };

const pagesToCapture = [
  { id: "ats", name: "ATS", outputFile: "ats/html.html" },
  ...resumeDesigns.map(({ id, name, outputFile }) => ({ id, name, outputFile: `designs/${outputFile}` }))
];

const measureHorizontalOverflow = (page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

const waitForEntranceAnimations = (page) =>
  page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((animation) => Number.isFinite(animation.effect.getComputedTiming().endTime))
        .map((animation) => animation.finished)
    )
  );

const captureMobilePage = async (context, pageToCapture) => {
  const page = await context.newPage();
  await page.goto(pathToFileURL(resolve(siteDirectory, pageToCapture.outputFile)).href);
  await waitForEntranceAnimations(page);
  await page.screenshot({ path: resolve(screenshotsDirectory, `${pageToCapture.id}.png`), fullPage: true });
  const horizontalOverflow = await measureHorizontalOverflow(page);
  await page.close();

  return { ...pageToCapture, horizontalOverflow };
};

const renderOverviewCard = ({ id, name, horizontalOverflow }) => `
  <figure>
    <figcaption>${name}${horizontalOverflow > 0 ? ` · overflow ${horizontalOverflow}px` : ""}</figcaption>
    <a href="./${id}.png"><img src="./${id}.png" alt="${name} on a ${mobileViewport.width}px screen" /></a>
  </figure>
`;

const renderOverview = (capturedPages) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Mobile overview</title>
    <style>
      body { margin: 0; padding: 32px; background: #1b1d24; color: #f2f4e8; font-family: system-ui, sans-serif; }
      main { display: grid; grid-template-columns: repeat(6, ${mobileViewport.width}px); gap: 32px; }
      figure { margin: 0; }
      figcaption { margin-bottom: 8px; font-weight: 700; }
      a { display: block; height: ${mobileViewport.height * 1.5}px; overflow: hidden; outline: 1px solid #4a4e5e; }
      img { display: block; width: ${mobileViewport.width}px; }
    </style>
  </head>
  <body>
    <main>${capturedPages.map(renderOverviewCard).join("")}</main>
  </body>
</html>
`;

await rm(screenshotsDirectory, { recursive: true, force: true });
await mkdir(screenshotsDirectory, { recursive: true });

const browser = await launchBrowser();
const mobileContext = await browser.newContext({
  viewport: mobileViewport,
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  reducedMotion: "reduce"
});
const capturedPages = [];
for (const pageToCapture of pagesToCapture) {
  capturedPages.push(await captureMobilePage(mobileContext, pageToCapture));
}

const overviewPath = resolve(screenshotsDirectory, "index.html");
await writeFile(overviewPath, renderOverview(capturedPages));

const overviewPage = await browser.newPage({ viewport: { width: 2600, height: 1000 } });
await overviewPage.goto(pathToFileURL(overviewPath).href);
await overviewPage.screenshot({ path: resolve(screenshotsDirectory, "overview.png"), fullPage: true });
await browser.close();

for (const { name, horizontalOverflow } of capturedPages.filter(({ horizontalOverflow }) => horizontalOverflow > 0)) {
  console.warn(`${name} overflows horizontally by ${horizontalOverflow}px`);
}
console.log(`Saved ${capturedPages.length} mobile screenshots in ${screenshotsDirectory}`);
