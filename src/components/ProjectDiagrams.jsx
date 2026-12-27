import React from 'react';

export const SportsAnalyserDiagram = () => (
  <svg viewBox="0 0 420 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="project-diagram-svg" aria-label="Sports Analyser Tracking & Homography Diagram">
    <rect width="420" height="260" rx="6" fill="#111113" stroke="rgba(255,255,255,0.12)" />
    
    {/* Pitch grid perspective */}
    <path d="M40 210 L140 70 L280 70 L380 210 Z" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" fill="rgba(255,255,255,0.02)" />
    <line x1="210" y1="70" x2="210" y2="210" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="3 3" />
    <ellipse cx="210" cy="140" rx="35" ry="16" stroke="rgba(255,255,255,0.2)" strokeWidth="1" fill="none" />
    <rect x="175" y="70" width="70" height="25" stroke="rgba(255,255,255,0.15)" strokeWidth="1" fill="none" />
    <rect x="155" y="175" width="110" height="35" stroke="rgba(255,255,255,0.15)" strokeWidth="1" fill="none" />

    {/* Bounding box detections & trajectory trails */}
    <g>
      <rect x="130" y="125" width="22" height="42" stroke="#f2f2f2" strokeWidth="1.5" rx="1" fill="rgba(255,255,255,0.08)" />
      <text x="130" y="120" fill="#f2f2f2" fontSize="8" fontFamily="var(--font-mono)">P1 [92%]</text>
      <path d="M110 160 Q 120 150 141 146" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeDasharray="2 2" />
    </g>

    <g>
      <rect x="235" y="110" width="22" height="42" stroke="#f2f2f2" strokeWidth="1.5" rx="1" fill="rgba(255,255,255,0.08)" />
      <text x="235" y="105" fill="#f2f2f2" fontSize="8" fontFamily="var(--font-mono)">P2</text>
      <path d="M265 95 Q 250 100 246 131" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeDasharray="2 2" />
    </g>

    {/* Ball tracking */}
    <circle cx="195" cy="155" r="4.5" fill="#f2f2f2" />
    <circle cx="195" cy="155" r="8" stroke="rgba(255,255,255,0.6)" strokeWidth="1" strokeDasharray="2 2" />
    <text x="180" y="175" fill="#9a9a9f" fontSize="8" fontFamily="var(--font-mono)">BALL_TRACK</text>

    {/* Labels */}
    <line x1="300" y1="40" x2="380" y2="40" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
    <text x="20" y="32" fill="#9a9a9f" fontSize="9" fontFamily="var(--font-mono)">YOLOv8 + MOBILENETV3 RE-ID // 2D HOMOGRAPHY</text>
    <text x="290" y="240" fill="#9a9a9f" fontSize="9" fontFamily="var(--font-mono)">84.4% mAP@50 (VAL)</text>
  </svg>
);

