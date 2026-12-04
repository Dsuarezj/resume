# Denisse Suárez — Resume site

Static resume site generated from a single content file. It ships 28 designs for one combined
resume, plus an applicant tracking system (ATS) HTML page and PDF. The generated site lives in the
repository root so GitHub Pages can serve it directly.

The web designs lead with storytelling: the summary and experience sell results and the contribution
to design and architecture. The ATS page carries the same resume with the full technology detail
in the skills and experience, so it is the version to use when applying.

## Structure

```text
content/resume.json    Single source of content for every page (edit this)
generator/             Code that renders the pages (components, designs, build, tests)
index.html             Generated menu with every design
ats.html               Generated ATS version
Denisse_Suarez_CV.pdf  Generated ATS PDF
blueprint.html …       Generated pages, one per design, in the repository root
```

`index.html`, `ats.html`, `Denisse_Suarez_CV.pdf` and the design pages are generated. Do not edit
them by hand; run the build instead.

## Requirements

- Node.js 20 or newer
- Google Chrome installed locally (used to export the ATS PDF; if Chrome is not installed, the
  build falls back to Playwright's bundled Chromium)

## Quick start

```bash
npm install
npm run build
```

Open `index.html` in a browser to see the menu. Each design card links to its design page, and the
top of the page links to the ATS HTML and PDF.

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

| Command         | What it does                                                    |
| --------------- | --------------------------------------------------------------- |
| `npm run build` | Regenerates `index.html`, the design pages and the ATS PDF      |
| `npm test`      | Runs the tests that check content, accessibility and the menu   |
| `npm run lint`  | Formats and lints the code with Biome                           |

## Add or change a design

Designs are registered in `generator/designs.mjs`. Each entry has an `id`, `name`, `description`,
`animated`, `outputFile` and `styles`. Style modules live next to it in `generator/`. After adding one,
update the expected total in `generator/resume.test.ts`, then run `npm test` and `npm run build`.

## Privacy

GitHub Pages sites are public. This resume publishes no phone number and no portrait: the only
contact links are email, GitHub and LinkedIn. Keep it that way — do not add a phone number or a
portrait to `content/resume.json` before publishing.
