# Plan: Real-Time Tech News Aggregator

A developer-focused news aggregator that fetches live tech news from 25+ sources and serves it via a Node.js backend with a React frontend.

## Architecture

```
Browser (React + Vite)
    └── GET /api/news
            └── Node.js Express Server (server/index.js)
                    ├── Hacker News Firebase API
                    ├── 20+ RSS/Atom feeds (rss-parser)
                    └── X/Nitter feeds (social posts)
```

- **Frontend**: React 19 + TypeScript + Vite, served statically
- **Backend**: Express server on port 3001, 15-min background cache refresh
- **Deployment**: Firebase Hosting (frontend) + Cloud Functions (backend)

## News Sources

### Publishers
- TechCrunch, The Verge, Wired, Ars Technica

### Corporate / Engineering Blogs
- Microsoft Blog, AWS News, Google Cloud Blog, Google AI Blog, NVIDIA Blog, OpenAI Blog

### Developer Community
- GitHub Blog, Stack Overflow Blog, Dev.to, The Changelog, Product Hunt (dev tools)

### Web Platform
- web.dev, CSS-Tricks, Smashing Magazine, MDN Blog

### Videos / Webinars
- Google Developers (YouTube), Fireship (YouTube), Theo/t3.gg (YouTube), AWS Events (YouTube)

### Discussion
- Hacker News (top 30 stories)

### Social
- X via Nitter: @OpenAI, @AnthropicAI, @GeminiApp, @GoogleDeepMind, @Microsoft, @nvidia

### Kiro-specific
- kiro.dev/changelog/feed.rss, github.com/kirodotdev/Kiro/releases.atom

## Filter Topics
All, AI, Agentic, Kiro, Gemini, Claude, X Posts, Microsoft, Cloud, Cybersecurity, Open Source, Web Dev, Dev Tools, Videos

## Key Files
- `server/index.js` — Express backend, all feed fetching, caching, `/api/news` + `/api/news/refresh`
- `src/services/newsService.ts` — Frontend API client (calls `/api/news`)
- `src/App.tsx` — UI: sidebar filters, search, news grid, article modal
- `src/App.css` — Responsive layout: sticky sidebar (desktop), drawer (mobile)
- `src/data/topics.json` — Filter pill definitions
- `functions/index.js` — Firebase Cloud Function wrapper (same logic as server/index.js)
- `firebase.json` — Firebase Hosting + Functions config
- `vite.config.ts` — Dev proxy: `/api` → `http://localhost:3001`

## Running Locally
```bash
npm run dev        # starts both Node server (3001) + Vite (5173) via concurrently
npm run server     # Node server only
```

## Deployment (Firebase)
```bash
npm run build                  # build frontend to dist/
cd functions && npm install    # install function deps
firebase login
firebase deploy                # deploy hosting + functions
```
