import { chromium } from "playwright";

// Prefer the locally installed Google Chrome; fall back to a Chrome/Chromium
// binary named by CHROME_EXECUTABLE_PATH, then to Playwright's bundled Chromium.
export const launchBrowser = () =>
  chromium
    .launch({ channel: "chrome" })
    .catch(() =>
      process.env.CHROME_EXECUTABLE_PATH
        ? chromium.launch({ executablePath: process.env.CHROME_EXECUTABLE_PATH })
        : chromium.launch()
    );
