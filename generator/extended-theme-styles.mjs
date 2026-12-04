import { portfolioBaseStyles } from "./portfolio-base-styles.mjs";

export const amberTerminalStyles = `
  ${portfolioBaseStyles}

  :root {
    color-scheme: dark;
    --background: #120b02;
    --surface: #1a1004;
    --text: #ffcf70;
    --muted: #c49a4c;
    --accent: #ffb000;
    --line: #5a3c0a;
    --sans: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
  }

  body {
    text-shadow: 0 0 6px rgb(255 176 0 / 35%);
  }

  .section-navigation {
    border: 1px solid var(--line);
  }

  .section-navigation a::before {
    content: "> ";
  }

  .resume {
    position: relative;
    border: 2px solid var(--line);
    border-radius: 1.25rem;
  }

  .resume::after {
    position: absolute;
    inset: 0;
    z-index: 4;
    content: "";
    background: repeating-linear-gradient(
      to bottom,
      rgb(0 0 0 / 0%) 0,
      rgb(0 0 0 / 0%) 2px,
      rgb(0 0 0 / 22%) 3px
    );
    animation: amber-flicker 4s steps(2, end) infinite;
    pointer-events: none;
  }

  .resume-header {
    min-height: 620px;
    border-bottom: 1px dashed var(--line);
  }

  .identity-mark {
    color: transparent;
    -webkit-text-stroke: 1px var(--line);
  }

  .eyebrow::before {
    content: "C:\\\\USERS\\\\DENISSE> ";
  }

  h1::after {
    content: "█";
    margin-left: 0.1em;
    font-size: 0.6em;
    animation: amber-cursor 1.1s steps(2, start) infinite;
  }

  .contact {
    border: 1px solid var(--line);
  }

  .resume-section {
    border-bottom: 1px dashed var(--line);
  }

  .resume-section > h2::before {
    content: "## ";
  }

  .role-marker {
    color: var(--background);
  }

  .achievements {
    list-style: none;
  }

  .achievements li::before {
    content: "* ";
    color: var(--accent);
  }

  .skill-group,
  .languages li {
    border: 1px solid var(--line);
  }

  .skill-group li {
    border: 1px dashed var(--line);
  }

  @keyframes amber-cursor {
    50% {
      opacity: 0;
    }
  }

  @keyframes amber-flicker {
    50% {
      opacity: 0.85;
    }
  }
`;

export const swissGridStyles = `
  ${portfolioBaseStyles}

  :root {
    color-scheme: light;
    --background: #ffffff;
    --surface: #ffffff;
    --text: #0a0a0a;
    --muted: #4d4d4d;
    --accent: #e30613;
    --line: #0a0a0a;
    --sans: "Helvetica Neue", Helvetica, Arial, sans-serif;
  }

  .section-navigation {
    justify-content: flex-start;
    border-top: 6px solid var(--accent);
  }

  .section-navigation a {
    color: var(--text);
  }

  .resume-header {
    min-height: 640px;
    border-bottom: 2px solid var(--line);
  }

  .identity-mark {
    top: auto;
    right: auto;
    bottom: 2rem;
    left: clamp(3rem, 8vw, 7rem);
    color: var(--accent);
    font-size: clamp(1rem, 2vw, 1.2rem);
    letter-spacing: 0.2em;
  }

  .eyebrow {
    color: var(--text);
  }

  h1 {
    max-width: 6ch;
    font-weight: 800;
    letter-spacing: -0.06em;
  }

  .headline {
    color: var(--accent);
  }

  .contact {
    padding: 0;
    border-top: 2px solid var(--line);
  }

  .contact > * {
    padding-top: 0.6rem;
  }

  .resume-section {
    display: grid;
    grid-template-columns: minmax(150px, 0.25fr) minmax(0, 1fr);
    gap: clamp(2rem, 6vw, 6rem);
    border-bottom: 2px solid var(--line);
  }

  .resume-section > h2 {
    margin-bottom: 0;
    color: var(--text);
  }

  .role-marker {
    width: auto;
    height: auto;
    place-items: start;
    color: var(--accent);
    background: transparent;
    font-size: 2rem;
  }

  .role-header {
    border-bottom: 2px solid var(--line);
  }

  .achievements li::marker {
    color: var(--accent);
  }

  .skill-group {
    padding: 1rem 0;
    border-top: 2px solid var(--line);
  }

  .skill-group li {
    padding: 0;
  }

  .skill-group li:not(:last-child)::after {
    content: ",";
  }

  .languages li {
    padding-right: 0;
    padding-left: 0;
    border-top: 2px solid var(--line);
  }

  @media (max-width: 760px) {
    .resume-section {
      display: block;
    }

    .resume-section > h2 {
      margin-bottom: 2rem;
    }

    .identity-mark {
      display: none;
    }
  }
`;

