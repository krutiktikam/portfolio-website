import React, { useState, useEffect } from 'react';

const SECTION_TIPS = {
  hero: 'Tip: Switch AI / Backend and Data Analyst in the top bar.',
  projects: 'Tip: Open any project page for verified code vs README notes.',
  playground: 'Tip: Both mini-demos are illustrations, not live ML models.',
  about: 'Tip: Available full-time from Jan 2027, Mumbai or remote in India.',
  process: 'Tip: SymPy, AST, Tree-Sitter and Ruff check outputs deterministically.',
  'more-projects': 'Tip: PokéArchitect has 38 REST endpoints in openapi.json.',
  skills: 'Tip: Skill groups switch when you toggle #ai and #data.',
  experience: 'Tip: Two Hudl India steps: trainee (Aug-Sep), contract (Sep-Oct).',
  contact: 'Tip: Resume PDFs match whichever view you have open.',
  'project-page': 'Tip: Check limitations and next steps for what is still WIP.'
};

const CYCLE_STATES = ['wave', 'point', 'celebrate', 'idle'];

/**
 * Original 16x16 pixel-art robot mascot "Bit".
 * Inline SVG, monochrome palette with #00f5a0 eyes.
 * States: idle (blink), wave, point, celebrate.
 */
function BitSprite({ state }) {
  const wave = state === 'wave';
  const point = state === 'point';
  const celebrate = state === 'celebrate';

  return (
    <svg
      viewBox="0 0 16 16"
      width="40"
      height="40"
      shapeRendering="crispEdges"
      className={`bit-svg bit-state-${state}`}
      aria-hidden="true"
    >
      {/* Celebrate sparkles */}
      {celebrate && (
        <g className="bit-sparkles">
          <rect x="1" y="1" width="1" height="1" fill="#00f5a0" />
          <rect x="14" y="1" width="1" height="1" fill="#00f5a0" />
          <rect x="2" y="3" width="1" height="1" fill="#f2f2f2" />
          <rect x="13" y="3" width="1" height="1" fill="#f2f2f2" />
        </g>
      )}

      {/* Antenna */}
      <rect x="7" y="1" width="2" height="1" fill="#00f5a0" />
      <rect x="7" y="2" width="2" height="1" fill="#9a9a9f" />

      {/* Head outer */}
      <rect x="4" y="3" width="8" height="1" fill="#f2f2f2" />
      <rect x="3" y="4" width="1" height="4" fill="#f2f2f2" />
      <rect x="12" y="4" width="1" height="4" fill="#f2f2f2" />
      <rect x="4" y="8" width="8" height="1" fill="#f2f2f2" />

      {/* Visor interior */}
      <rect x="4" y="4" width="8" height="4" fill="#111113" />

      {/* Eyes (#00f5a0) */}
      <g className="bit-eyes">
        <rect x="5" y="5" width="2" height="2" fill="#00f5a0" />
        <rect x="9" y="5" width="2" height="2" fill="#00f5a0" />
      </g>

      {/* Neck */}
      <rect x="6" y="9" width="4" height="1" fill="#9a9a9f" />

      {/* Torso */}
      <rect x="4" y="10" width="8" height="4" fill="#f2f2f2" />
      <rect x="5" y="11" width="6" height="2" fill="#161619" />
      {/* Chest LED */}
      <rect x="7" y="11" width="2" height="1" fill={celebrate ? '#00f5a0' : '#9a9a9f'} />

      {/* Left arm */}
      {celebrate ? (
        <g>
          <rect x="2" y="8" width="1" height="3" fill="#f2f2f2" />
          <rect x="3" y="10" width="1" height="1" fill="#9a9a9f" />
        </g>
      ) : (
        <rect x="2" y="10" width="2" height="3" fill="#9a9a9f" />
      )}

      {/* Right arm */}
      {wave ? (
        <g className="bit-arm-wave">
          <rect x="12" y="10" width="1" height="1" fill="#9a9a9f" />
          <rect x="13" y="7" width="1" height="3" fill="#f2f2f2" />
        </g>
      ) : point ? (
        <g>
          <rect x="12" y="10" width="3" height="1" fill="#f2f2f2" />
          <rect x="15" y="10" width="1" height="1" fill="#00f5a0" />
        </g>
      ) : celebrate ? (
        <g>
          <rect x="13" y="8" width="1" height="3" fill="#f2f2f2" />
          <rect x="12" y="10" width="1" height="1" fill="#9a9a9f" />
        </g>
      ) : (
        <rect x="12" y="10" width="2" height="3" fill="#9a9a9f" />
      )}

      {/* Feet */}
      <rect x="5" y="14" width="2" height="2" fill="#9a9a9f" />
      <rect x="9" y="14" width="2" height="2" fill="#9a9a9f" />
    </svg>
  );
}

