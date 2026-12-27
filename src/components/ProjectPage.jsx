import React from 'react';
import { projectPages, projectPageOrder } from '../data/projectPages.js';
import {
  SportsAnalyserDiagram,
  OmniMathDiagram,
  AuraHudDiagram,
  PokeArchitectDiagram,
  FootballAnalyticsDiagram,
  BciPipelineDiagram
} from './ProjectDiagrams.jsx';
import SectionLabel from './SectionLabel.jsx';

function renderDiagram(id) {
  switch (id) {
    case 'sports-analyser':
      return <SportsAnalyserDiagram />;
    case 'omnimath-local':
      return <OmniMathDiagram />;
    case 'aura-hud':
      return <AuraHudDiagram />;
    case 'poke-architect':
      return <PokeArchitectDiagram />;
    case 'football-anylatics':
      return <FootballAnalyticsDiagram />;
    case 'bci-neurorehab':
      return <BciPipelineDiagram />;
    default:
      return null;
  }
}

export const ProjectPage = ({ slug, backHash = '#ai', onBack }) => {
  const project = projectPages[slug];

  if (!project) {
    return (
      <section className="project-page-section">
        <a href={backHash} className="project-back-link" onClick={onBack}>
          ← Back to portfolio
        </a>
        <div className="glow-card project-not-found">
          <SectionLabel label="404" />
          <h1 className="hero-pixel-headline">PROJECT NOT FOUND</h1>
          <p className="hero-subline">
            No project page exists for <code>{slug}</code>.
          </p>
          <a href={backHash} className="btn-hero-primary" onClick={onBack}>
            Return home
          </a>
        </div>
      </section>
    );
  }

  const orderIdx = projectPageOrder.indexOf(slug);
  const prevSlug = orderIdx > 0 ? projectPageOrder[orderIdx - 1] : null;
  const nextSlug = orderIdx >= 0 && orderIdx < projectPageOrder.length - 1 ? projectPageOrder[orderIdx + 1] : null;

  return (
    <article className="project-page-section">
      <a href={backHash} className="project-back-link" onClick={onBack}>
        ← Back to portfolio
      </a>

      {/* Header */}
      <header className="project-page-header reveal">
        <SectionLabel label={project.badge} />
        <h1 className="hero-pixel-headline">{project.title.toUpperCase()}</h1>
        <p className="hero-subline">{project.tagline}</p>

        <div className="project-page-actions">
          {project.gitUrl ? (
            <a
              href={project.gitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero-primary"
            >
              View repository ↗
            </a>
          ) : project.gitUnavailableNote ? (
            <span className="repo-unavailable-label">{project.gitUnavailableNote}</span>
          ) : null}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero-secondary"
            >
              Live demo ↗
            </a>
          )}
          <span className="project-status-pill">{project.status}</span>
        </div>
      </header>

      <hr className="dotted-divider" />

      {/* Problem & Architecture */}
      <section className="project-page-grid reveal">
        <div className="glow-card project-block">
          <div className="project-block-head">
            <h2 className="project-block-title">Problem</h2>
          </div>
          <p className="project-block-text">{project.problem.text}</p>
        </div>

        <div className="glow-card project-block project-diagram-card">
          <div className="project-block-head">
            <h2 className="project-block-title">Architecture</h2>
          </div>
          <div className="project-page-diagram-wrap">
            {renderDiagram(project.diagramId)}
          </div>
        </div>
      </section>

      {/* Stack */}
      <section className="project-page-section-block reveal">
        <h2 className="pixel-section-title">STACK</h2>
        <div className="glow-card project-block">
          <ul className="project-evidence-list">
            {project.stack.map((entry, idx) => (
              <li key={idx} className="project-evidence-item">
                <span className="project-evidence-text">{entry.item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Verified Features */}
      <section className="project-page-section-block reveal">
        <h2 className="pixel-section-title">VERIFIED FEATURES</h2>
        <div className="glow-card project-block">
          <ul className="project-evidence-list">
            {project.features.map((feat, idx) => (
              <li key={idx} className="project-evidence-item">
                <span className="project-evidence-text">{feat.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Limitations & Next Steps */}
      <section className="project-page-grid reveal">
        <div className="glow-card project-block project-limits-card">
          <h2 className="project-block-title">Limitations</h2>
          <ul className="project-plain-list">
            {project.limitations.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="glow-card project-block">
          <h2 className="project-block-title">Next steps</h2>
          <ul className="project-plain-list">
            {project.nextSteps.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Prev / Next Project Navigation */}
      <nav className="project-pager" aria-label="Project pagination">
        {prevSlug ? (
          <a href={`#/projects/${prevSlug}`} className="project-pager-link">
            ← {projectPages[prevSlug].title}
          </a>
        ) : (
          <span />
        )}
        {nextSlug ? (
          <a href={`#/projects/${nextSlug}`} className="project-pager-link">
            {projectPages[nextSlug].title} →
          </a>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
};

export default ProjectPage;
