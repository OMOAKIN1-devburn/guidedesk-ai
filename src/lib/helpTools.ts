import type { ToolSource } from "@tensorpass/aiconnect";
import status from "../../data/status.json";
import { articles, getArticle, searchArticles, type Article } from "../data/kb";

const categories = [...new Set(articles.map((a) => a.category))];

function toText(article: Article): string {
  const body = article.body.map((b) => {
    if (b.t === "steps") {
      return b.items.map((item, i) => `${i + 1}. ${item}`).join("\n");
    }
    return b.t === "note" ? `Note: ${b.text}` : b.text;
  });
  return [article.title, article.summary, ...body].join("\n\n");
}

export const helpTools: ToolSource = {
  async listTools() {
    return [
      {
        name: "search_help_articles",
        description:
          "Search the support knowledge base. Returns up to 5 matches with slug, title and summary. Use get_help_article with a slug to read the full steps.",
        inputSchema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description:
                'Words describing the problem, for example "reset password"',
            },
            category: {
              type: "string",
              enum: categories,
              description: "Optional topic filter",
            },
          },
          required: ["query"],
        },
      },
      {
        name: "get_help_article",
        description: "Get the complete text of one help article by its slug.",
        inputSchema: {
          type: "object",
          properties: {
            slug: {
              type: "string",
              description: "Article slug from search_help_articles",
            },
          },
          required: ["slug"],
        },
      },
      {
        name: "get_service_status",
        description:
          "Get the current demo service status for each part of the app.",
        inputSchema: { type: "object", properties: {} },
      },
    ];
  },

  async callTool(name, args) {
    const input = args as Record<string, unknown>;

    if (name === "search_help_articles") {
      const category = categories.find((c) => c === input.category);
      const results = searchArticles(String(input.query ?? ""), category)
        .slice(0, 5)
        .map(({ slug, title, summary }) => ({ slug, title, summary }));
      return results.length
        ? JSON.stringify(results, null, 2)
        : "No matching articles. The documentation does not cover this. Say so, and suggest contacting human support.";
    }

    if (name === "get_help_article") {
      const article = getArticle(String(input.slug));
      return article
        ? toText(article)
        : "Article not found. Use search_help_articles to find a valid slug.";
    }

    if (name === "get_service_status") {
      return JSON.stringify(status, null, 2);
    }

    throw new Error(`Unknown tool ${name}`);
  },
};
