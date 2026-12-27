// Detailed project page data sourced strictly from portfolio-report.md.
// Every feature/detail is tagged either "Seen in code", "from README", or "unverified".

export const projectPages = {
  'sports-analyser': {
    slug: 'sports-analyser',
    title: 'Sports Analyser',
    tagline: 'Soccer broadcast computer vision & tracking',
    badge: 'Featured · Repo Private',
    status: 'Fine-tuned & validated (repo private)',
    gitUrl: null,
    gitUnavailableNote: 'Repository currently private',
    liveUrl: null,
    diagramId: 'sports-analyser',
    problem: {
      text: 'Extract player tracking, team context, and 2D pitch coordinates from single-camera soccer broadcast footage on modest GPU hardware.',
      source: 'Portfolio project summary (repo not publicly accessible)'
    },
    stack: [
      { item: 'YOLOv8', source: 'Portfolio summary (repo private)' },
      { item: 'MobileNetV3 re-ID', source: 'Portfolio summary (repo private)' },
      { item: 'OpenCV', source: 'Portfolio summary (repo private)' },
      { item: 'PyTorch', source: 'Portfolio summary (repo private)' }
    ],
    features: [
      {
        text: 'YOLOv8 fine-tuned on soccer broadcast footage: 84.4% mAP@50 on the validation split (92.0% on players).',
        source: 'Portfolio summary (repo private)'
      },
      {
        text: 'Fused tracker combining appearance re-ID (MobileNetV3) and camera-motion compensation.',
        source: 'Portfolio summary (repo private)'
      },
      {
        text: 'Homography projection onto a 2D pitch model.',
        source: 'Portfolio summary (repo private)'
      }
    ],
    limitations: [
      'Source repository is currently private/unavailable publicly (HTTP 404 on GitHub during audit).',
      'None of the features above could be verified directly in code during the audit.',
      'The 84.4% mAP@50 figure is on the validation split, not a held-out test set.',
      'ID-swap count (0 cross-team swaps) was measured on one 120-frame clip only; no standard tracking benchmark (such as IDF1) exists yet.'
    ],
    nextSteps: [
      'Run held-out test evaluation and report standard tracking metrics (e.g. IDF1).',
      'Publish a cleaned repository or reproducible evaluation log.'
    ]
  },

  'omnimath-local': {
    slug: 'omnimath-local',
    title: 'OmniMath-Local',
    tagline: 'Local math solver & code RAG backend',
    badge: 'Featured · WIP',
    status: 'Work in progress',
    gitUrl: 'https://github.com/krutiktikam/omni-math',
    liveUrl: null,
    diagramId: 'omnimath-local',
    problem: {
      text: 'Provide a local-first FastAPI backend and CLI for math and programming questions using Ollama (deepseek-r1:1.5b), ChromaDB retrieval (all-MiniLM-L6-v2), SymPy, and code syntax/lint checks on a 4 GB RTX 3050.',
      source: 'from README'
    },
    stack: [
      { item: 'FastAPI, Uvicorn, Pydantic, Pydantic-Settings', source: 'Seen in code' },
      { item: 'SymPy (symbolic math & input guard)', source: 'Seen in code' },
      { item: 'ChromaDB + sentence-transformers (all-MiniLM-L6-v2)', source: 'Seen in code' },
      { item: 'Ollama HTTP API (deepseek-r1:1.5b on 127.0.0.1:11434)', source: 'Seen in code' },
      { item: 'Python ast, Tree-Sitter (JS/TS), Ruff CLI', source: 'Seen in code' }
    ],
    features: [
      {
        text: 'Guarded math input parser (math_input.py): regex whitelist, max length 200, allowed words {sin, cos, tan, exp, sqrt, ln, abs, pi, e}, rejects uppercase/multi-variable/undefined functions and ambiguous "log".',
        source: 'Seen in code'
      },
      {
        text: 'SymPy route in POST /inference/reason computes derivatives and single-variable polynomial equations with substitution checking, returning llm_used: false.',
        source: 'Seen in code'
      },
      {
        text: 'Programming route queries ChromaDB (n_results=2), calls Ollama for code generation with RAG extraction fallback, and runs verification_service.verify_code.',
        source: 'Seen in code'
      },
      {
        text: 'Code verification checks Python syntax (ast.parse), JavaScript/TypeScript syntax (Tree-Sitter), and Ruff lint via JSON CLI output.',
        source: 'Seen in code'
      },
      {
        text: 'GET /health endpoint reports status, storage path, and chroma_vectors count.',
        source: 'Seen in code'
      },
      {
        text: 'CLI (chat.py) with /setlang, /explain, /example, and free-form math commands.',
        source: 'from README'
      },
      {
        text: 'Storage root checks E:/omnimath_storage first and falls back to local ./data.',
        source: 'Seen in code'
      },
      {
        text: 'check.ps1 runs offline pytest checks (test_math_input.py, test_inference_parsing.py, test_no_localhost.py) using recorded JSON fixtures.',
        source: 'from README'
      }
    ],
    limitations: [
      'No accuracy, latency, or memory figures are published yet in the repo (confirmed in README.md and AGENTS.md).',
      'The LLM is not wired into the math route yet; prompts outside derivatives and single-variable polynomial equations return unverified.',
      'integrate_step_by_step and evaluate_limit_step_by_step exist in solution_service.py but are not called from /inference/reason.',
      'Strict output parser modules (inference_parsing.py, inference_errors.py) are not yet wired into /inference/reason.',
      'Code checks cover syntax and lint only, not semantic correctness; optional subprocess execution is off by default and uses a basic keyword blocklist.',
      'API binds to 0.0.0.0:8000; no pinned requirements.txt, CI workflow, Dockerfile, or license file yet.'
    ],
    nextSteps: [
      'Wire strict model-output parsing into /inference/reason and route integration/limit solvers safely.',
      'Publish reproducible accuracy, latency, and memory benchmarks.',
      'Add pinned requirements, CI, and restrict default bind host to 127.0.0.1.'
    ]
  },

  'aura-hud': {
    slug: 'aura-hud',
    title: 'AURA HUD',
    tagline: 'Offline Windows desktop assistant',
    badge: 'Featured · CI Configured',
    status: 'Work in progress (not yet packaged)',
    gitUrl: 'https://github.com/krutiktikam/AURA-HUD',
    liveUrl: null,
    diagramId: 'aura-hud',
    problem: {
      text: 'Build a local Windows desktop AI assistant ("Dynamic Island" HUD) whose local API cannot be read by arbitrary browser tabs, keeping Ollama, clipboard history, and telemetry strictly on loopback.',
      source: 'from README'
    },
    stack: [
      { item: 'Tauri v2 (2.11.3), Rust, arboard 3.4, windows-sys 0.61', source: 'Seen in code' },
      { item: 'React 18.3.1, Vite 5.4.1, Tailwind CSS 4.3.3, framer-motion', source: 'Seen in code' },
      { item: 'FastAPI 0.143.0, Uvicorn 0.54.0, Pydantic 2.14.0, httpx 0.28.1, psutil 7.2.2', source: 'Seen in code' },
      { item: 'faster-whisper 1.2.1 (tiny.en, cpu, int8, 16 kHz — backend only)', source: 'Seen in code' },
      { item: 'Ollama loopback model (default llama3.2:1b)', source: 'Seen in code' }
    ],
    features: [
      {
        text: 'Loopback-only FastAPI backend (127.0.0.1:8000) with per-session bearer token auth, TrustedHostMiddleware, strict CORS allow-list, and disabled /docs, /redoc, /openapi.json.',
        source: 'Seen in code'
      },
      {
        text: 'validate_loopback_url rejects non-loopback OLLAMA_BASE_URL values and embedded credentials.',
        source: 'Seen in code'
      },
      {
        text: 'WebSocket streaming chat endpoint (/api/stt/live accepts {type: "chat", prompt}) plus Faster-Whisper backend transcription methods.',
        source: 'Seen in code'
      },
      {
        text: 'Clipboard API (/api/clipboard/history, /add, /search, /settings, /clear) backed by SQLite WAL.',
        source: 'Seen in code'
      },
      {
        text: 'Health (/api/health reporting Ollama, STT, DB state, uptime) and telemetry (/api/system/telemetry via psutil).',
        source: 'Seen in code'
      },
      {
        text: 'GitHub Actions CI (.github/workflows/ci.yml) runs Python ruff + pytest, UI build, and Rust cargo clippy + cargo test on push/PR.',
        source: 'Seen in code'
      },
      {
        text: 'Dynamic Island UI pill pinned top-center with Ctrl+Shift+A hotkey, tray icon, click-through when collapsed, and Rust supervisor using a Windows Job Object.',
        source: 'from README'
      },
      {
        text: 'Clipboard history is opt-in (off by default) with plaintext SQLite storage, 30-day retention, 10,000-char cap, and scrubbed Clear.',
        source: 'from README'
      },
      {
        text: 'Optional browser speech synthesis ("Voice replies") toggle, off by default.',
        source: 'from README'
      }
    ],
    limitations: [
      'No performance measurements are published yet in the repo (confirmed in README.md).',
      'Not yet packaged into an installer or release; PyInstaller recipe (aura-backend.spec) is not verified end-to-end.',
      'UI has no microphone control yet, even though backend Faster-Whisper streaming code exists.',
      'Intent labels from /api/agent/query do not trigger actions.',
      'Fixed port (8000) and hotkey (Ctrl+Shift+A); Windows only.',
      'Clipboard history is stored in plaintext inside the user profile (no encryption at rest).'
    ],
    nextSteps: [
      'Verify PyInstaller packaging end-to-end and publish a release build.',
      'Add reproducible memory, startup, and latency benchmarks.',
      'Wire UI controls carefully if microphone or configurable port/hotkey support is added.'
    ]
  },

  'poke-architect': {
    slug: 'poke-architect',
    title: 'PokéArchitect',
    tagline: 'Pokémon encyclopedia & battle analytics platform',
    badge: 'Live Web App',
    status: 'Deployed (Phase 4 in progress)',
    gitUrl: 'https://github.com/krutiktikam/poke-architect',
    liveUrl: 'https://poke-architect.vercel.app',
    diagramId: 'poke-architect',
    problem: {
      text: 'Unify mainline Pokémon game data (encounters, branching evolution trees, items, and per-version-group learnsets) with team diagnostics, archetype detection, and heuristic win-probability estimates.',
      source: 'from README'
    },
    stack: [
      { item: 'FastAPI 0.165.0, Starlette 1.10.0, SQLAlchemy 2.0.49, Alembic 1.20.1, psycopg2-binary', source: 'Seen in code' },
      { item: 'Pydantic 2.14.4, authlib, python-jose, passlib, scikit-learn, pandas, numpy', source: 'Seen in code' },
      { item: 'React 19.2.4, TypeScript 6.0.2, Vite 8.0.4, Tailwind CSS 4.2.2, React Router 7', source: 'Seen in code' },
      { item: 'TanStack Query & Virtual, Recharts, framer-motion, axios, html-to-image, vite-plugin-pwa', source: 'Seen in code' },
      { item: 'Power BI workbook (Power BI/pokemon_dv.pbix, 65 KB)', source: 'Seen in code' }
    ],
    features: [
      {
        text: '38 REST endpoints documented in frontend/openapi.json covering Pokémon, moves, natures, abilities, items, berries, encounters, evolutions, locations, regions, versions, teams, auth, and analytics.',
        source: 'Seen in code'
      },
      {
        text: '6 Alembic migrations (0001–0006) including PostgreSQL row-level security migration.',
        source: 'Seen in code'
      },
      {
        text: 'HttpCacheMiddleware for weak ETag caching, explicit CORS allow-list, and Google OAuth session support.',
        source: 'Seen in code'
      },
      {
        text: 'CSV export endpoints: /api/analytics/export/pokemon and authenticated /api/analytics/export/teams.',
        source: 'Seen in code'
      },
      {
        text: '9 backend pytest files plus 27 Vitest tests and 3 Playwright E2E specs (including axe-core accessibility check).',
        source: 'Seen in code'
      },
      {
        text: 'Frontend hosted on Vercel (frontend/vercel.json SPA rewrite); backend configured for Render free tier (render.yaml + keep_alive.yml ping every 14 min).',
        source: 'Seen in code'
      },
      {
        text: 'Dataset counts reported: 1,025 species, 114,780 wild encounters, 2,223 items, 676 evolution edges, 580,682 move learnsets.',
        source: 'from README'
      }
    ],
    limitations: [
      'Phase 4 (frontend game-aware views) is marked in progress; Phase 5 (mobile/desktop) is planned.',
      'No automated test CI workflow in .github/workflows/ (only keep_alive.yml).',
      'Live backend database counts were not queried during the audit.'
    ],
    nextSteps: [
      'Finish Phase 4 game-aware UI views and add automated CI running pytest, Vitest, and Playwright.',
      'Keep frontend/openapi.json synced with all mounted routers (including pokemon_learnsets).'
    ]
  },

  'football-anylatics': {
    slug: 'football-anylatics',
    title: 'Football Any-latics',
    tagline: 'Prototype player comparison dashboard',
    badge: 'Prototype Dashboard',
    status: 'Prototype / incomplete training code',
    gitUrl: 'https://github.com/krutiktikam/footbal-anylatics-project',
    liveUrl: null,
    diagramId: 'football-anylatics',
    problem: {
      text: 'Combine European football player statistics and upcoming fixture data in a local Streamlit dashboard with Plotly charts.',
      source: 'from README'
    },
    stack: [
      { item: 'Streamlit, Pandas, Plotly, Pydantic, SQLAlchemy (SQLite)', source: 'Seen in code' },
      { item: 'requests, BeautifulSoup4, lxml (FBRef player-stats scraper)', source: 'Seen in code' },
      { item: 'XGBoost, scikit-learn, python-dotenv, matplotlib (unpinned requirements.txt)', source: 'Seen in code' }
    ],
    features: [
      {
        text: 'API-Football client (src/data_ingestion.py) fetching teams, players, and upcoming fixtures with SQLAlchemy SQLite caching (football_data.db).',
        source: 'Seen in code'
      },
      {
        text: 'FBRefScraper (src/scraper.py) scrapes player standard stats for 5 European leagues (Premier League, La Liga, Bundesliga, Serie A, Ligue 1).',
        source: 'Seen in code'
      },
      {
        text: 'Streamlit dashboard (app/main.py) with player comparison tab, Plotly radar chart, and Goals vs xG scatter plot.',
        source: 'Seen in code'
      },
      {
        text: 'Pydantic schemas validating player and fixture records (src/preprocessing.py).',
        source: 'Seen in code'
      }
    ],
    limitations: [
      'engineer_features() hardcodes constant demo values (Home_Form = 2.5, Away_Form = 1.2, GD_L5 = 3); no rolling or head-to-head features exist.',
      'No trained models/xgboost_model.json exists in the repo, so Predictor falls back to 0.5 / 0.5.',
      'Model code is binary (Home Win vs Draw/Away), not 3-class home/draw/away probabilities.',
      'src/train_model.py imports fetch_historical_fixtures, which does not exist in src/data_ingestion.py.',
      'requirements.txt has mixed UTF-8 / UTF-16LE encoding at the end.',
      'Only one manual script (tests/test_phase1.py) exists; no pytest suite or CI.'
    ],
    nextSteps: [
      'Fix requirements.txt encoding and remove or finish the placeholder match-prediction pipeline.',
      'Focus the repo honestly on player comparison analytics or implement real historical data + evaluated features.',
      'Add automated tests and clear setup docs.'
    ]
  },

  'bci-neurorehab': {
    slug: 'bci-neurorehab',
    title: 'NeuroRehab-BCI',
    tagline: '4-class motor imagery EEG prototype',
    badge: 'EEG Classifier',
    status: 'Research prototype (Subject 1)',
    gitUrl: 'https://github.com/krutiktikam/BCI-MotorImagery-Pipeline',
    liveUrl: null,
    diagramId: 'bci-neurorehab',
    problem: {
      text: 'Build an end-to-end prototype pipeline for classifying 4-class motor imagery EEG signals (left hand, right hand, feet, tongue) using BCI Competition IV-2a data, PyTorch, FastAPI, and LSL streaming.',
      source: 'from README'
    },
    stack: [
      { item: 'PyTorch, torchvision (EEGNet CNN)', source: 'Seen in code' },
      { item: 'MNE, MOABB, NumPy, SciPy, scikit-learn, Pandas', source: 'Seen in code' },
      { item: 'FastAPI, Uvicorn, PyLSL, Streamlit', source: 'Seen in code' }
    ],
    features: [
      {
        text: 'EEGNet architecture (models/arch/cnn_ts.py) with temporal conv, depthwise spatial conv, separable conv, and 4-class linear classifier; weights committed (best_model.pth).',
        source: 'Seen in code'
      },
      {
        text: 'Preprocessing pipeline (src/preprocess.py): 8–30 Hz FIR bandpass (firwin), ICA artifact removal (n_components=20), 0–4 s epochs (22 channels × 1001 samples).',
        source: 'Seen in code'
      },
      {
        text: 'Training script (src/train.py): Subject 1, 10 epochs, 80/20 random_split, batch size 32, Adam lr 0.001.',
        source: 'Seen in code'
      },
      {
        text: 'FastAPI inference server (api/main.py): GET /, GET /latest, POST /predict accepting (22, 1001) signal windows.',
        source: 'Seen in code'
      },
      {
        text: 'LSL simulator, receiver, and Streamlit dashboard files present in api/.',
        source: 'Seen in code'
      },
      {
        text: 'Reported ~56% accuracy on Subject 1 (vs 25% 4-class chance) in 10 epochs.',
        source: 'from README'
      }
    ],
    limitations: [
      'Trained and reported on Subject 1 only with a random epoch split (no cross-validation or held-out subject evaluation).',
      'doc/SUMMARY.md mentions a 5th-order Butterworth filter, whereas src/preprocess.py uses MNE firwin bandpass.',
      'Large raw EEG dataset files (~86.6 MB) and __pycache__/*.pyc files were accidentally committed under a mangled Windows path.',
      'Only a manual client script (api/test_client.py, with use_ica=False) exists; no pytest suite or CI.',
      'requirements.txt is unpinned and api/main.py binds to 0.0.0.0:8000.'
    ],
    nextSteps: [
      'Remove committed .mat dataset files and .pyc files from git history and add a proper .gitignore.',
      'Evaluate across all 9 BCI IV-2a subjects with session-aware splits and log reproducible metrics.',
      'Align preprocessing between training and test client (ICA consistency) and pin requirements.'
    ]
  }
};

export const projectPageOrder = [
  'sports-analyser',
  'omnimath-local',
  'aura-hud',
  'poke-architect',
  'football-anylatics',
  'bci-neurorehab'
];
