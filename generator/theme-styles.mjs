import { portfolioBaseStyles } from "./portfolio-base-styles.mjs";

export const minimalStyles = `
  ${portfolioBaseStyles}

  :root {
    color-scheme: light;
    --background: #f7f7f5;
    --surface: #ffffff;
    --text: #181818;
    --muted: #626262;
    --accent: #181818;
    --line: #d8d8d4;
    --sans: Arial, Helvetica, sans-serif;
  }

  body {
    padding-top: 0;
  }

  .section-navigation {
    justify-content: flex-end;
    margin-bottom: 0;
    background: var(--surface);
    border-bottom: 1px solid var(--line);
  }

  .resume-header {
    display: block;
    max-width: 900px;
    min-height: 620px;
    padding-top: clamp(8rem, 16vw, 14rem);
  }

  .identity-mark {
    display: none;
  }

  .eyebrow {
    color: var(--muted);
  }

  h1 {
    max-width: 8ch;
    font-weight: 500;
  }

  .headline {
    color: var(--text);
    font-weight: 400;
  }

  .contact {
    display: flex;
    flex-flow: row wrap;
    gap: 0.75rem 1.5rem;
    max-width: 760px;
    padding: 0;
    margin-top: 4rem;
    border-top: 1px solid var(--line);
  }

  .contact > * {
    padding-top: 1rem;
  }

  .resume-section {
    border-top: 1px solid var(--line);
  }

  .resume-section > h2 {
    color: var(--muted);
  }

  .achievements {
    list-style: none;
  }

  .achievements li {
    padding: 1rem 0;
    border-bottom: 1px solid var(--line);
  }

  .skill-group {
    padding: 1.5rem 0;
    border-top: 1px solid var(--line);
  }

  .skill-group li {
    padding: 0;
    color: var(--muted);
  }

  .skill-group li:not(:last-child)::after {
    content: " /";
  }

  .languages li {
    padding-right: 0;
    padding-left: 0;
    border-top: 1px solid var(--line);
  }
`;

export const bauhausStyles = `
  ${portfolioBaseStyles}

  :root {
    color-scheme: light;
    --background: #e9e3d5;
    --surface: #f6f0e2;
    --text: #111111;
    --muted: #444444;
    --accent: #e13b2d;
    --line: #111111;
    --blue: #1558d6;
    --yellow: #f4c928;
    --sans: Arial, Helvetica, sans-serif;
  }

  .section-navigation {
    background: var(--text);
    border: 3px solid var(--text);
  }

  .section-navigation a {
    color: var(--surface);
  }

  .resume {
    border: 4px solid var(--text);
  }

  .resume-header {
    min-height: 680px;
    background: var(--surface);
    border-bottom: 4px solid var(--text);
  }

  .resume-header::before {
    position: absolute;
    right: 8%;
    bottom: 10%;
    width: clamp(120px, 20vw, 250px);
    aspect-ratio: 1;
    content: "";
    background: var(--yellow);
    border: 4px solid var(--text);
    border-radius: 50%;
    animation: bauhaus-float 7s ease-in-out infinite alternate;
  }

  .identity-mark {
    z-index: 1;
    display: grid;
    width: clamp(120px, 18vw, 220px);
    aspect-ratio: 1;
    place-items: center;
    color: var(--surface);
    background: var(--blue);
    border: 4px solid var(--text);
    font-size: clamp(3rem, 7vw, 6rem);
    transform: rotate(8deg);
  }

  .identity {
    max-width: 700px;
  }

  .eyebrow {
    display: inline-block;
    padding: 0.35rem 0.65rem;
    color: var(--surface);
    background: var(--accent);
    border: 3px solid var(--text);
  }

  h1 {
    position: relative;
    z-index: 2;
    text-transform: uppercase;
  }

  .headline {
    color: var(--blue);
  }

  .contact {
    background: var(--yellow);
    border: 4px solid var(--text);
    transform: rotate(-1.5deg);
  }

  .resume-section {
    border-bottom: 4px solid var(--text);
  }

  .resume-section:nth-of-type(3n + 1) {
    background: #ffffff;
  }

  .resume-section > h2 {
    color: var(--text);
    font-size: 1rem;
  }

  .role-header {
    border-bottom: 4px solid var(--text);
  }

  .achievements {
    gap: 0;
    list-style: none;
    border: 2px solid var(--text);
  }

  .achievements li {
    padding: 1rem;
    border: 1px solid var(--text);
  }

  .skill-group {
    background: #ffffff;
    border: 3px solid var(--text);
  }

  .skill-group:nth-child(2) {
    background: var(--yellow);
  }

  .skill-group:nth-child(3) {
    background: var(--blue);
  }

  .skill-group:nth-child(3) h3 {
    color: var(--surface);
  }

  .skill-group:nth-child(4) {
    background: #ffffff;
  }

  .skill-group li {
    color: var(--text);
    background: var(--surface);
    border: 2px solid var(--text);
  }

  .languages li {
    border: 3px solid var(--text);
  }

  @keyframes bauhaus-float {
    from {
      transform: translate(0, 0) rotate(0deg);
    }

    to {
      transform: translate(-22px, -16px) rotate(12deg);
    }
  }
`;

