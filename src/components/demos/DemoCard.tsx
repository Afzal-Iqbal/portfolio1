import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Github, ExternalLink, Pencil } from 'lucide-react';
import type { Project } from '../../types/content';
import { extractYouTubeId, getYouTubeThumbnail } from '../../utils/youtube';

interface DemoCardProps {
  project: Project;
  isEditMode?: boolean;
  onEditProject?: (project: Project) => void;
}

export const DemoCard: React.FC<DemoCardProps> = ({
  project,
  isEditMode = false,
  onEditProject
}) => {
  const youtubeId = extractYouTubeId(project.demo?.youtubeId || '');
  const ytThumb = youtubeId ? getYouTubeThumbnail(youtubeId) : null;
  const thumbnail = ytThumb || project.demo?.thumbnailUrl || project.image;
  const duration = project.demo?.durationLabel || '1:30';
  const githubHref = project.links?.github || project.githubUrl;
  const liveHref = project.links?.live || project.liveUrl;

  return (
    <article
      className="minimal-card"
      style={{
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        height: '100%'
      }}
    >
      {isEditMode && onEditProject && (
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onEditProject(project);
          }}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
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
        >
          <Pencil size={12} />
          <span>Edit</span>
        </button>
      )}

      {/* Thumbnail Preview with Play Overlay */}
      <Link
        to={`/demos/${project.id}`}
        style={{
          position: 'relative',
          display: 'block',
          width: '100%',
          aspectRatio: '16 / 9',
          backgroundColor: 'var(--bg-surface)',
          overflow: 'hidden',
          textDecoration: 'none'
        }}
      >
        <img
          src={thumbnail}
          alt={project.title}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            opacity: 0.85
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.65) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <span
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: 'rgba(10, 10, 10, 0.8)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF'
            }}
          >
            <Play size={18} fill="#FFFFFF" style={{ marginLeft: '2px' }} />
          </span>
        </div>

        {/* Duration Pill */}
        <span
          style={{
            position: 'absolute',
            bottom: '10px',
            right: '10px',
            padding: '3px 8px',
            borderRadius: '4px',
            backgroundColor: 'rgba(10, 10, 10, 0.85)',
            color: '#F1F5F9',
            fontSize: '11px',
            fontFamily: 'Fira Code, monospace',
            fontWeight: 500
          }}
        >
          {duration}
        </span>

        {/* Video Status Indicator */}
        {!youtubeId && (
          <span
            style={{
              position: 'absolute',
              bottom: '10px',
              left: '10px',
              padding: '3px 8px',
              borderRadius: '4px',
              backgroundColor: 'rgba(10, 10, 10, 0.8)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: '#94A3B8',
              fontSize: '10px',
              fontWeight: 500
            }}
          >
            Video Pending
          </span>
        )}
      </Link>

      {/* Card Content */}
      <div
        style={{
          padding: '18px',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          justifyContent: 'space-between',
          gap: '14px'
        }}
      >
        <div>
          <h3
            className="display"
            style={{
              margin: '0 0 6px 0',
              fontSize: '16px',
              fontWeight: 600,
              color: 'var(--text-1)',
              lineHeight: 1.35
            }}
          >
            {project.title}
          </h3>
          <p
            style={{
              margin: 0,
              fontSize: '13px',
              lineHeight: 1.55,
              color: 'var(--text-2)',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}
          >
            {project.demo?.description || project.summary}
          </p>
        </div>

        {/* Tech Stack Tags (immediately visible for recruiters) */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
          {project.tags.slice(0, 5).map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: '11px',
                padding: '2px 7px',
                borderRadius: '4px',
                backgroundColor: 'var(--cyber-inner-box)',
                border: '1px solid var(--border)',
                color: 'var(--text-2)',
                fontFamily: 'Fira Code, monospace'
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links Beneath */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '12px',
            borderTop: '1px solid var(--border)'
          }}
        >
          <Link
            to={`/demos/${project.id}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '6px',
              backgroundColor: 'var(--accent)',
              color: '#FFFFFF',
              fontSize: '12px',
              fontWeight: 600,
              textDecoration: 'none'
            }}
          >
            <Play size={12} />
            <span>Watch Demo</span>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {liveHref && (
              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '12px',
                  color: 'var(--text-2)',
                  textDecoration: 'none'
                }}
              >
                <ExternalLink size={13} />
                <span>Live</span>
              </a>
            )}
            {githubHref && (
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '12px',
                  color: 'var(--text-2)',
                  textDecoration: 'none'
                }}
              >
                <Github size={13} />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
