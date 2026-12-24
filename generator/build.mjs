import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import resumeContent from "../content/resume.json" with { type: "json" };
import siteConfig from "../content/site-config.json" with { type: "json" };
import { launchBrowser } from "./browser.mjs";
import { resumeDesigns } from "./designs.mjs";
import {
  buildAtsPdfRedirectDocument,
  buildResumeDocument,
  buildRootDocument,
  buildSiteIndex,
  createPdfFileName
} from "./render.mjs";

const siteDirectory = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const allDirectory = resolve(siteDirectory, "all");
const atsDirectory = resolve(siteDirectory, "ats");
const designsDirectory = resolve(siteDirectory, "designs");

const legacyOutputs = ["current", "refined", "ats.html", ...resumeDesigns.map((design) => design.outputFile)];

const writeSitePages = async () => {
  await Promise.all(
    legacyOutputs.map((outputPath) => rm(resolve(siteDirectory, outputPath), { recursive: true, force: true }))
  );
  await Promise.all([
    mkdir(siteDirectory, { recursive: true }),
    mkdir(allDirectory, { recursive: true }),
    mkdir(atsDirectory, { recursive: true }),
    mkdir(designsDirectory, { recursive: true })
  ]);
  await Promise.all([
    writeFile(resolve(atsDirectory, "html.html"), buildResumeDocument(resumeContent, "ats")),
    writeFile(resolve(atsDirectory, "index.html"), buildAtsPdfRedirectDocument(resumeContent)),
    writeFile(resolve(allDirectory, "index.html"), buildSiteIndex(resumeContent, resumeDesigns, "..")),
    ...resumeDesigns.map((design) =>
      writeFile(resolve(designsDirectory, design.outputFile), buildResumeDocument(resumeContent, design.id))
    )
  ]);
};

const exportAtsPdf = async () => {
  const browser = await launchBrowser();
  const page = await browser.newPage();
  await page.goto(pathToFileURL(resolve(atsDirectory, "html.html")).href);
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
  writeFile(resolve(siteDirectory, "index.html"), buildRootDocument(resumeContent, resumeDesigns, siteConfig)),
  writeFile(resolve(siteDirectory, ".nojekyll"), ""),
  writeSitePages()
]);
await exportAtsPdf();