export const OmniMathDiagram = () => (
  <svg viewBox="0 0 420 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="project-diagram-svg" aria-label="OmniMath-Local Two-Route Architecture Diagram">
    <rect width="420" height="260" rx="6" fill="#111113" stroke="rgba(255,255,255,0.12)" />

    <text x="20" y="30" fill="#9a9a9f" fontSize="9" fontFamily="var(--font-mono)">POST /inference/reason // TWO SEPARATE ROUTES</text>

    {/* Route 1: Math (No LLM) */}
    <text x="24" y="64" fill="#9a9a9f" fontSize="8" fontFamily="var(--font-mono)">MATH ROUTE (llm_used: false)</text>

    <rect x="24" y="74" width="110" height="50" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
    <text x="79" y="96" fill="#f2f2f2" fontSize="9" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">math_input</text>
    <text x="79" y="110" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">Whitelist Guard</text>

    <line x1="134" y1="99" x2="176" y2="99" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" strokeDasharray="3 2" />
    <polygon points="176,99 170,96 170,102" fill="rgba(255,255,255,0.6)" />

    <rect x="176" y="74" width="218" height="50" rx="3" fill="rgba(255,255,255,0.05)" stroke="#f2f2f2" strokeWidth="1.2" />
    <text x="285" y="96" fill="#f2f2f2" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">SymPy Solver</text>
    <text x="285" y="110" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">Derivatives &amp; 1-Var Polynomials</text>

    {/* Divider */}
    <line x1="24" y1="142" x2="394" y2="142" stroke="rgba(255,255,255,0.12)" strokeDasharray="2 4" />

    {/* Route 2: Code */}
    <text x="24" y="164" fill="#9a9a9f" fontSize="8" fontFamily="var(--font-mono)">CODE ROUTE (RAG + CHECKS)</text>

    <rect x="24" y="174" width="100" height="50" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
    <text x="74" y="196" fill="#f2f2f2" fontSize="9" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">ChromaDB</text>
    <text x="74" y="210" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">MiniLM Retrieval</text>

    <line x1="124" y1="199" x2="152" y2="199" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" strokeDasharray="3 2" />
    <polygon points="152,199 146,196 146,202" fill="rgba(255,255,255,0.6)" />

    <rect x="152" y="174" width="110" height="50" rx="3" fill="rgba(255,255,255,0.05)" stroke="#f2f2f2" strokeWidth="1.2" />
    <text x="207" y="196" fill="#f2f2f2" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">DeepSeek-R1</text>
    <text x="207" y="210" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">1.5B via Ollama</text>

    <line x1="262" y1="199" x2="290" y2="199" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" strokeDasharray="3 2" />
    <polygon points="290,199 284,196 284,202" fill="rgba(255,255,255,0.6)" />

    <rect x="290" y="174" width="104" height="50" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
    <text x="342" y="196" fill="#f2f2f2" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">AST / Ruff</text>
    <text x="342" y="210" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">+ Tree-Sitter JS</text>

    <text x="24" y="246" fill="#9a9a9f" fontSize="8" fontFamily="var(--font-mono)">NO ACCURACY OR LATENCY BENCHMARKS PUBLISHED YET</text>
  </svg>
);

export const AuraHudDiagram = () => (
  <svg viewBox="0 0 420 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="project-diagram-svg" aria-label="AURA HUD Loopback Architecture Diagram">
    <rect width="420" height="260" rx="6" fill="#111113" stroke="rgba(255,255,255,0.12)" />

    {/* Left Outer Box: Rust Tauri Shell */}
    <rect x="26" y="70" width="150" height="120" rx="4" fill="rgba(255,255,255,0.03)" stroke="#f2f2f2" strokeWidth="1.5" />
    <text x="101" y="98" fill="#f2f2f2" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">Tauri v2 (Rust)</text>
    <text x="101" y="116" fill="#9a9a9f" fontSize="8" fontFamily="var(--font-mono)" textAnchor="middle">Ctrl+Shift+A &amp; Tray</text>
    <text x="101" y="131" fill="#9a9a9f" fontSize="8" fontFamily="var(--font-mono)" textAnchor="middle">Supervisor + Job Object</text>
    <rect x="44" y="148" width="114" height="26" rx="2" fill="rgba(255,255,255,0.06)" />
    <text x="101" y="164" fill="#f2f2f2" fontSize="8" fontFamily="var(--font-mono)" textAnchor="middle">React Dynamic Island</text>

    {/* Communication Link */}
    <line x1="176" y1="130" x2="244" y2="130" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeDasharray="3 3" />
    <text x="210" y="116" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">127.0.0.1</text>
    <text x="210" y="126" fill="#9a9a9f" fontSize="7" fontFamily="var(--font-mono)" textAnchor="middle">Bearer Token</text>

    {/* Right Outer Box: Sidecar & Inference */}
    <rect x="244" y="60" width="150" height="140" rx="4" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
    <text x="319" y="84" fill="#f2f2f2" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">FastAPI Sidecar</text>
    
    <rect x="259" y="96" width="120" height="26" rx="2" fill="rgba(255,255,255,0.06)" />
    <text x="319" y="112" fill="#f2f2f2" fontSize="8" fontFamily="var(--font-mono)" textAnchor="middle">Ollama (llama3.2:1b)</text>

    <rect x="259" y="129" width="120" height="26" rx="2" fill="rgba(255,255,255,0.06)" />
    <text x="319" y="145" fill="#f2f2f2" fontSize="8" fontFamily="var(--font-mono)" textAnchor="middle">SQLite WAL Clipboard</text>

    <rect x="259" y="162" width="120" height="26" rx="2" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.16)" strokeDasharray="2 2" />
    <text x="319" y="178" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">psutil Stats / STT Backend</text>

    {/* Meta Text */}
    <text x="20" y="32" fill="#9a9a9f" fontSize="9" fontFamily="var(--font-mono)">LOOPBACK ARCHITECTURE // WINDOWS DESKTOP HUD</text>
    <text x="20" y="240" fill="#9a9a9f" fontSize="8.5" fontFamily="var(--font-mono)">CI CONFIGURED // NO INSTALLER OR BENCHMARKS YET</text>
  </svg>
);

