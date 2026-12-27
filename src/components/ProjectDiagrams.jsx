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
