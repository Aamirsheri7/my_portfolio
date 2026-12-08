import React, { useState } from 'react';
import {
  Smartphone,
  Database,
  ShieldCheck,
  Video,
  Sparkles,
  CreditCard,
  Store,
  Truck,
  MapPin,
  Bell,
  Image,
  Search,
  Bookmark,
  Newspaper,
  ArrowRight,
  Layers,
  CheckCircle2,
  FolderCode,
} from 'lucide-react';

const iconMap = {
  Smartphone,
  Database,
  ShieldCheck,
  Video,
  Sparkles,
  CreditCard,
  Store,
  Truck,
  MapPin,
  Bell,
  Image,
  Search,
  Bookmark,
  Newspaper,
  Layers,
};

export default function InteractiveArchitectureFlow({ nodes = [], title = 'Interactive System Architecture' }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!nodes || nodes.length === 0) return null;

  const activeNode = nodes[selectedIndex] || nodes[0];
  const ActiveIcon = iconMap[activeNode.icon] || Layers;

  return (
    <div
      style={{
        padding: '1.25rem',
        borderRadius: 'var(--radius-md)',
        background: 'rgba(7, 10, 18, 0.7)',
        border: '1px solid rgba(6, 182, 212, 0.25)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.5rem',
          marginBottom: '1rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Layers size={17} style={{ color: 'var(--accent-cyan)' }} />
          <span style={{ fontSize: '0.95rem', fontWeight: '700', color: '#fff' }}>{title}</span>
        </div>
        <span style={{ fontSize: '0.75rem', color: 'var(--accent-cyan-light)', fontWeight: '600' }}>
          Click any layer to inspect internals
        </span>
      </div>

      {/* Clickable Pipeline Nodes */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '0.45rem',
          marginBottom: '1.1rem',
        }}
      >
        {nodes.map((node, idx) => {
          const isSelected = idx === selectedIndex;
          const NodeIcon = iconMap[node.icon] || Layers;
          return (
            <React.Fragment key={node.id || idx}>
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.5rem 0.78rem',
                  borderRadius: '10px',
                  fontSize: '0.8rem',
                  fontWeight: '700',
                  transition: 'all 0.2s ease',
                  background: isSelected
                    ? 'linear-gradient(135deg, rgba(6, 182, 212, 0.28), rgba(16, 185, 129, 0.2))'
                    : 'rgba(255, 255, 255, 0.04)',
                  border: isSelected
                    ? '1px solid var(--accent-cyan)'
                    : '1px solid rgba(255, 255, 255, 0.1)',
                  color: isSelected ? '#fff' : '#cbd5e1',
                  boxShadow: isSelected ? '0 0 18px rgba(6, 182, 212, 0.25)' : 'none',
                }}
              >
                <NodeIcon
                  size={14}
                  style={{ color: isSelected ? 'var(--accent-cyan-light)' : 'var(--text-dim)' }}
                />
                <span>{node.label}</span>
              </button>

              {idx < nodes.length - 1 && (
                <ArrowRight
                  size={14}
                  style={{ color: 'var(--text-dim)', flexShrink: 0 }}
                  aria-hidden="true"
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Selected Layer Inspection Panel */}
      <div
        style={{
          padding: '1.1rem',
          borderRadius: '12px',
          background: 'rgba(18, 24, 38, 0.92)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
            marginBottom: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: 'rgba(6, 182, 212, 0.14)',
                border: '1px solid rgba(6, 182, 212, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-cyan-light)',
              }}
            >
              <ActiveIcon size={16} />
            </div>
            <div>
              <div style={{ fontSize: '0.98rem', fontWeight: '700', color: '#fff' }}>
                {activeNode.title || activeNode.label}
              </div>
              {activeNode.subtitle && (
                <div style={{ fontSize: '0.78rem', color: 'var(--accent-cyan-light)', fontWeight: '600' }}>
                  {activeNode.subtitle}
                </div>
              )}
            </div>
          </div>

          {activeNode.modulePath && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: '#cbd5e1',
                background: 'rgba(0, 0, 0, 0.35)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '0.25rem 0.6rem',
                borderRadius: '6px',
              }}
            >
              <FolderCode size={12} style={{ color: 'var(--accent-emerald)' }} />
              {activeNode.modulePath}
            </span>
          )}
        </div>

        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '0.75rem' }}>
          {activeNode.description}
        </p>

        {activeNode.points && activeNode.points.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {activeNode.points.map((point, pIdx) => (
              <div key={pIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <CheckCircle2
                  size={14}
                  style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: '3px' }}
                />
                <span style={{ fontSize: '0.83rem', color: '#e2e8f0', lineHeight: 1.5 }}>{point}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
