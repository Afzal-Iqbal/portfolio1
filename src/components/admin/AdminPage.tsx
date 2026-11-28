import React, { useState, useEffect } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User
} from 'firebase/auth';
import {
  Lock,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Database,
  Check,
  AlertCircle,
  FolderGit2,
  Award,
  GraduationCap
} from 'lucide-react';
import { auth, googleProvider, isFirebaseConfigured, ADMIN_EMAIL } from '../../lib/firebase';
import { ProjectEditDrawer } from '../edit/ProjectEditDrawer';
import { CertificateEditDrawer } from '../edit/CertificateEditDrawer';
import type { Project, Certification, SemesterGpa } from '../../types/content';

interface AdminPageProps {
  projects: Project[];
  certifications: Certification[];
  semesters: SemesterGpa[];
  cumulativeGpa: string;
  isLiveFromFirebase: boolean;
  onSaveProject: (project: Project) => Promise<void>;
  onDeleteProject: (id: string) => Promise<void>;
  onSaveCertification: (cert: Certification) => Promise<void>;
  onDeleteCertification: (id: string) => Promise<void>;
  onSaveGpaState: (gpa: string, semesters: SemesterGpa[]) => Promise<void>;
  onSeedFromJson: () => Promise<void>;
}

const createBlankProject = (): Project => ({
  id: '',
  title: '',
  subtitle: '',
  summary: '',
  image: '/projects/placeholder.png',
  domain: 'fullstack',
  tags: [],
  featured: false,
  priority: 99,
  architecture: {
    problem: '',
    solution: '',
    keyInnovations: [],
    techStack: []
  }
});

const createBlankCert = (): Certification => ({
  id: '',
  title: '',
  issuer: '',
  issueDate: 'November 2026',
  domain: 'ai',
  skills: [],
  highlight: true
});

