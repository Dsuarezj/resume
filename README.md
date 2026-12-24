# Denisse Suárez — Resume site

Static resume site generated from a single content file. It ships 28 designs for one combined
resume, plus an applicant tracking system (ATS) HTML page and PDF. The generated entry point lives
in the repository root so GitHub Pages can serve it directly.

## Structure

```text
content/resume.json        Single source of content for every page (edit this)
content/site-config.json   Controls which design is served at the root
generator/                 Code that renders the pages (components, designs, build, tests)
index.html                 Generated root entry point (active design or Design Lab)
Denisse_Suarez_CV.pdf      Generated ATS PDF
all/index.html             Generated Design Lab menu listing all 28 designs and ATS links
ats/index.html             Redirects directly to the ATS PDF
ats/html.html              Generated ATS HTML version (used to export the PDF)
designs/*.html             Generated pages, one per design
```

`index.html`, `Denisse_Suarez_CV.pdf`, `all/`, `ats/` and `designs/` are generated. Do not edit
them by hand; run the build instead.

## Site configuration

Edit `content/site-config.json` to choose what is published at the root URL (`/`):

```json
{
  "showAllAtRoot": false,
  "defaultDesign": "blueprint"
}
```

- `showAllAtRoot: false` publishes the design specified in `defaultDesign` (any design `id` from
  `generator/designs.mjs` or `"ats"`) directly at `index.html`.
- `showAllAtRoot: true` publishes the full Design Lab menu at `index.html`.
- `/all/` (`all/index.html`) always serves the full Design Lab menu.
- `/ats/` (`ats/index.html`) always redirects directly to the generated ATS PDF.

## Requirements

- Node.js 20 or newer
- Google Chrome installed locally (used to export the ATS PDF; if Chrome is not installed, the
  build falls back to Playwright's bundled Chromium)

## Quick start

```bash
npm install
npm run build
```

Open `index.html` in a browser to see the active root resume, `all/index.html` for the Design Lab
menu, or `ats/index.html` to jump straight to the ATS PDF.

## Update the content

1. Edit `content/resume.json`. It holds `identity`, `contact`, `summary`, `skills`, `experience`,
   `entrepreneurship`, `education` and `languages`. The name also drives the page titles, the
   initials mark and the PDF file name (`Denisse Suárez` becomes `Denisse_Suarez_CV.pdf`).
2. Run `npm run build` to regenerate every page and the PDF.
3. Commit and push. GitHub Pages republishes the new version.

```bash
npm run build
git add -A
git commit -m "Update resume content"
git push
```

## Publish with GitHub Pages

1. Create a repository and push the contents of this folder to its root.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select your main branch and the
   `/ (root)` folder, then save.
4. The site is available at `https://<user>.github.io/<repository>/`. All links are relative, so it also
   works under a repository sub-path.

The `.nojekyll` file is generated on every build so Pages serves the files as they are.

## Scripts

| Command               | What it does                                                               |
| --------------------- | -------------------------------------------------------------------------- |
| `npm run build`       | Regenerates `index.html`, `all/`, `ats/`, `designs/` and the ATS PDF       |
| `npm test`            | Runs the tests that check content, accessibility, routes and the menu      |
| `npm run lint`        | Formats and lints the code with Biome                                      |
| `npm run screenshots` | Captures mobile screenshots of all designs in `screenshots/mobile/`        |

## Add or change a design

Designs are registered in `generator/designs.mjs`. Each entry has an `id`, `name`, `description`,
`animated`, `outputFile` and `styles`. Style modules live next to it in `generator/`. After adding one,
update the expected total in `generator/resume.test.ts`, then run `npm test` and `npm run build`.

## Privacy

GitHub Pages sites are public. This resume publishes no phone number and no portrait: the only
contact links are email, GitHub and LinkedIn. Keep it that way — do not add a phone number or a
portrait to `content/resume.json` before publishing.
