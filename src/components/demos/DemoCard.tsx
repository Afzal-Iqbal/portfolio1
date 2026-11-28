import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Github, ExternalLink, Pencil } from 'lucide-react';
import type { Project } from '../../types/content';
import { resolveDemoMedia } from '../../utils/youtube';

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
  const [isHovered, setIsHovered] = useState(false);

  const media = resolveDemoMedia(project.demo?.youtubeId || '');
  const hasVideo = media.kind !== 'none';
  const thumbnail = media.thumbnailUrl || project.demo?.thumbnailUrl || project.image;
  const duration = project.demo?.durationLabel || '1:30';
  const githubHref = project.links?.github || project.githubUrl;

  return (
    <article
      className="minimal-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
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

      {/* Thumbnail Preview with Hover-to-Play */}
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
        {isHovered && hasVideo ? (
          media.kind === 'video' ? (
            <video
              src={media.getEmbedUrl({ autoplay: true, mute: true, loop: true, controls: false })}
              autoPlay
              muted
              loop
              playsInline
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                pointerEvents: 'none'
              }}
            />
          ) : (
            <iframe
              src={media.getEmbedUrl({ autoplay: true, mute: true, loop: true, controls: false })}
              title={`${project.title} preview`}
              allow="autoplay; encrypted-media"
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
                display: 'block',
                pointerEvents: 'none'
              }}
            />
          )
        ) : (
          <>
            <img
              src={thumbnail}
              alt={project.title}
              loading="lazy"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                opacity: 0.88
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
                  backgroundColor: 'rgba(10, 10, 10, 0.82)',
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
          </>
        )}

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
        {!hasVideo && (
          <span
            style={{
              position: 'absolute',
              bottom: '10px',
              left: '10px',
              padding: '3px 8px',
              borderRadius: '4px',
              backgroundColor: 'rgba(10, 10, 10, 0.8)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: '#CBD5E1',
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
              fontSize: '17px',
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
              fontSize: '15px',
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

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Tech Stack Tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {project.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: '11px',
                  padding: '3px 8px',
                  borderRadius: '4px',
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

          {/* Card Footer Actions */}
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
                borderRadius: '8px',
                backgroundColor: 'var(--accent)',
                fontSize: '13px',
                fontWeight: 600,
                color: '#FFFFFF',
                textDecoration: 'none'
              }}
            >
              <Play size={13} fill="#FFFFFF" />
              <span>Watch Demo</span>
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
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
                  title="GitHub Repository"
                >
                  <Github size={14} />
                  <span>Code</span>
                </a>
              )}
              <Link
                to={`/demos/${project.id}/live`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '12px',
                  color: 'var(--text-2)',
                  textDecoration: 'none'
                }}
                title="Live Demo Preview"
              >
                <ExternalLink size={14} />
                <span>Live</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
