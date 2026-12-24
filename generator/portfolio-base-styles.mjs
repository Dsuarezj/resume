import { baseStyles } from "./base-styles.mjs";

export const portfolioBaseStyles = `
  ${baseStyles}

  body {
    min-width: 320px;
    padding: clamp(1rem, 3vw, 2.5rem);
    color: var(--text);
    background: var(--background);
    font-family: var(--sans);
    font-size: 1rem;
    line-height: 1.65;
  }

  .skip-link {
    color: var(--background);
    background: var(--accent);
    font-weight: 800;
  }

  .section-navigation {
    display: flex;
    width: min(1160px, 100%);
    margin: 0 auto 1rem;
  }

  .section-navigation a {
    padding: 0.75rem 1rem;
    color: var(--muted);
    font-size: 0.78rem;
    font-weight: 700;
    text-decoration: none;
  }

  .section-navigation a:hover {
    color: var(--accent);
  }

  .resume {
    width: min(1160px, 100%);
    margin: 0 auto;
    overflow: hidden;
    background: var(--surface);
  }

  .resume-header {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(260px, 0.4fr);
    gap: clamp(2rem, 6vw, 6rem);
    padding: clamp(3rem, 8vw, 7rem);
  }

  .identity {
    position: relative;
    z-index: 2;
  }

  .identity-mark {
    position: absolute;
    top: 2rem;
    right: 3rem;
    color: var(--accent);
    font-size: clamp(4rem, 12vw, 10rem);
    font-weight: 900;
    line-height: 0.8;
  }

  .eyebrow {
    margin-bottom: 1.25rem;
    color: var(--accent);
    font-size: 0.78rem;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  h1 {
    margin-bottom: 1rem;
    font-size: clamp(3.5rem, 8vw, 7rem);
    letter-spacing: -0.075em;
    line-height: 0.88;
  }

  .headline {
    margin-bottom: 1.5rem;
    color: var(--accent);
    font-size: clamp(1.2rem, 2.5vw, 1.8rem);
    font-weight: 700;
  }

  .introduction {
    max-width: 660px;
    margin: 0;
    color: var(--muted);
    font-size: 1.08rem;
  }

  .contact {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-self: end;
    gap: 0.7rem;
    padding: 1.5rem;
  }

  .contact a {
    overflow-wrap: anywhere;
  }

  .resume-section {
    padding: clamp(3.5rem, 8vw, 6.5rem);
  }

  .resume-section > h2 {
    margin-bottom: clamp(2.5rem, 5vw, 4rem);
    color: var(--accent);
    font-size: 0.82rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .summary {
    display: grid;
    grid-template-columns: minmax(150px, 0.25fr) minmax(0, 1fr);
    gap: clamp(2rem, 6vw, 6rem);
  }

  .summary p {
    margin: 0;
    font-size: clamp(1.15rem, 2.2vw, 1.7rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.3;
  }

  .timeline {
    display: grid;
    gap: clamp(4rem, 8vw, 7rem);
  }

  .role-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 2rem;
    padding-bottom: 1.25rem;
    border-bottom: 1px solid var(--line);
  }

  .role-header h3,
  .education h3 {
    margin-bottom: 0.25rem;
    font-size: clamp(1.35rem, 3vw, 2rem);
    letter-spacing: -0.035em;
  }

  .company {
    margin: 0;
    color: var(--muted);
  }

  .dates {
    flex: none;
    margin: 0;
    color: var(--accent);
    font-size: 0.82rem;
    font-weight: 800;
  }

  .achievements {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem 2rem;
    padding: 1.5rem 0 0;
    margin: 0;
  }

  .achievements li {
    padding-left: 0.25rem;
  }

  .skill-groups {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }

  .skill-group {
    padding: 1.5rem;
  }

  .skill-group h3 {
    margin-bottom: 1rem;
    color: var(--accent);
    font-size: 1rem;
  }

  .skill-group ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
    padding: 0;
    margin: 0;
    list-style: none;
  }

  .skill-group li {
    padding: 0.35rem 0.65rem;
    font-size: 0.82rem;
  }

  .education-content {
    display: flex;
    justify-content: space-between;
    gap: 2rem;
  }

  .education-content p {
    margin: 0;
    color: var(--muted);
  }

  .languages ul {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
    padding: 0;
    margin: 0;
    list-style: none;
  }

  .languages li {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: 1.25rem;
  }

  @media (max-width: 760px) {
    body {
      padding: 1rem;
    }

    .section-navigation {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .resume-header {
      display: block;
      padding: 5rem 1.5rem 3rem;
    }

    .identity-mark {
      top: 2rem;
      right: 1.5rem;
      font-size: 4rem;
    }

    h1 {
      font-size: clamp(3rem, 16vw, 4.5rem);
    }

    .contact {
      margin-top: 2.5rem;
    }

    .resume-section {
      padding: 3.75rem 1.5rem;
    }

    .eyebrow,
    .resume-section > h2,
    .skill-group li {
      font-size: 0.875rem;
    }

    .summary {
      display: block;
    }

    .role-header,
    .education-content {
      display: block;
    }

    .dates {
      margin-top: 0.75rem;
    }

    .achievements,
    .skill-groups,
    .languages ul {
      grid-template-columns: 1fr;
    }
  }
`;

// Appended after each theme so it wins over theme-specific mark positioning.
export const portfolioMobileStyles = `
  @media (max-width: 760px) {
    body {
      padding: 0.75rem;
    }

    body .section-navigation {
      display: flex;
      justify-content: space-between;
      gap: 0.25rem;
      padding: 0 0.5rem;
      margin-bottom: 0.75rem;
      overflow-x: auto;
      scrollbar-width: none;
    }

    body .section-navigation a {
      display: inline-flex;
      flex: none;
      align-items: center;
      min-height: 2.75rem;
      padding: 0.75rem 0.5rem;
      font-size: 0.8125rem;
      white-space: nowrap;
    }

    .resume .contact a {
      display: inline-flex;
      align-items: center;
      min-height: 2.75rem;
    }

    .resume .languages li span {
      text-align: right;
    }

    body .section-navigation a::before,
    body .section-navigation a::after {
      content: none;
    }

    .resume .resume-header {
      padding-inline: 1.75rem;
    }

    .resume .identity-mark {
      position: relative;
      inset: auto;
      width: fit-content;
      margin: -3rem 0 1.5rem auto;
      line-height: 1;
    }
  }

  @media (max-width: 370px) {
    body .section-navigation {
      padding-inline: 0;
    }

    body .section-navigation a {
      padding-inline: 0.2rem;
      letter-spacing: 0;
    }
  }
`;
