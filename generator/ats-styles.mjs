import { baseStyles } from "./base-styles.mjs";

export const atsStyles = `
  ${baseStyles}

  @page {
    size: A4;
    margin: 15mm;

    @bottom-right {
      content: counter(page) " / " counter(pages);
      font: 9pt Arial, sans-serif;
      color: var(--muted);
    }
  }

  :root {
    --ink: #171717;
    --muted: #535353;
    --accent: #174f7a;
    --rule: #c9c9c9;
  }

  body {
    color: var(--ink);
    background: #ffffff;
    font-size: 9.6pt;
    line-height: 1.32;
  }

  .skip-link,
  .section-navigation {
    display: none;
  }

  .resume {
    width: 100%;
  }

  .resume-header {
    padding-bottom: 8px;
    border-bottom: 2px solid var(--accent);
  }

  h1 {
    margin: 0 0 2px;
    font-size: 23pt;
    letter-spacing: -0.4px;
  }

  .headline {
    margin: 0;
    color: var(--accent);
    font-size: 12.5pt;
    font-weight: 700;
  }

  .contact {
    display: flex;
    flex-wrap: wrap;
    gap: 0 0.45rem;
    margin-top: 5px;
    color: var(--muted);
  }

  .contact > *:not(:last-child)::after {
    margin-left: 0.45rem;
    content: "·";
  }

  .contact a {
    text-decoration: none;
  }

  .resume-section {
    margin-top: 12px;
  }

  .resume-section > h2 {
    break-after: avoid;
    margin: 0 0 6px;
    color: var(--accent);
    font-size: 10.5pt;
    letter-spacing: 0.8px;
    text-transform: uppercase;
  }

  .summary p {
    margin: 0;
    font-size: 10pt;
  }

  .skill-groups {
    display: grid;
    gap: 3px;
  }

  .skill-group {
    display: grid;
    grid-template-columns: 165px minmax(0, 1fr);
  }

  .skill-group h3 {
    margin: 0;
    font-size: 9.6pt;
  }

  .skill-group ul {
    display: flex;
    flex-wrap: wrap;
    padding: 0;
    margin: 0;
    list-style: none;
  }

  .skill-group li:not(:last-child)::after {
    content: ",\\00a0";
  }

  .role {
    margin-bottom: 13px;
  }

  .role-header {
    break-after: avoid;
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 4px;
  }

  .role-header h3,
  .education h3 {
    margin: 0;
    font-size: 11.2pt;
  }

  .company {
    margin: 1px 0 0;
    color: var(--muted);
    font-weight: 700;
  }

  .dates {
    flex: none;
    margin: 0;
    color: var(--muted);
    font-size: 9.2pt;
    font-weight: 700;
  }

  .achievements {
    padding: 0;
    margin: 4px 0 0 17px;
  }

  .achievements li {
    break-inside: avoid;
    margin-bottom: 3px;
    padding-left: 2px;
  }

  .entrepreneurship .role {
    display: block;
  }

  .education-content {
    display: flex;
    justify-content: space-between;
    gap: 16px;
  }

  .education-content p {
    margin: 1px 0 0;
  }

  .education-content > time {
    color: var(--muted);
    font-weight: 700;
  }

  .languages ul {
    display: flex;
    gap: 1rem;
    padding: 0;
    margin: 0;
    list-style: none;
  }

  .languages li {
    display: flex;
    gap: 0.3rem;
  }

  .languages li span::before {
    content: "(";
  }

  .languages li span::after {
    content: ")";
  }

  @media screen {
    body {
      max-width: 210mm;
      min-height: 297mm;
      padding: 15mm;
      margin: 0 auto;
    }
  }

  @media print {
    body {
      print-color-adjust: exact;
      -webkit-print-color-adjust: exact;
    }
  }
`;
