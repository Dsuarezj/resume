import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { chromium } from "playwright";

import resumeContent from "../content/resume.json" with { type: "json" };
import { resumeDesigns } from "./designs.mjs";
import { buildResumeDocument, buildSiteIndex, createPdfFileName } from "./render.mjs";

const siteDirectory = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// Legacy edition output from the two-edition site. The build removes these
// folders so a fresh build never leaves stale edition pages behind.
const legacyEditionDirectories = ["current", "refined"];

const writeSitePages = async () => {
  await Promise.all(
    legacyEditionDirectories.map((directory) => rm(resolve(siteDirectory, directory), { recursive: true, force: true }))
  );
  await mkdir(siteDirectory, { recursive: true });
  await Promise.all([
    writeFile(resolve(siteDirectory, "ats.html"), buildResumeDocument(resumeContent, "ats")),
    ...resumeDesigns.map((design) =>
      writeFile(resolve(siteDirectory, design.outputFile), buildResumeDocument(resumeContent, design.id))
    )
  ]);
};

const exportAtsPdf = async () => {
  // Prefer the locally installed Google Chrome (the original behaviour);
  // fall back to a Chrome/Chromium binary named by CHROME_EXECUTABLE_PATH,
  // then to Playwright's bundled Chromium, so the build also works on
  // machines without Chrome installed.
  const browser = await chromium
    .launch({ channel: "chrome" })
    .catch(() =>
      process.env.CHROME_EXECUTABLE_PATH
        ? chromium.launch({ executablePath: process.env.CHROME_EXECUTABLE_PATH })
        : chromium.launch()
    );
  const page = await browser.newPage();
  await page.goto(pathToFileURL(resolve(siteDirectory, "ats.html")).href);
  await page.pdf({
    path: resolve(siteDirectory, createPdfFileName(resumeContent.identity.name)),
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true
  });
  await page.close();
  await browser.close();
};

await Promise.all([
  writeFile(resolve(siteDirectory, "index.html"), buildSiteIndex(resumeContent, resumeDesigns)),
  writeFile(resolve(siteDirectory, ".nojekyll"), ""),
  writeSitePages()
]);
await exportAtsPdf();
