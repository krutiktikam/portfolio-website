# Krutik Tikam — Portfolio Website

Minimal dark monochrome portfolio built with **React 19**, **Vite 8**, and plain CSS. Supports two role views via URL hash (`#ai` and `#data`), accessible specification and resume PDF modals, and static deployment to GitHub Pages.

---

## Stack

- **UI:** React 19 (`src/App.jsx`, `src/components/`)
- **Build:** Vite 8 (`@vitejs/plugin-react`), `base: "./"`
- **Styling:** Plain CSS (`src/index.css`, `src/App.css`) — `#0a0a0b` / `#111113` / `#161619`, `#f2f2f2`, `#9a9a9f`, `#00f5a0` accent
- **Typography:** Pixelify Sans (headlines), Inter (body), Fira Code (mono labels)
- **Lint:** `oxlint` (`.oxlintrc.json`)
- **Deploy:** `gh-pages` (`npm run deploy`)

---

## Structure

```text
├── index.html
├── vite.config.js
├── public/
│   ├── favicon.svg
│   ├── og-image.png          # 1200x630 social preview card
│   └── resumes/
│       ├── resume-ai-backend.pdf
│       └── resume-data-analytics.pdf
└── src/
    ├── main.jsx
    ├── index.css             # Tokens, reset, skip link, reduced-motion
    ├── App.css               # Layout, components, modals, breakpoints
    ├── App.jsx               # Single-page layout & #ai / #data hash routing
    ├── components/
    │   ├── HeroWireframe.jsx
    │   ├── ProjectDetailModal.jsx
    │   ├── ProjectDiagrams.jsx
    │   ├── ResumeViewerModal.jsx
    │   └── SectionLabel.jsx
    └── data/
        ├── allProjects.js    # Featured & archived projects
        └── viewsData.js      # AI / Backend & Data Analyst view configs
```

---

## Commands

```bash
npm run dev      # Start Vite dev server
npm run lint     # Run oxlint
npm run build    # Build production bundle into dist/
npm run preview  # Preview dist/ locally
npm run deploy   # Build (predeploy) and publish dist/ to gh-pages branch
```

---

## Views & Deployment

- **`#ai`** (default): AI & Backend Engineer view (`resume-ai-backend.pdf`)
- **`#data`**: Data Analyst view (`resume-data-analytics.pdf`)
- **Section anchors:** `#projects`, `#skills`, `#experience`, `#contact`
- **Live site:** `https://krutiktikam.github.io/portfolio-website/` (published via the `gh-pages` branch; no GitHub Actions workflow or custom `CNAME`).
