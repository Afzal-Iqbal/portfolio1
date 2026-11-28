import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { Project } from '../../types/content';
import { DemoFilterBar, type DemoFilterType } from './DemoFilterBar';
import { DemoCard } from './DemoCard';

interface DemosPageProps {
  projects: Project[];
  isEditMode?: boolean;
  onEditProject?: (project: Project) => void;
}

export const DemosPage: React.FC<DemosPageProps> = ({
  projects,
  isEditMode = false,
  onEditProject
}) => {
  const [filter, setFilter] = useState<DemoFilterType>('all');

  useEffect(() => {
    document.title = 'Project Demos — Muhammad Afzal Iqbal';
    return () => {
      document.title = 'Muhammad Afzal Iqbal — Full-Stack Engineer · AI · Web3';
    };
  }, []);

  const filteredProjects = projects.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'ai') return p.domain === 'ai' || p.domain === 'convergence';
    if (filter === 'web3') return p.domain === 'web3' || p.domain === 'convergence';
    if (filter === 'fullstack') return p.domain === 'fullstack';
    return true;
  });

  const counts: Record<DemoFilterType, number> = {
    all: projects.length,
    ai: projects.filter((p) => p.domain === 'ai' || p.domain === 'convergence').length,
    web3: projects.filter((p) => p.domain === 'web3' || p.domain === 'convergence').length,
    fullstack: projects.filter((p) => p.domain === 'fullstack').length
  };

  return (
    <section
      style={{
        maxWidth: '1120px',
        margin: '0 auto',
        padding: '48px 24px 88px 24px',
        position: 'relative',
        zIndex: 1
      }}
    >
      <Link
        to="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          color: 'var(--text-2)',
          textDecoration: 'none',
          fontSize: '13px',
          fontWeight: 500,
          marginBottom: '20px'
        }}
      >
        <ArrowLeft size={14} />
        <span>Back to Portfolio</span>
      </Link>

      <div style={{ marginBottom: '28px' }}>
        <h1
          className="display"
          style={{
            margin: '0 0 8px 0',
            fontSize: 'clamp(28px, 4vw, 38px)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'var(--text-1)'
          }}
        >
          Project Demo Portal
        </h1>
        <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, color: 'var(--text-2)', maxWidth: '620px' }}>
          1–2 minute architecture and product walkthroughs. Each demo includes the full tech stack,
          source repository, and live links for quick evaluation.
        </p>
      </div>

      <DemoFilterBar activeFilter={filter} onChange={setFilter} counts={counts} />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 330px), 1fr))',
          gap: '20px'
        }}
      >
        {filteredProjects.map((project) => (
          <DemoCard
            key={project.id}
            project={project}
            isEditMode={isEditMode}
            onEditProject={onEditProject}
          />
        ))}
      </div>
    </section>
  );
};
