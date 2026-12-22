# GuideDesk AI

A support centre with an AI assistant that answers from its own help articles. It's a demo built around a fictional app called Pathly.

**Live site:** https://guidedesk-ai.netlify.app

## Features

- 15 help articles with search and categories
- AI assistant that answers from those articles, and says when an answer is general knowledge
- Screenshot and image attachments
- Runs on the visitor's own AI account, so the site holds no AI provider key

## Using the assistant on Android

1. Install the **TensorPass** app from Google Play.
2. In the app, connect an AI account such as Gemini.
3. Tap **Browser** and open https://guidedesk-ai.netlify.app/assistant
4. Approve the site, then ask your question.

## Using it on a laptop

Add the **AI Wallet** browser extension and connect your AI account, or sign in with TensorPass on the assistant page.

## How it works

The chat uses TensorPass AI Connect. By default, the AI searches the articles with three tools that run in the browser. When an AI Wallet is detected, or on Android, the articles are sent with the instructions instead.

## What I tested

| Setup                                          | Result                        |
| ---------------------------------------------- | ----------------------------- |
| Laptop, Firefox, TensorPass sign-in (local)    | Works                         |
| Laptop, Firefox, AI Wallet with Gemini (local) | Works                         |
| Android, TensorPass app browser, Gemini        | Works                         |
| Android, Chrome connected to TensorPass app    | Connects, but stops answering |

iPhone, iPad, ChatGPT and Claude have not been tested.

## Known limitations

- Gemini through AI Wallet failed after using the article search tools. Sending the articles with the instructions works around this.
- TensorPass sign-in has usage limits.

## Built with

React, TypeScript, Vite, Tailwind CSS, TensorPass AI Connect, Netlify

## Run it locally

```bash
npm install
npm run dev
```

TensorPass sign-in needs your own site key in `.env.local`.
