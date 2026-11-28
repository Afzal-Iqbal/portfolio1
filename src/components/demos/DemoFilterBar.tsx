import React from 'react';

export type DemoFilterType = 'all' | 'ai' | 'web3' | 'fullstack';

interface DemoFilterBarProps {
  activeFilter: DemoFilterType;
  onChange: (filter: DemoFilterType) => void;
  counts: Record<DemoFilterType, number>;
}

export const DemoFilterBar: React.FC<DemoFilterBarProps> = ({
  activeFilter,
  onChange,
  counts
}) => {
  const tabs: { id: DemoFilterType; label: string }[] = [
    { id: 'all', label: 'All Demos' },
    { id: 'ai', label: 'AI / LLM' },
    { id: 'web3', label: 'Web3' },
    { id: 'fullstack', label: 'Full-Stack' }
  ];

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
      {tabs.map((tab) => {
        const isActive = activeFilter === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '7px 14px',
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
            <span style={{ fontSize: '11px', opacity: 0.7 }}>{counts[tab.id]}</span>
          </button>
        );
      })}
    </div>
  );
};
