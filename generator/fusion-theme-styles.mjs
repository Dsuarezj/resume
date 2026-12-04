import { portfolioBaseStyles } from "./portfolio-base-styles.mjs";

const sidebarLayoutStyles = `
  @media (min-width: 900px) {
    .resume {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(16rem, 30%);
      grid-auto-flow: dense;
      align-items: start;
    }

    .resume-header,
    .summary {
      grid-column: 1 / -1;
    }

    .experience,
    .entrepreneurship {
      grid-column: 1;
    }

    .experience .achievements,
    .entrepreneurship .achievements {
      grid-template-columns: 1fr;
    }

    .details {
      display: block;
      grid-column: 2;
      grid-row: span 2;
      margin: clamp(3.5rem, 6vw, 5rem) clamp(1.5rem, 3vw, 3rem) 3rem 0;
    }

    .details .resume-section {
      padding: 1.5rem;
    }

    .details .resume-section > h2 {
      margin-bottom: 1.25rem;
    }

    .details .skill-groups,
    .details .languages ul {
      grid-template-columns: 1fr;
    }

    .details .skill-group,
    .details .languages li {
      padding: 0 0 1rem;
    }

    .details .education-content {
      display: block;
    }

    .details .education h3 {
      font-size: 1.15rem;
    }
  }
`;

const mastheadStyles = `
  .identity-mark {
    display: none;
  }

  .resume-header {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .identity {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: 2rem;
    align-items: start;
  }

  .identity > * {
    grid-column: 1;
  }
  .contact {
    flex-direction: row;
    flex-wrap: wrap;
    align-self: start;
    gap: 0.5rem 1.5rem;
    padding: 0;
  }

  @media (max-width: 760px) {
    .identity {
      display: block;
    }  }
`;

export const workbenchStyles = `
  ${portfolioBaseStyles}
  ${sidebarLayoutStyles}

  :root {
    color-scheme: dark;
    --background: #0d0f18;
    --surface: #121420;
    --panel: #1b2030;
    --text: #f3efe9;
    --muted: #bec4d7;
    --accent: #d7f694;
    --secondary: #d1b8ff;
    --line: #3a4160;
    --mono: ui-monospace, Menlo, Consolas, monospace;
    --sans: system-ui, -apple-system, "Segoe UI", sans-serif;
  }

  .section-navigation a,
  .eyebrow,
  .resume-section > h2,
  .dates {
    font-family: var(--mono);
  }

  .resume {
    border: 1px solid var(--line);
    border-radius: 0.75rem;
  }

  .identity-mark {
    font-family: var(--mono);
    font-size: 1rem;
    letter-spacing: 0.1em;
  }

  .identity-mark::before {
    content: "ds:";
  }

  .eyebrow::before {
    display: block;
    margin-bottom: 1rem;
    content: "//////////";
    color: var(--secondary);
  }

  h1::after {
    content: ".";
    color: var(--accent);
  }

  .headline {
    color: var(--text);
  }

  .introduction {
    color: var(--secondary);
    font-family: var(--mono);
    font-size: 0.9rem;
  }
  .contact {
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 0.5rem;
  }

  .resume-section {
    border-top: 1px solid var(--line);
  }

  .summary p {
    font-size: clamp(1.1rem, 2vw, 1.45rem);
    font-weight: 500;
  }


  .role-marker {
    color: #19201b;
    border-radius: 0.35rem;
  }

  .company {
    color: var(--secondary);
  }

  .details {
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 0.75rem;
  }

  .skill-group li {
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 0.35rem;
  }

  @keyframes workbench-story-in {
    from {
      opacity: 0;
      transform: translateY(0.5rem);
    }
  }
`;

