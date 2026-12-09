import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const required = [
  "task-form",
  "localStorage",
  'data-filter="all"',
  'data-filter="active"',
  'data-filter="done"',
  "Mark task as done",
];
const missing = required.filter((feature) => !html.includes(feature));

if (missing.length) {
  console.error(`Todo app check failed. Missing: ${missing.join(", ")}`);
  process.exitCode = 1;
} else {
  console.log("Todo app check passed: add, completion, filters, and localStorage are present.");
}
