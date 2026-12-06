// Copies the website track out of the résumé project into content/resume.json.
//
// The résumé project's build/data.js is the single source of truth for all
// résumé wording. This site never edits content: it takes a committed snapshot,
// so the deploy builds without the résumé project present.
//
//   bun run content:sync              # reads ~/Projects/resume/2026/build/data.js
//   RESUME_DATA=/path/to/data.js bun run content:sync
//
// Then review `git diff content/resume.json`, commit, and push.
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const source = resolve(
  process.env.RESUME_DATA ??
    join(homedir(), "Projects/resume/2026/build/data.js"),
);
const target = join(
  dirname(fileURLToPath(import.meta.url)),
  "../content/resume.json",
);

const data = createRequire(import.meta.url)(source);
const web = data.web;
if (!web) {
  console.error(`error: ${source} does not export a "web" track`);
  process.exit(1);
}

// The phone number is on the printed résumés only. It never reaches the site.
const { name, location, email, linkedin, site } = data.contact;

const resume = {
  contact: { name, location, email, linkedin, site },
  headline: web.headline,
  summary: web.summary,
  impact: web.impact,
  skills: web.skills.map(([heading, items]) => ({
    heading,
    items: items.split(" · "),
  })),
  experience: web.experience,
  education: data.education,
  certifications: data.certifications,
  beyond: data.beyond,
};

const json = `${JSON.stringify(resume, null, 2)}\n`;
if (/\(\d{3}\)\s*\d{3}-\d{4}/.test(json)) {
  console.error("error: a phone number made it into the output; not writing");
  process.exit(1);
}
writeFileSync(target, json);
console.log(`wrote ${target}\n  from ${source}`);