export const scandinavianStyles = `
  ${portfolioBaseStyles}

  :root {
    color-scheme: light;
    --background: #ece9e1;
    --surface: #faf8f3;
    --text: #24332e;
    --muted: #68756f;
    --accent: #cf654d;
    --line: #d8d6cd;
    --sage: #b8c3b5;
    --sans: Arial, Helvetica, sans-serif;
  }

  body {
    padding: clamp(1rem, 4vw, 4rem);
  }

  .section-navigation {
    justify-content: center;
  }

  .resume {
    border-radius: 2rem;
  }

  .resume-header {
    min-height: 650px;
    background: #e2e8df;
  }

  .identity-mark {
    color: #cad5c8;
    font-weight: 500;
  }

  .eyebrow {
    color: var(--accent);
  }

  h1 {
    max-width: 8ch;
    font-weight: 500;
  }

  .headline {
    color: var(--text);
    font-weight: 500;
  }

  .contact {
    background: var(--surface);
    border-radius: 1rem;
  }

  .contact a {
    color: var(--accent);
  }

  .resume-section {
    border-top: 1px solid var(--line);
  }

  .resume-section > h2 {
    color: var(--accent);
  }

  .achievements {
    list-style: none;
  }

  .achievements li {
    padding: 1.1rem;
    background: #f0eee7;
    border-radius: 0.75rem;
  }

  .skill-group {
    background: #eef1eb;
    border-radius: 1rem;
  }

  .skill-group li {
    color: var(--text);
    background: var(--surface);
    border-radius: 999px;
  }

  .languages li {
    background: #eef1eb;
    border-radius: 1rem;
  }
`;

export const productStudioStyles = `
  ${portfolioBaseStyles}

  :root {
    color-scheme: light;
    --background: #dad5ff;
    --surface: #f8f5ff;
    --text: #161421;
    --muted: #5b5769;
    --accent: #5b35f5;
    --line: #161421;
    --orange: #ff6b35;
    --mint: #9df4cf;
    --sans: Arial, Helvetica, sans-serif;
  }

  .section-navigation {
    background: var(--text);
    border-radius: 999px;
  }

  .section-navigation a {
    color: var(--surface);
  }

  .resume {
    border: 2px solid var(--text);
    border-radius: 1.5rem;
  }

  .resume-header {
    min-height: 680px;
    color: #ffffff;
    background: var(--accent);
  }

  .identity-mark {
    color: #765bf7;
    animation: studio-pulse 5s ease-in-out infinite;
  }

  .eyebrow {
    display: inline-block;
    padding: 0.4rem 0.7rem;
    color: var(--text);
    background: var(--mint);
    border-radius: 999px;
  }

  .headline,
  .introduction {
    color: #ffffff;
  }

  .contact {
    color: var(--text);
    background: var(--orange);
    border: 2px solid var(--text);
    border-radius: 1rem;
    animation: studio-arrive 700ms ease-out both;
  }

  .resume-section {
    border-bottom: 2px solid var(--text);
  }

  .summary p {
    color: var(--accent);
  }

  .achievements {
    list-style: none;
  }

  .achievements li {
    padding: 1rem;
    background: #ffffff;
    border: 2px solid var(--text);
    border-radius: 0.75rem;
    transition:
      transform 180ms ease,
      background 180ms ease;
  }

  .achievements li:hover {
    background: var(--mint);
    transform: translateY(-4px);
  }

  .skill-group {
    background: #ffffff;
    border: 2px solid var(--text);
    border-radius: 1rem;
  }

  .skill-group:nth-child(2) {
    background: var(--mint);
  }

  .skill-group:nth-child(3) {
    background: #ffc7dd;
  }

  .skill-group:nth-child(4) {
    background: #ffd89e;
  }

  .skill-group li {
    background: var(--surface);
    border: 1px solid var(--text);
    border-radius: 999px;
  }

  .languages li {
    background: #ffffff;
    border: 2px solid var(--text);
    border-radius: 1rem;
  }

  @keyframes studio-pulse {
    50% {
      transform: scale(1.08) rotate(4deg);
    }
  }

  @keyframes studio-arrive {
    from {
      opacity: 0;
      transform: translateY(24px) rotate(2deg);
    }
  }
`;

