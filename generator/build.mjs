import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import resumeContent from "../content/resume.json" with { type: "json" };
import { launchBrowser } from "./browser.mjs";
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
  const browser = await launchBrowser();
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
