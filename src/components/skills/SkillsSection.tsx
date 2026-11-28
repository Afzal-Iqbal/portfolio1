import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Bot, Cpu, CheckCircle2, ExternalLink, Plus, Pencil } from 'lucide-react';
import { getCertifications, getProfile } from '../../lib/content';
import type { Certification, SemesterGpa } from '../../types/content';

interface SkillsSectionProps {
  certifications?: Certification[];
  semesters?: SemesterGpa[];
  cumulativeGpa?: string;
  isEditMode?: boolean;
  onAddCertification?: () => void;
  onEditCertification?: (cert: Certification) => void;
  onEditGpa?: () => void;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({
  certifications: propCerts,
  semesters: propSemesters,
  cumulativeGpa: propCumulativeGpa,
  isEditMode = false,
  onAddCertification,
  onEditCertification,
  onEditGpa
}) => {
  const profile = getProfile();
  const certs = propCerts ?? getCertifications();
  const semesters = propSemesters ?? profile.university.semesters;
  const cumulativeGpa = propCumulativeGpa ?? profile.university.gpa;

  const skillCards = [
    {
      title: 'Web3 & Smart Contract Security',
      subtitle: 'Audit-Grade EVM Protocol Architecture',
      color: 'var(--accent)',
      glow: 'none',
      icon: <ShieldCheck size={22} color="var(--accent)" />,
      features: [
        'UUPS (ERC-1822) upgradeable proxies eliminating storage collisions',
        'Checks-Effects-Interactions (CEI) & OpenZeppelin reentrancy hardening',
        'Gas-optimized EVM storage slot alignment & unit test coverage',
        'Automated static analysis integration with Slither & Hardhat'
      ],
      tags: ['Solidity', 'Hardhat', 'OpenZeppelin', 'UUPS Proxies', 'ReentrancyGuard', 'Ethers.js', 'ERC-20/721', 'IPFS']
    },
    {
      title: 'Applied AI & Agentic Systems',
      subtitle: 'Multi-Agent LLM Orchestration & ML Pipelines',
      color: 'var(--accent)',
      glow: 'none',
      icon: <Bot size={22} color="var(--accent)" />,
      features: [
        'Multi-agent pedagogical evaluation workflows (SEPICP platform)',
        'Hallucination-resistant RAG retrieval citing verified academic papers',
        'Predictive student performance & engagement trend forecasting',
        'Computer vision object detection with OpenCV & YOLOv8'
      ],
      tags: ['Agentic LLMs', 'Python', 'Prompt Engineering', 'Scikit-Learn', 'Pandas', 'YOLOv8', 'OpenCV', 'Django REST']
    },
    {
      title: 'Full-Stack & Cloud Systems',
      subtitle: 'High-Throughput Reactive Web Architectures',
      color: 'var(--accent)',
      glow: 'none',
      icon: <Cpu size={22} color="var(--accent)" />,
      features: [
        'Design systems with React 19 and Meta Astryx UI layout components',
        'High-concurrency Oracle XE transactions with row-level locks',
        'Type-safe full-stack APIs in TypeScript, Node.js, and Express',
        'Cloud state synchronization with Supabase Row-Level Security'
      ],
      tags: ['React 19', 'Meta Astryx UI', 'TypeScript', 'Node.js', 'Express', 'Oracle XE', 'MySQL', 'Supabase', 'Docker']
    }
  ];

  return (
    <section id="skills" style={{ padding: '64px 24px', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
        {/* Section Header */}
        <div style={{ marginBottom: '36px' }}>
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
            Technical Capabilities
          </h2>

          <p
            style={{
              fontSize: '16px',
              lineHeight: 1.6,
              color: 'var(--text-2)',
              maxWidth: '600px',
              margin: 0
            }}
          >
            Grounded in rigorous computer science at NED University on a 100% full merit scholarship,
            combined with deep engineering depth across smart contract security, autonomous AI, and full-stack systems.
          </p>
        </div>

        {/* 1. The 3 Vibrant Core Superpower Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
            marginBottom: '48px'
          }}
        >
          {skillCards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'transform 0.2s ease, border-color 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.borderColor = 'var(--border-hover)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'var(--border)';
              }}
            >
              <div>
                {/* Header Icon + Title */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--accent-dim)',
                      border: '1px solid var(--border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    {card.icon}
                  </div>
                  <div>
                    <h3
                      style={{
                        margin: 0,
                        fontSize: '18px',
                        fontWeight: 800,
                        color: 'var(--cyber-text-primary)',
                        letterSpacing: '-0.3px'
                      }}
                    >
                      {card.title}
                    </h3>
                    <span style={{ fontSize: '12px', color: card.color, fontWeight: 600 }}>
                      {card.subtitle}
                    </span>
                  </div>
                </div>

                {/* Key Invariants / Features */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                  {card.features.map((feature, fIdx) => (
                    <div key={fIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <CheckCircle2
                        size={14}
                        color={card.color}
                        style={{ flexShrink: 0, marginTop: '3px' }}
                      />
                      <span style={{ fontSize: '13px', color: 'var(--cyber-text-secondary)', lineHeight: 1.5 }}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tag Pills */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '6px',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--cyber-border-subtle)'
                }}
              >
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: '11px',
                      padding: '3px 8px',
                      borderRadius: '6px',
                      backgroundColor: 'var(--cyber-inner-box)',
                      border: '1px solid var(--cyber-border-subtle)',
                      color: 'var(--cyber-text-primary)',
                      fontFamily: 'monospace',
                      fontWeight: 500
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* 2. NED University 100% Merit Scholarship & Academic Track Banner */}
        <div
          id="credentials"
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '28px',
            marginBottom: '48px'
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '32px',
              alignItems: 'center'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    backgroundColor: 'var(--accent-dim)',
                    color: 'var(--accent)',
                    fontSize: '11px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}
                >
                  <Award size={13} />
                  100% Merit Academic Scholarship
                </span>
              </div>

              <h3
                className="display"
                style={{
                  margin: '0 0 6px 0',
                  fontSize: '20px',
                  fontWeight: 700,
                  color: 'var(--text-1)'
                }}
              >
                {profile.university.name}
              </h3>

              <div style={{ fontSize: '14px', color: 'var(--accent)', fontWeight: 500, marginBottom: '10px' }}>
                {profile.university.degree} &bull; {profile.university.department} ({profile.university.years})
              </div>

              <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.6, color: 'var(--text-2)', maxWidth: '520px' }}>
                Awarded full 100% tuition coverage under the competitive <strong>NED Scholars</strong> initiative based on entrance performance and sustained academic excellence.
              </p>

              <div style={{ marginTop: '16px' }}>
                <a
                  href={profile.university.scholarshipUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '12px',
                    color: 'var(--accent)',
                    fontFamily: 'Fira Code, monospace',
                    fontWeight: 500,
                    textDecoration: 'none'
                  }}
                >
                  <span>Verify at NED Scholars Official Portal</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>

            {/* GPA Milestones Breakdown */}
            <div
              style={{
                backgroundColor: 'var(--cyber-inner-box)',
                borderRadius: '16px',
                padding: '20px',
                border: '1px solid var(--cyber-border-subtle)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
                <span style={{ fontSize: '12px', color: 'var(--cyber-text-muted)', fontFamily: 'monospace', textTransform: 'uppercase', fontWeight: 700 }}>
                  Semester GPA Progression
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '12px', color: 'var(--cyber-emerald)', fontWeight: 700 }}>
                    Cumulative GPA: {cumulativeGpa}
                  </span>
                  {isEditMode && onEditGpa && (
                    <button
                      type="button"
                      onClick={onEditGpa}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '3px 8px',
                        borderRadius: '6px',
                        backgroundColor: 'var(--accent-dim)',
                        border: '1px solid var(--border)',
                        color: 'var(--accent)',
                        fontSize: '11px',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                    >
                      <Plus size={12} />
                      <span>Edit / Add Sem</span>
                    </button>
                  )}
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))',
                  gap: '8px',
                  textAlign: 'center'
                }}
              >
                {semesters.map((item) => (
                  <div
                    key={item.sem}
                    style={{
                      padding: '12px 6px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--cyber-bg-card)',
                      border: '1px solid var(--cyber-border-subtle)'
                    }}
                  >
                    <div style={{ fontSize: '11px', color: 'var(--cyber-text-muted)', fontFamily: 'monospace' }}>
                      {item.sem}
                    </div>
                    <div
                      style={{
                        fontSize: '18px',
                        fontWeight: 900,
                        color: 'var(--cyber-cyan)',
                        marginTop: '4px'
                      }}
                    >
                      {item.gpa}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. Verified Industry Certifications */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
            <h3
              style={{
                margin: 0,
                fontSize: '20px',
                fontWeight: 800,
                color: 'var(--cyber-text-primary)'
              }}
            >
              Verified Industry Certifications ({certs.length})
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '12px', color: 'var(--cyber-text-muted)', fontFamily: 'monospace' }}>
                ConsenSys &bull; Google &bull; DeepLearning.AI &bull; IBM
              </span>
              {isEditMode && onAddCertification && (
                <button
                  type="button"
                  onClick={onAddCertification}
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
                  <span>Add Certificate</span>
                </button>
              )}
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '16px'
            }}
          >
            {certs.map((cert) => {
              return (
                <div
                  key={cert.id}
                  className="minimal-card"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderRadius: '12px',
                    padding: '18px',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '12px'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', gap: '8px' }}>
                      <span
                        style={{
                          fontSize: '11px',
                          color: 'var(--accent)',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          fontFamily: 'Fira Code, monospace'
                        }}
                      >
                        {cert.issuer}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '11px', color: 'var(--text-3)' }}>
                          {cert.issueDate}
                        </span>
                        {isEditMode && onEditCertification && (
                          <button
                            type="button"
                            onClick={() => onEditCertification(cert)}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '3px',
                              padding: '2px 7px',
                              borderRadius: '5px',
                              backgroundColor: 'var(--accent-dim)',
                              border: '1px solid var(--border)',
                              color: 'var(--accent)',
                              fontSize: '11px',
                              fontWeight: 600,
                              cursor: 'pointer'
                            }}
                          >
                            <Pencil size={11} />
                            <span>Edit</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <h4
                      className="display"
                      style={{
                        margin: 0,
                        fontSize: '15px',
                        fontWeight: 600,
                        color: 'var(--text-1)',
                        lineHeight: 1.35
                      }}
                    >
                      {cert.title}
                    </h4>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        style={{
                          fontSize: '10px',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          backgroundColor: 'var(--cyber-inner-box)',
                          border: '1px solid var(--border)',
                          color: 'var(--text-2)',
                          fontFamily: 'Fira Code, monospace'
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
