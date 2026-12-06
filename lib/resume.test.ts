import { existsSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";
import { resume } from "./resume";
import { DOCUMENTS, LOGOS } from "./site";

const inPublic = (path: string) =>
  existsSync(join(process.cwd(), "public", path));

test("the synced résumé has every section the page renders", () => {
  expect(resume.summary.length).toBeGreaterThan(0);
  expect(resume.impact.length).toBeGreaterThan(0);
  expect(resume.skills.length).toBeGreaterThan(0);
  expect(resume.experience.length).toBeGreaterThan(0);
  expect(resume.education.length).toBeGreaterThan(0);
});

test("no phone number is published", () => {
  expect(JSON.stringify(resume)).not.toMatch(/\(\d{3}\)\s*\d{3}-\d{4}/);
  expect(resume.contact).not.toHaveProperty("phone");
});

test("every employer has a logo file", () => {
  for (const job of resume.experience) {
    expect(LOGOS[job.company], job.company).toBeDefined();
    expect(inPublic(LOGOS[job.company]), LOGOS[job.company]).toBe(true);
  }
});

test("every linked document exists", () => {
  for (const path of Object.values(DOCUMENTS)) {
    expect(inPublic(path), path).toBe(true);
  }
});
