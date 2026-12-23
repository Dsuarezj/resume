import { describe, expect, it } from "vitest";

import resumeContent from "../content/resume.json" with { type: "json" };
import { resumeDesigns } from "./designs.mjs";
import { buildResumeDocument, buildSiteIndex, createPdfFileName } from "./render.mjs";

describe("resume document", () => {
  it("should render the single combined content when using either presentation", () => {
    const consoleDocument = buildResumeDocument(resumeContent, "console");
    const atsDocument = buildResumeDocument(resumeContent, "ats");

    for (const documentContent of [consoleDocument, atsDocument]) {
      expect(documentContent).toContain("Denisse Suárez");
      expect(documentContent).toContain("Senior Product Engineer");
      expect(documentContent).toContain("Full-Stack · System Design · Cloud · Security");
      expect(documentContent).toContain("Porsche Digital");
      expect(documentContent).toContain("Thoughtworks");
      expect(documentContent).toContain("Mi Bus UIO");
      expect(documentContent).toContain("without technical intervention");
      expect(documentContent).toContain("A/B tests");
      expect(documentContent).toContain("Incremental Static Regeneration");
      expect(documentContent).toContain("DynamoDB");
      expect(documentContent).toContain("PostgreSQL");
      expect(documentContent).toContain("Docker");
      expect(documentContent).toContain("Kubernetes");
      expect(documentContent).toContain("microservices");
      expect(documentContent).toContain("choose the architecture that fits the context");
      expect(documentContent).toContain("85 markets and 14 languages");
      expect(documentContent).not.toContain("portrait.jpg");
      expect(documentContent).not.toContain("tel:");
      expect(documentContent).not.toContain("Driveflex");
    }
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

    expect(atsDocument).toContain("a content platform serving 85 markets and 14 languages");
    expect(atsDocument).toContain("migration of more than 20,000 website pages from Sitecore to Storyblok");
    expect(atsDocument).toContain("Incremental Static Regeneration (ISR)");
    expect(atsDocument).toContain("CDN (content delivery network)");
    expect(atsDocument).toContain("Prototype.lab()");
    expect(atsDocument).toContain("Languages");
    expect(atsDocument).not.toContain("Automated publishing on Porsche’s global website.");
  });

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
      expect(referenceDocument).toContain("TypeScript, JavaScript, Java, Kotlin, Scala");
      expect(referenceDocument).toContain("Mi Bus UIO");
      expect(referenceDocument).not.toContain("portrait-frame");
      expect(referenceDocument).not.toContain("portrait.jpg");
    }
  });

  it("should list every design with a link to the single ATS version when building the site index", () => {
    const siteIndex = buildSiteIndex(resumeContent, resumeDesigns);

    expect(siteIndex).toContain('href="./ats.html"');
    expect(siteIndex).toContain('href="./Denisse_Suarez_CV.pdf"');

    for (const design of resumeDesigns) {
      expect(siteIndex).toContain(`href="./${design.outputFile}"`);
      expect(siteIndex).toContain(design.name);
    }
    expect(siteIndex).toContain("DESIGN_LAB / 28");
    expect(siteIndex).not.toContain("current/");
    expect(siteIndex).not.toContain("refined/");
    expect(siteIndex).not.toContain("editions");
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
