import { describe, expect, it } from "vitest";

import resumeContent from "../content/resume.json" with { type: "json" };
import { resumeDesigns } from "./designs.mjs";
import {
  buildAtsPdfRedirectDocument,
  buildResumeDocument,
  buildRootDocument,
  buildSiteIndex,
  createPdfFileName
} from "./render.mjs";

describe("resume document", () => {
  it("should render the single combined content when using either presentation", () => {
    const consoleDocument = buildResumeDocument(resumeContent, "console");
    const atsDocument = buildResumeDocument(resumeContent, "ats");

    for (const documentContent of [consoleDocument, atsDocument]) {
      expect(documentContent).toContain("Denisse Suárez");
      expect(documentContent).toContain("Senior Product Engineer");
      expect(documentContent).toContain(resumeContent.identity.specialization);
      expect(documentContent).toContain("Porsche Digital");
      expect(documentContent).toContain("Thoughtworks");
      expect(documentContent).toContain("Mi Bus UIO");
      expect(documentContent).toContain("publish pages without developer support");
      expect(documentContent).toContain("A/B tests");
      expect(documentContent).toContain("Incremental Static Regeneration");
      expect(documentContent).toContain("DynamoDB");
      expect(documentContent).toContain("PostgreSQL");
      expect(documentContent).toContain("Docker");
      expect(documentContent).toContain("Kubernetes");
      expect(documentContent).toContain("microservices");
      expect(documentContent).toContain("DynamoDB to MySQL");
      expect(documentContent).toContain("Apache Kafka");
      expect(documentContent).toContain("85 market sites in 14 languages");
      expect(documentContent).toContain("Internationalization (i18n)");
      expect(documentContent).toContain("Localization (l10n)");
      expect(documentContent).toContain("Secure by Design");
      expect(documentContent).not.toContain("portrait.jpg");
      expect(documentContent).not.toContain("tel:");
      expect(documentContent).not.toContain("Driveflex");
    }
  });

  it.each(["blueprint", "reference-minimal", "ats"])(
    "should keep the three summary paragraphs separate when rendering %s",
    (variant) => {
      const documentContent = buildResumeDocument(resumeContent, variant);
      const paragraphs = [...documentContent.matchAll(/<p>([^<]+)<\/p>/g)].map((match) => match[1]);

      expect(resumeContent.summary).toHaveLength(3);
      expect(paragraphs).toEqual(expect.arrayContaining(resumeContent.summary));
    }
  );

  it("should show the company before the job title and location when rendering Blueprint experience", () => {
    const blueprintDocument = buildResumeDocument(resumeContent, "blueprint");
    const text = blueprintDocument.replaceAll(/<[^>]+>/g, " ").replaceAll(/\s+/g, " ");

    expect(text).toContain("Porsche Digital Senior Product Engineer Barcelona, Spain Aug 2022 to Present");
    expect(text).toContain(
      "Thoughtworks Senior Full-Stack Engineer Barcelona, Spain &amp; Quito, Ecuador Aug 2016 to Jul 2022"
    );
  });

  it("should not render a selected-impact section on the web designs", () => {
    const workbenchDocument = buildResumeDocument(resumeContent, "workbench");

    expect(workbenchDocument).not.toContain("Selected Impact");
    expect(workbenchDocument).toContain('aria-label="Denisse Suárez on LinkedIn"');
    expect(workbenchDocument).toContain('class="details"');
  });

  it("should expose accessible landmarks and descriptive contact links when rendered", () => {
    const consoleDocument = buildResumeDocument(resumeContent, "console");

    expect(consoleDocument).toContain("<main");
    expect(consoleDocument).toContain("<header");
    expect(consoleDocument).toContain("<address");
    expect(consoleDocument).toContain('aria-label="Email Denisse Suárez"');
    expect(consoleDocument).toContain('aria-label="Denisse Suárez on GitHub"');
    expect(consoleDocument).toContain('href="#professional-experience"');
  });

  it("should include print margins without a portrait when using the ATS variant", () => {
    const atsDocument = buildResumeDocument(resumeContent, "ats");

    expect(atsDocument).toContain('data-variant="ats"');
    expect(atsDocument).toContain("margin: 15mm");
    expect(atsDocument).toContain("Applicant tracking system friendly resume");
    expect(atsDocument).not.toContain("portrait.jpg");
    expect(atsDocument).not.toContain("Selected Impact");
  });

  it("should explain what the work was about when rendering the ATS experience", () => {
    const atsDocument = buildResumeDocument(resumeContent, "ats");

    expect(atsDocument).toContain("a content platform serving 85 market sites in 14 languages");
    expect(atsDocument).toContain("20,000+ pages from Sitecore to Storyblok");
    expect(atsDocument).toContain("99.9% of pages went live without developer intervention");
    expect(atsDocument).toMatch(/<li>[^<]*subscription platform[^<]*manual work by over 80%[^<]*<\/li>/);
    expect(atsDocument).not.toContain("AI-assisted TypeScript");
    expect(atsDocument).toContain("Incremental Static Regeneration (ISR)");
    expect(atsDocument).toContain("CDN (content delivery network)");
    expect(atsDocument).toContain("Prototype.lab()");
    expect(atsDocument).toContain("Languages");
    expect(atsDocument).not.toContain("Automated publishing on Porsche’s global website.");
  });

  it.each(["ats", "blueprint"])(
    "should show migration testing before content deduplication as separate projects when rendering %s",
    (variant) => {
      const documentContent = buildResumeDocument(resumeContent, variant);
      const items = [...documentContent.matchAll(/<li>([^<]+)<\/li>/g)].map((match) => match[1]);
      const testingIndex = items.findIndex((item) => item.includes("TypeScript") && item.includes("40 hours to 2"));
      const deduplicationIndex = items.findIndex(
        (item) => item.includes("BGE-M3") && item.includes("5,243 duplicate modules")
      );

      expect(testingIndex).toBeGreaterThanOrEqual(0);
      expect(deduplicationIndex).toBeGreaterThan(testingIndex);
      expect(documentContent).toContain("Model Context Protocol (MCP)");
    }
  );

  it("should provide twenty-eight distinct accessible responsive designs when building the portfolio", () => {
    expect(resumeDesigns).toHaveLength(28);
    expect(new Set(resumeDesigns.map(({ id }) => id)).size).toBe(28);
    expect(new Set(resumeDesigns.map(({ outputFile }) => outputFile)).size).toBe(28);
    expect(resumeDesigns.some(({ animated }) => animated)).toBe(true);
    expect(resumeDesigns.some(({ animated }) => !animated)).toBe(true);

    for (const design of resumeDesigns) {
      const designDocument = buildResumeDocument(resumeContent, design.id);

      expect(designDocument).toContain(`data-variant="${design.id}"`);
      expect(designDocument).toContain(`data-motion="${design.animated ? "animated" : "static"}"`);
      expect(designDocument).toContain("@media (max-width:");
      expect(designDocument).toContain("prefers-reduced-motion");
    }
  });

  it("should not number the roles when rendering any design", () => {
    for (const design of resumeDesigns) {
      const designDocument = buildResumeDocument(resumeContent, design.id);

      expect(designDocument).not.toContain("role-marker");
      expect(designDocument).not.toContain("LEVEL");
      expect(designDocument).not.toContain("SECTION::");
    }
  });

  it("should not ship an interactive script now that no design has impact commands", () => {
    const workbenchDocument = buildResumeDocument(resumeContent, "workbench");
    const minimalDocument = buildResumeDocument(resumeContent, "minimal");

    expect(workbenchDocument).not.toContain("<script>");
    expect(minimalDocument).not.toContain("<script>");
  });

  it("should render the reference layouts with the shared content when using the reference designs", () => {
    const referenceDesigns = resumeDesigns.filter(({ collection }) => collection === "Reference");

    expect(referenceDesigns).toHaveLength(7);

    for (const design of referenceDesigns) {
      const referenceDocument = buildResumeDocument(resumeContent, design.id);

      expect(referenceDocument).toContain(`data-theme="${design.id.replace("reference-", "")}"`);
      expect(referenceDocument).toContain("Senior Product Engineer, Porsche Digital");
      expect(referenceDocument).toContain("Aug 2022 to Present");
      expect(referenceDocument).toContain("Spanish (native)");
      expect(referenceDocument).toContain("TypeScript, JavaScript, Java, Python, Kotlin, Scala");
      expect(referenceDocument).toContain("Mi Bus UIO");
      expect(referenceDocument).not.toContain("portrait-frame");
      expect(referenceDocument).not.toContain("portrait.jpg");
    }
  });

  it("should list every design with a link to the single ATS version when building the site index", () => {
    const siteIndex = buildSiteIndex(resumeContent, resumeDesigns);

    expect(siteIndex).toContain('href="./ats/html.html"');
    expect(siteIndex).toContain('href="./Denisse_Suarez_CV.pdf"');

    for (const design of resumeDesigns) {
      expect(siteIndex).toContain(`href="./designs/${design.outputFile}"`);
      expect(siteIndex).toContain(design.name);
    }
    expect(siteIndex).toContain("DESIGN_LAB / 28");
    expect(siteIndex).not.toContain("current/");
    expect(siteIndex).not.toContain("refined/");
    expect(siteIndex).not.toContain("editions");
  });

  it("should prefix links with parent path when building the site index for the all subpath", () => {
    const allIndex = buildSiteIndex(resumeContent, resumeDesigns, "..");

    expect(allIndex).toContain('href="../ats/html.html"');
    expect(allIndex).toContain('href="../Denisse_Suarez_CV.pdf"');
    expect(allIndex).toContain('href="../designs/console.html"');
  });

  it("should render the configured default design at the root when showAllAtRoot is false", () => {
    const rootDocument = buildRootDocument(resumeContent, resumeDesigns, {
      showAllAtRoot: false,
      defaultDesign: "workbench"
    });

    expect(rootDocument).toContain('data-variant="workbench"');
    expect(rootDocument).not.toContain("DESIGN_LAB / 28");
  });

  it("should render the full design lab at the root when showAllAtRoot is true", () => {
    const rootDocument = buildRootDocument(resumeContent, resumeDesigns, {
      showAllAtRoot: true,
      defaultDesign: "workbench"
    });

    expect(rootDocument).toContain("DESIGN_LAB / 28");
    expect(rootDocument).toContain('href="./designs/workbench.html"');
  });

  it("should redirect directly to the ATS PDF when building the ats subpath page", () => {
    const atsRedirectDocument = buildAtsPdfRedirectDocument(resumeContent);

    expect(atsRedirectDocument).toContain('http-equiv="refresh"');
    expect(atsRedirectDocument).toContain('content="0; url=../Denisse_Suarez_CV.pdf"');
    expect(atsRedirectDocument).toContain('href="../Denisse_Suarez_CV.pdf"');
  });

  it("should take the name, initials and PDF file name from the content when the name changes", () => {
    const renamedContent = { ...resumeContent, identity: { ...resumeContent.identity, name: "Ana María López" } };

    const siteIndex = buildSiteIndex(renamedContent, resumeDesigns);
    const workbenchDocument = buildResumeDocument(renamedContent, "workbench");

    expect(createPdfFileName("Ana María López")).toBe("Ana_Maria_Lopez_CV.pdf");
    expect(siteIndex).toContain("<title>Ana María López | Resume Design Lab</title>");
    expect(siteIndex).toContain('href="./Ana_Maria_Lopez_CV.pdf"');
    expect(siteIndex).not.toContain("Denisse");
    expect(workbenchDocument).toContain('<div class="identity-mark" aria-hidden="true">AML</div>');
  });
});
