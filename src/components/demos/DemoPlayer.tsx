import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink, FileText, Pencil, Video } from 'lucide-react';
import type { Project } from '../../types/content';
import { resolveDemoMedia } from '../../utils/youtube';

interface DemoPlayerProps {
  projects: Project[];
  isEditMode?: boolean;
  onEditProject?: (project: Project) => void;
}

export const DemoPlayer: React.FC<DemoPlayerProps> = ({
  projects,
  isEditMode = false,
  onEditProject
}) => {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Demo | Muhammad Afzal Iqbal`;
    }
    return () => {
      document.title = 'Muhammad Afzal Iqbal — Full-Stack Engineer · AI · Web3';
    };
  }, [project]);

  if (!project) {
    return (
      <section style={{ maxWidth: '960px', margin: '0 auto', padding: '72px 24px', position: 'relative', zIndex: 1 }}>
        <Link
          to="/demos"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            color: 'var(--text-2)',
            textDecoration: 'none',
            fontSize: '13px',
            marginBottom: '24px'
          }}
        >
          <ArrowLeft size={14} />
          <span>Back to Demos</span>
        </Link>
        <h1 className="display" style={{ fontSize: '28px', color: 'var(--text-1)', margin: '0 0 8px 0' }}>
          Demo not found
        </h1>
        <p style={{ color: 'var(--text-2)', fontSize: '15px' }}>
          The requested project demo could not be found.
        </p>
      </section>
    );
  }

  const media = resolveDemoMedia(project.demo?.youtubeId || '');
  const hasVideo = media.kind !== 'none';
  const githubHref = project.links?.github || project.githubUrl;
  const caseStudyHref = project.links?.caseStudy;

  return (
    <section
      style={{
        maxWidth: '980px',
        margin: '0 auto',
        padding: '40px 24px 88px 24px',
        position: 'relative',
        zIndex: 1
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          marginBottom: '20px'
        }}
      >
        <Link
          to="/demos"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            color: 'var(--text-2)',
            textDecoration: 'none',
            fontSize: '13px',
            fontWeight: 500
          }}
        >
          <ArrowLeft size={14} />
          <span>Back to Demos</span>
        </Link>

        {isEditMode && onEditProject && (
          <button
            onClick={() => onEditProject(project)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '6px',
              backgroundColor: 'var(--accent)',
              border: 'none',
              color: '#FFFFFF',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            <Pencil size={12} />
            <span>Edit Project &amp; Video</span>
          </button>
        )}
      </div>

      {/* 16:9 Instant Unstoppable Loop Player */}
      <div
        style={{
          width: '100%',
          aspectRatio: '16 / 9',
          borderRadius: '12px',
          overflow: 'hidden',
          border: '1px solid var(--border)',
          backgroundColor: 'var(--bg-surface)',
          marginBottom: '28px'
        }}
      >
        {hasVideo ? (
          media.kind === 'video' ? (
            <video
              src={media.getEmbedUrl({ autoplay: true, mute: true, loop: true, controls: true })}
              autoPlay
              muted
              loop
              controls
              playsInline
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block'
              }}
            />
          ) : (
            <iframe
              src={media.getEmbedUrl({ autoplay: true, mute: true, loop: true, controls: true })}
              title={project.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
                display: 'block'
              }}
            />
          )
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
              textAlign: 'center',
              gap: '12px'
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: 'var(--accent-dim)',
                color: 'var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Video size={22} />
            </div>
            <div>
              <p style={{ margin: '0 0 6px 0', fontSize: '16px', fontWeight: 600, color: 'var(--text-1)' }}>
                Demo Video Coming Soon
              </p>
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-2)', maxWidth: '460px' }}>
                No walkthrough video has been linked for this project yet. Add a YouTube, Drive, Loom, or MP4 link in <code style={{ color: 'var(--accent)' }}>/admin</code>.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Title & Subtitle */}
      <div style={{ marginBottom: '24px' }}>
        <h1
          className="display"
          style={{
            margin: '0 0 6px 0',
            fontSize: 'clamp(22px, 3vw, 30px)',
            fontWeight: 700,
            color: 'var(--text-1)',
            letterSpacing: '-0.02em'
          }}
        >
          {project.title}
        </h1>
        <p style={{ margin: 0, fontSize: '15px', color: 'var(--text-2)' }}>
          {project.subtitle}
        </p>
      </div>

      {/* Tools Used (Recruiter-Friendly) */}
      <div style={{ marginBottom: '24px' }}>
        <h2
          style={{
            fontSize: '12px',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: 'var(--text-3)',
            margin: '0 0 10px 0'
          }}
        >
          Tools &amp; Stack Used
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: '12px',
                padding: '5px 10px',
                borderRadius: '6px',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border)',
                color: 'var(--text-1)',
                fontFamily: 'Fira Code, monospace'
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Links Beneath Video */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
          marginBottom: '28px',
          paddingBottom: '24px',
          borderBottom: '1px solid var(--border)'
        }}
      >
        {githubHref && (
          <a
            href={githubHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '9px 14px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border)',
              color: 'var(--text-1)',
              fontSize: '13px',
              fontWeight: 500,
              textDecoration: 'none'
            }}
          >
            <Github size={15} />
            <span>GitHub Repository</span>
          </a>
        )}
        <Link
          to={`/demos/${project.id}/live`}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            padding: '9px 14px',
            borderRadius: '8px',
            backgroundColor: 'var(--accent)',
            color: '#FFFFFF',
            fontSize: '13px',
            fontWeight: 600,
            textDecoration: 'none'
          }}
        >
          <ExternalLink size={15} />
          <span>Live Demo Preview</span>
        </Link>
        {caseStudyHref && (
          <a
            href={caseStudyHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '9px 14px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border)',
              color: 'var(--text-1)',
              fontSize: '13px',
              fontWeight: 500,
              textDecoration: 'none'
            }}
          >
            <FileText size={15} />
            <span>Case Study</span>
          </a>
        )}
      </div>

      {/* Description & Chapters */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '28px'
        }}
      >
        <div>
          <h2
            style={{
              fontSize: '13px',
              fontWeight: 600,
              color: 'var(--text-1)',
              margin: '0 0 10px 0'
            }}
          >
            Walkthrough Overview
          </h2>
          <p style={{ margin: 0, fontSize: '14.5px', lineHeight: 1.7, color: 'var(--text-2)' }}>
            {project.demo?.description || project.summary}
          </p>
        </div>

        {project.demo?.highlights && project.demo.highlights.length > 0 && (
          <div>
            <h2
              style={{
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--text-1)',
                margin: '0 0 10px 0'
              }}
            >
              Chapters
            </h2>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}
            >
              {project.demo.highlights.map((item, idx) => (
                <li
                  key={idx}
                  style={{
                    fontSize: '13.5px',
                    color: 'var(--text-2)',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    fontFamily: 'Fira Code, monospace'
                  }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};