export const casebookStyles = `
  ${portfolioBaseStyles}

  :root {
    color-scheme: light;
    --background: #e8eef4;
    --surface: #f2f5f8;
    --panel: #ffffff;
    --hero: #1d2d40;
    --text: #192734;
    --muted: #435665;
    --accent: #1c5277;
    --line: #b9c7d3;
    --mono: ui-monospace, Menlo, Consolas, monospace;
    --sans: system-ui, -apple-system, "Segoe UI", sans-serif;
  }

  .resume-header {
    color: #ffffff;
    background: var(--hero);
  }

  .identity-mark {
    color: rgb(255 255 255 / 12%);
  }

  .eyebrow {
    color: #9ec7e8;
    font-family: var(--mono);
  }

  .headline,
  .introduction {
    color: #dbe6f0;
  }
  .contact {
    border-left: 3px solid #9ec7e8;
  }

  .summary {
    background: #e3ecf4;
  }

  .summary p {
    font-size: clamp(1.1rem, 2vw, 1.45rem);
    font-weight: 500;
  }

  .resume-section > h2 {
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--line);
  }



  .timeline {
    gap: 1.5rem;
  }

  .role {
    display: block;
    padding: clamp(1.5rem, 3vw, 2.5rem);
    background: var(--panel);
    border-left: 4px solid var(--accent);
    box-shadow: 0 1px 3px rgb(25 39 52 / 12%);
    animation: casebook-case-in 420ms ease-out both;
  }

  .role:nth-child(2) {
    animation-delay: 120ms;
  }

  .role-marker {
    display: none;
  }

  .role-content {
    display: grid;
    grid-template-columns: minmax(12rem, 0.32fr) minmax(0, 1fr);
    gap: clamp(1.5rem, 4vw, 3rem);
  }

  .role-header {
    display: block;
    padding: 0;
    border: 0;
  }

  .role-header h3 {
    font-size: 1.35rem;
  }

  .company {
    color: var(--accent);
    font-weight: 700;
  }

  .dates {
    margin-top: 0.5rem;
    color: var(--muted);
  }

  .achievements {
    grid-template-columns: 1fr;
    padding: 0 0 0 1.1rem;
  }

  .achievements li::marker {
    color: var(--accent);
  }

  .skill-group {
    padding: 0;
  }

  .skill-group li {
    background: var(--panel);
    border: 1px solid var(--line);
  }

  .languages li {
    background: var(--panel);
  }

  @media (min-width: 900px) {
    .details {
      display: grid;
      grid-template-columns: minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr);
    }

    .details .resume-section {
      padding-right: 1.5rem;
      padding-left: 1.5rem;
    }

    .details .skill-groups,
    .details .languages ul {
      grid-template-columns: 1fr;
    }

    .details .education-content {
      display: block;
    }

    .details .education h3 {
      font-size: 1.15rem;
    }
  }

  @media (max-width: 760px) {
    .role-content {
      display: block;
    }

    .achievements {
      padding-top: 1.25rem;
    }
  }

  @keyframes casebook-case-in {
    from {
      opacity: 0;
      transform: translateY(0.75rem);
    }
  }
`;

export const editorialArchStyles = `
  ${portfolioBaseStyles}
  ${sidebarLayoutStyles}
  ${mastheadStyles}

  :root {
    color-scheme: light;
    --background: #efe4e7;
    --surface: #fcf8f6;
    --panel: #f5e6ea;
    --hero: #3d2537;
    --text: #2e2029;
    --muted: #5d4855;
    --accent: #7a3460;
    --line: #dfc3cc;
    --serif: Georgia, "Times New Roman", serif;
    --sans: system-ui, -apple-system, "Segoe UI", sans-serif;
  }

  .resume-header {
    color: #fff8f6;
    background: var(--hero);
  }

  .eyebrow {
    color: #f2cdd8;
    letter-spacing: 0.04em;
    text-transform: none;
  }

  h1 {
    font-family: var(--serif);
    font-weight: 400;
    letter-spacing: -0.03em;
  }

  .headline {
    color: #ffffff;
  }

  .introduction {
    color: #ead4dc;
  }
  .summary {
    background: var(--panel);
  }

  .summary p {
    padding-left: 1.25rem;
    font-family: var(--serif);
    font-size: clamp(1.15rem, 2vw, 1.55rem);
    font-weight: 400;
    border-left: 2px solid var(--accent);
  }

  .summary p::first-letter {
    float: left;
    margin: 0.1em 0.12em 0 0;
    color: var(--accent);
    font-size: 3.2em;
    line-height: 0.8;
  }


  .role-header h3,
  .education h3 {
    font-family: var(--serif);
    font-weight: 400;
  }

  .dates {
    color: var(--accent);
  }

  .role-marker {
    color: #fff8f6;
    border-radius: 50% 50% 0.25rem 0.25rem;
  }

  .company {
    color: var(--accent);
    font-family: var(--serif);
    font-weight: 700;
  }

  .achievements li::marker {
    color: var(--accent);
    content: "▪  ";
  }

  .details {
    background: var(--panel);
    border-top: 3px solid var(--hero);
  }

  .details .resume-section > h2 {
    color: var(--hero);
  }
`;

