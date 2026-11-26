// Prints resume/resume.html to public/resume.pdf with a locally installed Edge or Chrome (headless).
// Usage: npm run resume
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const browsers = [
  process.env.CHROME_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].filter(Boolean);

const browser = browsers.find((b) => existsSync(b));
if (!browser) {
  console.error("No Edge or Chrome found. Set CHROME_PATH to a Chromium-based browser.");
  process.exit(1);
}

const src = pathToFileURL(path.resolve("resume/resume.html")).href;
const out = path.resolve("public/resume.pdf");

execFileSync(browser, [
  "--headless",
  "--disable-gpu",
  "--no-pdf-header-footer",
  // Give the web font (Poppins) time to load before printing.
  "--virtual-time-budget=8000",
  `--print-to-pdf=${out}`,
  src,
]);
console.log("Wrote", out);
