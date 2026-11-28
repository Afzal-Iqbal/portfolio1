import React, { useState, useEffect } from 'react';
import { X, Copy, Check, RotateCcw, Trash2 } from 'lucide-react';
import type { Certification } from '../../types/content';
import { TagEditor } from './TagEditor';

interface CertificateEditDrawerProps {
  certification: Certification | null;
  isNew?: boolean;
  onClose: () => void;
  onSave: (cert: Certification) => void;
  onDelete?: (id: string) => void;
  onExportJson: () => Promise<boolean>;
  onResetAll: () => void;
}

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || `cert-${Date.now()}`
  );
}

export const CertificateEditDrawer: React.FC<CertificateEditDrawerProps> = ({
  certification,
  isNew = false,
  onClose,
  onSave,
  onDelete,
  onExportJson,
  onResetAll
}) => {
  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [domain, setDomain] = useState<Certification['domain']>('ai');
  const [skills, setSkills] = useState<string[]>([]);
  const [credentialUrl, setCredentialUrl] = useState('');
  const [highlight, setHighlight] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (certification) {
      setTitle(certification.title);
      setIssuer(certification.issuer);
      setIssueDate(certification.issueDate);
      setDomain(certification.domain);
      setSkills(certification.skills || []);
      setCredentialUrl(certification.credentialUrl || '');
      setHighlight(certification.highlight);
    }
  }, [certification]);

  if (!certification) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim() || 'Untitled Certification';
    const nextCert: Certification = {
      ...certification,
      id: isNew ? slugify(trimmedTitle) : certification.id,
      title: trimmedTitle,
      issuer: issuer.trim() || 'Industry',
      issueDate: issueDate.trim() || '2026',
      domain,
      skills,
      credentialUrl: credentialUrl.trim() || undefined,
      highlight
    };
    onSave(nextCert);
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
          width: 'min(520px, 100%)',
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
              {isNew ? 'Add Certification' : 'Edit Certification'}
            </h2>
            <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: 'var(--text-3)' }}>
              Previews save to browser · Export certifications.json to commit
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
            <label style={labelStyle}>Certificate Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Deep Learning Specialization"
              style={inputStyle}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={labelStyle}>Issuer</label>
              <input
                type="text"
                required
                value={issuer}
                onChange={(e) => setIssuer(e.target.value)}
                placeholder="e.g. DeepLearning.AI"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Issue Date</label>
              <input
                type="text"
                required
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
                placeholder="e.g. November 2026"
                style={inputStyle}
              />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>Domain</label>
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value as Certification['domain'])}
                style={inputStyle}
              >
                <option value="ai">AI / ML</option>
                <option value="web3">Web3</option>
                <option value="data">Data / SQL</option>
                <option value="web">Web Engineering</option>
                <option value="linux">Linux / Systems</option>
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
                checked={highlight}
                onChange={(e) => setHighlight(e.target.checked)}
              />
              <span>Highlight</span>
            </label>
          </div>

          <div>
            <label style={labelStyle}>Skills Covered</label>
            <TagEditor tags={skills} onChange={setSkills} />
          </div>

          <div>
            <label style={labelStyle}>Credential URL (optional)</label>
            <input
              type="url"
              value={credentialUrl}
              onChange={(e) => setCredentialUrl(e.target.value)}
              placeholder="https://coursera.org/verify/..."
              style={inputStyle}
            />
          </div>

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
              {isNew ? 'Add Certification' : 'Save Preview'}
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
                <span>{copied ? 'Copied JSON!' : 'Export certifications.json'}</span>
              </button>

              {!isNew && onDelete && (
                <button
                  type="button"
                  onClick={() => {
                    onDelete(certification.id);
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
                  title="Delete certification"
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
                title="Reset all certification edits back to certifications.json"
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