export const nordicSidebarStyles = `
  ${portfolioBaseStyles}
  ${sidebarLayoutStyles}
  ${mastheadStyles}

  :root {
    color-scheme: light;
    --background: #eef1ec;
    --surface: #faf8f3;
    --panel: #e9eee7;
    --hero: #e4ede8;
    --text: #263b37;
    --muted: #465c56;
    --accent: #345b54;
    --line: #a0b0a8;
    --serif: Georgia, "Times New Roman", serif;
    --sans: system-ui, -apple-system, "Segoe UI", sans-serif;
  }

  .resume {
    border-radius: 1rem;
  }

  .resume-header {
    background: var(--hero);
  }

  .eyebrow {
    color: var(--muted);
    letter-spacing: 0.06em;
  }

  h1 {
    color: var(--text);
    font-family: var(--serif);
    font-weight: 400;
    letter-spacing: -0.035em;
  }

  .headline {
    color: var(--text);
  }
  .summary p {
    font-size: clamp(1.1rem, 2vw, 1.45rem);
    font-weight: 400;
    letter-spacing: -0.01em;
  }

  .resume-section > h2 {
    padding-bottom: 0.75rem;
    letter-spacing: 0.06em;
    border-bottom: 1px solid var(--line);
  }



  .role-marker {
    color: var(--surface);
    border-radius: 50%;
  }

  .role-header {
    border-bottom-color: var(--line);
  }

  .details {
    background: var(--panel);
    border-radius: 0.75rem;
  }

  .skill-group li {
    background: var(--surface);
    border-radius: 999px;
  }

  .languages li {
    background: var(--surface);
    border-radius: 0.75rem;
  }
`;

export const bauhausPosterStyles = `
  ${portfolioBaseStyles}

  :root {
    color-scheme: light;
    --background: #f3ecd8;
    --surface: #fffdf6;
    --panel: #f4e3a9;
    --text: #192122;
    --muted: #454c48;
    --accent: #154495;
    --red: #c62828;
    --yellow: #eebb2b;
    --line: #192122;
    --sans: "Helvetica Neue", Helvetica, Arial, sans-serif;
  }

  .resume-header {
    min-height: 560px;
    border-bottom: 4px solid var(--accent);
  }

  .resume-header::after {
    position: absolute;
    top: clamp(2rem, 5vw, 4rem);
    right: clamp(2rem, 5vw, 4rem);
    width: clamp(7rem, 16vw, 12rem);
    aspect-ratio: 1;
    content: "";
    background:
      radial-gradient(circle at 34% 40%, var(--red) 0 31%, transparent 31.5%),
      linear-gradient(var(--yellow), var(--yellow)) right top / 56% 44% no-repeat,
      linear-gradient(var(--accent), var(--accent)) right bottom / 56% 56% no-repeat;
  }

  .identity-mark {
    display: none;
  }

  .eyebrow {
    color: var(--red);
    letter-spacing: 0.02em;
    text-transform: none;
  }

  h1 {
    max-width: 8ch;
    font-weight: 900;
    letter-spacing: -0.07em;
  }

  .headline {
    color: var(--text);
  }
  .contact {
    border-top: 2px solid var(--line);
  }

  .summary {
    background: var(--panel);
  }

  .summary p {
    font-size: clamp(1.1rem, 2vw, 1.4rem);
  }

  .resume-section > h2 {
    padding-bottom: 0.75rem;
    letter-spacing: 0.04em;
    border-bottom: 3px solid var(--accent);
  }






  .role-marker {
    color: #ffffff;
    border-radius: 50%;
  }

  .role:nth-child(2n) .role-marker {
    color: var(--text);
    background: var(--yellow);
    border-radius: 0;
  }

  .achievements li::marker {
    color: var(--accent);
  }

  .details {
    display: block;
    margin: 0 clamp(1.5rem, 6vw, 6.5rem) clamp(3rem, 6vw, 5rem);
    background: var(--panel);
    border: 2px solid var(--line);
  }

  .details .resume-section {
    padding: clamp(1.5rem, 3vw, 2.5rem);
  }

  .skill-group {
    padding: 0;
  }

  .skill-group li {
    background: var(--surface);
    border: 1px solid var(--line);
  }

  @media (min-width: 900px) {
    .details {
      display: grid;
      grid-template-columns: minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr);
    }

    .details .skill-groups,
    .details .languages ul {
      grid-template-columns: 1fr;
    }

    .details .education-content {
      display: block;
    }

    .details .education h3 {
      font-size: 1.15rem;
    }
  }

  @media (max-width: 760px) {
    .resume-header::after {
      top: 1.5rem;
      right: 1.5rem;
      width: 4.5rem;
    }

    .details {
      margin: 0 1rem 2rem;
    }
  }
`;

