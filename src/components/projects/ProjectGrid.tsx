import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Plus } from 'lucide-react';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailModal } from './ProjectDetailModal';
import type { Project } from '../../types/content';

type FilterType = 'all' | 'web3' | 'ai' | 'fullstack';

interface ProjectGridProps {
  projects: Project[];
  isEditMode?: boolean;
  onEditProject?: (project: Project) => void;
  onAddProject?: () => void;
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({
  projects,
  isEditMode = false,
  onEditProject,
  onAddProject
}) => {
  const [filter, setFilter] = useState<FilterType>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = projects.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'web3') return p.domain === 'web3' || p.domain === 'convergence';
    if (filter === 'ai') return p.domain === 'ai' || p.domain === 'convergence';
    if (filter === 'fullstack') return p.domain === 'fullstack';
    return true;
  });

  const filterTabs: { id: FilterType; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: projects.length },
    {
      id: 'web3',
      label: 'Web3',
      count: projects.filter((p) => p.domain === 'web3' || p.domain === 'convergence').length
    },
    {
      id: 'ai',
      label: 'AI / LLM',
      count: projects.filter((p) => p.domain === 'ai' || p.domain === 'convergence').length
    },
    {
      id: 'fullstack',
      label: 'Full-Stack',
      count: projects.filter((p) => p.domain === 'fullstack').length
    }
  ];

  return (
    <section id="projects" style={{ padding: '48px 24px 64px 24px', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
        {/* Clean Section Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '16px',
            marginBottom: '28px'
          }}
        >
          <div>
            <h2
              className="display"
              style={{
                fontSize: 'clamp(24px, 3vw, 32px)',
                fontWeight: 700,
                margin: '0 0 8px 0',
                letterSpacing: '-0.02em',
                color: 'var(--text-1)'
              }}
            >
              Selected Projects
            </h2>
            <p
              style={{
                fontSize: '16px',
                lineHeight: 1.6,
                color: 'var(--text-2)',
                margin: 0,
                maxWidth: '540px'
              }}
            >
              Production smart contracts, agentic AI pipelines, and full-stack systems.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {isEditMode && onAddProject && (
              <button
                type="button"
                onClick={onAddProject}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--accent)',
                  border: 'none',
                  color: '#FFFFFF',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                <Plus size={14} />
                <span>Add Project</span>
              </button>
            )}
            <Link
              to="/demos"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--accent)',
                textDecoration: 'none'
              }}
            >
              <Play size={13} />
              <span>Open Demo Portal →</span>
            </Link>
          </div>
        </div>

        {/* Minimal Filter Tabs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '28px'
          }}
        >
          {filterTabs.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  border: isActive ? '1px solid var(--accent)' : '1px solid var(--border)',
                  backgroundColor: isActive ? 'var(--accent-dim)' : 'transparent',
                  color: isActive ? 'var(--accent)' : 'var(--text-2)',
                  transition: 'all 0.15s ease'
                }}
              >
                <span>{tab.label}</span>
                <span style={{ fontSize: '11px', opacity: 0.7 }}>{tab.count}</span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Responsive Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 460px), 1fr))',
            gap: '20px',
            width: '100%'
          }}
        >
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelectProject={(p) => setSelectedProject(p)}
              isEditMode={isEditMode}
              onEditProject={onEditProject}
            />
          ))}
        </div>
      </div>

      {/* Architecture Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
