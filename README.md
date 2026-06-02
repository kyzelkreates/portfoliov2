# 4P3X Verse Portfolio v2

**Welcome to the 4P3X Verse**
Powered by 4P3X Intelligent AI
Created by Kyzel Kreates (Ciaran Matthew Kelly)

---

## Tech Stack

- **Vite 5** — fast dev server + optimised production build
- **Vanilla JS / HTML / CSS** — no framework dependencies
- **Vercel** — zero-config deployment via `vercel.json`

## Quick Start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # outputs to /dist
npm run preview    # preview production build locally
```

## Project Structure

```
portfoliov2/
├── index.html          # Entry point (Vite root)
├── src/
│   ├── main.js         # Vite entry — imports CSS + app logic
│   ├── script.js       # All project data, rendering, interactions
│   ├── styles.css      # Core: variables, layout, hero, bio, skills
│   └── styles2.css     # Projects, architecture, modal, responsive
├── public/             # Static assets (favicon etc — add here)
├── vite.config.js      # Vite configuration
├── vercel.json         # Vercel deployment config
├── package.json
└── .gitignore
```

## Deploying to Vercel

### Option 1 — Vercel Dashboard (recommended)
1. Go to [vercel.com](https://vercel.com) → New Project
2. Import `kyzelkreates/portfoliov2` from GitHub
3. Vercel auto-detects Vite — click **Deploy**
4. Done. No config needed — `vercel.json` handles everything.

### Option 2 — Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

## Sections

1. **Hero** — Welcome to the 4P3X Verse · Powered by 4P3X Intelligent AI · Created by Kyzel Kreates
2. **Founder Bio** — Ciaran Matthew Kelly / Kyzel Kreates · philosophy · specialisations
3. **Skill Stack** — 12-skill grid
4. **Flagship Projects** — 12 project cards with filter + full-spec modal
5. **Architecture** — 5-layer ecosystem map
6. **Build Principles** — 10 core principles
7. **Contact** — Identity + copy-email CTA

## Projects Included

| # | Project | Category |
|---|---------|----------|
| 1 | 4P3X Verse | Ecosystem |
| 2 | 4P3X Intelligent AI | Ecosystem |
| 3 | 4P3X Project Rescue OS™ | Rescue |
| 4 | 4P3X App Architecture Extractor | Rescue |
| 5 | AP3X Build Control OS™ | Rescue / Control |
| 6 | Big V's Best Routes™ | Industry |
| 7 | Big V's Best Routes Federation Control OS | Industry |
| 8 | Four Paws Training & Enrichment Academy | Industry |
| 9 | Quantum Compliance OS™ | Industry |
| 10 | Anxiety Core | Industry / Wellbeing |
| 11 | OnSpace Autonomous SaaS Factory Engine | Factory |
| 12 | EZSUPABASE | Utility |

## Identity

- **Full Name:** Ciaran Matthew Kelly
- **Creative Identity:** Kyzel Kreates
- **Handle:** @kyzelkreates
- **Email:** kyzelkreates@gmail.com

---

*Static frontend only — no backend, no API dependencies.*
