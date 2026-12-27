// Strictly factual project catalog for AI/Backend and Data Analyst portfolio.
// Every metric and capability reflects audited repository code or explicitly noted limits.

export const featuredProjects = [
  {
    id: "sports-analyser",
    title: "Sports Analyser",
    tagline: "Soccer broadcast computer vision & tracking",
    description: "YOLOv8 fine-tuned on soccer broadcast footage, 84.4% mAP@50 on the validation split (92.0% on players); fused tracker with MobileNetV3 re-ID and camera-motion compensation; homography onto a 2D pitch.",
    gitUrl: null,
    gitUnavailableNote: "Repository currently private",
    liveUrl: null,
    limitations: "The source repository is currently private/unavailable publicly. The ID-swap result (0 cross-team swaps) was measured on one 120-frame clip only, with no standard tracking benchmark (such as IDF1) yet. The 84.4% mAP@50 is on the validation split. Next: held-out test evaluation, tracking metrics, and public repo release.",
    specs: {
      stack: "YOLOv8, MobileNetV3, OpenCV, PyTorch",
      focus: "Soccer broadcast tracking & homography",
      result: "84.4% mAP@50 (val split), 92.0% players",
      status: "Fine-tuned & validated (repo private)"
    }
  },
  {
    id: "omnimath-local",
    title: "OmniMath-Local",
    tagline: "Local math solver & code RAG backend",
    description: "Local-first FastAPI backend and CLI with two separate routes: guarded SymPy solvers for derivatives and single-variable polynomial equations (no LLM on math routes yet), and a ChromaDB + Ollama (DeepSeek-R1 1.5B) coding route checked with Python AST, Tree-Sitter (JS/TS) and Ruff.",
    gitUrl: "https://github.com/krutiktikam/omni-math",
    liveUrl: null,
    limitations: "No accuracy, latency or memory figures are published yet in the repo. The LLM is not wired into the math route yet (responses return llm_used: false). Integration and limit helpers exist in solution_service.py but are not routed from /inference/reason. Code checks verify syntax and lint only, not correctness. Next: wire the strict parser, publish benchmark results, add pinned requirements and CI.",
    specs: {
      stack: "FastAPI, SymPy, ChromaDB, Ollama (DeepSeek-R1 1.5B), Tree-Sitter, Ruff",
      focus: "Symbolic math guardrails & local code RAG",
      result: "No benchmarks published yet",
      status: "Work in progress"
    }
  },
  {
    id: "aura-hud",
    title: "AURA HUD",
    tagline: "Offline Windows desktop assistant",
    description: "Offline desktop assistant with a Tauri v2 (Rust) Dynamic Island shell and a loopback-only FastAPI sidecar secured by a per-session bearer token. Streams Ollama chat (llama3.2:1b), offers clipboard-aware actions with opt-in SQLite (WAL) history, and reports CPU/RAM/disk telemetry.",
    gitUrl: "https://github.com/krutiktikam/AURA-HUD",
    liveUrl: null,
    limitations: "No performance measurements are published yet in the repo. Not yet packaged into an installer or release (Windows only). Streaming Faster-Whisper backend code exists, but the UI has no microphone control yet. Intent labels from /api/agent/query do not trigger actions. CI (ruff, pytest, UI build, clippy, cargo test) is set up on GitHub Actions.",
    specs: {
      stack: "Rust (Tauri v2), React, FastAPI, Ollama, SQLite (WAL)",
      focus: "Loopback-secured local desktop assistant",
      result: "133 tests (CI configured)",
      status: "Work in progress (not yet packaged)"
    }
  }
];

export const moreProjects = [
  {
    id: "poke-architect",
    title: "PokéArchitect",
    description: "Full-stack Pokémon encyclopedia and team analytics app (React, TypeScript, FastAPI, PostgreSQL) with 38 REST endpoints, Google OAuth, and ETag caching. Frontend on Vercel, backend on Render.",
    badge: "Live Web App",
    gitUrl: "https://github.com/krutiktikam/poke-architect",
    liveUrl: "https://poke-architect.vercel.app"
  },
  {
    id: "football-anylatics",
    title: "Football Any-latics",
    description: "Prototype player comparison dashboard built with Streamlit, Plotly, an FBRef player-stats scraper, and an API-Football client with SQLite caching. Match prediction training is placeholder/incomplete.",
    badge: "Prototype Dashboard",
    gitUrl: "https://github.com/krutiktikam/footbal-anylatics-project",
    liveUrl: null
  },
  {
    id: "bci-neurorehab",
    title: "NeuroRehab-BCI",
    description: "End-to-end 4-class motor imagery EEG prototype (EEGNet in PyTorch, 8-30 Hz bandpass + ICA, FastAPI inference API, LSL simulation suite, Streamlit dashboard). Reported ~56% accuracy on Subject 1 (BCI IV-2a, 10 epochs).",
    badge: "EEG Classifier",
    gitUrl: "https://github.com/krutiktikam/BCI-MotorImagery-Pipeline",
    liveUrl: null
  }
];
