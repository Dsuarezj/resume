import {
  amberTerminalStyles,
  auroraGlassStyles,
  broadsheetStyles,
  memphisStyles,
  pixelArcadeStyles,
  swissGridStyles,
  zenStyles
} from "./extended-theme-styles.mjs";
import {
  bauhausPosterStyles,
  casebookStyles,
  editorialArchStyles,
  evergreenStyles,
  nordicSidebarStyles,
  terminalWindowStyles,
  workbenchStyles
} from "./fusion-theme-styles.mjs";
import { modernStyles as consoleStyles } from "./modern-styles.mjs";
import { portfolioMobileStyles } from "./portfolio-base-styles.mjs";
import { referenceBaseStyles, referenceThemeStyles } from "./reference-styles.mjs";
import {
  bauhausStyles,
  blueprintStyles,
  brutalistStyles,
  minimalStyles,
  productStudioStyles,
  scandinavianStyles
} from "./theme-styles.mjs";

const referenceStyles = `${referenceBaseStyles}\n${referenceThemeStyles}`;

const referenceDesigns = [
  {
    theme: "minimal",
    name: "Reference Minimal",
    description: "One quiet column with emphasis on chronology.",
    animated: false
  },
  {
    theme: "console",
    name: "Reference Console",
    description: "Dark terminal window with traffic-light dots and a cursor that blinks three times.",
    animated: true
  },
  {
    theme: "bauhaus",
    name: "Reference Bauhaus",
    description: "Primary geometry, a yellow profile band and asymmetric blocks.",
    animated: false
  },
  {
    theme: "nordic",
    name: "Reference Nordic",
    description: "Soft framed details, muted canvas and a calm details sidebar.",
    animated: false
  },
  {
    theme: "casebook",
    name: "Reference Casebook",
    description: "Each role as a case: context in the margin, decisions and outcomes in the body.",
    animated: true
  },
  {
    theme: "swiss",
    name: "Reference Swiss Grid",
    description: "High contrast, precise alignment, a red top rule and an open right margin.",
    animated: false
  },
  {
    theme: "editorial",
    name: "Reference Editorial",
    description: "Plum and rose serif lead and a details sidebar.",
    animated: true
  }
].map(({ theme, ...design }) => ({
  ...design,
  id: `reference-${theme}`,
  collection: "Reference",
  layout: "reference",
  theme,
  outputFile: `reference-${theme}.html`,
  styles: referenceStyles
}));

