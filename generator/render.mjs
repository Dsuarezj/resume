import { atsStyles } from "./ats-styles.mjs";
import {
  renderEducation,
  renderEntrepreneurship,
  renderExperience,
  renderHeader,
  renderLanguages,
  renderSectionNavigation,
  renderSkills,
  renderSkipLink,
  renderSummary
} from "./components.mjs";
import { resumeDesigns } from "./designs.mjs";
import { renderReferenceBody } from "./reference-components.mjs";

const atsDesign = {
  id: "ats",
  name: "Applicant tracking system friendly",
  animated: false,
  styles: atsStyles
};

const findDesign = (variant) => {
  const design = variant === "ats" ? atsDesign : resumeDesigns.find(({ id }) => id === variant);

  if (!design) {
    throw new Error(`Unsupported resume variant: ${variant}`);
  }

  return design;
};

const siteIndexStyles = `
  :root {
    color-scheme: dark;
    font-family: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
    background: #08090d;
    color: #f2f4e8;
  }

  * {
    box-sizing: border-box;
  }

  body {
    max-width: 1200px;
    padding: clamp(1.25rem, 5vw, 5rem);
    margin: 0 auto;
  }

  header {
    max-width: 850px;
    margin-bottom: 3rem;
  }

  h1 {
    margin: 0 0 1rem;
    font-size: clamp(2.5rem, 7vw, 6rem);
    letter-spacing: -0.07em;
    line-height: 0.95;
  }

  header p {
    color: #a9adbd;
    line-height: 1.7;
  }

  h2 {
    margin: 0 0 1rem;
    color: #48dcff;
    font-size: 0.8rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  section {
    margin-bottom: 3rem;
  }

  ul {
    padding: 0;
    margin: 0;
    list-style: none;
  }

  .ats-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }

  .ats-list li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem;
    padding: 1.25rem;
    background: #12141c;
    border: 1px solid #343848;
  }

  .ats-list strong {
    flex: 1 1 100%;
  }

  .design-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
  }

  .design-card {
    display: flex;
    flex-direction: column;
    padding: 1.5rem;
    background: #12141c;
    border: 1px solid #343848;
  }

  .design-card:hover,
  .design-card:focus-within {
    border-color: #c6ff3d;
  }

  .card-meta {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    margin: 0 0 1.5rem;
    color: #48dcff;
    font-size: 0.75rem;
  }

  .motion {
    color: #ff5aa5;
  }

  .design-card h3 {
    margin: 0 0 0.75rem;
    font-size: 1.35rem;
  }

  .design-card > p {
    margin: 0 0 1.5rem;
    color: #a9adbd;
    line-height: 1.6;
  }

  .design-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: auto;
  }

  .design-links a,
  .ats-list a {
    display: inline-flex;
    align-items: center;
    min-height: 2.75rem;
    padding: 0.5rem 1rem;
    color: #08090d;
    background: #c6ff3d;
    font-weight: 700;
    text-decoration: none;
  }

  .design-links a + a {
    color: #c6ff3d;
    background: transparent;
    border: 1px solid #c6ff3d;
  }

  a:hover,
  a:focus-visible {
    background: #f2f4e8;
    color: #08090d;
  }

  a:focus-visible {
    outline: 3px solid #48dcff;
    outline-offset: 3px;
  }

  @media (max-width: 900px) {
    .design-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 640px) {
    .design-grid,
    .ats-list {
      grid-template-columns: 1fr;
    }
  }
`;

const renderResumeSections = (content, variant) => `
  ${renderHeader(content.identity, content.contact, variant)}
  ${renderSummary(content.summary)}
  ${renderExperience(content.experience, variant)}
  ${content.entrepreneurship ? renderEntrepreneurship(content.entrepreneurship, variant) : ""}
  <div class="details">
    ${renderSkills(content.skills)}
    ${renderEducation(content.education)}
    ${renderLanguages(content.languages)}
  </div>
`;

const renderStandardBody = (content, variant) => `
  ${renderSkipLink()}
  ${variant !== "ats" ? renderSectionNavigation() : ""}
  <main id="resume" class="resume">
    ${renderResumeSections(content, variant)}
  </main>
`;

export const buildResumeDocument = (content, variant) => {
  const design = findDesign(variant);
  const { name, title } = content.identity;
  const body =
    design.layout === "reference" ? renderReferenceBody(content, design.theme) : renderStandardBody(content, variant);

  return `<!doctype html>
<html lang="en" data-variant="${variant}" data-motion="${design.animated ? "animated" : "static"}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${design.name} resume for ${name}, ${title}." />
    <meta name="color-scheme" content="light dark" />
    <title>${name} | ${title}</title>
    <style>
      ${design.styles}
    </style>
  </head>
  <body>
    ${body}
    ${design.script ? `<script>${design.script}</script>` : ""}
  </body>
</html>
`.replaceAll(/[ \t]+$/gm, "");
};

const renderDesignCard = (design, designIndex, basePath) => `
  <li class="design-card">
    <p class="card-meta">
      <span>${String(designIndex + 1).padStart(2, "0")} · ${design.collection}</span>
      <span class="motion">${design.animated ? "motion" : "static"}</span>
    </p>
    <h3>${design.name}</h3>
    <p>${design.description}</p>
    <p class="design-links"><a href="${basePath}/designs/${design.outputFile}" aria-label="${design.name}">${design.name}</a></p>
  </li>
`;

export const createPdfFileName = (name) =>
  `${name
    .normalize("NFD")
    .replaceAll(/\p{Diacritic}/gu, "")
    .replaceAll(" ", "_")}_CV.pdf`;

export const buildSiteIndex = (content, designs, basePath = ".") => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      name="description"
      content="${designs.length} visual resume directions for ${content.identity.name}."
    />
    <title>${content.identity.name} | Resume Design Lab</title>
    <style>${siteIndexStyles}</style>
  </head>
  <body>
    <header>
      <p>DESIGN_LAB / ${String(designs.length).padStart(2, "0")}</p>
      <h1>Choose a resume direction.</h1>
      <p>
        ${designs.length} responsive and accessible designs for one resume.
        Animated variants respect reduced-motion preferences.
      </p>
    </header>
    <main>
      <section aria-labelledby="ats-title">
        <h2 id="ats-title">Applicant tracking system version</h2>
        <ul class="ats-list">
          <li>
            <strong>Applicant tracking system friendly</strong>
            <a href="${basePath}/ats/html.html">ATS HTML</a>
            <a href="${basePath}/${createPdfFileName(content.identity.name)}">ATS PDF</a>
          </li>
        </ul>
      </section>
      <section aria-labelledby="designs-title">
        <h2 id="designs-title">All designs</h2>
        <ul class="design-grid">${designs.map((design, designIndex) => renderDesignCard(design, designIndex, basePath)).join("")}
        </ul>
      </section>
    </main>
  </body>
</html>
`;

export const buildRootDocument = (content, designs, siteConfig) =>
  siteConfig.showAllAtRoot ? buildSiteIndex(content, designs) : buildResumeDocument(content, siteConfig.defaultDesign);

export const buildAtsPdfRedirectDocument = (content) => {
  const pdfPath = `../${createPdfFileName(content.identity.name)}`;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="refresh" content="0; url=${pdfPath}" />
    <link rel="canonical" href="${pdfPath}" />
    <title>${content.identity.name} | ATS PDF</title>
  </head>
  <body>
    <p><a href="${pdfPath}">Open ATS PDF</a></p>
  </body>
</html>
`;
};
