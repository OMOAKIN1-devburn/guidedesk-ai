# GuideDesk AI: Project Progress

Goal: support centre with an AI assistant using TensorPass AI Connect + MCP.
Rules: no provider API keys, no fake claims, text never below 15px.

- [x] Stage 1: setup, fonts, design tokens
- [x] Stage 2: homepage + shared components (nav, footer, search, categories)
- [x] Stage 3: help centre + article page
- [x] Stage 4: knowledge base (data/kb.json, 12-15 articles)
- [x] Stage 5: MCP server (search_help_articles, get_help_article, get_service_status)
- [x] Stage 6: AI Connect integration + assistant page
- [x] Stage 7: responsive + accessibility pass on phone, tablet, laptop
- [x] Stage 8: OG image, sitemap/robots, Netlify deploy, Search Console, site key
- [ ] README screenshots

## Decisions

- Single Vite project, local MCP server in /server
- Live site runs the article tools in the browser, so it needs no server
- Tailwind v4, Manrope headings, Inter body, Lucide icons
- Sample inspiration: Forge ISP help centre (not copied)

## Known issues / notes

- Android Chrome loses connection to the TensorPass app; use the app's browser
- iPhone, iPad, ChatGPT and Claude not tested
