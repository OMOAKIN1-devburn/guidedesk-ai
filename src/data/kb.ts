import raw from "../../data/kb.json";

export type Block =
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

export const articles = raw as unknown as Article[];

export const getArticle = (slug: string) =>
  articles.find((a) => a.slug === slug);

const bodyText = (a: Article) =>
  a.body
    .map((b) => (b.t === "steps" ? b.items.join(" ") : b.text))
    .join(" ")
    .toLowerCase();

function score(a: Article, words: string[]) {
  const title = a.title.toLowerCase();
  const summary = a.summary.toLowerCase();
  const keywords = a.keywords.join(" ").toLowerCase();
  const body = bodyText(a);
  let s = 0;
  for (const w of words) {
    if (title.includes(w)) s += 5;
    if (keywords.includes(w)) s += 3;
    if (summary.includes(w)) s += 2;
    if (body.includes(w)) s += 1;
  }
  return s;
}

export function searchArticles(query: string, category?: string): Article[] {
  const pool = category
    ? articles.filter((a) => a.category === category)
    : articles;
  const words = query
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 2);
  if (words.length === 0) return pool;
  return pool
    .map((a) => ({ a, s: score(a, words) }))
    .filter((x) => x.s > 0)
    .sort((x, y) => y.s - x.s)
    .map((x) => x.a);
}