const portfolioDesigns = [
  {
    id: "console",
    name: "Console",
    collection: "Original",
    description: "Dark hacker interface with terminal details and restrained motion.",
    animated: true,
    outputFile: "console.html",
    styles: consoleStyles
  },
  {
    id: "minimal",
    name: "Minimal Editorial",
    collection: "Original",
    description: "Typography-led, quiet and direct, with no decorative motion.",
    animated: false,
    outputFile: "minimal.html",
    styles: minimalStyles
  },
  {
    id: "bauhaus",
    name: "Bauhaus in Motion",
    collection: "Original",
    description: "Primary geometry, strong structure and a gently animated composition.",
    animated: true,
    outputFile: "bauhaus.html",
    styles: bauhausStyles
  },
  {
    id: "scandinavian",
    name: "Scandinavian Calm",
    collection: "Original",
    description: "Warm, spacious and human-centered with a soft static interface.",
    animated: false,
    outputFile: "scandinavian.html",
    styles: scandinavianStyles
  },
  {
    id: "product-studio",
    name: "Product Studio",
    collection: "Original",
    description: "Playful bento layout with interaction and product-design energy.",
    animated: true,
    outputFile: "product-studio.html",
    styles: productStudioStyles
  },
  {
    id: "neo-brutalist",
    name: "Neo-Brutalist",
    collection: "Original",
    description: "Bold borders, direct hierarchy and unapologetic static contrast.",
    animated: false,
    outputFile: "neo-brutalist.html",
    styles: brutalistStyles
  },
  {
    id: "blueprint",
    name: "Systems Blueprint",
    collection: "Original",
    description: "Technical grid, architecture language and an animated scanner line.",
    animated: true,
    outputFile: "blueprint.html",
    styles: blueprintStyles
  },
  {
    id: "amber-terminal",
    name: "Amber CRT Terminal",
    collection: "Expanded",
    description: "Retro phosphor monitor with scanlines, glow and a blinking block cursor.",
    animated: true,
    outputFile: "amber-terminal.html",
    styles: amberTerminalStyles
  },
  {
    id: "swiss-grid",
    name: "Swiss Grid",
    collection: "Expanded",
    description: "International Typographic Style with a strict grid and a single red accent.",
    animated: false,
    outputFile: "swiss-grid.html",
    styles: swissGridStyles
  },
  {
    id: "memphis",
    name: "Memphis Playground",
    collection: "Expanded",
    description: "80s Memphis shapes, confetti patterns and playful spinning geometry.",
    animated: true,
    outputFile: "memphis.html",
    styles: memphisStyles
  },
  {
    id: "zen",
    name: "Zen Ma",
    collection: "Expanded",
    description: "Japanese-inspired negative space, a single red sun and light typography.",
    animated: false,
    outputFile: "zen.html",
    styles: zenStyles
  },
  {
    id: "broadsheet",
    name: "Broadsheet",
    collection: "Expanded",
    description: "Newspaper editorial layout with serif headlines, drop cap and columns.",
    animated: false,
    outputFile: "broadsheet.html",
    styles: broadsheetStyles
  },
  {
    id: "aurora-glass",
    name: "Aurora Glass",
    collection: "Expanded",
    description: "Frosted glass panels floating over slowly drifting aurora lights.",
    animated: true,
    outputFile: "aurora-glass.html",
    styles: auroraGlassStyles
  },
  {
    id: "pixel-arcade",
    name: "Pixel Arcade",
    collection: "Expanded",
    description: "8-bit arcade energy with hard shadows, bouncing logo and press start.",
    animated: true,
    outputFile: "pixel-arcade.html",
    styles: pixelArcadeStyles
  },
  {
    id: "workbench",
    name: "Workbench",
    collection: "Fusion",
    description: "Console meets portfolio, with a details sidebar.",
    animated: false,
    outputFile: "workbench.html",
    styles: workbenchStyles
  },
  {
    id: "casebook",
    name: "Casebook",
    collection: "Fusion",
    description: "Role context in the margin and outcomes on white case cards that slide in.",
    animated: true,
    outputFile: "casebook.html",
    styles: casebookStyles
  },
  {
    id: "editorial-arch",
    name: "Editorial Arch",
    collection: "Fusion",
    description: "Plum masthead, serif drop cap and a rose details sidebar.",
    animated: false,
    outputFile: "editorial-arch.html",
    styles: editorialArchStyles
  },
  {
    id: "nordic-sidebar",
    name: "Nordic Sidebar",
    collection: "Fusion",
    description: "Sage calm and a soft sidebar with generous rhythm.",
    animated: false,
    outputFile: "nordic-sidebar.html",
    styles: nordicSidebarStyles
  },
  {
    id: "bauhaus-poster",
    name: "Bauhaus Poster",
    collection: "Fusion",
    description: "Static poster geometry, yellow profile band and a framed details block.",
    animated: false,
    outputFile: "bauhaus-poster.html",
    styles: bauhausPosterStyles
  },
  {
    id: "evergreen",
    name: "Evergreen Profile",
    collection: "Fusion",
    description: "Deep green masthead and serif warmth.",
    animated: false,
    outputFile: "evergreen.html",
    styles: evergreenStyles
  },
  {
    id: "terminal-window",
    name: "Terminal Window",
    collection: "Fusion",
    description: "Mint terminal with window chrome, prompts and a cursor that blinks three times.",
    animated: true,
    outputFile: "terminal-window.html",
    styles: terminalWindowStyles
  }
].map((design) => ({ ...design, styles: `${design.styles}\n${portfolioMobileStyles}` }));

export const resumeDesigns = [...portfolioDesigns, ...referenceDesigns];