export const memphisStyles = `
  ${portfolioBaseStyles}

  :root {
    color-scheme: light;
    --background: #fff4e0;
    --surface: #ffffff;
    --text: #1d1b3a;
    --muted: #4a476b;
    --accent: #ff4f8b;
    --line: #1d1b3a;
    --teal: #18c5b4;
    --sun: #ffd23f;
    --violet: #7b5cff;
    --sans: Arial, Helvetica, sans-serif;
  }

  body {
    background-color: var(--background);
    background-image:
      radial-gradient(var(--violet) 2px, transparent 2px),
      radial-gradient(var(--teal) 2px, transparent 2px);
    background-position: 0 0, 18px 18px;
    background-size: 36px 36px;
  }

  .section-navigation {
    background: var(--surface);
    border: 3px solid var(--line);
    border-radius: 999px;
  }

  .resume {
    border: 3px solid var(--line);
    border-radius: 1.5rem;
  }

  .resume-header {
    min-height: 660px;
    overflow: hidden;
    background: var(--sun);
    border-bottom: 3px solid var(--line);
  }

  .resume-header::before {
    position: absolute;
    top: 12%;
    right: 12%;
    width: 0;
    height: 0;
    content: "";
    border-right: 60px solid transparent;
    border-bottom: 100px solid var(--accent);
    border-left: 60px solid transparent;
    animation: memphis-spin 12s linear infinite;
  }

  .resume-header::after {
    position: absolute;
    right: 30%;
    bottom: 10%;
    width: 180px;
    height: 28px;
    content: "";
    background: repeating-linear-gradient(
      90deg,
      var(--violet) 0 14px,
      transparent 14px 28px
    );
    animation: memphis-wiggle 3s ease-in-out infinite alternate;
  }

  .identity-mark {
    color: var(--teal);
    -webkit-text-stroke: 3px var(--line);
  }

  .eyebrow {
    display: inline-block;
    padding: 0.35rem 0.7rem;
    color: var(--surface);
    background: var(--violet);
    border: 3px solid var(--line);
    border-radius: 999px;
  }

  .headline {
    color: var(--text);
  }

  .contact {
    background: var(--surface);
    border: 3px solid var(--line);
    border-radius: 1rem;
    transform: rotate(2deg);
  }

  .resume-section {
    border-bottom: 3px solid var(--line);
  }

  .resume-section > h2 {
    display: inline-block;
    padding: 0.3rem 0.7rem;
    color: var(--surface);
    background: var(--accent);
    border: 3px solid var(--line);
  }

  .role-marker {
    color: var(--text);
    background: var(--teal);
    border: 3px solid var(--line);
    border-radius: 50%;
  }

  .role:nth-child(even) .role-marker {
    background: var(--sun);
  }

  .achievements {
    list-style: none;
  }

  .achievements li {
    padding: 1rem;
    background: var(--surface);
    border: 3px solid var(--line);
    border-radius: 1rem;
  }

  .achievements li:nth-child(3n + 1) {
    box-shadow: 6px 6px 0 var(--teal);
  }

  .achievements li:nth-child(3n + 2) {
    box-shadow: 6px 6px 0 var(--accent);
  }

  .achievements li:nth-child(3n) {
    box-shadow: 6px 6px 0 var(--violet);
  }

  .skill-group {
    background: var(--surface);
    border: 3px solid var(--line);
    border-radius: 1rem;
  }

  .skill-group li {
    background: var(--sun);
    border: 2px solid var(--line);
    border-radius: 999px;
  }

  .languages li {
    background: var(--surface);
    border: 3px solid var(--line);
    border-radius: 1rem;
  }

  @keyframes memphis-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes memphis-wiggle {
    to {
      transform: translateX(30px) skewX(-12deg);
    }
  }

  @media (max-width: 760px) {
    .resume-header::before,
    .resume-header::after {
      display: none;
    }

    .contact {
      transform: none;
    }
  }
`;

