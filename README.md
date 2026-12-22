GuideDesk AI

GuideDesk AI is a demonstration customer support centre built around a fictional application called Pathly. It combines searchable help documentation with an AI assistant that helps users find answers to common problems.

Rather than relying on a generic chatbot, the assistant can use the support centre's own help articles to provide relevant answers. When the documentation does not cover a question, it can identify the response as general knowledge.

Live project: https://guidedesk-ai.netlify.app

GitHub repository: https://github.com/OMOAKIN1-devburn/guidedesk-ai

Screenshots

Homepage

"GuideDesk AI homepage" (screenshots/homepage.png)

Help centre

"GuideDesk AI help centre" (screenshots/help-centre.png)

AI assistant

"GuideDesk AI assistant answering a question" (screenshots/ai-assistant.png)

Features

- Help documentation: 15 support articles covering account access, passwords, billing, subscriptions, troubleshooting and other common issues.
- Search and filtering: Users can search the articles or browse them by topic.
- AI-powered support: The assistant uses the help documentation to answer questions.
- Source awareness: It distinguishes between answers based on the help articles and general knowledge.
- Screenshot attachments: Users can attach images to explain a problem.
- User-owned AI account: The assistant runs through the visitor's connected AI account, so the website does not need to store an AI provider API key.

How the AI assistant works

The assistant is integrated using TensorPass AI Connect.

By default, it uses three browser-based tools to search the help articles and retrieve relevant information.

When an AI Wallet is detected, or when the site is opened through the TensorPass Android app, the articles are provided alongside the assistant's instructions instead.

This allows the assistant to work with the documentation while using the visitor's own connected AI account.

Using the assistant

On Android

1. Install the TensorPass app.
2. Connect an AI account, such as Gemini.
3. Open the Browser section in TensorPass.
4. Visit https://guidedesk-ai.netlify.app/assistant
5. Approve the website and start asking questions.

On a laptop

1. Install the AI Wallet browser extension.
2. Connect an available AI account.
3. Open the GuideDesk AI assistant.
4. Approve the site and start a conversation.

TensorPass sign-in is also available.

Testing

I tested the application across different browser and device setups.

Environment| Result
Laptop, Firefox, TensorPass sign-in (local)| Working
Laptop, Firefox, AI Wallet with Gemini (local)| Working
Android, TensorPass app browser with Gemini| Working
Android, Chrome connected to TensorPass app| Connects, but stops answering

iPhone, iPad, ChatGPT and Claude have not been tested.

Known limitations

- Gemini through AI Wallet encountered issues after using the article-search tools. Sending the articles with the assistant's instructions provides a workaround.
- TensorPass sign-in has usage limits.
- The support articles describe a fictional application and are intended for demonstration purposes.

Built with

- React
- TypeScript
- Vite
- Tailwind CSS
- TensorPass AI Connect
- Netlify

Running locally

Clone the repository and install the dependencies:

npm install

Start the development server:

npm run dev

TensorPass sign-in requires your own site key configured in ".env.local".

About the project

GuideDesk AI was built to explore how AI can work alongside structured help documentation to make customer support more useful.

The project also gave me the opportunity to work with AI integration, browser-based tools, user-provided AI accounts and cross-device testing.
