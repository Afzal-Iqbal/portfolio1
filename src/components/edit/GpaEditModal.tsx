import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, Copy, Check, RotateCcw } from 'lucide-react';
import type { SemesterGpa } from '../../types/content';

interface GpaEditModalProps {
  isOpen: boolean;
  cumulativeGpa: string;
  semesters: SemesterGpa[];
  onClose: () => void;
  onUpdateCumulativeGpa: (gpa: string) => void;
  onAddSemester: (sem: string, gpa: string) => void;
  onUpdateSemester: (index: number, gpa: string, sem?: string) => void;
  onDeleteSemester: (index: number) => void;
  onExportJson: () => Promise<boolean>;
  onResetAll: () => void;
}

export const GpaEditModal: React.FC<GpaEditModalProps> = ({
  isOpen,
  cumulativeGpa,
  semesters,
  onClose,
  onUpdateCumulativeGpa,
  onAddSemester,
  onUpdateSemester,
  onDeleteSemester,
  onExportJson,
  onResetAll
}) => {
  const [newSem, setNewSem] = useState('');
  const [newGpa, setNewGpa] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setNewSem(`Sem ${semesters.length + 1}`);
      setNewGpa('');
    }
  }, [isOpen, semesters.length]);

  if (!isOpen) return null;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSem.trim() || !newGpa.trim()) return;
    onAddSemester(newSem.trim(), newGpa.trim());
    setNewSem(`Sem ${semesters.length + 2}`);
    setNewGpa('');
  };

  const handleExport = async () => {
    const ok = await onExportJson();
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const inputStyle: React.CSSProperties = {
    padding: '8px 10px',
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
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(480px, 100%)',
          maxHeight: '88vh',
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border)',
          borderRadius: '14px',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.25)'
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <h2 className="display" style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: 'var(--text-1)' }}>
              Edit Semester GPAs
            </h2>
            <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: 'var(--text-3)' }}>
              Updates save to browser · Export profile.json to commit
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
            aria-label="Close modal"
          >
            <X size={15} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {/* Cumulative GPA */}
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-2)', marginBottom: '6px' }}>
              Cumulative GPA
            </label>
            <input
              type="text"
              value={cumulativeGpa}
              onChange={(e) => onUpdateCumulativeGpa(e.target.value)}
              placeholder="e.g. 3.42"
              style={{ ...inputStyle, width: '100%' }}
            />
          </div>

          {/* Existing Semesters */}
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-2)', marginBottom: '8px' }}>
              Semesters
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {semesters.map((item, idx) => (
                <div key={`${item.sem}-${idx}`} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '8px', alignItems: 'center' }}>
                  <input
                    type="text"
                    value={item.sem}
                    onChange={(e) => onUpdateSemester(idx, item.gpa, e.target.value)}
                    style={inputStyle}
                    aria-label={`Semester ${idx + 1} label`}
                  />
                  <input
                    type="text"
                    value={item.gpa}
                    onChange={(e) => onUpdateSemester(idx, e.target.value)}
                    style={inputStyle}
                    aria-label={`Semester ${idx + 1} GPA`}
                  />
                  <button
                    type="button"
                    onClick={() => onDeleteSemester(idx)}
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '6px',
                      backgroundColor: 'transparent',
                      border: '1px solid rgba(239, 68, 68, 0.3)',
                      color: '#EF4444',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                    title="Remove semester"
                    aria-label={`Remove ${item.sem}`}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Add New Semester */}
          <form onSubmit={handleAdd} style={{ paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-2)', marginBottom: '8px' }}>
              Add Semester
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '8px' }}>
              <input
                type="text"
                value={newSem}
                onChange={(e) => setNewSem(e.target.value)}
                placeholder="Sem 5"
                style={inputStyle}
              />
              <input
                type="text"
                value={newGpa}
                onChange={(e) => setNewGpa(e.target.value)}
                placeholder="3.55"
                style={inputStyle}
              />
              <button
                type="submit"
                style={{
                  padding: '8px 12px',
                  borderRadius: '6px',
                  backgroundColor: 'var(--accent)',
                  border: 'none',
                  color: '#FFFFFF',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Plus size={13} />
                <span>Add</span>
              </button>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: '14px 20px',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            gap: '8px'
          }}
        >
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
            <span>{copied ? 'Copied JSON!' : 'Export profile.json'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onResetAll();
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
            title="Reset GPAs back to profile.json"
          >
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            style={{
              padding: '9px 14px',
              borderRadius: '8px',
              backgroundColor: 'var(--accent)',
              border: 'none',
              color: '#FFFFFF',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