export const zenStyles = `
  ${portfolioBaseStyles}

  :root {
    color-scheme: light;
    --background: #f2eee6;
    --surface: #f8f5ef;
    --text: #2b2b2b;
    --muted: #6f6a62;
    --accent: #b23a2a;
    --line: #d9d2c5;
    --sans: "Hiragino Sans", "Helvetica Neue", Arial, sans-serif;
  }

  body {
    line-height: 1.85;
  }

  .section-navigation {
    justify-content: center;
    letter-spacing: 0.2em;
  }

  .resume-header {
    min-height: 720px;
    grid-template-columns: minmax(0, 1fr) minmax(220px, 0.35fr);
  }

  .resume-header::before {
    position: absolute;
    top: 18%;
    right: 14%;
    width: clamp(110px, 14vw, 180px);
    aspect-ratio: 1;
    content: "";
    background: var(--accent);
    border-radius: 50%;
  }

  .identity-mark {
    display: none;
  }

  .eyebrow {
    color: var(--muted);
    letter-spacing: 0.3em;
  }

  h1 {
    max-width: 8ch;
    font-weight: 300;
    letter-spacing: -0.02em;
  }

  .headline {
    color: var(--text);
    font-weight: 300;
  }

  .contact {
    padding: 1.5rem 0 0;
    border-top: 1px solid var(--text);
  }

  .resume-section > h2 {
    color: var(--muted);
    font-weight: 400;
    letter-spacing: 0.35em;
  }

  .summary p {
    font-weight: 300;
  }

  .role-marker {
    width: 0.5rem;
    height: 3rem;
    color: transparent;
    background: var(--accent);
  }

  .role-header {
    border-bottom: 1px solid var(--line);
  }

  .role-header h3,
  .education h3 {
    font-weight: 400;
  }

  .achievements {
    gap: 1.5rem 3rem;
    list-style: none;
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
    content: " ·";
  }

  .languages li {
    padding-right: 0;
    padding-left: 0;
    border-top: 1px solid var(--line);
  }

  @media (max-width: 760px) {
    .resume-header {
      padding-top: 7rem;
    }

    .resume-header::before {
      top: 1.75rem;
      right: 1.5rem;
      width: 56px;
    }
  }
`;

export const broadsheetStyles = `
  ${portfolioBaseStyles}

  :root {
    color-scheme: light;
    --background: #e8e2d4;
    --surface: #f6f1e5;
    --text: #1a1a1a;
    --muted: #4f4a40;
    --accent: #1a1a1a;
    --line: #1a1a1a;
    --sans: Georgia, "Times New Roman", serif;
  }

  .section-navigation {
    justify-content: center;
    border-top: 1px solid var(--line);
    border-bottom: 3px double var(--line);
  }

  .section-navigation a {
    color: var(--text);
    font-style: italic;
  }

  .resume-header {
    display: block;
    min-height: 0;
    text-align: center;
    border-bottom: 4px double var(--line);
  }

  .identity-mark {
    display: none;
  }

  .eyebrow {
    padding-bottom: 0.6rem;
    border-bottom: 1px solid var(--line);
    letter-spacing: 0.3em;
  }

  h1 {
    font-size: clamp(3.5rem, 10vw, 8rem);
    font-weight: 900;
    letter-spacing: -0.03em;
  }

  .headline {
    color: var(--text);
    font-style: italic;
    font-weight: 400;
  }

  .introduction {
    margin: 0 auto;
  }

  .contact {
    flex-flow: row wrap;
    justify-content: center;
    gap: 0.4rem 1.5rem;
    padding: 1rem 0 0;
    margin-top: 2rem;
    border-top: 1px solid var(--line);
  }

  .resume-section {
    border-bottom: 1px solid var(--line);
  }

  .resume-section > h2 {
    color: var(--text);
    font-size: 1rem;
    text-align: center;
  }

  .summary p {
    font-weight: 400;
  }

  .summary p::first-letter {
    float: left;
    margin-right: 0.12em;
    font-size: 3.2em;
    font-weight: 900;
    line-height: 0.85;
  }

  .role {
    display: block;
  }

  .role-marker {
    display: none;
  }

  .role-header {
    border-bottom: 1px solid var(--line);
  }

  .role-header h3 {
    font-style: italic;
  }

  .achievements {
    display: block;
    column-count: 2;
    column-gap: 2.5rem;
    column-rule: 1px solid var(--line);
  }

  .achievements li {
    margin-bottom: 0.8rem;
    break-inside: avoid;
  }

  .skill-group {
    border-top: 1px solid var(--line);
  }

  .skill-group li {
    padding: 0;
    font-style: italic;
  }

  .skill-group li:not(:last-child)::after {
    content: ";";
  }

  .languages li {
    border-top: 1px solid var(--line);
  }

  @media (max-width: 760px) {
    .achievements {
      column-count: 1;
    }
  }
`;

