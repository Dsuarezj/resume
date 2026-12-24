export const referenceBaseStyles = `
html { background: #eae8e2; }
*, *::before, *::after { box-sizing: border-box; }
body, p, h1, h2, h3, ul, dl, dd { margin: 0; }
a { color: inherit; text-decoration-thickness: .075em; text-underline-offset: .2em; }
a:hover { text-decoration-thickness: .14em; }
:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }

.skip {
  position: absolute;
  inset: .75rem auto auto .75rem;
  z-index: 1;
  padding: .5rem .85rem;
  transform: translateY(calc(-100% - 1rem));
  color: #1c2529;
  background: #fff;
}
.skip:focus { transform: none; }

.cv {
  --paper: #fff;
  --ink: #24282b;
  --muted: #4a5358;
  --accent: #263d4c;
  --rule: #a7adb0;
  --panel: #f4f4f0;
  --hero: var(--paper);
  --hero-ink: var(--ink);
  --hero-muted: var(--muted);
  --gutter: clamp(1.5rem, 6vw, 4.6rem);
  --serif: Georgia, "Times New Roman", serif;
  --sans: system-ui, -apple-system, "Segoe UI", sans-serif;
  --mono: ui-monospace, Menlo, Consolas, monospace;

  max-width: 77rem;
  min-width: 0;
  margin-inline: auto;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--sans);
  overflow-wrap: anywhere;
}

.cv .masthead { padding: clamp(2.4rem, 6vw, 5rem) var(--gutter) 1.5rem; background: var(--hero); color: var(--hero-ink); }
.cv h1 { font-size: clamp(2.2rem, 6.4vw, 5.2rem); font-weight: 750; letter-spacing: -.055em; line-height: 1.04; }
.cv .title { margin-top: .55rem; font-size: clamp(1.13rem, 2.5vw, 1.55rem); font-weight: 700; }
.cv .focus { color: var(--hero-muted); font-weight: 550; }
.cv .masthead address { margin-top: 1.04rem; color: var(--hero-muted); font: inherit; font-size: .89rem; }
.cv .contact { display: flex; flex-wrap: wrap; gap: .25rem 1rem; padding: 0; list-style: none; }
.cv .contact a { display: inline-block; padding-block: .18rem; }.cv .profile { padding: 1.45rem var(--gutter); }
.cv .summary { max-width: 73ch; }
.cv .summary p + p { margin-top: .85em; }
.cv main { padding: 1.75rem var(--gutter) 3.7rem; }
.cv h2 { margin-bottom: 1rem; border-bottom: 1px solid var(--rule); padding-bottom: .38rem; color: var(--accent); font-size: 1.03rem; font-weight: 750; }
.cv h3 { color: var(--ink); font-size: 1.33rem; font-weight: 750; line-height: 1.2; }
.cv .role-title { display: block; margin-top: .19rem; color: var(--muted); font-size: .94rem; font-weight: 650; }
.cv .role-meta { display: flex; flex-wrap: wrap; gap: .15rem .72rem; margin-top: .35rem; color: var(--muted); font-size: .88rem; }
.cv .dates { font-weight: 650; }
.cv .achievements { max-width: 78ch; margin-top: .8rem; padding-inline-start: 1.15rem; }
.cv .achievements li + li { margin-top: .62rem; }
.cv .achievements li::marker { color: var(--accent); }
.cv .role + .role { margin-top: 1.7rem; }
.cv .details { display: grid; gap: 1.4rem; margin-top: 2.3rem; min-width: 0; }
.cv .details section { min-width: 0; }
.cv .details h2 { margin-bottom: .55rem; }
.cv dt, .cv .school { font-weight: 700; }
.cv .skill-groups div + div { margin-top: .5rem; }
.cv .year { color: var(--muted); }
.cv .language-list { padding-inline-start: 1.05rem; }

@media (min-width: 43rem) {
  .cv .details { grid-template-columns: 1.35fr 1fr .75fr; }
}

@media (max-width: 43rem) {
  .cv .achievements li + li { margin-top: .78rem; }
}

@media print {
  @page { size: A4; margin: 18mm; }
  :root { background: #fff; }
  .skip { display: none; }
  .cv[data-theme] { font-size: 10pt; }
  .cv[data-theme] .masthead,
  .cv[data-theme] .profile,
  .cv[data-theme] main { padding-inline: 0; }
  .cv h2, .cv .role-header { break-after: avoid; }
  .cv li { break-inside: avoid; }
}
`;

