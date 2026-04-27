# Plan: Tech Radar — Real-Time Tech News Aggregator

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

- **Frontend**: React 19 + TypeScript + Vite, served statically via Firebase Hosting
- **Backend**: Express server, 15-min background cache refresh, deployed on Render (free tier)
- **Deployment**: Firebase Hosting (frontend, Spark plan — always free) + Render (backend, free tier)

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
- `src/services/newsService.ts` — Frontend API client; uses `VITE_API_URL` in prod, relative `/api` in dev
- `src/App.tsx` — UI: sidebar filters, search, news grid, article modal
- `src/App.css` — Responsive layout: sticky sidebar (desktop), drawer (mobile)
- `src/data/topics.json` — Filter pill definitions
- `firebase.json` — Firebase Hosting only (no Functions)
- `.firebaserc` — Firebase project: tech-radar-f2952
- `render.yaml` — Render backend service config
- `.env.production` — `VITE_API_URL` pointing to Render service URL
- `vite.config.ts` — Dev proxy: `/api` → `http://localhost:3001`
- `push.bat` — Micro-commit git push helper

## Running Locally
```bash
npm run dev        # starts both Node server (3001) + Vite (5173) via concurrently
npm run server     # Node server only
```

## Deployment

### Full Deploy (build + Render + Firebase)
```bat
deploy.bat
```
Runs in order: git push (triggers Render redeploy) → `npm run build` → `firebase deploy --only hosting`.

### Backend → Render (auto-deploy on push)
```bash
# 1. Push repo to GitHub
# 2. Connect repo on render.com → New Web Service
# 3. Render auto-detects render.yaml
# 4. Copy service URL → update .env.production
```

### Frontend → Firebase Hosting (Spark plan, free)
```bash
npm run build
firebase login
firebase deploy --only hosting
```

> Note: Render free tier spins down after 15 min of inactivity. First request after idle ~30s cold start.
