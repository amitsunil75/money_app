# How to Make Money Online — AI Tools Directory

Next.js app with **Money Flow** builder and **AI Tools** by category (1900+ tools, 19 categories).

## Deploy to Vercel

1. Push this repo to GitHub (`seregnotechs/money_app`).
2. In [Vercel](https://vercel.com/new), import the GitHub repo.
3. Framework preset: **Next.js** (auto-detected). Build command: `npm run build`.
4. Every push to `main` triggers a new deployment.

Direct links after deploy:
- Coding AI tools: `/tools/coding`
- Video AI tools: `/tools/video`

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Navigation

| Nav item | What you see |
|----------|----------------|
| **💰 Money Flow** | Business income flows, diagrams, filters |
| **Money Guide** | How to monetize each category |
| **AI Tools (Video)** etc. | **Only** that category’s tools — no money flow |
| Search | Opens **AI Tools (General)** with your query |

Click a tool card for **20 use cases** and **pricing** (INR, EUR, USD, AED).

## Project structure

```
src/
  components/home/   HomeClient, MoneyFlowSection, ToolsHub, StickyNav
  lib/models/        Tool, IncomePath, MoneyFlowSector
  lib/services/      enrich-flows, tool-details
  lib/repositories/  data.ts — loads JSON
  data/              sectors.json, tools/*.json
```

## Edit data

Tools: `src/data/tools/{category}.json` — each row `{ n, p, d, u, $ }`.

Money flows: `src/data/sectors.json`, `marketing-paths.json`, `high-capital.json`.

## API

| URL | Returns |
|-----|---------|
| `GET /api/data` | Sectors + categories summary |
| `GET /api/data?sector=marketing` | Full sector with paths |
| `GET /api/data?tools=video` | Tools for category |