export const evergreenStyles = `
  ${portfolioBaseStyles}
  ${sidebarLayoutStyles}
  ${mastheadStyles}

  :root {
    color-scheme: light;
    --background: #eee8df;
    --surface: #fcfaf6;
    --panel: #e8eee7;
    --hero: #14332c;
    --text: #25332e;
    --muted: #4a5e55;
    --accent: #14332c;
    --peach: #f0bf9d;
    --line: #a7b6ac;
    --serif: Georgia, "Times New Roman", serif;
    --sans: system-ui, -apple-system, "Segoe UI", sans-serif;
  }

  .resume-header {
    color: #f6f1ea;
    background: var(--hero);
  }

  .eyebrow {
    color: var(--peach);
  }

  h1 {
    font-family: var(--serif);
    font-weight: 400;
    letter-spacing: -0.03em;
  }

  .headline {
    color: #ffffff;
  }

  .introduction {
    color: #d3e6dc;
  }
  .contact a {
    text-decoration-color: var(--peach);
  }

  .summary p {
    font-family: var(--serif);
    font-size: clamp(1.15rem, 2vw, 1.55rem);
    font-weight: 400;
  }

  .resume-section > h2 {
    color: var(--muted);
  }



  .role-header h3 {
    font-family: var(--serif);
    font-weight: 400;
  }

  .role-marker {
    color: var(--peach);
    border-radius: 50%;
  }

  .dates {
    color: var(--muted);
  }

  .achievements li::marker {
    color: #b86f45;
  }

  .details {
    background: var(--panel);
    border-radius: 1rem;
  }

  .skill-group li {
    background: var(--surface);
    border-radius: 999px;
  }

  .languages li {
    background: var(--surface);
    border-radius: 1rem;
  }
`;

export const terminalWindowStyles = `
  ${portfolioBaseStyles}

  :root {
    color-scheme: dark;
    --background: #0b1210;
    --surface: #141d1b;
    --panel: #1e2d28;
    --text: #e9f4ed;
    --muted: #b7c8c0;
    --accent: #9debbc;
    --line: #5b776d;
    --sans: ui-monospace, Menlo, Consolas, monospace;
  }

  .resume {
    position: relative;
    padding-top: 2.75rem;
    border: 1px solid var(--line);
    border-radius: 0.75rem;
    animation: terminal-window-open 420ms ease-out both;
  }

  .resume::before {
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: 2.75rem;
    content: "";
    background:
      radial-gradient(circle, #ff6b62 0 0.36rem, transparent 0.4rem) 1rem 50% / 1rem 1rem no-repeat,
      radial-gradient(circle, #ffc35a 0 0.36rem, transparent 0.4rem) 2.25rem 50% / 1rem 1rem no-repeat,
      radial-gradient(circle, #6ce39b 0 0.36rem, transparent 0.4rem) 3.5rem 50% / 1rem 1rem no-repeat,
      var(--panel);
    border-bottom: 1px solid var(--line);
  }

  .identity-mark {
    top: 4rem;
    color: transparent;
    -webkit-text-stroke: 1px var(--line);
  }

  .eyebrow::before {
    content: "$ whoami --focus ";
    color: var(--muted);
  }

  h1 {
    color: var(--accent);
    font-size: clamp(2.4rem, 6.5vw, 5rem);
    letter-spacing: -0.05em;
  }

  h1::after {
    display: inline-block;
    width: 0.12em;
    height: 0.85em;
    margin-left: 0.12em;
    content: "";
    vertical-align: -0.05em;
    background: var(--accent);
    animation: terminal-window-cursor 650ms steps(2, jump-none) 3;
  }
  .contact {
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 0.5rem;
  }

  .contact::before {
    content: "~/contact";
    color: var(--muted);
  }

  .resume-section {
    border-top: 1px dashed var(--line);
  }

  .resume-section > h2::before {
    content: "~/ ";
    color: var(--muted);
  }

  .summary p {
    padding-left: 1rem;
    font-size: clamp(1.05rem, 2vw, 1.35rem);
    font-weight: 500;
    border-left: 2px solid var(--line);
  }




  .role-marker {
    color: var(--background);
    border-radius: 0.35rem;
  }

  .achievements {
    list-style: none;
  }

  .achievements li::before {
    content: "- ";
    color: var(--accent);
  }

  .skill-group,
  .languages li {
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 0.5rem;
  }

  .skill-group li {
    border: 1px solid var(--line);
    border-radius: 0.35rem;
  }

  @keyframes terminal-window-cursor {
    50% {
      opacity: 0;
    }
  }

  @keyframes terminal-window-open {
    from {
      opacity: 0;
      transform: scale(0.985);
    }
  }
`;
