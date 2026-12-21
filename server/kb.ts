import { readFileSync } from "node:fs";

export const CATEGORY_IDS = [
  "account-access",
  "password-sign-in",
  "billing",
  "subscriptions",
  "troubleshooting",
  "browser-compatibility",
  "app-issues",
] as const;

type Block =
  | { t: "p" | "h" | "note"; text: string }
  | { t: "steps"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  updated: string;
  keywords: string[];
  body: Block[];
  related: string[];
};

// Read on every call so edits to the JSON show up without restarting.
const load = <T>(file: string): T =>
  JSON.parse(
    readFileSync(new URL(`../data/${file}`, import.meta.url), "utf8"),
  ) as T;

export const getArticles = () => load<Article[]>("kb.json");
export const getStatus = () => load<unknown>("status.json");
export const getArticle = (slug: string) =>
  getArticles().find((a) => a.slug === slug);

const plain = (a: Article) =>
  a.body
    .map((b) => (b.t === "steps" ? b.items.join(" ") : b.text))
    .join(" ")
    .toLowerCase();

function score(a: Article, words: string[]) {
  const title = a.title.toLowerCase();
  const summary = a.summary.toLowerCase();
  const keywords = a.keywords.join(" ").toLowerCase();
  const body = plain(a);
  let s = 0;
  for (const w of words) {
    if (title.includes(w)) s += 5;
    if (keywords.includes(w)) s += 3;
    if (summary.includes(w)) s += 2;
    if (body.includes(w)) s += 1;
  }
  return s;
}

export function searchArticles(query: string, category?: string, limit = 5) {
  const words = query
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 2);
  return getArticles()
    .filter((a) => !category || a.category === category)
    .map((a) => ({ a, s: score(a, words) }))
    .filter((x) => x.s > 0)
    .sort((x, y) => y.s - x.s)
    .slice(0, limit)
    .map(({ a }) => ({
      slug: a.slug,
      title: a.title,
      summary: a.summary,
      category: a.category,
    }));
}

export function articleToText(a: Article) {
  const lines = [
    `# ${a.title}`,
    `Category: ${a.category}`,
    `Last updated: ${a.updated}`,
    "",
  ];
  for (const b of a.body) {
    if (b.t === "h") lines.push("", `## ${b.text}`);
    else if (b.t === "note") lines.push(`Note: ${b.text}`);
    else if (b.t === "steps")
      b.items.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
    else lines.push(b.text);
  }
  return lines.join("\n");
}