export const AdminPage: React.FC<AdminPageProps> = ({
  projects,
  certifications,
  semesters,
  cumulativeGpa,
  isLiveFromFirebase,
  onSaveProject,
  onDeleteProject,
  onSaveCertification,
  onDeleteCertification,
  onSaveGpaState,
  onSeedFromJson
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'projects' | 'certifications' | 'gpa'>('projects');
  const [editingProject, setEditingProject] = useState<{ project: Project; isNew: boolean } | null>(null);
  const [editingCert, setEditingCert] = useState<{ cert: Certification; isNew: boolean } | null>(null);

  // Buffered GPA state for clean Firestore saves
  const [draftGpa, setDraftGpa] = useState(cumulativeGpa);
  const [draftSemesters, setDraftSemesters] = useState<SemesterGpa[]>(semesters);
  const [newSemLabel, setNewSemLabel] = useState('');
  const [newSemGpa, setNewSemGpa] = useState('');

  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setDraftGpa(cumulativeGpa);
    setDraftSemesters(semesters);
    setNewSemLabel(`Sem ${semesters.length + 1}`);
  }, [cumulativeGpa, semesters]);

  useEffect(() => {
    if (!auth) {
      setAuthLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  const flashStatus = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 3500);
  };

  const isAuthorizedAdmin =
    user !== null &&
    (!ADMIN_EMAIL || user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase());

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setAuthError(null);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in failed');
    }
  };

  const handleGoogleLogin = async () => {
    if (!auth) return;
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Google sign-in failed');
    }
  };

  const handleSignOut = async () => {
    if (!auth) return;
    await signOut(auth);
  };

  const handleSeed = async () => {
    setBusy(true);
    setAuthError(null);
    try {
      await onSeedFromJson();
      flashStatus('Seeded Firestore with projects.json, certifications.json, and profile.json!');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Failed to seed Firestore');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveGpa = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setAuthError(null);
    try {
      await onSaveGpaState(draftGpa.trim(), draftSemesters);
      flashStatus('Saved GPA & semesters to Firestore.');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Failed to save GPAs');
    } finally {
      setBusy(false);
    }
  };

  const cardStyle: React.CSSProperties = {
    backgroundColor: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    padding: '20px'
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '9px 12px',
    borderRadius: '8px',
    backgroundColor: 'var(--bg)',
    border: '1px solid var(--border)',
    color: 'var(--text-1)',
    fontSize: '13px',
    outline: 'none',
    boxSizing: 'border-box'
  };

  if (!isFirebaseConfigured) {
    return (
      <section style={{ maxWidth: '640px', margin: '48px auto', padding: '0 24px' }}>
        <div style={cardStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', color: '#F59E0B' }}>
            <AlertCircle size={20} />
            <h1 className="display" style={{ margin: 0, fontSize: '20px', color: 'var(--text-1)' }}>
              Firebase Not Configured
            </h1>
          </div>
          <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: 'var(--text-2)', lineHeight: 1.6 }}>
            Add your Firebase web app credentials to <code>.env.local</code> (see <code>.env.example</code>) and restart the dev server to enable authenticated Firestore CRUD on <code>/admin</code>.
          </p>
        </div>
      </section>
    );
  }

  if (authLoading) {
    return (
      <section style={{ maxWidth: '420px', margin: '64px auto', padding: '0 24px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-2)', fontSize: '14px' }}>Checking authentication...</p>
      </section>
    );
  }

  if (!user || !isAuthorizedAdmin) {
    return (
      <section style={{ maxWidth: '420px', margin: '56px auto', padding: '0 24px' }}>
        <div style={cardStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '9px',
                backgroundColor: 'var(--accent-dim)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent)'
              }}
            >
              <Lock size={18} />
            </div>
            <div>
              <h1 className="display" style={{ margin: 0, fontSize: '18px', color: 'var(--text-1)' }}>
                Admin CMS Sign-In
              </h1>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-3)' }}>
                Private content management for Afzal Iqbal
              </p>
            </div>
          </div>

          {user && !isAuthorizedAdmin && (
            <div
              style={{
                padding: '10px 12px',
                borderRadius: '8px',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#EF4444',
                fontSize: '12px',
                marginBottom: '14px'
              }}
            >
              Signed in as <strong>{user.email}</strong>, which is not the authorized admin account.
              <button
                type="button"
                onClick={handleSignOut}
                style={{
                  marginLeft: '8px',
                  background: 'none',
                  border: 'none',
                  color: '#EF4444',
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                Sign out
              </button>
            </div>
          )}

          {authError && (
            <div
              style={{
                padding: '10px 12px',
                borderRadius: '8px',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#EF4444',
                fontSize: '12px',
                marginBottom: '14px'
              }}
            >
              {authError}
            </div>
          )}

          <form onSubmit={handleEmailLogin} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-2)', marginBottom: '5px' }}>
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="afzallinkin@gmail.com"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-2)', marginBottom: '5px' }}>
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={inputStyle}
              />
            </div>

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
              Sign In with Email
            </button>
          </form>

          <div style={{ margin: '14px 0', textAlign: 'center', fontSize: '12px', color: 'var(--text-3)' }}>
            or
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border)',
              color: 'var(--text-1)',
              fontSize: '13px',
              fontWeight: 500,
              cursor: 'pointer'
            }}
          >
            Continue with Google
          </button>
        </div>
      </section>
    );
  }

  return (
    <section style={{ maxWidth: '1020px', margin: '32px auto 80px auto', padding: '0 24px' }}>
      {/* Top Admin Header */}
      <div
        style={{
          ...cardStyle,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          marginBottom: '24px'
        }}
      >
        <div>
          <h1 className="display" style={{ margin: 0, fontSize: '22px', fontWeight: 700, color: 'var(--text-1)' }}>
            Portfolio CMS
          </h1>
          <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: 'var(--text-2)' }}>
            Signed in as <strong>{user.email}</strong> &bull; Firestore:{' '}
            <span style={{ color: isLiveFromFirebase ? '#10B981' : '#F59E0B', fontWeight: 600 }}>
              {isLiveFromFirebase ? 'Live' : 'Not yet seeded (using JSON fallback)'}
            </span>
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            disabled={busy}
            onClick={handleSeed}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 12px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border)',
              color: 'var(--text-1)',
              fontSize: '12px',
              fontWeight: 500,
              cursor: 'pointer'
            }}
          >
            <Database size={14} />
            <span>Seed from Local JSON</span>
          </button>

          <button
            type="button"
            onClick={handleSignOut}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 12px',
              borderRadius: '8px',
              backgroundColor: 'transparent',
              border: '1px solid var(--border)',
              color: 'var(--text-2)',
              fontSize: '12px',
              cursor: 'pointer'
            }}
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Feedback Banner */}
      {(statusMessage || authError) && (
        <div
          style={{
            padding: '10px 14px',
            borderRadius: '8px',
            marginBottom: '18px',
            fontSize: '13px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: authError ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
            border: `1px solid ${authError ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`,
            color: authError ? '#EF4444' : '#10B981'
          }}
        >
          {authError ? <AlertCircle size={15} /> : <Check size={15} />}
          <span>{authError || statusMessage}</span>
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {[
          { id: 'projects' as const, label: `Projects (${projects.length})`, icon: <FolderGit2 size={14} /> },
          { id: 'certifications' as const, label: `Certifications (${certifications.length})`, icon: <Award size={14} /> },
          { id: 'gpa' as const, label: `Semester GPAs (${semesters.length})`, icon: <GraduationCap size={14} /> }
        ].map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                borderRadius: '9999px',
                backgroundColor: active ? 'var(--accent)' : 'var(--bg-card)',
                border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
                color: active ? '#FFFFFF' : 'var(--text-1)',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Projects Tab */}
      {activeTab === 'projects' && (
        <div style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h2 className="display" style={{ margin: 0, fontSize: '17px', color: 'var(--text-1)' }}>
              Projects
            </h2>
            <button
              type="button"
              onClick={() => setEditingProject({ project: createBlankProject(), isNew: true })}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '7px 12px',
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
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {projects.map((p) => (
              <div
                key={p.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--bg)',
                  border: '1px solid var(--border)'
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-1)' }}>{p.title}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-2)', marginTop: '2px' }}>
                    {p.domain.toUpperCase()} &bull; {p.subtitle}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                  <button
                    type="button"
                    onClick={() => setEditingProject({ project: p, isNew: false })}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '6px 10px',
                      borderRadius: '6px',
                      backgroundColor: 'var(--bg-card)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-1)',
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    <Pencil size={12} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await onDeleteProject(p.id);
                      flashStatus(`Deleted project "${p.title}".`);
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '6px 10px',
                      borderRadius: '6px',
                      backgroundColor: 'transparent',
                      border: '1px solid rgba(239, 68, 68, 0.35)',
                      color: '#EF4444',
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications Tab */}
      {activeTab === 'certifications' && (
        <div style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h2 className="display" style={{ margin: 0, fontSize: '17px', color: 'var(--text-1)' }}>
              Certifications
            </h2>
            <button
              type="button"
              onClick={() => setEditingCert({ cert: createBlankCert(), isNew: true })}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '7px 12px',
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
              <span>Add Certificate</span>
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {certifications.map((c) => (
              <div
                key={c.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--bg)',
                  border: '1px solid var(--border)'
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-1)' }}>{c.title}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-2)', marginTop: '2px' }}>
                    {c.issuer} &bull; {c.issueDate}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                  <button
                    type="button"
                    onClick={() => setEditingCert({ cert: c, isNew: false })}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '6px 10px',
                      borderRadius: '6px',
                      backgroundColor: 'var(--bg-card)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-1)',
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    <Pencil size={12} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await onDeleteCertification(c.id);
                      flashStatus(`Deleted certification "${c.title}".`);
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '6px 10px',
                      borderRadius: '6px',
                      backgroundColor: 'transparent',
                      border: '1px solid rgba(239, 68, 68, 0.35)',
                      color: '#EF4444',
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Semester GPAs Tab */}
      {activeTab === 'gpa' && (
        <form onSubmit={handleSaveGpa} style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h2 className="display" style={{ margin: 0, fontSize: '17px', color: 'var(--text-1)' }}>
              Academics &amp; Semester GPAs
            </h2>
            <button
              type="submit"
              disabled={busy}
              style={{
                padding: '8px 14px',
                borderRadius: '8px',
                backgroundColor: 'var(--accent)',
                border: 'none',
                color: '#FFFFFF',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {busy ? 'Saving...' : 'Save to Firestore'}
            </button>
          </div>

          <div style={{ marginBottom: '18px', maxWidth: '240px' }}>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-2)', marginBottom: '6px' }}>
              Cumulative GPA
            </label>
            <input
              type="text"
              value={draftGpa}
              onChange={(e) => setDraftGpa(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '18px' }}>
            {draftSemesters.map((item, idx) => (
              <div key={`${item.sem}-${idx}`} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '8px', maxWidth: '420px' }}>
                <input
                  type="text"
                  value={item.sem}
                  onChange={(e) =>
                    setDraftSemesters((prev) =>
                      prev.map((s, i) => (i === idx ? { ...s, sem: e.target.value } : s))
                    )
                  }
                  style={inputStyle}
                />
                <input
                  type="text"
                  value={item.gpa}
                  onChange={(e) =>
                    setDraftSemesters((prev) =>
                      prev.map((s, i) => (i === idx ? { ...s, gpa: e.target.value } : s))
                    )
                  }
                  style={inputStyle}
                />
                <button
                  type="button"
                  onClick={() => setDraftSemesters((prev) => prev.filter((_, i) => i !== idx))}
                  style={{
                    width: '36px',
                    borderRadius: '8px',
                    backgroundColor: 'transparent',
                    border: '1px solid rgba(239, 68, 68, 0.35)',
                    color: '#EF4444',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '8px', maxWidth: '420px', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
            <input
              type="text"
              value={newSemLabel}
              onChange={(e) => setNewSemLabel(e.target.value)}
              placeholder="Sem 5"
              style={inputStyle}
            />
            <input
              type="text"
              value={newSemGpa}
              onChange={(e) => setNewSemGpa(e.target.value)}
              placeholder="3.60"
              style={inputStyle}
            />
            <button
              type="button"
              onClick={() => {
                if (!newSemLabel.trim() || !newSemGpa.trim()) return;
                const next = [...draftSemesters, { sem: newSemLabel.trim(), gpa: newSemGpa.trim() }];
                setDraftSemesters(next);
                setNewSemLabel(`Sem ${next.length + 1}`);
                setNewSemGpa('');
              }}
              style={{
                padding: '8px 12px',
                borderRadius: '8px',
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border)',
                color: 'var(--text-1)',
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
      )}

      {/* Drawers */}
      <ProjectEditDrawer
        project={editingProject?.project ?? null}
        isNew={editingProject?.isNew ?? false}
        onClose={() => setEditingProject(null)}
        onSave={async (saved) => {
          await onSaveProject(saved);
          flashStatus(`Saved project "${saved.title}" to Firestore.`);
        }}
        onDelete={async (id) => {
          await onDeleteProject(id);
          flashStatus('Deleted project from Firestore.');
        }}
        onExportJson={async () => {
          await navigator.clipboard.writeText(JSON.stringify(projects, null, 2));
          return true;
        }}
        onResetAll={() => {}}
      />

      <CertificateEditDrawer
        certification={editingCert?.cert ?? null}
        isNew={editingCert?.isNew ?? false}
        onClose={() => setEditingCert(null)}
        onSave={async (saved) => {
          await onSaveCertification(saved);
          flashStatus(`Saved certification "${saved.title}" to Firestore.`);
        }}
        onDelete={async (id) => {
          await onDeleteCertification(id);
          flashStatus('Deleted certification from Firestore.');
        }}
        onExportJson={async () => {
          await navigator.clipboard.writeText(JSON.stringify(certifications, null, 2));
          return true;
        }}
        onResetAll={() => {}}
      />
    </section>
  );
};