export const PokeArchitectDiagram = () => (
  <svg viewBox="0 0 420 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="project-diagram-svg" aria-label="PokéArchitect Deployment and API Architecture Diagram">
    <rect width="420" height="260" rx="6" fill="#111113" stroke="rgba(255,255,255,0.12)" />
    <text x="20" y="30" fill="#9a9a9f" fontSize="9" fontFamily="var(--font-mono)">VERCEL SPA + RENDER API // 38 OPENAPI ENDPOINTS</text>

    <rect x="24" y="84" width="106" height="86" rx="4" fill="rgba(255,255,255,0.04)" stroke="#f2f2f2" strokeWidth="1.2" />
    <text x="77" y="114" fill="#f2f2f2" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">React + TS</text>
    <text x="77" y="130" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">Vite SPA (Vercel)</text>
    <text x="77" y="146" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">TanStack Query</text>

    <line x1="130" y1="127" x2="158" y2="127" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" strokeDasharray="3 2" />
    <polygon points="158,127 152,124 152,130" fill="rgba(255,255,255,0.65)" />

    <rect x="158" y="70" width="122" height="114" rx="4" fill="rgba(255,255,255,0.05)" stroke="#f2f2f2" strokeWidth="1.2" />
    <text x="219" y="100" fill="#f2f2f2" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">FastAPI API</text>
    <text x="219" y="116" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">Render Free Tier</text>
    <text x="219" y="136" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">ETag HTTP Cache</text>
    <text x="219" y="152" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">Google OAuth + RLS</text>
    <text x="219" y="168" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">38 REST Endpoints</text>

    <line x1="280" y1="127" x2="308" y2="127" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" strokeDasharray="3 2" />
    <polygon points="308,127 302,124 302,130" fill="rgba(255,255,255,0.65)" />

    <rect x="308" y="84" width="88" height="86" rx="4" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
    <text x="352" y="114" fill="#f2f2f2" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">PostgreSQL</text>
    <text x="352" y="130" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">SQLAlchemy</text>
    <text x="352" y="146" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">6 Migrations</text>

    <text x="20" y="240" fill="#9a9a9f" fontSize="8" fontFamily="var(--font-mono)">SQLITE LOCAL DEV // KEEP-ALIVE PING EVERY 14 MIN</text>
  </svg>
);