export const brutalistStyles = `
  ${portfolioBaseStyles}

  :root {
    color-scheme: light;
    --background: #ffdd19;
    --surface: #fffdf0;
    --text: #000000;
    --muted: #333333;
    --accent: #ff3b30;
    --line: #000000;
    --sans: Arial, Helvetica, sans-serif;
  }

  .section-navigation {
    background: var(--surface);
    border: 4px solid var(--text);
    box-shadow: 7px 7px 0 var(--text);
  }

  .section-navigation a {
    color: var(--text);
    border-right: 3px solid var(--text);
    text-transform: uppercase;
  }

  .resume {
    border: 5px solid var(--text);
    box-shadow: 12px 12px 0 var(--text);
  }

  .resume-header {
    min-height: 650px;
    background: var(--background);
    border-bottom: 5px solid var(--text);
  }

  .identity-mark {
    color: transparent;
    -webkit-text-stroke: 4px var(--text);
  }

  .eyebrow {
    display: inline-block;
    padding: 0.35rem 0.7rem;
    color: var(--surface);
    background: var(--text);
  }

  h1 {
    text-transform: uppercase;
  }

  .headline {
    color: var(--text);
    text-transform: uppercase;
  }

  .contact {
    background: #5be0ff;
    border: 4px solid var(--text);
    box-shadow: 7px 7px 0 var(--text);
  }

  .resume-section {
    border-bottom: 5px solid var(--text);
  }

  .resume-section > h2 {
    color: var(--text);
    font-size: 1rem;
  }

  .role-header {
    border-bottom: 4px solid var(--text);
  }

  .achievements {
    list-style: square;
  }

  .achievements li {
    padding: 1rem;
    background: #ffffff;
    border: 3px solid var(--text);
  }

  .skill-group {
    background: var(--background);
    border: 4px solid var(--text);
    box-shadow: 6px 6px 0 var(--text);
  }

  .skill-group li {
    background: var(--surface);
    border: 2px solid var(--text);
  }

  .languages li {
    background: #5be0ff;
    border: 4px solid var(--text);
  }
`;

export const blueprintStyles = `
  ${portfolioBaseStyles}

  :root {
    color-scheme: dark;
    --background: #03192a;
    --surface: #082640;
    --text: #e9f8ff;
    --muted: #96b8c9;
    --accent: #52e1ff;
    --line: #26617b;
    --sans: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
  }

  body {
    background-color: var(--background);
    background-image:
      linear-gradient(rgb(82 225 255 / 8%) 1px, transparent 1px),
      linear-gradient(90deg, rgb(82 225 255 / 8%) 1px, transparent 1px);
    background-size: 32px 32px;
  }

  .section-navigation {
    border: 1px solid var(--accent);
  }

  .section-navigation a::before {
    content: "[";
  }

  .section-navigation a::after {
    content: "]";
  }

  .resume {
    position: relative;
    border: 1px solid var(--accent);
  }

  .resume::after {
    position: absolute;
    z-index: 4;
    top: 0;
    right: 0;
    left: 0;
    height: 2px;
    content: "";
    background: var(--accent);
    opacity: 0.55;
    animation: blueprint-scan 8s linear infinite;
    pointer-events: none;
  }

  .resume-header {
    min-height: 660px;
    border-bottom: 1px solid var(--accent);
  }

  .resume-header::before,
  .resume-header::after {
    position: absolute;
    width: 70px;
    height: 70px;
    content: "";
    border-color: var(--accent);
  }

  .resume-header::before {
    top: 2rem;
    left: 2rem;
    border-top: 2px solid;
    border-left: 2px solid;
  }

  .resume-header::after {
    right: 2rem;
    bottom: 2rem;
    border-right: 2px solid;
    border-bottom: 2px solid;
  }

  .identity-mark {
    color: transparent;
    -webkit-text-stroke: 1px var(--accent);
  }

  .eyebrow::before {
    content: "TYPE::";
  }

  .contact {
    border: 1px dashed var(--accent);
  }

  .contact::before {
    content: "CONTACT_NODE";
    color: var(--accent);
    font-size: 0.75rem;
  }

  .resume-section {
    border-bottom: 1px solid var(--line);
  }

  .summary p {
    font-size: clamp(1.0625rem, 1.5vw, 1.25rem);
    font-weight: 400;
    letter-spacing: normal;
    line-height: 1.6;
  }

  .role-header h3 span {
    display: block;
    color: var(--accent);
    font-size: clamp(1rem, 4.4vw, 1.25rem);
    letter-spacing: -0.02em;
    text-wrap: balance;
  }

  .company {
    display: flex;
    flex-wrap: wrap;
    gap: 0 1.5rem;
    font-size: 0.9375rem;
    text-wrap: balance;
  }

  .achievements {
    list-style: none;
  }

  .achievements li {
    padding: 1rem;
    border: 1px dashed var(--line);
  }

  .achievements li::before {
    content: "+ ";
    color: var(--accent);
  }

  .skill-group {
    border: 1px solid var(--line);
  }

  .skill-group li {
    border: 1px solid var(--line);
  }

  .languages li {
    border: 1px solid var(--line);
  }

  @media (max-width: 760px) {
    body .resume .resume-header {
      min-height: 0;
      padding: 4.5rem 1.25rem 2rem;
    }

    .resume-header::before {
      top: 0.75rem;
      left: 0.75rem;
    }

    .resume-header::after {
      right: 0.75rem;
      bottom: 0.75rem;
    }

    .contact {
      margin-top: 1.5rem;
    }

    .contact::before {
      font-size: 0.875rem;
    }

    .resume-section {
      padding: 2rem 1.25rem;
    }

    .resume-section > h2 {
      margin-bottom: 1.25rem;
    }

    .timeline {
      gap: 2.5rem;
    }
  }

  @keyframes blueprint-scan {
    from {
      transform: translateY(0);
    }

    to {
      transform: translateY(10000px);
    }
  }
`;
