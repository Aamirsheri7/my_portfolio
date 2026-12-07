import React, { useEffect } from 'react';
import {
  ArrowLeft,
  Smartphone,
  Globe,
  Play,
  ExternalLink,
  CheckCircle2,
  Layers,
  Cpu,
  GitBranch,
  Sparkles,
  MapPin,
} from 'lucide-react';
import InteractiveArchitectureFlow from './InteractiveArchitectureFlow';

export default function ProjectDetailsPage({ project, onBack }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project?.id]);

  if (!project) return null;

  const isMobile = project.category === 'mobile';

  const flowSteps =
    project.flow && project.flow.length > 0
      ? project.flow
      : [
          {
            step: '01',
            title: 'User Onboarding & Authentication',
            description: `Entry flow and role-based access tailored for ${project.title}.`,
          },
          {
            step: '02',
            title: 'Core Workflow & State Sync',
            description: project.highlights?.[0] || project.description,
          },
          {
            step: '03',
            title: 'Real-Time Updates & Delivery',
            description:
              project.highlights?.[1] ||
              'Synchronizes data cleanly with APIs, caching, and responsive UI feedback.',
          },
        ];

  const featureList =
    project.features && project.features.length > 0
      ? project.features
      : (project.highlights || []).map((item, idx) => ({
          title: `Core Capability ${idx + 1}`,
          description: item,
        }));

  return (
    <section
      style={{
        paddingTop: '6.5rem',
        paddingBottom: '5rem',
        minHeight: '100vh',
        position: 'relative',
      }}
    >
      <div className="container">
        {/* Top Back Navigation */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '2rem',
          }}
        >
          <button
            onClick={onBack}
            className="btn btn-secondary btn-sm"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.6rem 1.15rem',
              borderRadius: 'var(--radius-full)',
            }}
          >
            <ArrowLeft size={16} />
            <span>Back to Projects</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            {isMobile ? (
              <span className="badge">
                <Smartphone size={13} />
                React Native (Mobile)
              </span>
            ) : (
              <span className="badge badge-purple">
                <Globe size={13} />
                React.js / Next.js (Web)
              </span>
            )}

            {project.location && (
              <span className="badge">
                <MapPin size={13} />
                {project.location}
              </span>
            )}

            {project.playStoreUrl && (
              <span className="badge badge-emerald">
                <Play size={10} style={{ fill: 'currentColor' }} />
                Live on Play Store
              </span>
            )}
          </div>
        </div>

        {/* Hero Overview Card */}
        <div
          className="glass-card"
          style={{
            padding: '2.25rem',
            marginBottom: '2rem',
            background:
              'linear-gradient(145deg, rgba(18, 24, 38, 0.9) 0%, rgba(13, 18, 31, 0.96) 100%)',
            border: '1px solid var(--border-glow)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.5rem',
              marginBottom: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flex: 1, minWidth: '260px' }}>
              <div>
                {project.featured && (
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.78rem',
                      fontWeight: '700',
                      color: 'var(--accent-amber)',
                      marginBottom: '0.35rem',
                    }}
                  >
                    <Sparkles size={14} />
                    Featured Project
                  </div>
                )}
                <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)', color: '#fff', marginBottom: '0.35rem' }}>
                  {project.title}
                </h1>
                <div style={{ color: 'var(--accent-cyan-light)', fontSize: '1rem', fontWeight: '600' }}>
                  {project.subtitle}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {project.playStoreUrl && (
                <a
                  href={project.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <Play size={14} style={{ fill: 'currentColor' }} />
                  <span>Google Play Store</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <ExternalLink size={14} />
                  <span>Live Website</span>
                </a>
              )}
            </div>
          </div>

          <p
            style={{
              fontSize: '1.02rem',
              color: 'var(--text-muted)',
              lineHeight: 1.75,
              marginBottom: '1.5rem',
            }}
          >
            {project.overview || project.description}
          </p>

          {/* Metrics Row */}
          {project.metrics && project.metrics.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {project.metrics.map((metric, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: '600',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '8px',
                    background: 'rgba(6, 182, 212, 0.1)',
                    border: '1px solid rgba(6, 182, 212, 0.25)',
                    color: '#e2e8f0',
                  }}
                >
                  {metric}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Interactive Architecture Section (when defined) */}
        {project.architectureFlow && project.architectureFlow.length > 0 && (
          <div style={{ marginBottom: '2rem' }}>
            <InteractiveArchitectureFlow
              key={project.id}
              nodes={project.architectureFlow}
              title="Interactive System Architecture"
            />
          </div>
        )}

        {/* Project Flow Section */}
        <div
          className="glass-card"
          style={{
            padding: '2rem',
            marginBottom: '2rem',
            background: 'rgba(13, 18, 31, 0.9)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.35rem' }}>
            <GitBranch size={20} style={{ color: 'var(--accent-cyan)' }} />
            <h2 style={{ fontSize: '1.4rem', color: '#fff' }}>Application Flow</h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1rem',
            }}
          >
            {flowSteps.map((item, idx) => {
              const stepObj =
                typeof item === 'string'
                  ? { step: String(idx + 1).padStart(2, '0'), title: `Step ${idx + 1}`, description: item }
                  : item;
              return (
                <div
                  key={idx}
                  style={{
                    padding: '1.25rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      fontWeight: '700',
                      color: 'var(--accent-cyan-light)',
                      marginBottom: '0.4rem',
                    }}
                  >
                    STEP {stepObj.step || String(idx + 1).padStart(2, '0')}
                  </div>
                  <h3 style={{ fontSize: '1.05rem', color: '#fff', marginBottom: '0.45rem' }}>
                    {stepObj.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                    {stepObj.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Features & Tech Stack Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem',
            marginBottom: '2rem',
          }}
        >
          {/* Features Card */}
          <div
            className="glass-card"
            style={{
              padding: '2rem',
              background: 'rgba(13, 18, 31, 0.9)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem' }}>
              <Layers size={20} style={{ color: 'var(--accent-emerald)' }} />
              <h2 style={{ fontSize: '1.35rem', color: '#fff' }}>Key Features</h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              {featureList.map((feature, idx) => {
                const featObj =
                  typeof feature === 'string' ? { title: feature, description: '' } : feature;
                return (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      gap: '0.75rem',
                      alignItems: 'flex-start',
                      padding: '0.9rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.06)',
                    }}
                  >
                    <CheckCircle2
                      size={18}
                      style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: '2px' }}
                    />
                    <div>
                      <div style={{ fontSize: '0.95rem', fontWeight: '600', color: '#f8fafc' }}>
                        {featObj.title}
                      </div>
                      {featObj.description && (
                        <div
                          style={{
                            fontSize: '0.86rem',
                            color: 'var(--text-muted)',
                            marginTop: '0.25rem',
                            lineHeight: 1.5,
                          }}
                        >
                          {featObj.description}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tech Stack & Architecture Card */}
          <div
            className="glass-card"
            style={{
              padding: '2rem',
              background: 'rgba(13, 18, 31, 0.9)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.75rem',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
                <Cpu size={20} style={{ color: 'var(--accent-purple)' }} />
                <h2 style={{ fontSize: '1.35rem', color: '#fff' }}>Technologies Used</h2>
              </div>

              {project.techDetails && project.techDetails.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {project.techDetails.map((group, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: '0.85rem 1rem',
                        borderRadius: 'var(--radius-sm)',
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(255, 255, 255, 0.06)',
                      }}
                    >
                      <div
                        style={{
                          fontSize: '0.78rem',
                          fontWeight: '700',
                          color: 'var(--accent-cyan-light)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.04em',
                          marginBottom: '0.45rem',
                        }}
                      >
                        {group.layer}
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                        {group.items.map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            style={{
                              padding: '0.28rem 0.7rem',
                              borderRadius: 'var(--radius-full)',
                              background: 'rgba(6, 182, 212, 0.1)',
                              border: '1px solid rgba(6, 182, 212, 0.25)',
                              color: '#e2e8f0',
                              fontSize: '0.8rem',
                              fontWeight: '600',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      style={{
                        padding: '0.4rem 0.95rem',
                        borderRadius: 'var(--radius-full)',
                        background: 'rgba(6, 182, 212, 0.1)',
                        border: '1px solid rgba(6, 182, 212, 0.3)',
                        color: 'var(--accent-cyan-light)',
                        fontSize: '0.84rem',
                        fontWeight: '600',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Architecture Deliverables */}
            {project.highlights && project.highlights.length > 0 && (
              <div>
                <h3 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '0.85rem' }}>
                  Architecture & Engineering Deliverables
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {project.highlights.map((highlight, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                      <CheckCircle2
                        size={16}
                        style={{ color: 'var(--accent-cyan)', flexShrink: 0, marginTop: '3px' }}
                      />
                      <span style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.55 }}>
                        {highlight}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
