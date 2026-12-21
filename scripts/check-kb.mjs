import { readFileSync } from "node:fs";

const kb = JSON.parse(readFileSync("data/kb.json", "utf8"));
const cats = [
  "account-access",
  "password-sign-in",
  "billing",
  "subscriptions",
  "troubleshooting",
  "browser-compatibility",
  "app-issues",
];
const slugs = new Set();
const problems = [];

for (const a of kb) {
  if (slugs.has(a.slug)) problems.push(`Duplicate slug: ${a.slug}`);
  slugs.add(a.slug);
  if (!cats.includes(a.category))
    problems.push(`${a.slug}: unknown category ${a.category}`);
  if (!a.body?.length) problems.push(`${a.slug}: empty body`);
}
for (const a of kb) {
  for (const r of a.related ?? []) {
    if (!slugs.has(r)) problems.push(`${a.slug}: related slug not found: ${r}`);
  }
}
for (const c of cats) {
  if (!kb.some((a) => a.category === c))
    problems.push(`No articles in category ${c}`);
}

console.log(
  problems.length ? problems.join("\n") : `OK: ${kb.length} articles`,
);
process.exit(problems.length ? 1 : 0);
