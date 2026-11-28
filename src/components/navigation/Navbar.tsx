import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Download, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface NavbarProps {
  onOpenRecruiterDrawer?: () => void;
  onOpenArchitectureModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const { toggleTheme, isDark } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionNav = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 320);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isDemosActive = location.pathname.startsWith('/demos');

  return (
    <>
      {/* Mobile-Only Static Top Header (Scrolls away naturally) */}
      <div className="mobile-top-header show-on-mobile">
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '9px',
            textDecoration: 'none'
          }}
        >
          <span
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '9999px',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              color: 'var(--text-1)',
              fontSize: '11px',
              letterSpacing: '-0.02em'
            }}
          >
            AI
          </span>
          <span
            style={{
              fontSize: '14px',
              fontWeight: 600,
              color: 'var(--text-1)',
              letterSpacing: '-0.01em'
            }}
          >
            Afzal Iqbal
          </span>
        </Link>

        <button
          onClick={toggleTheme}
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '9999px',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border)',
            color: 'var(--text-1)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          title="Toggle theme"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun size={15} /> : <Moon size={15} />}
        </button>
      </div>

      {/* Desktop Top Floating Pill / Mobile Bottom 3-Tab Floating Pill */}
      <header className="navbar-minimal">
        <div className="navbar-minimal-inner">
          {/* Desktop Brand Monogram */}
          <Link
            to="/"
            className="hide-on-mobile"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '9px',
              textDecoration: 'none'
            }}
          >
            <span
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '9999px',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                color: 'var(--text-1)',
                fontSize: '11px',
                letterSpacing: '-0.02em'
              }}
            >
              AI
            </span>
            <span
              style={{
                fontSize: '13.5px',
                fontWeight: 600,
                color: 'var(--text-1)',
                letterSpacing: '-0.01em'
              }}
            >
              Afzal Iqbal
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            className="hide-on-mobile"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '22px'
            }}
          >
            <a
              href="#projects"
              onClick={(e) => handleSectionNav(e, 'projects')}
              style={{
                color: 'var(--text-2)',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: 500,
                transition: 'color 0.15s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-2)'; }}
            >
              Portfolio
            </a>

            <Link
              to="/demos"
              style={{
                color: isDemosActive ? 'var(--accent)' : 'var(--text-2)',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: isDemosActive ? 600 : 500,
                transition: 'color 0.15s ease'
              }}
              onMouseEnter={(e) => { if (!isDemosActive) e.currentTarget.style.color = 'var(--text-1)'; }}
              onMouseLeave={(e) => { if (!isDemosActive) e.currentTarget.style.color = 'var(--text-2)'; }}
            >
              Demos
            </Link>

            <a
              href="#skills"
              onClick={(e) => handleSectionNav(e, 'skills')}
              style={{
                color: 'var(--text-2)',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: 500,
                transition: 'color 0.15s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-2)'; }}
            >
              About
            </a>

            <a
              href="#contact"
              onClick={(e) => handleSectionNav(e, 'contact')}
              style={{
                color: 'var(--text-2)',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: 500,
                transition: 'color 0.15s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-2)'; }}
            >
              Contact
            </a>
          </nav>

          {/* Desktop Right Actions */}
          <div className="hide-on-mobile" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <a
              href="/resume.pdf"
              download="Muhammad_Afzal_Iqbal_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 12px',
                borderRadius: '9999px',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border)',
                color: 'var(--text-1)',
                fontWeight: 500,
                fontSize: '12px',
                textDecoration: 'none',
                transition: 'border-color 0.15s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--border-hover)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; }}
            >
              <Download size={12} />
              <span>Resume</span>
            </a>

            <button
              onClick={toggleTheme}
              style={{
                width: '30px',
                height: '30px',
                borderRadius: '9999px',
                backgroundColor: 'transparent',
                border: '1px solid var(--border)',
                color: 'var(--text-2)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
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
              title="Toggle theme"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>

          {/* Mobile 3-Tab Bottom Pill Navigation (Portfolio · About · Contact) */}
          <nav
            className="show-on-mobile"
            aria-label="Mobile Navigation"
            style={{
              width: '100%',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}
          >
            <a
              href="#projects"
              onClick={(e) => handleSectionNav(e, 'projects')}
              style={{
                color: 'var(--text-1)',
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: 600,
                padding: '8px 14px',
                borderRadius: '9999px'
              }}
            >
              Portfolio
            </a>
            <a
              href="#skills"
              onClick={(e) => handleSectionNav(e, 'skills')}
              style={{
                color: 'var(--text-1)',
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: 600,
                padding: '8px 14px',
                borderRadius: '9999px'
              }}
            >
              About
            </a>
            <a
              href="#contact"
              onClick={(e) => handleSectionNav(e, 'contact')}
              style={{
                backgroundColor: 'var(--accent)',
                color: '#FFFFFF',
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: 600,
                padding: '8px 16px',
                borderRadius: '9999px'
              }}
            >
              Contact
            </a>
          </nav>
        </div>
      </header>
    </>
  );
};
