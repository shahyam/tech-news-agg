# Tech News Aggregator

A developer-focused news aggregator that pulls live tech news from 25+ sources into a single dark-themed UI. Built with React, TypeScript, Vite, and a Node.js backend.

## Features

- **25+ Live Sources** — Publishers, corporate blogs, developer community, YouTube channels, X/social posts
- **Node.js Backend** — Server-side feed fetching (no CORS issues), 15-minute background cache refresh
- **Smart Filters** — 13 topic filters with relevance-first sorting
- **Source Diversity** — Round-robin interleaving prevents any single source dominating the feed
- **Responsive Layout** — Sticky sidebar on desktop, slide-in drawer on mobile
- **Techy Article Modal** — Terminal-style popup with text-first layout
- **Search** — Real-time search across title, summary, and source
- **Firebase Deployment** — Hosting (frontend) + Cloud Functions (backend)

## News Sources

| Category | Sources |
|---|---|
| Publishers | TechCrunch, The Verge, Wired, Ars Technica |
| Corporate Blogs | Microsoft, AWS, Google Cloud, Google AI, NVIDIA, OpenAI |
| Developer Community | GitHub Blog, Stack Overflow Blog, Dev.to, The Changelog, Product Hunt |
| Web Platform | web.dev, CSS-Tricks, Smashing Magazine, MDN Blog |
| Videos / Webinars | Google Developers, Fireship, Theo (t3.gg), AWS Events (YouTube) |
| Discussion | Hacker News (top 30) |
| Social | X via Nitter: @OpenAI, @AnthropicAI, @GeminiApp, @GoogleDeepMind, @Microsoft, @nvidia |
| Kiro | kiro.dev changelog, GitHub releases |

## Filter Topics

`AI` · `Agentic` · `Kiro` · `Gemini` · `Claude` · `X Posts` · `Microsoft` · `Cloud` · `Cybersecurity` · `Open Source` · `Web Dev` · `Dev Tools` · `Videos`

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Backend**: Node.js, Express, rss-parser
- **Icons**: Lucide React
- **Deployment**: Firebase Hosting + Cloud Functions

## Project Structure

```
src/
  App.tsx              # UI: sidebar, search, grid, modal
  App.css              # Responsive layout styles
  services/
    newsService.ts     # API client → GET /api/news
  data/
    topics.json        # Filter pill definitions
server/
  index.js             # Express backend, feed fetching, caching
functions/
  index.js             # Firebase Cloud Function wrapper
  package.json
firebase.json          # Firebase Hosting + Functions config
.firebaserc            # Firebase project ID
vite.config.ts         # Dev proxy: /api → localhost:3001
plans/
  plan.md              # Architecture and source documentation
  worklog.md           # Progress log
```

## Running Locally

```bash
npm install
npm run dev        # starts Node server (port 3001) + Vite (port 5173)
```

Open [http://localhost:5173](http://localhost:5173)

## Deploying to Firebase

```bash
# 1. Build frontend
npm run build

# 2. Install Cloud Function dependencies
cd functions && npm install && cd ..

# 3. Set your project ID in .firebaserc

# 4. Login and deploy
firebase login
firebase deploy
```

---
© 2026 Tech News Aggregator. Built with Kiro CLI.
