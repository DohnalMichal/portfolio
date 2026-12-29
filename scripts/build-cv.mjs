// Prints cv/cv.html to a PDF with headless Chrome.
//
//   yarn cv
//     Writes public/Michal-Dohnal-CV.pdf, the copy the site serves. It has no
//     phone number or email address, so scrapers can't collect them, and it is
//     in lowercase like the site.
//
//   CV_EMAIL=… CV_PHONE=… yarn cv
//     Adds a line with the email address and phone number, and writes
//     cv/private/Michal-Dohnal-CV.pdf instead, a copy to send with
//     applications. cv/private/ is git-ignored. It keeps normal case, which
//     applicant-tracking software reads more reliably.
//
// Set CHROME_PATH if Chrome isn't installed in the default macOS location.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { lower } from "../src/lib/lower.ts";

const root = path.resolve(import.meta.dirname, "..");
const chrome =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const escapeHtml = (value) =>
  value.replace(
    /[&<>"]/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char],
  );

const { CV_EMAIL: email, CV_PHONE: phone } = process.env;
const isPrivate = Boolean(email || phone);

const contact = [
  email &&
    `<span><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></span>`,
  phone &&
    `<span><a href="tel:${escapeHtml(phone.replace(/\s/g, ""))}">${escapeHtml(phone)}</a></span>`,
]
  .filter(Boolean)
  .join("\n");
const contactLine = contact ? `<p class="contact">${contact}</p>` : "";

/** Lowercases the text of the page's body, not its tags. */
const lowerBody = (page) => {
  const start = page.indexOf("<body>");
  return (
    page.slice(0, start) +
    page
      .slice(start)
      .replace(/>[^<]+</g, (text) => `>${lower(text.slice(1, -1))}<`)
  );
};

const source = fs
  .readFileSync(path.join(root, "cv/cv.html"), "utf8")
  .replace("<!-- PRIVATE_CONTACT -->", contactLine);
const html = isPrivate ? source : lowerBody(source);

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cv-"));
const tmpHtml = path.join(tmpDir, "cv.html");
fs.writeFileSync(tmpHtml, html);

const output = path.join(
  root,
  isPrivate ? "cv/private" : "public",
  "Michal-Dohnal-CV.pdf",
);
fs.mkdirSync(path.dirname(output), { recursive: true });

try {
  execFileSync(
    chrome,
    [
      "--headless",
      "--disable-gpu",
      "--no-pdf-header-footer",
      // Gives the web font time to load before the page is printed.
      "--virtual-time-budget=10000",
      `--print-to-pdf=${output}`,
      `file://${tmpHtml}`,
    ],
    { stdio: "pipe" },
  );
} catch (error) {
  // Chrome logs harmless noise on every run, so show its output only on failure.
  process.stderr.write(error.stderr ?? "");
  throw error;
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

console.log(`Wrote ${path.relative(root, output)}`);
