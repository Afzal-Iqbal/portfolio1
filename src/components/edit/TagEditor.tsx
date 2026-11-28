import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';

interface TagEditorProps {
  tags: string[];
  onChange: (nextTags: string[]) => void;
}

const PRESET_TAGS = [
  'React',
  'Node.js',
  'TypeScript',
  'Python',
  'LangGraph',
  'Agentic AI',
  'LLM',
  'Solidity',
  'HTML/CSS',
  'Docker'
];

export const TagEditor: React.FC<TagEditorProps> = ({ tags, onChange }) => {
  const [input, setInput] = useState('');

  const addTag = (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;
    if (!tags.includes(clean)) {
      onChange([...tags, clean]);
    }
    setInput('');
  };

  const removeTag = (tagToRemove: string) => {
    onChange(tags.filter((t) => t !== tagToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(input);
    }
  };

  const availablePresets = PRESET_TAGS.filter((t) => !tags.includes(t));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {/* Current Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {tags.map((tag) => (
          <span
            key={tag}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '4px 8px',
              borderRadius: '6px',
              backgroundColor: 'var(--accent-dim)',
              color: 'var(--accent)',
              fontSize: '12px',
              fontFamily: 'Fira Code, monospace',
              fontWeight: 500
            }}
          >
            <span>{tag}</span>
            <button
              type="button"
              onClick={() => removeTag(tag)}
              style={{
                background: 'none',
                border: 'none',
                color: 'inherit',
                cursor: 'pointer',
                padding: 0,
                display: 'flex',
                alignItems: 'center'
              }}
              aria-label={`Remove ${tag}`}
            >
              <X size={12} />
            </button>
          </span>
        ))}
      </div>

      {/* Add Input */}
      <div style={{ display: 'flex', gap: '6px' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add tool (e.g. LangGraph) & press Enter"
          style={{
            flex: 1,
            padding: '8px 10px',
            borderRadius: '6px',
            backgroundColor: 'var(--bg)',
            border: '1px solid var(--border)',
            color: 'var(--text-1)',
            fontSize: '13px',
            outline: 'none'
          }}
        />
        <button
          type="button"
          onClick={() => addTag(input)}
          style={{
            padding: '8px 12px',
            borderRadius: '6px',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border)',
            color: 'var(--text-1)',
            fontSize: '12px',
            fontWeight: 500,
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

      {/* Quick Presets */}
      {availablePresets.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', alignItems: 'center' }}>
          <span style={{ fontSize: '11px', color: 'var(--text-3)', marginRight: '4px' }}>Quick add:</span>
          {availablePresets.slice(0, 6).map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => addTag(preset)}
              style={{
                padding: '2px 7px',
                borderRadius: '4px',
                backgroundColor: 'transparent',
                border: '1px solid var(--border)',
                color: 'var(--text-2)',
                fontSize: '11px',
                cursor: 'pointer'
              }}
            >
              + {preset}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
