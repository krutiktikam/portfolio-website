import React, { useState, useEffect, useRef, useCallback } from 'react';

const W = 400;
const H = 220;
const DURATION_MS = 5200;

// Deterministic base positions for 6 dots (3 Team A, 3 Team B) that cross paths mid-round
function buildSeedPlayers(roundSeed) {
  const s = roundSeed;
  return [
    { id: 0, team: 'A', ax: 75, ay: 60, ampX: 115, ampY: 65, fx: 1.0, fy: 1.5, ph: s * 0.7 },
    { id: 1, team: 'A', ax: 130, ay: 115, ampX: 110, ampY: 70, fx: 1.2, fy: 1.0, ph: 1.2 + s * 0.9 },
    { id: 2, team: 'A', ax: 80, ay: 165, ampX: 120, ampY: 65, fx: 0.9, fy: 1.4, ph: 2.3 + s * 0.6 },
    { id: 3, team: 'B', ax: 325, ay: 60, ampX: 115, ampY: 65, fx: 1.1, fy: 1.3, ph: 3.1 + s * 0.8 },
    { id: 4, team: 'B', ax: 270, ay: 115, ampX: 110, ampY: 70, fx: 1.0, fy: 1.6, ph: 4.0 + s * 0.5 },
    { id: 5, team: 'B', ax: 320, ay: 165, ampX: 120, ampY: 60, fx: 1.3, fy: 0.9, ph: 5.0 + s * 0.4 }
  ];
}

function positionAt(player, progress) {
  const t = progress * Math.PI * 2;
  // Blend toward center near mid-round so paths cross closely (illustrating occlusion / ID ambiguity)
  const mix = Math.sin(progress * Math.PI);
  const targetX = W / 2 + Math.sin(t * player.fx + player.ph) * player.ampX;
  const targetY = H / 2 + Math.cos(t * player.fy + player.ph) * player.ampY;
  const x = player.ax + (targetX - player.ax) * mix;
  const y = player.ay + (targetY - player.ay) * mix;
  return {
    x: Math.max(24, Math.min(W - 24, x)),
    y: Math.max(24, Math.min(H - 24, y))
  };
}

