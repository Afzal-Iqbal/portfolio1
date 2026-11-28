import React from 'react';
import { Link } from 'react-router-dom';
import { Github, ArrowUpRight, Play, Pencil, ExternalLink } from 'lucide-react';
import type { Project } from '../../types/content';
import { resolveDemoMedia } from '../../utils/youtube';

interface ProjectCardProps {
  project: Project;
  onSelectProject: (project: Project) => void;
  isEditMode?: boolean;
  onEditProject?: (project: Project) => void;
}

const DOMAIN_META: Record<Project['domain'], { label: string; accent: string }> = {
  web3: { label: 'Web3', accent: '#6366F1' },
  ai: { label: 'AI / LLM', accent: '#6366F1' },
  convergence: { label: 'Web3 × AI', accent: '#6366F1' },
  fullstack: { label: 'Full-Stack', accent: '#6366F1' }
};

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelectProject,
  isEditMode = false,
  onEditProject
}) => {
  const domain = DOMAIN_META[project.domain] || DOMAIN_META.fullstack;
  const githubHref = project.links?.github || project.githubUrl;
  const hasDemoVideo = resolveDemoMedia(project.demo?.youtubeId || '').kind !== 'none';

  return (
    <article
      className="project-card-visual"
      style={{
        cursor: 'pointer',
        borderTop: `2px solid ${domain.accent}`,
        position: 'relative',
        height: '100%'
      }}
      onClick={() => onSelectProject(project)}
    >
      {isEditMode && onEditProject && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onEditProject(project);
          }}
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            zIndex: 10,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '5px 10px',
            borderRadius: '6px',
            backgroundColor: 'var(--accent)',
            border: 'none',
            color: '#FFFFFF',
            fontSize: '11px',
            fontWeight: 600,
            cursor: 'pointer'
          }}
          title="Edit Project Card"
        >
          <Pencil size={12} />
          <span>Edit</span>
        </button>
      )}

      {/* Minimalist Card Body */}
      <div
        style={{
          padding: '22px',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          justifyContent: 'space-between',
          gap: '16px'
        }}
      >
        <div>
          {/* Top Metadata Row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              marginBottom: '12px'
            }}
          >
            <span
              style={{
                fontSize: '11px',
                fontWeight: 600,
                padding: '3px 8px',
                borderRadius: 'var(--radius-pill)',
                backgroundColor: 'var(--accent-dim)',
                color: 'var(--accent)',
                letterSpacing: '0.02em'
              }}
            >
              {domain.label}
            </span>

            {hasDemoVideo && !isEditMode && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '11px',
                  fontWeight: 600,
                  padding: '3px 8px',
                  borderRadius: '9999px',
                  backgroundColor: 'rgba(16, 185, 129, 0.12)',
                  color: '#10B981'
                }}
              >
                <Play size={10} fill="#10B981" />
                <span>Demo Ready</span>
              </span>
            )}
          </div>

          <h3
            className="display"
            style={{
              margin: '0 0 8px 0',
              fontSize: '18px',
              fontWeight: 700,
              color: 'var(--text-1)',
              lineHeight: 1.3,
              letterSpacing: '-0.01em'
            }}
          >
            {project.title}
          </h3>

          <p
            style={{
              margin: 0,
              fontSize: '16px',
              lineHeight: 1.55,
              color: 'var(--text-2)',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}
          >
            {project.summary}
          </p>
        </div>

        {/* Compact Tech Tags (Max 3) */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: '11px',
                padding: '3px 8px',
                borderRadius: 'var(--radius-pill)',
                backgroundColor: 'var(--cyber-inner-box)',
                border: '1px solid var(--border)',
                color: 'var(--text-2)',
                fontFamily: 'Fira Code, monospace'
              }}
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span
              style={{
                fontSize: '11px',
                padding: '3px 6px',
                color: 'var(--text-3)',
                fontFamily: 'Fira Code, monospace'
              }}
            >
              +{project.tags.length - 3}
            </span>
          )}
        </div>

        {/* Footer Actions (Highlighted Demo CTA) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            paddingTop: '14px',
            borderTop: '1px solid var(--border)'
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Link
              to={`/demos/${project.id}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 12px',
                borderRadius: '7px',
                backgroundColor: 'var(--accent)',
                color: '#FFFFFF',
                fontSize: '12px',
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'opacity 0.15s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.9'; }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
              title="Watch Video Demo"
            >
              <Play size={12} fill="#FFFFFF" />
              <span>Demo</span>
            </Link>

            <Link
              to={`/demos/${project.id}/live`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '6px 10px',
                borderRadius: '7px',
                backgroundColor: 'transparent',
                border: '1px solid var(--border)',
                color: 'var(--text-2)',
                fontSize: '12px',
                fontWeight: 500,
                textDecoration: 'none'
              }}
              title="Live Demo Preview"
            >
              <ExternalLink size={12} />
              <span>Live</span>
            </Link>

            {githubHref && (
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '6px 10px',
                  borderRadius: '7px',
                  backgroundColor: 'transparent',
                  border: '1px solid var(--border)',
                  color: 'var(--text-2)',
                  fontSize: '12px',
                  fontWeight: 500,
                  textDecoration: 'none'
                }}
                title="View Source on GitHub"
              >
                <Github size={12} />
                <span>Code</span>
              </a>
            )}
          </div>

          <button
            onClick={() => onSelectProject(project)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3px',
              padding: '6px 4px',
              backgroundColor: 'transparent',
              border: 'none',
              color: 'var(--text-2)',
              fontSize: '12px',
              fontWeight: 500,
              cursor: 'pointer'
            }}
            title="View Architecture Details"
          >
            <span>Details</span>
            <ArrowUpRight size={13} />
          </button>
        </div>
      </div>
    </article>
  );
};
