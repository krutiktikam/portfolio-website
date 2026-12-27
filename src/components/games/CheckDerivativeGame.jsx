import React, { useState, useEffect, useCallback } from 'react';

// 5 hand-checked derivative questions (illustrative only — not running SymPy live).
const QUESTIONS = [
  {
    expr: 'f(x) = x³ + 2x',
    options: ['3x² + 2', 'x² + 2', '3x³ + 2', '3x + 2'],
    answerIndex: 0,
    check: 'Power rule: d/dx(x³) = 3x² and d/dx(2x) = 2 → 3x² + 2 (verified).'
  },
  {
    expr: 'f(x) = sin(x) + x²',
    options: ['−cos(x) + 2x', 'cos(x) + 2x', 'cos(x) + x', '−sin(x) + 2x'],
    answerIndex: 1,
    check: 'd/dx(sin(x)) = cos(x) and d/dx(x²) = 2x → cos(x) + 2x (verified).'
  },
  {
    expr: 'f(x) = 5x⁴ − 3x² + 7',
    options: ['20x³ − 6x + 7', '5x³ − 3x', '20x³ − 6x', '20x⁴ − 6x'],
    answerIndex: 2,
    check: 'd/dx(5x⁴) = 20x³, d/dx(−3x²) = −6x, constant 7 → 0 (verified).'
  },
  {
    expr: 'f(x) = eˣ + ln(x)   (x > 0)',
    options: ['xeˣ⁻¹ + 1/x', 'eˣ + ln(x)', 'eˣ − 1/x²', 'eˣ + 1/x'],
    answerIndex: 3,
    check: 'd/dx(eˣ) = eˣ and d/dx(ln(x)) = 1/x for x > 0 → eˣ + 1/x (verified).'
  },
  {
    expr: 'f(x) = (2x + 1)²',
    options: ['4x + 2', '8x + 4', '2(2x + 1)²', '4x + 1'],
    answerIndex: 1,
    check: 'Chain rule: 2(2x + 1) · 2 = 4(2x + 1) = 8x + 4 (verified).'
  }
];

export default function CheckDerivativeGame({ onWin, onClose }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const current = QUESTIONS[index];
  const answered = selected !== null;
  const isCorrect = selected === current.answerIndex;

  const choose = useCallback(
    (optIdx) => {
      if (done || selected !== null) return;
      setSelected(optIdx);
      if (optIdx === QUESTIONS[index].answerIndex) {
        setScore((s) => s + 1);
      }
    },
    [done, selected, index]
  );

  const advance = useCallback(() => {
    if (index + 1 < QUESTIONS.length) {
      setIndex((i) => i + 1);
      setSelected(null);
    } else {
      setDone(true);
      if (score >= 4) {
        onWin?.();
      }
    }
  }, [index, score, onWin]);

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  };

  // Keyboard shortcuts 1-4 to pick an answer, Enter for next
  useEffect(() => {
    if (done) return;
    const onKey = (e) => {
      if (selected === null) {
        const n = parseInt(e.key, 10);
        if (n >= 1 && n <= 4) {
          e.preventDefault();
          choose(n - 1);
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        advance();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [done, selected, choose, advance]);

  return (
    <div className="game-panel" role="region" aria-label="Check the derivative mini game">
      <div className="game-panel-header">
        <div>
          <span className="game-illustration-badge">
            Illustration only — 5 hand-checked questions, not live SymPy
          </span>
          <h4 className="game-panel-title">Check the derivative</h4>
        </div>
        <div className="game-score-row">
          <span className="game-score-pill">
            {done ? `Final: ${score}/${QUESTIONS.length}` : `Q ${index + 1}/${QUESTIONS.length} · Score ${score}`}
          </span>
          {onClose && (
            <button
              type="button"
              className="game-close-btn"
              onClick={onClose}
              aria-label="Close Check the derivative demo"
            >
              Close
            </button>
          )}
        </div>
      </div>

      {done ? (
        <div className="game-result-summary">
          <p className="game-prompt">
            You verified <strong>{score} / {QUESTIONS.length}</strong> derivatives.
          </p>
          <div className="game-explain-box">
            <strong className="game-explain-title">Why symbolic verification matters</strong>
            <p className="game-explain-text">
              Instead of trusting a language model&apos;s arithmetic, a symbolic engine (like SymPy)
              computes the exact difference <code>d/dx(f) − candidate</code> and checks whether it
              simplifies to 0 — returning <code>verified</code> or <code>refuted</code> deterministically.
            </p>
          </div>
          <div className="game-actions-row">
            <button type="button" className="btn-hero-primary" onClick={restart}>
              Play again
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="deriv-prompt-card">
            <span className="deriv-label">FIND f&apos;(x)</span>
            <p className="deriv-expr">{current.expr}</p>
            <p className="deriv-hint">Tap a candidate or press keys 1–4.</p>
          </div>

          <div className="deriv-options-grid" role="group" aria-label="Derivative options">
            {current.options.map((opt, idx) => {
              let stateClass = '';
              if (answered) {
                if (idx === current.answerIndex) stateClass = 'is-correct';
                else if (idx === selected) stateClass = 'is-wrong';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={answered}
                  className={`game-choice-btn deriv-option ${stateClass}`}
                  onClick={() => choose(idx)}
                >
                  <span className="deriv-key">{idx + 1}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="game-explain-box" role="status" aria-live="polite">
              <strong className="game-explain-title">
                {isCorrect ? 'VERIFIED' : 'REFUTED'}
              </strong>
              <p className="game-explain-text">{current.check}</p>
            </div>
          )}

          {answered && (
            <div className="game-actions-row">
              <button type="button" className="btn-hero-primary" onClick={advance}>
                {index + 1 < QUESTIONS.length ? 'Next question' : 'See summary'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
