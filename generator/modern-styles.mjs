import { baseStyles } from "./base-styles.mjs";

export const modernStyles = `
  ${baseStyles}

  :root {
    color-scheme: dark;
    --background: #07080d;
    --panel: #10121a;
    --panel-raised: #171a24;
    --text: #f4f5e9;
    --muted: #a7aabd;
    --lime: #c6ff3d;
    --pink: #ff5aa5;
    --cyan: #48dcff;
    --line: #343848;
    --mono: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
    --sans: Arial, Helvetica, sans-serif;
  }

  body {
    min-width: 320px;
    padding: clamp(1rem, 3vw, 2.5rem);
    color: var(--text);
    background-color: var(--background);
    background-image: radial-gradient(circle, #343848 1px, transparent 1px);
    background-size: 24px 24px;
    font-family: var(--sans);
    font-size: 1rem;
    line-height: 1.65;
  }

  .skip-link {
    color: var(--background);
    background: var(--lime);
    font-family: var(--mono);
    font-weight: 700;
  }

  .section-navigation {
    position: sticky;
    top: 1rem;
    z-index: 5;
    display: flex;
    gap: 0;
    width: min(1180px, 100%);
    margin: 0 auto 0.75rem;
    overflow: hidden;
    background: var(--panel);
    border: 1px solid var(--line);
  }

  .section-navigation::before {
    display: grid;
    width: 3rem;
    flex: none;
    place-items: center;
    color: var(--background);
    background: var(--lime);
    content: ">";
    font-family: var(--mono);
    font-weight: 900;
  }

  .section-navigation a {
    padding: 0.8rem 1rem;
    color: var(--muted);
    border-right: 1px solid var(--line);
    font-family: var(--mono);
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-decoration: none;
    text-transform: lowercase;
  }

  .section-navigation a::before {
    content: "./";
    color: var(--cyan);
  }

  .section-navigation a:hover {
    color: var(--lime);
    background: var(--panel-raised);
  }

  .resume {
    width: min(1180px, 100%);
    margin: 0 auto;
    overflow: hidden;
    background: var(--panel);
    border: 1px solid var(--line);
  }

  .resume-header {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(280px, 0.48fr);
    gap: clamp(2rem, 6vw, 6rem);
    min-height: 600px;
    padding: clamp(3rem, 8vw, 7rem);
    overflow: hidden;
    border-bottom: 1px solid var(--line);
  }

  .resume-header::before {
    position: absolute;
    top: 0;
    left: 0;
    padding: 0.45rem 0.8rem;
    color: var(--background);
    background: var(--pink);
    content: "portfolio://denisse-suarez";
    font-family: var(--mono);
    font-size: 0.72rem;
    font-weight: 800;
  }

  .resume-header::after {
    position: absolute;
    right: 8%;
    bottom: 8%;
    width: clamp(120px, 18vw, 230px);
    aspect-ratio: 1;
    content: "";
    border: 2px dashed var(--cyan);
    transform: rotate(12deg);
  }

  .identity-mark {
    position: absolute;
    top: clamp(3rem, 7vw, 5.5rem);
    right: clamp(2rem, 5vw, 5rem);
    z-index: 1;
    color: transparent;
    font-family: var(--mono);
    font-size: clamp(5rem, 14vw, 11rem);
    font-weight: 900;
    letter-spacing: -0.14em;
    line-height: 0.8;
    -webkit-text-stroke: 1px var(--line);
  }

  .identity {
    position: relative;
    z-index: 2;
    align-self: center;
  }

  .eyebrow {
    display: inline-flex;
    padding: 0.35rem 0.6rem;
    margin-bottom: 1.4rem;
    color: var(--background);
    background: var(--lime);
    font-family: var(--mono);
    font-size: 0.76rem;
    font-weight: 900;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    transform: rotate(-1deg);
  }

  h1 {
    max-width: 720px;
    margin-bottom: 1rem;
    font-family: var(--mono);
    font-size: clamp(3.5rem, 8vw, 7.5rem);
    letter-spacing: -0.085em;
    line-height: 0.84;
  }

  h1::after {
    content: "_";
    color: var(--lime);
    animation: console-cursor 1s steps(2, start) infinite;
  }

  .headline {
    margin-bottom: 2rem;
    color: var(--cyan);
    font-family: var(--mono);
    font-size: clamp(1.1rem, 2.4vw, 1.75rem);
    font-weight: 700;
  }

  .introduction {
    max-width: 650px;
    margin: 0;
    color: var(--muted);
    font-size: clamp(1rem, 1.6vw, 1.18rem);
  }

  .contact {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-self: end;
    gap: 0;
    padding: 1.25rem;
    background: var(--panel-raised);
    border: 1px solid var(--line);
    font-family: var(--mono);
    font-size: 0.78rem;
  }

  .contact::before {
    margin: -1.25rem -1.25rem 1rem;
    padding: 0.55rem 0.8rem;
    color: var(--background);
    background: var(--cyan);
    content: "contact.json";
    font-weight: 900;
  }

  .contact span,
  .contact a {
    padding: 0.65rem 0;
    overflow-wrap: anywhere;
    border-bottom: 1px dashed var(--line);
  }

  .contact span::before,
  .contact a::before {
    margin-right: 0.6rem;
    color: var(--pink);
    content: ">";
  }

  .contact a {
    color: var(--text);
    text-underline-offset: 0.25em;
  }

  .resume-section {
    position: relative;
    padding: clamp(4rem, 8vw, 7rem);
    border-bottom: 1px solid var(--line);
  }

  .resume-section:nth-of-type(even) {
    background: #0c0e15;
  }

  .resume-section > h2 {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    margin-bottom: clamp(2.5rem, 6vw, 5rem);
    color: var(--lime);
    font-family: var(--mono);
    font-size: 0.82rem;
    letter-spacing: 0.08em;
    text-transform: lowercase;
  }

  .resume-section > h2::before {
    color: var(--pink);
    content: "$";
    font-size: 1.1rem;
  }

  .resume-section > h2::after {
    height: 1px;
    flex: 1;
    content: "";
    background: var(--line);
  }

  .summary {
    display: grid;
    grid-template-columns: minmax(150px, 0.25fr) minmax(0, 1fr);
    gap: clamp(2rem, 6vw, 6rem);
  }

  .summary p {
    max-width: 820px;
    margin: 0;
    font-size: clamp(1.35rem, 3vw, 2.3rem);
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 1.25;
  }

  .summary p::first-line {
    color: var(--cyan);
  }

  .timeline {
    display: grid;
    gap: clamp(4rem, 8vw, 7rem);
  }

  .role {
    display: grid;
    grid-template-columns: 4rem minmax(0, 1fr);
    gap: clamp(1.25rem, 4vw, 3rem);
  }

  .role-marker {
    display: grid;
    width: 4rem;
    height: 2.1rem;
    place-items: center;
    color: var(--background);
    background: var(--pink);
    font-family: var(--mono);
    font-size: 0.75rem;
    font-weight: 900;
    transform: rotate(-3deg);
  }

  .role-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 2rem;
    padding-bottom: 1.3rem;
    border-bottom: 1px solid var(--line);
  }

  .role-header h3,
  .education h3 {
    margin-bottom: 0.35rem;
    font-family: var(--mono);
    font-size: clamp(1.35rem, 3vw, 2rem);
    letter-spacing: -0.04em;
  }

  .company {
    margin: 0;
    color: var(--muted);
  }

  .dates {
    flex: none;
    margin: 0;
    color: var(--cyan);
    font-family: var(--mono);
    font-size: 0.8rem;
    font-weight: 700;
  }

  .achievements {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 2.5rem;
    padding: 1.5rem 0 0;
    margin: 0;
    list-style: none;
  }

  .achievements li {
    position: relative;
    padding: 1rem 0 1rem 1.5rem;
    color: #d8dae5;
    border-bottom: 1px dashed var(--line);
  }

  .achievements li::before {
    position: absolute;
    left: 0;
    color: var(--lime);
    content: ">";
    font-family: var(--mono);
    font-weight: 900;
  }

  .skill-groups {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }

  .skill-group {
    padding: clamp(1.5rem, 4vw, 2.4rem);
    background: var(--panel-raised);
    border: 1px solid var(--line);
  }

  .skill-group:nth-child(2),
  .skill-group:nth-child(3) {
    transform: translateY(1rem);
  }

  .skill-group h3 {
    margin-bottom: 1.25rem;
    color: var(--pink);
    font-family: var(--mono);
    font-size: 0.86rem;
  }

  .skill-group h3::before {
    content: "const ";
    color: var(--cyan);
  }

  .skill-group ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    padding: 0;
    margin: 0;
    list-style: none;
  }

  .skill-group li {
    padding: 0.38rem 0.62rem;
    color: var(--text);
    background: var(--background);
    border: 1px solid var(--line);
    font-family: var(--mono);
    font-size: 0.75rem;
  }

  .skill-group li:hover {
    color: var(--background);
    background: var(--lime);
    border-color: var(--lime);
  }

  .entrepreneurship .role-marker {
    background: var(--lime);
  }

  .education-content {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 2rem;
  }

  .education-content p {
    margin: 0;
    color: var(--muted);
  }

  .education-content > time {
    color: var(--cyan);
    font-family: var(--mono);
    font-weight: 700;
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
    background: var(--panel-raised);
    border: 1px solid var(--line);
    font-family: var(--mono);
  }

  .languages strong {
    color: var(--lime);
  }

  .languages span {
    color: var(--muted);
  }

  @keyframes console-cursor {
    50% {
      opacity: 0;
    }
  }

  @media (max-width: 760px) {
    body {
      padding: 1rem;
      background-size: 20px 20px;
    }

    .section-navigation {
      position: static;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      margin-bottom: 1rem;
    }

    .section-navigation::before {
      display: none;
    }

    .section-navigation a {
      padding: 0.9rem;
      border-right: 0;
      border-bottom: 1px solid var(--line);
    }

    .resume-header {
      display: block;
      min-height: 0;
      padding: 6rem 1.4rem 3rem;
    }

    .resume-header::after {
      display: none;
    }

    .identity-mark {
      top: 3.5rem;
      right: 1.4rem;
      font-size: 5rem;
    }

    h1 {
      max-width: 10ch;
      font-size: clamp(3rem, 16vw, 4.5rem);
    }

    .headline {
      font-size: 1.05rem;
    }

    .introduction {
      line-height: 1.7;
    }

    .contact {
      margin-top: 3rem;
    }

    .resume-section {
      padding: 4rem 1.4rem;
    }

    .resume-section > h2 {
      margin-bottom: 2.75rem;
    }

    .summary {
      display: block;
    }

    .summary p {
      font-size: 1.35rem;
      line-height: 1.4;
    }

    .role {
      display: block;
    }

    .role-marker {
      margin-bottom: 1.25rem;
    }

    .role-header,
    .education-content {
      display: block;
    }

    .dates {
      margin-top: 0.75rem;
    }

    .achievements {
      display: block;
      padding-top: 1rem;
    }

    .achievements li {
      padding-top: 1.1rem;
      padding-bottom: 1.1rem;
      line-height: 1.65;
    }

    .skill-groups,
    .languages ul {
      grid-template-columns: 1fr;
      gap: 1rem;
    }

    .skill-group:nth-child(2),
    .skill-group:nth-child(3) {
      transform: none;
    }

    .languages li {
      display: grid;
      gap: 0.25rem;
    }
  }
`;
