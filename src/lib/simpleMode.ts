import status from "../../data/status.json";
import { articles } from "../data/kb";
import { ASSISTANT_SYSTEM } from "./assistant";

const library = articles
  .map((a) =>
    [
      `## ${a.title}`,
      a.summary,
      ...a.body.map((b) => (b.t === "steps" ? b.items.join("\n") : b.text)),
    ].join("\n"),
  )
  .join("\n\n");

export const SIMPLE_SYSTEM = [
  ASSISTANT_SYSTEM,
  "NO TOOLS IN THIS CHAT. Ignore the instructions to call tools. Answer from the service status and help articles below, explaining the steps in your own words.",
  `SERVICE STATUS\n${JSON.stringify(status)}`,
  `HELP ARTICLES\n${library}`,
].join("\n\n");
