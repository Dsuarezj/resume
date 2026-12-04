import { contactLinkLabels, escapeHtml, renderDate } from "./components.mjs";

const shortLinkLabels = {
  github: "GitHub",
  linkedin: "LinkedIn"
};

const renderSection = (sectionId, title, sectionContent) => `
  <section class="${sectionId}" aria-labelledby="${sectionId}">
    <h2 id="${sectionId}">${title}</h2>
    ${sectionContent}
  </section>
`;

const renderList = (listItems, listClass) =>
  `<ul class="${listClass}">${listItems.map((item) => `<li>${item}</li>`).join("")}</ul>`;

const renderContactItem = (name, link) =>
  `<a href="${escapeHtml(link.href)}" aria-label="${escapeHtml(contactLinkLabels[link.type](name))}">${escapeHtml(shortLinkLabels[link.type] ?? link.label)}</a>`;

const renderMasthead = ({ identity, contact }) => `
  <header class="masthead">
    <div class="intro">
      <h1>${escapeHtml(identity.name)}</h1>
      <p class="title">${escapeHtml(identity.title)}</p>
      <p class="focus">${escapeHtml(identity.specialization)}</p>
    </div>
    <address aria-label="Contact information">
      ${renderList(
        [
          escapeHtml(contact.location),
          ...(contact.availability ? [escapeHtml(contact.availability)] : []),
          ...contact.links.map((link) => renderContactItem(identity.name, link))
        ],
        "contact"
      )}
    </address>
  </header>
`;

const renderRole = (role) => `
  <article class="role">
    <header class="role-header">
      <h3>${escapeHtml(role.company)} <span class="role-title">${escapeHtml(role.role)}</span></h3>
      <p class="role-meta">
        <span class="dates">${renderDate(role.startDate)} to ${renderDate(role.endDate)}</span>
        <span class="location">${escapeHtml(role.location)}</span>
      </p>
    </header>
    ${renderList(role.achievements.map(escapeHtml), "achievements")}
  </article>
`;

const renderSkillGroups = (skills) =>
  `<dl class="skill-groups">${skills
    .map(
      (skillGroup) =>
        `<div><dt>${escapeHtml(skillGroup.category)}</dt><dd>${escapeHtml(skillGroup.items.join(", "))}</dd></div>`
    )
    .join("")}</dl>`;

const describeLanguage = ({ language, proficiency }) =>
  proficiency ? `${language} (${proficiency.toLowerCase()})` : language;

const renderDetails = ({ skills, education, languages }) => `
  <div class="details">
    ${renderSection("skills", "Skills", renderSkillGroups(skills))}
    ${renderSection(
      "education",
      "Education",
      `<p class="school">${escapeHtml(education.institution)}</p>
       <p>${escapeHtml(education.qualification)} <span class="year">${escapeHtml(education.graduationDate)}</span></p>`
    )}
    ${renderSection(
      "languages",
      "Languages",
      renderList(
        languages.map((language) => escapeHtml(describeLanguage(language))),
        "language-list"
      )
    )}
  </div>
`;

export const renderReferenceBody = (content, theme) => {
  const roles = content.entrepreneurship ? [...content.experience, content.entrepreneurship] : content.experience;

  return `
  <a class="skip" href="#main-content">Skip to experience</a>
  <div class="cv" data-theme="${theme}" lang="en">
    ${renderMasthead(content)}
    <div class="profile"><p class="summary">${escapeHtml(content.summary)}</p></div>
    <main id="main-content" tabindex="-1">
      ${renderSection("experience", "Experience", roles.map(renderRole).join(""))}
      ${renderDetails(content)}
    </main>
  </div>
`;
};
