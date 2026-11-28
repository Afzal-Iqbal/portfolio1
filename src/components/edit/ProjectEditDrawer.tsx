import React, { useState, useEffect } from 'react';
import { X, Copy, Check, RotateCcw, Trash2 } from 'lucide-react';
import type { Project } from '../../types/content';
import { TagEditor } from './TagEditor';
import { extractYouTubeId } from '../../utils/youtube';

interface ProjectEditDrawerProps {
  project: Project | null;
  isNew?: boolean;
  onClose: () => void;
  onSave: (updated: Project) => void;
  onDelete?: (id: string) => void;
  onExportJson: () => Promise<boolean>;
  onResetAll: () => void;
}

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || `project-${Date.now()}`
  );
}

export const ProjectEditDrawer: React.FC<ProjectEditDrawerProps> = ({
  project,
  isNew = false,
  onClose,
  onSave,
  onDelete,
  onExportJson,
  onResetAll
}) => {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [summary, setSummary] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [youtubeInput, setYoutubeInput] = useState('');
  const [durationLabel, setDurationLabel] = useState('');
  const [demoDescription, setDemoDescription] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [domain, setDomain] = useState<Project['domain']>('fullstack');
  const [featured, setFeatured] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (project) {
      setTitle(project.title);
      setSubtitle(project.subtitle);
      setSummary(project.summary);
      setTags(project.tags || []);
      setYoutubeInput(project.demo?.youtubeId || '');
      setDurationLabel(project.demo?.durationLabel || '1:30');
      setDemoDescription(project.demo?.description || '');
      setGithubUrl(project.links?.github || project.githubUrl || '');
      setLiveUrl(project.links?.live || project.liveUrl || '');
      setDomain(project.domain);
      setFeatured(project.featured);
    }
  }, [project]);

  if (!project) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanMediaInput = extractYouTubeId(youtubeInput) || youtubeInput.trim();
    const nextTitle = title.trim() || project.title || 'Untitled Project';
    const updated: Project = {
      ...project,
      id: isNew ? slugify(nextTitle) : project.id,
      title: nextTitle,
      subtitle: subtitle.trim(),
      summary: summary.trim(),
      tags,
      domain,
      featured,
      githubUrl: githubUrl.trim() || undefined,
      liveUrl: liveUrl.trim() || undefined,
      links: {
        ...project.links,
        github: githubUrl.trim() || null,
        live: liveUrl.trim() || null
      },
      demo: {
        youtubeId: cleanMediaInput,
        durationLabel: durationLabel.trim() || '1:30',
        thumbnailUrl: project.demo?.thumbnailUrl ?? project.image,
        description: demoDescription.trim() || summary.trim(),
        highlights: project.demo?.highlights || []
      }
    };
    onSave(updated);
    onClose();
  };

  const handleExport = async () => {
    const ok = await onExportJson();
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '12px',
    fontWeight: 600,
    color: 'var(--text-2)',
    marginBottom: '6px'
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '9px 11px',
    borderRadius: '6px',
    backgroundColor: 'var(--bg)',
    border: '1px solid var(--border)',
    color: 'var(--text-1)',
    fontSize: '13px',
    outline: 'none',
    boxSizing: 'border-box'
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(4px)'
      }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(540px, 100%)',
          maxHeight: '88vh',
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border)',
          borderRadius: '14px',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.25)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '18px 20px',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <h2 className="display" style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: 'var(--text-1)' }}>
              {isNew ? 'Add New Project' : 'Edit Project Card'}
            </h2>
            <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: 'var(--text-3)' }}>
              Previews save to browser · Export JSON to commit
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              color: 'var(--text-2)',
              width: '30px',
              height: '30px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
            aria-label="Close drawer"
          >
            <X size={15} />
          </button>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSave}
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}
        >
          <div>
            <label style={labelStyle}>Project Title</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} style={inputStyle} />
          </div>

          <div>
            <label style={labelStyle}>Subtitle</label>
            <input type="text" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} style={inputStyle} />
          </div>

          <div>
            <label style={labelStyle}>Summary</label>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              style={{ ...inputStyle, resize: 'vertical' }}
            />
          </div>

          <div>
            <label style={labelStyle}>Tech Stack &amp; Tools (for Recruiter Ease)</label>
            <TagEditor tags={tags} onChange={setTags} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '10px' }}>
            <div>
              <label style={labelStyle}>Demo Video URL (YouTube, Drive, Loom, MP4)</label>
              <input
                type="text"
                value={youtubeInput}
                onChange={(e) => setYoutubeInput(e.target.value)}
                placeholder="https://youtu.be/... or video URL"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Duration</label>
              <input
                type="text"
                value={durationLabel}
                onChange={(e) => setDurationLabel(e.target.value)}
                placeholder="1:45"
                style={inputStyle}
              />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Demo Description</label>
            <textarea
              rows={2}
              value={demoDescription}
              onChange={(e) => setDemoDescription(e.target.value)}
              style={{ ...inputStyle, resize: 'vertical' }}
            />
          </div>

          <div>
            <label style={labelStyle}>GitHub URL</label>
            <input type="url" value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} style={inputStyle} />
          </div>

          <div>
            <label style={labelStyle}>Live App URL (optional)</label>
            <input
              type="url"
              value={liveUrl}
              onChange={(e) => setLiveUrl(e.target.value)}
              placeholder="https://..."
              style={inputStyle}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>Domain</label>
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value as Project['domain'])}
                style={inputStyle}
              >
                <option value="ai">AI / LLM</option>
                <option value="web3">Web3</option>
                <option value="convergence">Web3 × AI</option>
                <option value="fullstack">Full-Stack</option>
              </select>
            </div>

            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '13px',
                color: 'var(--text-1)',
                marginTop: '18px',
                cursor: 'pointer'
              }}
            >
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
              />
              <span>Featured</span>
            </label>
          </div>

          {/* Actions */}
          <div
            style={{
              paddingTop: '14px',
              borderTop: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}
          >
            <button
              type="submit"
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: '8px',
                backgroundColor: 'var(--accent)',
                border: 'none',
                color: '#FFFFFF',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {isNew ? 'Add Project' : 'Save Preview'}
            </button>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                onClick={handleExport}
                style={{
                  flex: 1,
                  padding: '9px 12px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-1)',
                  fontSize: '12px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                {copied ? <Check size={13} color="#10B981" /> : <Copy size={13} />}
                <span>{copied ? 'Copied JSON!' : 'Export projects.json'}</span>
              </button>

              {!isNew && onDelete && (
                <button
                  type="button"
                  onClick={() => {
                    onDelete(project.id);
                    onClose();
                  }}
                  style={{
                    padding: '9px 12px',
                    borderRadius: '8px',
                    backgroundColor: 'transparent',
                    border: '1px solid rgba(239, 68, 68, 0.35)',
                    color: '#EF4444',
                    fontSize: '12px',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}
                  title="Delete project"
                >
                  <Trash2 size={13} />
                  <span>Delete</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  onClose();
                }}
                style={{
                  padding: '9px 12px',
                  borderRadius: '8px',
                  backgroundColor: 'transparent',
                  border: '1px solid var(--border)',
                  color: 'var(--text-2)',
                  fontSize: '12px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
                title="Reset all edits back to projects.json"
              >
                <RotateCcw size={13} />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
