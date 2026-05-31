# Hatch & Trade — Website Redesign

A premium, fully-animated redesign of [hatchandtrade.com](https://www.hatchandtrade.com) — the Etsy SEO studio behind **EtsyBoostPro**, founded by Jared Hournbuckle. Built with a modern Next.js stack, real brand assets, real content, and an AI assistant powered by Google Gemini.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** — custom brand design system (rocket orange / forest ink / warm cream)
- **Framer Motion** — the animated hero (an Etsy listing climbing search ranks), scroll reveals, sticky pillar cards, magnetic UI, cart drawer, and the AI assistant
- **Lenis** — buttered smooth scrolling
- **lucide-react** — icon system
- **Google Gemini** (`@google/generative-ai`) — the Hatch & Trade AI assistant with the full business knowledge base

## Getting started

```bash
npm install
cp .env.local.example .env.local   # then paste your Gemini API key
npm run dev                        # http://localhost:3000
```

### Enabling the AI chatbot (Gemini)

1. Get a key from [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Add it to `.env.local`:
   ```
   GEMINI_API_KEY=your_key_here
   ```
3. Restart `npm run dev`. The "Sprout" assistant (bottom-right) now answers from the
   knowledge base in `src/lib/knowledge.ts`. Without a key it degrades gracefully with a
   friendly "not configured yet" message. Model used: `gemini-1.5-flash` (edit in
   `src/app/api/chat/route.ts`).

## Pages

| Route | Content |
|-------|---------|
| `/` | Animated home — search-rank hero, problem, proven system, products, what's included, why-choose-us, founder, CTA |
| `/about` | Full story, AI advantage, approach, vision, founder Jared |
| `/shop` | All 6 products with live category + price filters |
| `/product/[slug]` | 6 real product pages with full descriptions, prices, add-to-cart |
| `/cart` | Cart + demo checkout (localStorage-persisted) |
| `/contact` | Working contact form + real address, phone, email |
| `/legal/[slug]` | Imprint, Terms, Privacy, Refund, Right of Withdrawal (the real bilingual EN/DE documents) |

## Real assets & content

Everything was captured from the live site with Playwright (`scrape.mjs` → `scrape-data/`):
the logo, founder photo, hero/dashboard imagery, all product images, every product price,
the full About copy, and the complete legal documents. No lorem ipsum, no stock placeholders.

## Build

```bash
npm run build && npm start
```

## Deployment

The site and the chatbot deploy independently.

### 1. Website → Vercel
1. Push this repo to GitHub.
2. In Vercel: **New Project → import the repo**. Framework auto-detects as Next.js — no config needed (`.vercelignore` already excludes `server/`, scrape scripts, and screenshots).
3. Add environment variables (Project → Settings → Environment Variables):
   - `NEXT_PUBLIC_CHATBOT_URL` = your Render service URL (e.g. `https://hatch-trade-chatbot.onrender.com`) — **recommended**, routes the chatbot to Render.
   - *Or* skip Render entirely and set `GEMINI_API_KEY` here to use the built-in `/api/chat` route instead.
4. Deploy.

### 2. Chatbot → Render
The standalone service lives in [`/server`](./server) and bundles the **same** knowledge base the site uses (`esbuild ../src/lib/knowledge.ts`), so the two never drift.

**Option A — Blueprint (one click):** In Render, **New → Blueprint** and point at this repo. [`render.yaml`](./render.yaml) provisions a Node web service rooted at `server/`.

**Option B — manual web service:**
- Root Directory: `server`
- Build Command: `npm install && npm run build`
- Start Command: `npm start`
- Health Check Path: `/health`

Then set on Render:
- `GEMINI_API_KEY` — your Gemini key (required)
- `CORS_ORIGIN` — your Vercel URL, e.g. `https://your-site.vercel.app` (locks down CORS)
- `GEMINI_MODEL` — optional, defaults to `gemini-1.5-flash`

Finally, set `NEXT_PUBLIC_CHATBOT_URL` on Vercel to the Render URL and redeploy. The browser then calls Render at `POST {url}/api/chat`. Health check: `GET {url}/health`.

> Note: Render's free tier sleeps after inactivity, so the first chatbot reply after idle can take ~30s to wake.

