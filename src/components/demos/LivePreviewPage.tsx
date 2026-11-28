import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, Globe } from 'lucide-react';
import type { Project } from '../../types/content';
import { resolveDemoMedia } from '../../utils/youtube';

interface LivePreviewPageProps {
  projects: Project[];
}

export const LivePreviewPage: React.FC<LivePreviewPageProps> = ({ projects }) => {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Live Preview | Muhammad Afzal Iqbal`;
    }
    return () => {
      document.title = 'Muhammad Afzal Iqbal — Full-Stack Engineer · AI · Web3';
    };
  }, [project]);

  if (!project) {
    return (
      <section style={{ maxWidth: '720px', margin: '64px auto', padding: '0 24px', textAlign: 'center' }}>
        <h1 className="display" style={{ fontSize: '26px', color: 'var(--text-1)', margin: '0 0 10px 0' }}>
          Project not found
        </h1>
        <Link to="/demos" style={{ color: 'var(--accent)', fontSize: '14px', textDecoration: 'none' }}>
          &larr; Back to Demos
        </Link>
      </section>
    );
  }

  const liveHref = project.links?.live || project.liveUrl;
  const githubHref = project.links?.github || project.githubUrl;
  const resolvedLiveMedia = liveHref ? resolveDemoMedia(liveHref) : null;
  const iframeSrc =
    resolvedLiveMedia && (resolvedLiveMedia.kind === 'youtube' || resolvedLiveMedia.kind === 'iframe')
      ? resolvedLiveMedia.getEmbedUrl({ autoplay: true, mute: true, loop: true, controls: true })
      : liveHref || '';

  return (
    <section style={{ maxWidth: '1080px', margin: '0 auto', padding: '32px 24px 80px 24px', position: 'relative', zIndex: 1 }}>
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          marginBottom: '20px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <Link
            to={`/demos/${project.id}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: 'var(--text-2)',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: 500
            }}
          >
            <ArrowLeft size={15} />
            <span>Back to Demo</span>
          </Link>
          <span style={{ color: 'var(--border-hover)' }}>|</span>
          <h1 className="display" style={{ margin: 0, fontSize: '18px', fontWeight: 700, color: 'var(--text-1)' }}>
            {project.title}
          </h1>
        </div>

        {liveHref && (
          <a
            href={liveHref}
            target="_blank"
            rel="noopener noreferrer"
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
            <ExternalLink size={14} />
            <span>Open Deployed Site</span>
          </a>
        )}
      </div>

      {liveHref ? (
        <div
          style={{
            borderRadius: '14px',
            overflow: 'hidden',
            border: '1px solid var(--border)',
            backgroundColor: 'var(--bg-card)'
          }}
        >
          <iframe
            src={iframeSrc}
            title={`${project.title} Live Preview`}
            style={{
              width: '100%',
              height: '72vh',
              minHeight: '460px',
              border: 'none',
              display: 'block'
            }}
          />
          <div
            style={{
              padding: '10px 16px',
              borderTop: '1px solid var(--border)',
              backgroundColor: 'var(--bg-surface)',
              fontSize: '12px',
              color: 'var(--text-2)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '8px'
            }}
          >
            <span>Previewing {liveHref}</span>
            <span>If the site blocks embedded frames, use &ldquo;Open Deployed Site&rdquo; above.</span>
          </div>
        </div>
      ) : (
        <div
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '16px',
            padding: '56px 24px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '14px'
          }}
        >
          <div
            style={{
              width: '54px',
              height: '54px',
              borderRadius: '14px',
              backgroundColor: 'var(--accent-dim)',
              color: 'var(--accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Globe size={26} />
          </div>
          <h2 className="display" style={{ margin: 0, fontSize: '22px', fontWeight: 700, color: 'var(--text-1)' }}>
            Sorry, this live demo is not reachable right now
          </h2>
          <p style={{ margin: 0, fontSize: '16px', color: 'var(--text-2)', maxWidth: '460px', lineHeight: 1.6 }}>
            The deployed preview for <strong>{project.title}</strong> is not available yet — it will be up soon. You can still watch the video walkthrough or explore the source code.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '8px' }}>
            <Link
              to={`/demos/${project.id}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '9px 16px',
                borderRadius: '8px',
                backgroundColor: 'var(--accent)',
                color: '#FFFFFF',
                fontSize: '14px',
                fontWeight: 600,
                textDecoration: 'none'
              }}
            >
              <span>Watch Video Demo</span>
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
                  padding: '9px 16px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-1)',
                  fontSize: '14px',
                  fontWeight: 500,
                  textDecoration: 'none'
                }}
              >
                <Github size={15} />
                <span>View on GitHub</span>
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
