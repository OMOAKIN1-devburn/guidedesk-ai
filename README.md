# GuideDesk AI

GuideDesk AI is a demonstration customer support centre built around a fictional application called Pathly. It combines searchable help documentation with an AI assistant that helps users find answers to common problems.

Rather than relying on a generic chatbot, the assistant can use the support centre's own help articles to provide relevant answers. When the documentation does not cover a question, it can identify the response as general knowledge.

**Live project:** https://guidedesk-ai.netlify.app

**GitHub repository:** https://github.com/OMOAKIN1-devburn/guidedesk-ai

## Screenshots

### Homepage

The homepage introduces the support centre, provides article search and gives users direct access to the AI assistant.

<img src="screenshots/homepage.png" alt="GuideDesk AI homepage" width="350">

### Help Centre

The help centre contains searchable support articles organised into topics, making it easier for users to find relevant information.

<img src="screenshots/help-centre.png" alt="GuideDesk AI help centre" width="350">

### AI Assistant

The AI assistant answers questions using the available help documentation and can also accept screenshot attachments.

<img src="screenshots/ai-assistant.png" alt="GuideDesk AI assistant" width="350">

## Features

- **Help documentation:** 15 support articles covering account access, passwords, billing, subscriptions, troubleshooting and other common issues.
- **Search and filtering:** Users can search the articles or browse them by topic.
- **AI-powered support:** The assistant uses the help documentation to answer questions.
- **Source awareness:** It distinguishes between answers based on the help articles and general knowledge.
- **Screenshot attachments:** Users can attach images to explain a problem.
- **User-owned AI account:** The assistant runs through the visitor's connected AI account, so the website does not need to store an AI provider API key.

## How the AI Assistant Works

The assistant is integrated using TensorPass AI Connect.

By default, it uses three browser-based tools to search the help articles and retrieve relevant information.

When an AI Wallet is detected, or when the site is opened through the TensorPass Android app, the articles are provided alongside the assistant's instructions instead.

This allows the assistant to work with the documentation while using the visitor's own connected AI account.

## Using the Assistant

### On Android

1. Install the TensorPass app.
2. Connect an AI account, such as Gemini.
3. Open the Browser section in TensorPass.
4. Visit https://guidedesk-ai.netlify.app/assistant
5. Approve the website and start asking questions.

### On a Laptop

1. Install the AI Wallet browser extension.
2. Connect an available AI account.
3. Open the GuideDesk AI assistant.
4. Approve the site and start a conversation.

TensorPass sign-in is also available.

## Testing

I tested the application across different browser and device setups.

| Environment                                    | Result                        |
| ---------------------------------------------- | ----------------------------- |
| Laptop, Firefox, TensorPass sign-in (local)    | Working                       |
| Laptop, Firefox, AI Wallet with Gemini (local) | Working                       |
| Android, TensorPass app browser with Gemini    | Working                       |
| Android, Chrome connected to TensorPass app    | Connects, but stops answering |

iPhone, iPad, ChatGPT and Claude have not been tested.

## Known Limitations

- Gemini through AI Wallet encountered issues after using the article-search tools. Sending the articles with the assistant's instructions provides a workaround.
- TensorPass sign-in has usage limits.
- The support articles describe a fictional application and are intended for demonstration purposes.

## Built With

- React
- TypeScript
- Vite
- Tailwind CSS
- TensorPass AI Connect
- Netlify

## Running Locally

Clone the repository:

```bash
git clone https://github.com/OMOAKIN1-devburn/guidedesk-ai.git
```

Move into the project directory:

```bash
cd guidedesk-ai
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

TensorPass sign-in requires your own site key configured in `.env.local`.

## About the Project

GuideDesk AI was built to explore how AI can work alongside structured help documentation to make customer support more useful.

The project also gave me the opportunity to work with AI integration, browser-based tools, user-provided AI accounts and cross-device testing.