export const FootballAnalyticsDiagram = () => (
  <svg viewBox="0 0 420 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="project-diagram-svg" aria-label="Football Any-latics Prototype Dashboard Diagram">
    <rect width="420" height="260" rx="6" fill="#111113" stroke="rgba(255,255,255,0.12)" />
    <text x="20" y="30" fill="#9a9a9f" fontSize="9" fontFamily="var(--font-mono)">PROTOTYPE DASHBOARD // DATA FLOW</text>

    <rect x="24" y="68" width="114" height="54" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
    <text x="81" y="92" fill="#f2f2f2" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">API-Football</text>
    <text x="81" y="106" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">Teams &amp; Fixtures</text>

    <rect x="24" y="138" width="114" height="54" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
    <text x="81" y="162" fill="#f2f2f2" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">FBRef Scraper</text>
    <text x="81" y="176" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">Player Stats Only</text>

    <line x1="138" y1="95" x2="174" y2="122" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" strokeDasharray="3 2" />
    <line x1="138" y1="165" x2="174" y2="138" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" strokeDasharray="3 2" />

    <rect x="174" y="92" width="100" height="76" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
    <text x="224" y="122" fill="#f2f2f2" fontSize="9" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">SQLite Cache</text>
    <text x="224" y="138" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">+ Pydantic</text>
    <text x="224" y="152" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">Validation</text>

    <line x1="274" y1="130" x2="302" y2="130" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" strokeDasharray="3 2" />
    <polygon points="302,130 296,127 296,133" fill="rgba(255,255,255,0.6)" />

    <rect x="302" y="84" width="94" height="92" rx="3" fill="rgba(255,255,255,0.05)" stroke="#f2f2f2" strokeWidth="1.2" />
    <text x="349" y="114" fill="#f2f2f2" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">Streamlit</text>
    <text x="349" y="130" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">Plotly Radar</text>
    <text x="349" y="144" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">Goals vs xG</text>
    <text x="349" y="158" fill="#9a9a9f" fontSize="7" fontFamily="var(--font-mono)" textAnchor="middle">(0.5 fallback)</text>

    <text x="20" y="240" fill="#9a9a9f" fontSize="8" fontFamily="var(--font-mono)">NO TRAINED MODEL IN REPO // DUMMY FEATURES ONLY</text>
  </svg>
);

export const BciPipelineDiagram = () => (
  <svg viewBox="0 0 420 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="project-diagram-svg" aria-label="NeuroRehab-BCI EEG Pipeline Diagram">
    <rect width="420" height="260" rx="6" fill="#111113" stroke="rgba(255,255,255,0.12)" />
    <text x="20" y="30" fill="#9a9a9f" fontSize="9" fontFamily="var(--font-mono)">BCI IV-2A PROTOTYPE // 4-CLASS MOTOR IMAGERY</text>

    <rect x="22" y="92" width="84" height="74" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
    <text x="64" y="122" fill="#f2f2f2" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">MOABB / LSL</text>
    <text x="64" y="138" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">22ch x 1001</text>

    <line x1="106" y1="129" x2="128" y2="129" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" strokeDasharray="3 2" />
    <polygon points="128,129 122,126 122,132" fill="rgba(255,255,255,0.6)" />

    <rect x="128" y="92" width="84" height="74" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
    <text x="170" y="122" fill="#f2f2f2" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">8-30 Hz FIR</text>
    <text x="170" y="138" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">+ ICA (20)</text>

    <line x1="212" y1="129" x2="234" y2="129" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" strokeDasharray="3 2" />
    <polygon points="234,129 228,126 228,132" fill="rgba(255,255,255,0.6)" />

    <rect x="234" y="92" width="82" height="74" rx="3" fill="rgba(255,255,255,0.05)" stroke="#f2f2f2" strokeWidth="1.2" />
    <text x="275" y="122" fill="#f2f2f2" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" textAnchor="middle">EEGNet</text>
    <text x="275" y="138" fill="#9a9a9f" fontSize="7.5" fontFamily="var(--font-mono)" textAnchor="middle">PyTorch CNN</text>

    <line x1="316" y1="129" x2="338" y2="129" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" strokeDasharray="3 2" />
    <polygon points="338,129 332,126 332,132" fill="rgba(255,255,255,0.6)" />

    <rect x="338" y="92" width="60" height="74" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
    <text x="368" y="122" fill="#f2f2f2" fontSize="8" fontFamily="var(--font-mono)" fontWeight="600" textAnchor="middle">FastAPI</text>
    <text x="368" y="138" fill="#9a9a9f" fontSize="7" fontFamily="var(--font-mono)" textAnchor="middle">/predict</text>

    <text x="20" y="240" fill="#9a9a9f" fontSize="8" fontFamily="var(--font-mono)">SUBJECT 1 ONLY // ~56% REPORTED</text>
  </svg>
);