export const BitMascot = ({ activeSection = 'hero', celebrateTick = 0 }) => {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem('bit_dismissed') === '1';
    } catch {
      return false;
    }
  });
  const [openTip, setOpenTip] = useState(false);
  const [state, setState] = useState('idle');

  // Celebrate briefly when triggered by mini-game wins
  useEffect(() => {
    if (celebrateTick === 0) return;
    setState('celebrate');
    if (!dismissed) setOpenTip(true);
    const timer = setTimeout(() => setState('idle'), 2600);
    return () => clearTimeout(timer);
  }, [celebrateTick, dismissed]);

  // Brief point gesture when user switches to a project page
  useEffect(() => {
    if (activeSection === 'project-page') {
      setState('point');
      const timer = setTimeout(() => setState('idle'), 1600);
      return () => clearTimeout(timer);
    }
  }, [activeSection]);

  const tip =
    state === 'celebrate'
      ? 'Nice work! Illustration completed.'
      : SECTION_TIPS[activeSection] || SECTION_TIPS.hero;

  const handleDismiss = () => {
    setDismissed(true);
    setOpenTip(false);
    try {
      sessionStorage.setItem('bit_dismissed', '1');
    } catch {
      // ignore storage errors
    }
  };

  const handleRestore = () => {
    setDismissed(false);
    setState('wave');
    setOpenTip(true);
    try {
      sessionStorage.removeItem('bit_dismissed');
    } catch {
      // ignore storage errors
    }
    setTimeout(() => setState('idle'), 1500);
  };

  const handleBitClick = () => {
    const nextIdx = (CYCLE_STATES.indexOf(state) + 1) % CYCLE_STATES.length;
    setState(CYCLE_STATES[nextIdx]);
    setOpenTip((prev) => !prev || state === 'idle');
  };

  if (dismissed) {
    return (
      <div className="bit-dock bit-dock-minimized">
        <button
          type="button"
          className="bit-restore-btn"
          onClick={handleRestore}
          aria-label="Show Bit assistant mascot"
        >
          BIT +
        </button>
      </div>
    );
  }

  return (
    <aside className="bit-dock" aria-label="Bit mascot tips">
      {openTip && (
        <div className="bit-bubble" role="status" aria-live="polite">
          <p className="bit-bubble-text">{tip}</p>
          <button
            type="button"
            className="bit-bubble-close"
            onClick={() => setOpenTip(false)}
            aria-label="Hide Bit tip"
          >
            ✕
          </button>
        </div>
      )}

      <div className="bit-controls">
        <button
          type="button"
          className="bit-dismiss-btn"
          onClick={handleDismiss}
          aria-label="Dismiss Bit mascot"
          title="Dismiss Bit"
        >
          ×
        </button>
        <button
          type="button"
          className="bit-avatar-btn"
          onClick={handleBitClick}
          aria-expanded={openTip}
          aria-label={`Bit mascot (${state}). Click for section tip`}
          title="Click Bit for a tip"
        >
          <BitSprite state={state} />
        </button>
      </div>
    </aside>
  );
};

export default BitMascot;
