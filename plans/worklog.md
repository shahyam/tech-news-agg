# Worklog: Tech News Aggregator

Tracking the progress and resource usage of the Tech News Aggregator project.

| Date | Task | Status | Notes |
| :--- | :--- | :--- | :--- |
| 2026-04-25 | Requirements Gathering | Completed | Defined the scope of the tech news aggregator. |
| 2026-04-25 | Strategy & Planning | Completed | Created `plan.md` and initial strategy. |
| 2026-04-25 | Project Initialization | Completed | Scaffolded React+TS with Vite and installed deps. |
| 2026-04-25 | Data Layer Implementation | Completed | Created topics.json and newsService.ts with mock data. |
| 2026-04-25 | UI Component Development | Completed | Implemented App.tsx with search, filters, and modal. |
| 2026-04-25 | Live Aggregation Planning | Completed | Shifted scope to HN and RSS multi-source aggregation. |
| 2026-04-25 | Hacker News Integration | Completed | Implemented HN Firebase API fetcher. |
| 2026-04-25 | RSS Provider Implementation | Completed | Integrated TechCrunch, The Verge, Wired, Ars Technica. |
| 2026-04-25 | Data Normalization | Completed | Standardized all feeds to the Article interface. |
| 2026-04-25 | Corporate Feed Integration | Completed | Added Microsoft, AWS, Google, NVIDIA, OpenAI. |
| 2026-04-25 | Keyword Matching Refinement | Completed | Implemented multi-topic tagging and source-based defaults. |
| 2026-04-25 | X Handle Integration | Completed | Integrated @OpenAI, @AnthropicAI, @GoogleDeepMind, etc. |
| 2026-04-25 | Bug Fix: Filter not working | Completed | Fixed Gemini source bug, expanded keyword lists for Cloud/Cybersecurity/Open Source/Microsoft. |
| 2026-04-25 | Bug Fix: Feed loading failures | Completed | Added allorigins.win fallback proxy for CORS-blocked feeds. |
| 2026-04-25 | Node.js Backend Server | Completed | Moved all feed fetching to Express server (server/index.js) on port 3001 with 15-min cache. |
| 2026-04-25 | Frontend API Client | Completed | Simplified newsService.ts to single GET /api/news call. |
| 2026-04-25 | Vite Dev Proxy | Completed | Configured vite.config.ts to proxy /api to localhost:3001. |
| 2026-04-25 | Refresh Button Fix | Completed | Added POST /api/news/refresh endpoint; refresh button now forces live re-fetch. |
| 2026-04-25 | Kiro Feed Fix | Completed | Replaced unverified X handles with kiro.dev changelog + GitHub releases.atom. |
| 2026-04-25 | Claude Filter Added | Completed | Added Claude topic with Anthropic keyword matching. |
| 2026-04-25 | Developer Feed Expansion | Completed | Added GitHub Blog, Stack Overflow, Dev.to, Changelog, Product Hunt, web.dev, CSS-Tricks, Smashing, MDN, 4 YouTube channels. |
| 2026-04-25 | New Filter Topics | Completed | Added Web Dev, Dev Tools, Videos filter pills. |
| 2026-04-25 | Mobile-Responsive Layout | Completed | Sidebar filters on desktop; slide-in drawer on mobile. Responsive card layout. |
| 2026-04-25 | Techy Article Modal | Completed | Replaced image-heavy modal with terminal-style header, monospace meta, text-first layout. |
| 2026-04-25 | Filter Relevance Sorting | Completed | Filtered results sorted by relevance score (topic tag > source > text match) then date. |
| 2026-04-25 | Source Diversity (All view) | Completed | Round-robin interleaving by source prevents any single publisher dominating the feed. |
| 2026-04-25 | Firebase Deployment Setup | Completed | Created firebase.json, .firebaserc, functions/index.js (Cloud Function), functions/package.json. |
| 2026-04-27 | Firebase Project ID Set | Completed | Updated .firebaserc with project ID tech-radar-f2952. |
| 2026-04-27 | Package Name Updated | Completed | Renamed package from helloworld to tech-radar in package.json and package-lock.json. |
| 2026-04-27 | Deployment Architecture Change | Completed | Dropped Firebase Cloud Functions (requires Blaze plan). Backend moved to Render (free tier). Firebase Hosting used for frontend only (Spark plan, always free). |
| 2026-04-27 | Render Config | Completed | Added render.yaml for backend auto-deploy. PORT now uses process.env.PORT for Render compatibility. |
| 2026-04-27 | Frontend API URL | Completed | newsService.ts uses VITE_API_URL env var in production; falls back to relative /api in dev. Added .env.production with Render URL. |
| 2026-04-27 | Firebase Hosting Only | Completed | Removed Cloud Functions rewrite from firebase.json; hosting-only config for Spark plan. |
| 2026-04-27 | Micro-commit Push Script | Completed | Created push.bat — auto-creates .gitignore if missing, commits each changed/new file individually, pushes to origin. |
| 2026-04-27 | Backend Deployed to Render | Completed | Live at https://tech-news-agg.onrender.com — serving /api/news and /api/news/refresh. |
| 2026-04-27 | Frontend Deployed to Firebase | Completed | Live on Firebase Hosting (tech-radar-f2952). VITE_API_URL points to Render backend. Full stack live. |
| 2026-04-27 | Card Image Size Reduced | Completed | Real images reduced to 100×100px; fallback avatars (no image) reduced to 56×56px circular. |
| 2026-04-27 | Filter Bug Fix | Completed | Moved topics array outside component; fixed case-insensitive topic matching (includes → some+toLowerCase). |
| 2026-04-27 | Google Cloud Blog Sort Fix | Completed | Articles with missing RSS date no longer get current timestamp; fallback changed to epoch so they sort to bottom. |
| 2026-04-27 | Deploy Script | Completed | Created deploy.bat — git push (triggers Render redeploy) + npm run build + firebase deploy --only hosting. |
