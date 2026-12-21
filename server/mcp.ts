import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import {
  CATEGORY_IDS,
  articleToText,
  getArticle,
  getStatus,
  searchArticles,
} from "./kb.js";

export function createServer() {
  const server = new McpServer({ name: "guidedesk-support", version: "1.0.0" });

  server.registerTool(
    "search_help_articles",
    {
      title: "Search help articles",
      description:
        "Search the support knowledge base. Returns up to 5 matches with slug, title and summary. Use get_help_article with a slug to read the full steps.",
      inputSchema: {
        query: z
          .string()
          .min(2)
          .max(200)
          .describe(
            'Words describing the problem, for example "reset password"',
          ),
        category: z
          .enum(CATEGORY_IDS)
          .optional()
          .describe("Optional topic filter"),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ query, category }) => {
      const results = searchArticles(query, category);
      const text = results.length
        ? JSON.stringify(results, null, 2)
        : "No matching articles. The documentation does not cover this. Say so, and suggest contacting human support.";
      return { content: [{ type: "text", text }] };
    },
  );

  server.registerTool(
    "get_help_article",
    {
      title: "Get a help article",
      description: "Get the complete text of one help article by its slug.",
      inputSchema: {
        slug: z
          .string()
          .regex(/^[a-z0-9-]+$/)
          .max(80)
          .describe("Article slug from search_help_articles"),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ slug }) => {
      const article = getArticle(slug);
      if (!article) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: "Article not found. Use search_help_articles to find a valid slug.",
            },
          ],
        };
      }
      return { content: [{ type: "text", text: articleToText(article) }] };
    },
  );

  server.registerTool(
    "get_service_status",
    {
      title: "Get service status",
      description:
        "Get the current demo service status for each part of the app.",
      annotations: { readOnlyHint: true },
    },
    async () => ({
      content: [{ type: "text", text: JSON.stringify(getStatus(), null, 2) }],
    }),
  );

  return server;
}
