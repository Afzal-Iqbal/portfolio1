import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Play, Check } from 'lucide-react';
import type { Project } from '../../types/content';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const githubHref = project.links?.github || project.githubUrl;

  return createPortal(
    <AnimatePresence>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.55)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}
        onClick={onClose}
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          onClick={(e) => e.stopPropagation()}
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '720px',
            maxHeight: '88vh',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '16px',
            boxShadow: '0 24px 64px rgba(0, 0, 0, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
          }}
        >
          {/* Minimalist Editorial Header */}
          <div
            style={{
              padding: '22px 24px 18px 24px',
              borderBottom: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '16px'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontSize: '11px',
                    fontFamily: 'Fira Code, monospace',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    padding: '3px 9px',
                    borderRadius: '6px',
                    backgroundColor: 'var(--accent-dim)',
                    color: 'var(--accent)',
                    fontWeight: 600
                  }}
                >
                  {project.domain}
                </span>
                {project.architecture.contractOrModelType && (
                  <span style={{ fontSize: '12px', color: 'var(--text-3)', fontFamily: 'Fira Code, monospace' }}>
                    {project.architecture.contractOrModelType}
                  </span>
                )}
              </div>

              <h2
                className="display"
                style={{
                  margin: 0,
                  fontSize: 'clamp(20px, 2.8vw, 24px)',
                  fontWeight: 700,
                  color: 'var(--text-1)',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.25
                }}
              >
                {project.title}
              </h2>
            </div>

            <button
              onClick={onClose}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border)',
                color: 'var(--text-2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0
              }}
              aria-label="Close modal"
            >
              <X size={16} />
            </button>
          </div>

          {/* Scrollable Body */}
          <div
            style={{
              padding: '22px 24px',
              overflowY: 'auto',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}
          >
            <p style={{ margin: 0, fontSize: '16px', lineHeight: 1.6, color: 'var(--text-2)' }}>
              {project.summary}
            </p>

            {/* Clean Neutral Metrics */}
            {project.metrics && project.metrics.length > 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
                {project.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '12px 14px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--bg-surface)',
                      border: '1px solid var(--border)'
                    }}
                  >
                    <div className="display" style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-1)' }}>
                      {m.value}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-3)', marginTop: '2px' }}>
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Problem & Solution (Clean Neutral Cards) */}
            {(project.architecture.problem || project.architecture.solution) && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
                {project.architecture.problem && (
                  <div
                    style={{
                      padding: '16px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--bg-surface)',
                      border: '1px solid var(--border)'
                    }}
                  >
                    <div
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: 'var(--text-3)',
                        marginBottom: '6px'
                      }}
                    >
                      Problem
                    </div>
                    <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.6, color: 'var(--text-2)' }}>
                      {project.architecture.problem}
                    </p>
                  </div>
                )}

                {project.architecture.solution && (
                  <div
                    style={{
                      padding: '16px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--bg-surface)',
                      border: '1px solid var(--border)'
                    }}
                  >
                    <div
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: 'var(--accent)',
                        marginBottom: '6px'
                      }}
                    >
                      Architecture
                    </div>
                    <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.6, color: 'var(--text-2)' }}>
                      {project.architecture.solution}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Key Innovations */}
            {project.architecture.keyInnovations && project.architecture.keyInnovations.length > 0 && (
              <div>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: 'var(--text-3)',
                    marginBottom: '10px'
                  }}
                >
                  Key Highlights
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {project.architecture.keyInnovations.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <Check size={15} color="var(--accent)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span style={{ fontSize: '14px', lineHeight: 1.55, color: 'var(--text-2)' }}>
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack */}
            {project.tags.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: '12px',
                      padding: '4px 9px',
                      borderRadius: '6px',
                      backgroundColor: 'var(--bg-surface)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-2)',
                      fontFamily: 'Fira Code, monospace'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Clean Footer */}
          <div
            style={{
              padding: '14px 24px',
              borderTop: '1px solid var(--border)',
              backgroundColor: 'var(--bg-surface)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px'
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
              <Link
                to={`/demos/${project.id}`}
                onClick={onClose}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--accent)',
                  color: '#FFFFFF',
                  fontSize: '13px',
                  fontWeight: 600,
                  textDecoration: 'none'
                }}
              >
                <Play size={13} fill="#FFFFFF" />
                <span>Watch Demo</span>
              </Link>

              <Link
                to={`/demos/${project.id}/live`}
                onClick={onClose}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-1)',
                  fontSize: '13px',
                  fontWeight: 500,
                  textDecoration: 'none'
                }}
              >
                <ExternalLink size={13} />
                <span>Live Preview</span>
              </Link>

              {githubHref && (
                <a
                  href={githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-1)',
                    fontSize: '13px',
                    fontWeight: 500,
                    textDecoration: 'none'
                  }}
                >
                  <Github size={13} />
                  <span>Code</span>
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              style={{
                padding: '8px 14px',
                borderRadius: '8px',
                backgroundColor: 'transparent',
                border: '1px solid var(--border)',
                color: 'var(--text-2)',
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer'
              }}
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
};
