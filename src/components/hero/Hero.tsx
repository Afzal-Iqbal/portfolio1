import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Play, Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { getProfile } from '../../lib/content';

interface HeroProps {
  onOpenRecruiterDrawer?: () => void;
  onOpenArchitectureModal?: () => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const profile = getProfile();
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        padding: '72px 24px 56px 24px',
        maxWidth: '1120px',
        margin: '0 auto',
        zIndex: 1
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap-reverse',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '40px'
        }}
      >
        {/* Left-aligned Editorial Text Block */}
        <div style={{ flex: '1 1 520px', maxWidth: '640px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '20px',
              fontSize: '13px',
              fontWeight: 500,
              color: 'var(--text-2)'
            }}
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: '#10B981',
                display: 'inline-block'
              }}
            />
            <span>Open to Work &amp; Engineering Contracts</span>
          </div>

          <h1
            className="display"
            style={{
              fontSize: 'clamp(34px, 5vw, 52px)',
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              margin: '0 0 14px 0',
              color: 'var(--text-1)'
            }}
          >
            <span
              style={{
                display: 'block',
                fontSize: 'clamp(22px, 3vw, 30px)',
                fontWeight: 600,
                color: 'var(--text-2)',
                letterSpacing: '-0.02em',
                marginBottom: '6px'
              }}
            >
              Hello______
            </span>
            I&apos;m Afzal Iqbal
          </h1>

          <p
            style={{
              fontSize: 'clamp(17px, 2.2vw, 20px)',
              fontWeight: 500,
              color: 'var(--accent)',
              margin: '0 0 18px 0',
              letterSpacing: '-0.01em'
            }}
          >
            Full-Stack Engineer · AI Systems · Web3
          </p>

          <p
            style={{
              fontSize: '16px',
              lineHeight: 1.65,
              color: 'var(--text-2)',
              margin: '0 0 32px 0',
              maxWidth: '560px'
            }}
          >
            I build systems that think — agentic LLM pipelines, audit-grade smart contracts,
            and production web applications. CS undergraduate at NED University (100% Merit Scholar).
          </p>

          {/* Clean CTA Row (Max 3 items) */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            <button
              onClick={() => scrollTo('projects')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '11px 20px',
                borderRadius: '8px',
                backgroundColor: 'var(--accent)',
                border: '1px solid transparent',
                color: '#FFFFFF',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'opacity 0.15s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '0.9';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '1';
              }}
            >
              <span>View Projects</span>
              <ArrowRight size={15} />
            </button>

            <Link
              to="/demos"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '11px 18px',
                borderRadius: '8px',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border)',
                color: 'var(--text-1)',
                fontSize: '14px',
                fontWeight: 500,
                textDecoration: 'none',
                transition: 'border-color 0.15s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-hover)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)';
              }}
            >
              <Play size={14} />
              <span>Watch Demos</span>
            </Link>

            <a
              href="/resume.pdf"
              download="Muhammad_Afzal_Iqbal_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '11px 16px',
                borderRadius: '8px',
                backgroundColor: 'transparent',
                border: '1px solid var(--border)',
                color: 'var(--text-2)',
                fontSize: '14px',
                fontWeight: 500,
                textDecoration: 'none',
                transition: 'color 0.15s ease, border-color 0.15s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text-1)';
                e.currentTarget.style.borderColor = 'var(--border-hover)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-2)';
                e.currentTarget.style.borderColor = 'var(--border)';
              }}
            >
              <Download size={14} />
              <span>Resume</span>
            </a>
          </div>

          {/* Important Quick Links (Visible at first glance) */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '16px',
              marginTop: '20px',
              paddingTop: '16px',
              borderTop: '1px solid var(--border)'
            }}
          >
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                fontWeight: 500,
                color: 'var(--text-1)',
                textDecoration: 'none',
                transition: 'color 0.15s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-1)'; }}
            >
              <Github size={15} />
              <span>GitHub</span>
              <ExternalLink size={11} style={{ opacity: 0.6 }} />
            </a>

            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                fontWeight: 500,
                color: 'var(--text-2)',
                textDecoration: 'none',
                transition: 'color 0.15s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-2)'; }}
            >
              <Linkedin size={15} />
              <span>LinkedIn</span>
              <ExternalLink size={11} style={{ opacity: 0.6 }} />
            </a>

            <a
              href={`mailto:${profile.socials.email}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                fontWeight: 500,
                color: 'var(--text-2)',
                textDecoration: 'none',
                transition: 'color 0.15s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-2)'; }}
            >
              <Mail size={15} />
              <span>{profile.socials.email}</span>
            </a>
          </div>
        </div>

        {/* 3D Developer Persona Illustration (transparent cutout) */}
        <div style={{ flex: '0 0 auto' }}>
          <img
            src="/developer-3d.png"
            alt="3D illustration of a Full-Stack, AI Systems, and Web3 developer working at a laptop"
            style={{
              width: 'clamp(260px, 32vw, 360px)',
              height: 'auto',
              display: 'block',
              filter: 'drop-shadow(0 18px 32px rgba(0, 0, 0, 0.18))'
            }}
          />
        </div>
      </div>
    </section>
  );
};
