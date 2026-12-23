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
- **Email:** contact@kyzelkreates.co.uk


## 4P3X Smart Portfolio Guide™

The portfolio includes an interactive guided-tour overlay called the **4P3X Smart Portfolio Guide™**.

**What it is:**
- A static, scripted interactive tour overlay
- A section-aware guided experience with quick-navigate buttons
- A floating glassmorphism panel that sits over the portfolio without obscuring it

**What it is NOT:**
- Not a chatbot
- Not a live AI assistant
- Not connected to any backend or AI API
- Does not collect, store, or transmit any visitor data

**Features:**
- 6-step guided tour with progress bar
- Quick-explore section jump buttons (ecosystem, projects, skills, architecture, contact)
- Quick project focus: Project Rescue OS, Big V's Best Routes, Quantum Compliance OS, Four Paws Academy
- Section highlighting on scroll
- Minimizable to a floating pill
- Fully closable (persists closed state via localStorage)
- Resettable at any time
- Mobile responsive (full-width bottom sheet on mobile)
- Keyboard accessible (Escape to minimize, aria-labels on all controls)

**Storage:** Uses `localStorage` key `4p3x_guide_state` to remember minimized/closed/step state.
Only stores `{ isClosed, isMinimized, currentStep }` — no personal data.

**Files added:**
- `src/guide.css` — all guide panel styles
- `src/guide.js` — all guide logic (tour, explore, state, scroll, highlight)
- HTML injected into `index.html` before `</body>`
- `src/main.js` updated to import guide files

---

*Static frontend only — no backend, no API dependencies.*
