# Tech Radar

A developer-focused news aggregator that pulls live tech news from 25+ sources into a single dark-themed UI. Built with React, TypeScript, Vite, and a Node.js backend.

## Features

- **25+ Live Sources** — Publishers, corporate blogs, developer community, YouTube channels, X/social posts
- **Node.js Backend** — Server-side feed fetching (no CORS issues), 15-minute background cache refresh
- **Smart Filters** — 13 topic filters with relevance-first sorting
- **Source Diversity** — Round-robin interleaving prevents any single source dominating the feed
- **Responsive Layout** — Sticky sidebar on desktop, slide-in drawer on mobile
- **Techy Article Modal** — Terminal-style popup with text-first layout
- **Search** — Real-time search across title, summary, and source
- **Deployment** — Firebase Hosting (frontend) + Render (backend, free tier)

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
- **Deployment**: Firebase Hosting (frontend) + Render (backend)

## Project Structure

```
src/
  App.tsx              # UI: sidebar, search, grid, modal
  App.css              # Responsive layout styles
  services/
    newsService.ts     # API client → GET /api/news (uses VITE_API_URL in prod)
  data/
    topics.json        # Filter pill definitions
server/
  index.js             # Express backend, feed fetching, caching
firebase.json          # Firebase Hosting config (frontend only)
.firebaserc            # Firebase project: tech-radar-f2952
render.yaml            # Render backend service config
.env.production        # VITE_API_URL pointing to Render service
vite.config.ts         # Dev proxy: /api → localhost:3001
push.bat               # Micro-commit git push helper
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

## Deploying

### Backend → Render (free)
1. Push repo to GitHub
2. Go to [render.com](https://render.com) → New → Web Service → connect repo
3. Render auto-detects `render.yaml` and deploys
4. Copy the service URL and update `.env.production`

### Frontend → Firebase Hosting (free, Spark plan)
```bash
npm run build
firebase login
firebase deploy --only hosting
```

### Git Push (micro commits)
```bat
push.bat
```

### Full Deploy (build + Render + Firebase)
```bat
deploy.bat
```
`deploy.bat` pushes to GitHub (triggers Render backend redeploy), builds the frontend, then deploys to Firebase Hosting.

---
© 2026 Tech Radar. Built with Kiro CLI.
