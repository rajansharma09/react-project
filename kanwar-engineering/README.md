# Tejas Power Engineering

## Engineering guide web search

The engineering guide uses the OpenAI Responses API with its `web_search` tool. Answers include links to the web sources used. The API key is read only by the Vercel server function at `api/assistant.js`; it is never sent to the browser.

### Configure Vercel

1. Create an OpenAI API key in the OpenAI platform. API usage and web search may incur charges.
2. In the Vercel project, open **Settings → Environment Variables** and add `OPENAI_API_KEY`. Keep the key private; do not add it to frontend `VITE_*` variables.
3. Optionally add `OPENAI_MODEL` to select another Responses API model that supports web search. The default is `gpt-4.1-mini`.
4. Redeploy the project. Open the Engineering guide and confirm its status shows **Live web search**.

The website's Vercel project must deploy the `api/assistant.js` function along with the Vite frontend. The SPA rewrite intentionally excludes `/api/*`.

### Local development

Create an ignored `.env.local` file in the project directory with your OpenAI key:

```env
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4.1-mini
```

Then run `npx vercel dev`. The regular Vite dev server does not run Vercel Functions, so `/api/assistant` will not be available through `npm run dev`.

### Privacy and operational notes

Questions and recent chat context are sent to OpenAI to produce answers. The guide tells visitors not to include confidential project details and limits the amount of submitted text. Never expose the API key in client-side code.

Web search and model calls can incur charges. Set API usage limits and alerts, monitor function usage, and configure an appropriate server-side rate limit before promoting the public endpoint. The guide provides general educational information, not project-specific electrical designs or safety instructions; visitors should consult a qualified engineer for real projects.
