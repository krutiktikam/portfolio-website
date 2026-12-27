import React, { useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const ProjectDetailModal = ({ project, onClose, triggerRef }) => {
  const modalRef = useRef(null);
  const wasOpenRef = useRef(false);

  // Move focus into modal on open; restore ONLY when transitioning open -> closed
  useEffect(() => {
    const isOpen = Boolean(project);
    if (isOpen && !wasOpenRef.current) {
      wasOpenRef.current = true;
      modalRef.current?.focus();
    } else if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef?.current?.focus();
    }
  }, [project, triggerRef]);

  // Body scroll lock while open
  useEffect(() => {
    if (!project) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [project]);

  // Escape key & focus trap while open
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) {
          e.preventDefault();
          modalRef.current.focus();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (e.shiftKey) {
          if (active === first || active === modalRef.current || !modalRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (active === last || !modalRef.current.contains(active)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="project-modal-container"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
        tabIndex={-1}
        ref={modalRef}
      >
        <div className="project-modal-header">
          <div>
            <span className="spec-tag">SPECIFICATION &amp; LIMITATIONS</span>
            <h3 id="modal-project-title" className="modal-title">{project.title}</h3>
            <p className="modal-tagline">{project.tagline}</p>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close project details"
          >
            ✕
          </button>
        </div>

        <div className="project-modal-body">
          <div className="modal-section">
            <h4 className="modal-section-title">Overview</h4>
            <p className="modal-desc">{project.description}</p>
          </div>

          {project.specs && (
            <div className="modal-section">
              <h4 className="modal-section-title">Technical Specifications</h4>
              <dl className="modal-specs-list">
                <div className="modal-spec-row">
                  <dt>Stack</dt>
                  <dd>{project.specs.stack}</dd>
                </div>
                <div className="modal-spec-row">
                  <dt>Focus</dt>
                  <dd>{project.specs.focus}</dd>
                </div>
                <div className="modal-spec-row">
                  <dt>Result</dt>
                  <dd>{project.specs.result}</dd>
                </div>
                <div className="modal-spec-row">
                  <dt>Status</dt>
                  <dd>{project.specs.status}</dd>
                </div>
              </dl>
            </div>
          )}

          {project.limitations && (
            <div className="modal-limitations-box">
              <span className="limitations-badge">Limitations and next steps</span>
              <p className="limitations-content">{project.limitations}</p>
            </div>
          )}
        </div>

        <div className="project-modal-footer">
          {project.gitUrl ? (
            <a
              href={project.gitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-btn-primary"
            >
              View Repository ↗
            </a>
          ) : project.gitUnavailableNote ? (
            <span className="repo-unavailable-label">{project.gitUnavailableNote}</span>
          ) : null}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-btn-secondary"
            >
              Live Demo ↗
            </a>
          )}
          <button
            type="button"
            className="modal-btn-text"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailModal;