export const referenceThemeStyles = `
/* Minimalist | one column with a quiet chronological hierarchy */
.cv[data-theme="minimal"] { max-width: 58rem; }
[data-theme="minimal"] .masthead { border-bottom: 1px solid var(--rule); }
[data-theme="minimal"] .profile { font-size: 1.05rem; }
[data-theme="minimal"] .role + .role { border-top: 1px solid var(--rule); padding-top: 1.35rem; }

/* Console | one prompt, fully available text, finite decorative cursor */
.cv[data-theme="console"] {
  --paper: #141d1b;
  --ink: #e9f4ed;
  --muted: #b7c8c0;
  --accent: #9debbc;
  --rule: #5b776d;
  --panel: #1e2d28;
  --hero: #1a2824;
  max-width: 69rem;
  padding-top: clamp(1rem, 4vw, 2.5rem);
  font-family: var(--mono);
}
[data-theme="console"] .masthead {
  position: relative;
  margin-inline: var(--gutter);
  border: 1px solid var(--rule);
  border-radius: .6rem;
  padding: 2.85rem clamp(1rem, 4vw, 2rem) 1.4rem;
}
[data-theme="console"] .masthead::before {
  content: "";
  position: absolute;
  inset: .85rem auto auto 1rem;
  width: .56rem;
  height: .56rem;
  border-radius: 50%;
  background: #f4b4a1;
  box-shadow: .9rem 0 #f1d591, 1.8rem 0 #9debbc;
}
[data-theme="console"] h1 { color: var(--accent); font-size: clamp(1.7rem, 5.9vw, 3.95rem); }
[data-theme="console"] h1::after {
  content: "";
  display: inline-block;
  width: .15em;
  height: .78em;
  margin-inline-start: .2em;
  background: var(--accent);
}
[data-theme="console"] .summary { border-inline-start: 2px solid var(--rule); padding-inline-start: .85rem; }
[data-theme="console"] .details { border: 1px solid var(--rule); border-radius: .58rem; padding: 1.2rem; background: var(--panel); }

/* Bauhaus | simple primary forms, strong blocks and asymmetric geometry */
.cv[data-theme="bauhaus"] {
  --paper: #fffdf6;
  --ink: #192122;
  --muted: #454c48;
  --accent: #154495;
  --rule: #3e4748;
  --panel: #f4e3a9;
}
[data-theme="bauhaus"] .masthead {
  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(2.8rem, 17vw, 12rem);
  gap: .7rem clamp(.8rem, 5vw, 3.5rem);
  border-bottom: .42rem solid #154495;
  padding-top: clamp(1.75rem, 5vw, 4.25rem);
}
[data-theme="bauhaus"] .masthead::after {
  content: "";
  grid-area: 1 / 2;
  align-self: center;
  width: 100%;
  aspect-ratio: 1;
  background:
    radial-gradient(circle closest-side, #b52729 99%, transparent) 0 0 / 65% 65% no-repeat,
    linear-gradient(#154495 0 0) 100% 100% / 65% 64% no-repeat,
    linear-gradient(#eabc26 0 0) 100% 0 / 55% 52% no-repeat;
}
[data-theme="bauhaus"] .masthead address { grid-column: 1 / -1; margin-top: 0; }
[data-theme="bauhaus"] h1 { font-size: clamp(2rem, 7.7vw, 6.4rem); font-weight: 900; }
[data-theme="bauhaus"] .focus { color: #90221d; font-weight: 700; }
[data-theme="bauhaus"] .profile { background: #f5db82; }
[data-theme="bauhaus"] .summary { font-weight: 550; }
[data-theme="bauhaus"] h2 { border-bottom-width: 3px; border-color: #154495; }
[data-theme="bauhaus"] .details { border: 2px solid #192122; padding: 1.2rem; background: var(--panel); }[data-theme="nordic"] .masthead {
  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(3.75rem, 17vw, 11rem);
  gap: .9rem 1.45rem;
  align-items: center;
  padding-bottom: clamp(1.65rem, 4vw, 3.25rem);
}
[data-theme="nordic"] h1 { font: 400 clamp(2.1rem, 6.5vw, 5.2rem)/1.07 var(--serif); }[data-theme="nordic"] .masthead address { margin-top: 0; }
[data-theme="nordic"] .profile { padding-block: clamp(1.85rem, 4vw, 3.1rem) .5rem; }
[data-theme="nordic"] h2 { letter-spacing: .06em; }
[data-theme="nordic"] .details { padding: 1.35rem; border-radius: .65rem; background: var(--panel); }

/* Casebook | role context in a margin, decisions and outcomes in the body */
.cv[data-theme="casebook"] {
  --paper: #f2f5f8;
  --ink: #192734;
  --muted: #435665;
  --accent: #1c5277;
  --rule: #96aebc;
  --panel: #fff;
  --hero: #1a2e3d;
  --hero-ink: #f6f9fc;
  --hero-muted: #cbdce8;
}
[data-theme="casebook"] .masthead { padding-block: clamp(2rem, 5vw, 3.85rem); }
[data-theme="casebook"] h1 { font-size: clamp(2.25rem, 6vw, 4.5rem); }
[data-theme="casebook"] .focus { font-family: var(--mono); font-size: .94rem; }
[data-theme="casebook"] .profile { border-bottom: 1px solid var(--rule); background: #e3edf4; }
[data-theme="casebook"] .role {
  display: grid;
  align-items: start;
  gap: .6rem 1.3rem;
  border-inline-start: .3rem solid var(--accent);
  border-radius: 0 .45rem .45rem 0;
  padding: clamp(.85rem, 3vw, 1.75rem);
  background: var(--panel);
}
[data-theme="casebook"] .role + .role { margin-top: .85rem; }
[data-theme="casebook"] .role-meta { flex-direction: column; }
[data-theme="casebook"] .achievements { margin: 0; }

/* Swiss grid | high contrast, precise alignment and an open right margin */
.cv[data-theme="swiss"] {
  --ink: #171717;
  --muted: #3c3c3c;
  --accent: #a72022;
  --rule: #787878;
}
[data-theme="swiss"] .masthead {
  display: grid;
  gap: 1.1rem 2rem;
  align-items: end;
  border-top: .58rem solid #a72022;
}
[data-theme="swiss"] .masthead address { margin-top: 0; }
[data-theme="swiss"] h1 { max-width: 10ch; font-size: clamp(2.25rem, 8.5vw, 7.4rem); font-weight: 900; }
[data-theme="swiss"] .profile { border-block: 1px solid #171717; }
[data-theme="swiss"] h2 { text-transform: uppercase; letter-spacing: .095em; }
[data-theme="swiss"] h3 { font-size: 1.6rem; }
[data-theme="swiss"] .details section { border-top: 2px solid var(--ink); padding-top: .65rem; }

/* Editorial | serif lead, plum and rose, supporting details in the sidebar */
.cv[data-theme="editorial"] {
  --paper: #fcf8f5;
  --ink: #352b36;
  --muted: #5b4b5c;
  --accent: #6b3557;
  --rule: #bca3af;
  --panel: #f4e8eb;
  --hero: #392637;
  --hero-ink: #fcf8f5;
  --hero-muted: #f2cdd8;
}
[data-theme="editorial"] .masthead {
  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(4rem, 21vw, 14rem);
  align-items: center;
  gap: 1rem clamp(.65rem, 5vw, 3.5rem);
  padding-bottom: clamp(1.6rem, 4vw, 3rem);
}
[data-theme="editorial"] h1 { font: 400 clamp(2.2rem, 7.4vw, 6rem)/1.05 var(--serif); }[data-theme="editorial"] .masthead address { margin-top: 0; }
[data-theme="editorial"] .profile { background: var(--panel); }
[data-theme="editorial"] .summary { border-inline-start: 2px solid var(--accent); padding-inline-start: .9rem; }
[data-theme="editorial"] h3 { font: 400 1.6rem/1.23 var(--serif); }
[data-theme="editorial"] .details { border-top: 3px solid var(--accent); padding: 1.2rem; background: var(--panel); }

@media (min-width: 48rem) {
  [data-theme="nordic"] main, [data-theme="editorial"] main {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(12rem, 27%);
    gap: clamp(1.35rem, 4vw, 3.25rem);
    align-items: start;
  }
  [data-theme="nordic"] .details, [data-theme="editorial"] .details { grid-template-columns: 1fr; margin-top: 0; }
  [data-theme="casebook"] .role { grid-template-columns: minmax(8rem, 1fr) minmax(0, 3fr); }
  [data-theme="swiss"] .masthead { grid-template-columns: minmax(0, 1.8fr) minmax(0, 1fr); }
  [data-theme="swiss"] .masthead .contact { flex-direction: column; align-items: flex-start; }
  [data-theme="swiss"] .profile { display: grid; grid-template-columns: minmax(9rem, 1fr) minmax(0, 2fr); }
  [data-theme="swiss"] .summary { grid-column: 2; }
  [data-theme="swiss"] .role-title { display: inline-block; margin-inline-start: .65rem; }
}

@media (max-width: 35rem) {  [data-theme="nordic"] .masthead address, [data-theme="editorial"] .masthead address { grid-column: 1 / -1; }
}

@media screen and (prefers-reduced-motion: no-preference) {
  [data-theme="console"] h1::after { animation: cursor 650ms steps(2, jump-none) 3; }
  [data-theme="casebook"] .role { animation: case-in 380ms ease-out; }}

@keyframes cursor { 50% { opacity: 0; } }
@keyframes case-in { from { transform: translateY(.35rem); } }`;
