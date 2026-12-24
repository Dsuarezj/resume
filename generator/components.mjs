export const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const createId = (value) =>
  String(value)
    .toLowerCase()
    .replaceAll("&", "and")
    .replaceAll(/[^a-z0-9]+/g, "-")
    .replaceAll(/(^-|-$)/g, "");

export const renderDate = (dateValue) => {
  if (dateValue === "Present") {
    return "Present";
  }

  const displayDate = /^\d{4}-\d{2}$/.test(dateValue)
    ? new Intl.DateTimeFormat("en", {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      }).format(new Date(`${dateValue}-01T00:00:00Z`))
    : dateValue;

  return escapeHtml(displayDate);
};

export const contactLinkLabels = {
  email: (name) => `Email ${name}`,
  github: (name) => `${name} on GitHub`,
  linkedin: (name) => `${name} on LinkedIn`
};

export const renderSkipLink = () =>
  '<a class="skip-link" href="#professional-experience">Skip to professional experience</a>';

export const renderSectionNavigation = () => `
  <nav class="section-navigation" aria-label="Resume sections">
    <a href="#professional-summary">Profile</a>
    <a href="#professional-experience">Experience</a>
    <a href="#skills">Skills</a>
    <a href="#education">Education</a>
  </nav>
`;

const renderContactLink = (name, link) => `
  <a
    href="${escapeHtml(link.href)}"
    aria-label="${escapeHtml(contactLinkLabels[link.type](name))}"
    ${link.href.startsWith("https://") ? 'rel="noreferrer"' : ""}
  >
    ${escapeHtml(link.label)}
  </a>
`;

export const renderContact = (identity, contact) => `
  <address class="contact" aria-label="Contact information">
    <span>${escapeHtml(contact.location)}</span>
    ${contact.availability ? `<span>${escapeHtml(contact.availability)}</span>` : ""}
    ${contact.links.map((link) => renderContactLink(identity.name, link)).join("")}
  </address>
`;

const createInitials = (name) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("");

export const renderHeader = (identity, contact, variant) => `
  <header class="resume-header">
    ${variant !== "ats" ? `<div class="identity-mark" aria-hidden="true">${escapeHtml(createInitials(identity.name))}</div>` : ""}
    <div class="identity">
      ${
        variant !== "ats"
          ? `
            <p class="eyebrow">${escapeHtml(identity.specialization)}</p>
            <h1>${escapeHtml(identity.name)}</h1>
            <p class="headline">${escapeHtml(identity.title)}</p>
          `
          : `
            <h1>${escapeHtml(identity.name)}</h1>
            <p class="headline">
              ${escapeHtml(identity.title)} | ${escapeHtml(identity.specialization)}
            </p>
          `
      }
      ${variant !== "ats" ? `<p class="introduction">${escapeHtml(identity.introduction)}</p>` : ""}
    </div>
    ${renderContact(identity, contact)}
  </header>
`;

export const renderSummaryParagraphs = (summary) =>
  summary.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("");

export const renderSummary = (summary) => `
  <section
    id="professional-summary"
    class="resume-section summary"
    aria-labelledby="professional-summary-title"
  >
    <h2 id="professional-summary-title">Professional Summary</h2>
    <div>${renderSummaryParagraphs(summary)}</div>
  </section>
`;

export const renderSkills = (skills) => `
  <section id="skills" class="resume-section skills" aria-labelledby="skills-title">
    <h2 id="skills-title">Core Skills</h2>
    <div class="skill-groups">
      ${skills
        .map(
          (skillGroup) => `
            <section class="skill-group" aria-labelledby="skill-${createId(skillGroup.category)}">
              <h3 id="skill-${createId(skillGroup.category)}">
                ${escapeHtml(skillGroup.category)}
              </h3>
              <ul>
                ${skillGroup.items.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("")}
              </ul>
            </section>
          `
        )
        .join("")}
    </div>
  </section>
`;

const renderRoleHeading = (position, variant) => {
  const company = escapeHtml(position.company);
  const title = escapeHtml(position.role);
  const location = escapeHtml(position.location);
  const dates = `${renderDate(position.startDate)} to ${renderDate(position.endDate)}`;

  if (variant === "blueprint") {
    return `<h3>${company} <span>${title}</span></h3>
          <p class="company"><span>${location}</span> <span>${dates}</span></p>`;
  }

  return `<h3>${title}, ${company}</h3>
          <p class="company">${location} · ${dates}</p>`;
};

const renderRole = (role, variant) => `
  <article class="role">
    <div class="role-content">
      <header class="role-header">
        <div>
          ${renderRoleHeading(role, variant)}
        </div>
      </header>
      <ul class="achievements">
        ${role.achievements.map((achievement) => `<li>${escapeHtml(achievement)}</li>`).join("")}
      </ul>
    </div>
  </article>
`;

export const renderExperience = (experience, variant) => `
  <section
    id="professional-experience"
    class="resume-section experience"
    aria-labelledby="professional-experience-title"
  >
    <h2 id="professional-experience-title">Professional Experience</h2>
    <div class="timeline">
      ${experience.map((role) => renderRole(role, variant)).join("")}
    </div>
  </section>
`;

export const renderEntrepreneurship = (entrepreneurship, variant) => `
  <section class="resume-section entrepreneurship" aria-labelledby="entrepreneurship-title">
    <h2 id="entrepreneurship-title">Entrepreneurial Experience</h2>
    ${renderRole(entrepreneurship, variant)}
  </section>
`;

export const renderEducation = (education) => `
  <section id="education" class="resume-section education" aria-labelledby="education-title">
    <h2 id="education-title">Education</h2>
    <div class="education-content">
      <div>
        <h3>${escapeHtml(education.qualification)}</h3>
        <p>${escapeHtml(education.institution)} · ${escapeHtml(education.location)}</p>
      </div>
      ${renderDate(education.graduationDate)}
    </div>
  </section>
`;

export const renderLanguages = (languages) => `
  <section class="resume-section languages" aria-labelledby="languages-title">
    <h2 id="languages-title">Languages</h2>
    <ul>
      ${languages
        .map(
          ({ language, proficiency }) =>
            `<li><strong>${escapeHtml(language)}</strong>${proficiency ? `<span>${escapeHtml(proficiency)}</span>` : ""}</li>`
        )
        .join("")}
    </ul>
  </section>
`;
