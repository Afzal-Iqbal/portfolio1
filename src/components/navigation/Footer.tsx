import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { getProfile } from '../../lib/content';

export const Footer: React.FC = () => {
  const profile = getProfile();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border)',
        backgroundColor: 'var(--bg)',
        padding: '32px 24px',
        position: 'relative',
        zIndex: 1
      }}
    >
      <div
        style={{
          maxWidth: '1120px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-1)' }}>
            {profile.name}
          </span>
          <span style={{ fontSize: '13px', color: 'var(--text-3)' }}>
            &copy; {new Date().getFullYear()} · NED University of Engineering &amp; Technology
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            style={{ color: 'var(--text-2)', textDecoration: 'none' }}
            title="GitHub"
          >
            <Github size={17} />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            style={{ color: 'var(--text-2)', textDecoration: 'none' }}
            title="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
          <a
            href={`mailto:${profile.socials.email}`}
            style={{ color: 'var(--text-2)', textDecoration: 'none' }}
            title="Email"
          >
            <Mail size={17} />
          </a>

          <button
            onClick={scrollToTop}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              color: 'var(--text-2)',
              fontSize: '12px',
              fontWeight: 500,
              padding: '6px 10px',
              cursor: 'pointer'
            }}
          >
            <ArrowUp size={13} />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