export const auroraGlassStyles = `
  ${portfolioBaseStyles}

  :root {
    color-scheme: dark;
    --background: #0b0b1a;
    --surface: rgb(255 255 255 / 6%);
    --text: #f1f0ff;
    --muted: #b8b6d9;
    --accent: #9d8cff;
    --line: rgb(255 255 255 / 16%);
    --sans: Arial, Helvetica, sans-serif;
  }

  body {
    position: relative;
    overflow-x: hidden;
  }

  body::before,
  body::after {
    position: fixed;
    z-index: -1;
    width: 55vmax;
    aspect-ratio: 1;
    content: "";
    border-radius: 50%;
    filter: blur(90px);
    opacity: 0.55;
    animation: aurora-drift 18s ease-in-out infinite alternate;
  }

  body::before {
    top: -20vmax;
    left: -15vmax;
    background: #6d4dff;
  }

  body::after {
    right: -20vmax;
    bottom: -20vmax;
    background: #00c2a8;
    animation-delay: -9s;
  }

  .section-navigation {
    justify-content: center;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 999px;
    backdrop-filter: blur(16px);
  }

  .resume {
    background: rgb(255 255 255 / 4%);
    border: 1px solid var(--line);
    border-radius: 2rem;
    backdrop-filter: blur(20px);
  }

  .resume-header {
    min-height: 640px;
  }

  .identity-mark {
    color: rgb(255 255 255 / 8%);
  }

  .eyebrow {
    color: #7af5dd;
  }

  .headline {
    color: var(--accent);
  }

  .contact {
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 1.25rem;
  }

  .resume-section {
    border-top: 1px solid var(--line);
  }

  .resume-section > h2 {
    color: #7af5dd;
  }

  .role-marker {
    color: var(--background);
    background: linear-gradient(135deg, #9d8cff, #7af5dd);
    border-radius: 1rem;
  }

  .achievements {
    list-style: none;
  }

  .achievements li {
    padding: 1.1rem;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 1rem;
  }

  .skill-group,
  .languages li {
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 1.25rem;
  }

  .skill-group li {
    background: rgb(255 255 255 / 8%);
    border-radius: 999px;
  }

  @keyframes aurora-drift {
    to {
      transform: translate(12vmax, 8vmax) scale(1.15);
    }
  }
`;

export const pixelArcadeStyles = `
  ${portfolioBaseStyles}

  :root {
    color-scheme: dark;
    --background: #1b1530;
    --surface: #251d42;
    --text: #f8f4ff;
    --muted: #c3b8e8;
    --accent: #3cf0a0;
    --line: #000000;
    --coin: #ffd23f;
    --hot: #ff4d6d;
    --sans: "Courier New", Courier, monospace;
  }

  body {
    image-rendering: pixelated;
  }

  .section-navigation {
    background: var(--surface);
    border: 4px solid var(--line);
    box-shadow: 4px 4px 0 var(--accent);
  }

  .section-navigation a {
    color: var(--coin);
    text-transform: uppercase;
  }

  .resume {
    border: 4px solid var(--line);
    box-shadow: 8px 8px 0 var(--hot);
  }

  .resume-header {
    min-height: 620px;
    background: #2e2452;
    border-bottom: 4px solid var(--line);
  }

  .identity-mark {
    color: var(--coin);
    text-shadow:
      4px 4px 0 var(--hot),
      8px 8px 0 var(--line);
    animation: pixel-bounce 1.2s steps(3) infinite alternate;
  }

  .eyebrow {
    display: inline-block;
    padding: 0.35rem 0.6rem;
    color: var(--line);
    background: var(--accent);
    border: 3px solid var(--line);
  }

  .eyebrow::before {
    content: "PLAYER 1 · ";
  }

  h1 {
    text-shadow: 4px 4px 0 var(--hot);
    text-transform: uppercase;
  }

  .headline {
    color: var(--coin);
  }

  .contact {
    background: var(--surface);
    border: 4px solid var(--line);
    box-shadow: 4px 4px 0 var(--coin);
  }

  .contact::before {
    content: "PRESS START";
    color: var(--accent);
    font-weight: 900;
    animation: pixel-blink 1s steps(2, start) infinite;
  }

  .resume-section {
    border-bottom: 4px solid var(--line);
  }

  .resume-section > h2 {
    color: var(--coin);
  }

  .resume-section > h2::before {
    content: "▶ LEVEL · ";
    color: var(--accent);
  }

  .role-marker {
    color: var(--line);
    background: var(--coin);
    border: 3px solid var(--line);
  }

  .achievements {
    list-style: none;
  }

  .achievements li {
    padding: 1rem;
    background: var(--surface);
    border: 3px solid var(--line);
  }

  .achievements li::before {
    content: "+1 ";
    color: var(--accent);
    font-weight: 900;
  }

  .skill-group,
  .languages li {
    background: var(--surface);
    border: 4px solid var(--line);
  }

  .skill-group li {
    color: var(--line);
    background: var(--accent);
    border: 2px solid var(--line);
  }

  @keyframes pixel-bounce {
    to {
      transform: translateY(-12px);
    }
  }

  @keyframes pixel-blink {
    50% {
      opacity: 0;
    }
  }
`;