export default function KeepTheIdGame({ onWin, onClose }) {
  const [round, setRound] = useState(1);
  const [targetId, setTargetId] = useState(() => 0);
  const [phase, setPhase] = useState('ready'); // ready | running | pick | result
  const [progress, setProgress] = useState(0);
  const [pickedId, setPickedId] = useState(null);
  const [wins, setWins] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const rafRef = useRef(null);
  const pickContainerRef = useRef(null);

  const players = buildSeedPlayers(round);
  const positions = players.map((p) => ({ ...p, ...positionAt(p, progress) }));

  const stopAnim = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => () => stopAnim(), [stopAnim]);

  const startRound = () => {
    stopAnim();
    setPickedId(null);
    setProgress(0);
    setPhase('running');

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReduced ? 2800 : DURATION_MS;
    const start = performance.now();

    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      // Use gentle stepped progression when reduced motion is preferred
      const displayP = prefersReduced ? Math.round(p * 12) / 12 : p;
      setProgress(displayP);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setProgress(1);
        setPhase('pick');
      }
    };
    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    if (phase === 'pick') {
      pickContainerRef.current?.querySelector('button')?.focus();
    }
  }, [phase]);

  const handlePick = useCallback(
    (id) => {
      if (phase !== 'pick') return;
      setPickedId(id);
      setAttempts((a) => a + 1);
      if (id === targetId) {
        setWins((w) => w + 1);
        onWin?.();
      }
      setPhase('result');
    },
    [phase, targetId, onWin]
  );

  // Keyboard shortcuts 1-6 during pick phase
  useEffect(() => {
    if (phase !== 'pick') return;
    const onKey = (e) => {
      const idx = parseInt(e.key, 10);
      if (idx >= 1 && idx <= 6) {
        e.preventDefault();
        handlePick(idx - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, handlePick]);

  const nextRound = () => {
    const nextR = round + 1;
    setRound(nextR);
    setTargetId(nextR % 6);
    setProgress(0);
    setPickedId(null);
    setPhase('ready');
  };

  const correct = pickedId === targetId;

  return (
    <div className="game-panel" role="region" aria-label="Keep the ID mini game">
      <div className="game-panel-header">
        <div>
          <span className="game-illustration-badge">
            Illustration only — not the real tracking model
          </span>
          <h4 className="game-panel-title">Keep the ID</h4>
        </div>
        <div className="game-score-row">
          <span className="game-score-pill">Score: {wins}/{attempts}</span>
          {onClose && (
            <button
              type="button"
              className="game-close-btn"
              onClick={onClose}
              aria-label="Close Keep the ID demo"
            >
              Close
            </button>
          )}
        </div>
      </div>

      <p className="game-prompt">
        {phase === 'ready' && 'Track the player highlighted with the green ring as the dots cross on the pitch.'}
        {phase === 'running' && 'Keep your eyes on the target dot...'}
        {phase === 'pick' && 'Which dot was the target? Tap a dot or press keys 1–6.'}
        {phase === 'result' && (correct
          ? `Kept the ID! Dot #${targetId + 1} was the target.`
          : `ID swap! You picked #${pickedId + 1}, but the target was #${targetId + 1}.`)}
      </p>

      <div className="pitch-stage">
        <svg viewBox={`0 0 ${W} ${H}`} className="pitch-svg" aria-hidden="true">
          <rect x="4" y="4" width={W - 8} height={H - 8} rx="4" fill="#0d0d0f" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <line x1={W / 2} y1="4" x2={W / 2} y2={H - 4} stroke="rgba(255,255,255,0.14)" strokeDasharray="3 3" />
          <circle cx={W / 2} cy={H / 2} r="32" fill="none" stroke="rgba(255,255,255,0.14)" />
          <rect x="4" y="64" width="44" height="92" fill="none" stroke="rgba(255,255,255,0.14)" />
          <rect x={W - 48} y="64" width="44" height="92" fill="none" stroke="rgba(255,255,255,0.14)" />

          {positions.map((p) => {
            const isTarget = p.id === targetId;
            const showRing = (phase === 'ready' || phase === 'result') && isTarget;
            const isWrongPick = phase === 'result' && p.id === pickedId && !correct;
            return (
              <g key={p.id}>
                {showRing && (
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="16"
                    fill="rgba(0, 245, 160, 0.14)"
                    stroke="#00f5a0"
                    strokeWidth="2"
                  />
                )}
                {isWrongPick && (
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="16"
                    fill="none"
                    stroke="#9a9a9f"
                    strokeWidth="2"
                    strokeDasharray="3 2"
                  />
                )}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="9"
                  fill={phase === 'running' ? '#d4d4d8' : p.team === 'A' ? '#f2f2f2' : '#55555b'}
                  stroke="#0a0a0b"
                  strokeWidth="1.5"
                />
                {(phase === 'pick' || phase === 'result') && (
                  <text
                    x={p.x}
                    y={p.y + 3.5}
                    textAnchor="middle"
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                    fontWeight="700"
                    fill={p.team === 'A' ? '#0a0a0b' : '#f2f2f2'}
                  >
                    {p.id + 1}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {phase === 'pick' && (
        <div className="game-pick-grid" ref={pickContainerRef} role="group" aria-label="Select dot number">
          {positions.map((p) => (
            <button
              key={p.id}
              type="button"
              className="game-choice-btn"
              onClick={() => handlePick(p.id)}
            >
              Dot #{p.id + 1}
            </button>
          ))}
        </div>
      )}

      {phase === 'result' && (
        <div className="game-explain-box">
          <strong className="game-explain-title">Why re-identification matters</strong>
          <p className="game-explain-text">
            When players cross, simple position overlap (IoU) can swap their IDs. Re-identification
            compares appearance features (such as MobileNetV3 embeddings) alongside motion and
            camera-motion compensation to keep track of who is who.
          </p>
        </div>
      )}

      <div className="game-actions-row">
        {phase === 'ready' && (
          <button type="button" className="btn-hero-primary" onClick={startRound}>
            Start round
          </button>
        )}
        {phase === 'result' && (
          <button type="button" className="btn-hero-primary" onClick={nextRound}>
            Next round
          </button>
        )}
      </div>
    </div>
  );
}
