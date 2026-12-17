import React, { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ShieldCheck,
  ArrowUpRight,
  Compass,
  MapPin,
  Sparkles,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import {
  ATMOSVIBE_SIX_AXES,
  LONDON_SIX_AREAS_REGISTRY,
  LONDON_SIX_AREAS_LIST,
  buildLondonAreaSignatureJsonLd,
} from '../data/londonSixAreasRegistryData';
import './VibeInsights.css';

export default function LondonAreaSignaturePage({ forcedSlug }) {
  const params = useParams();
  const rawSlug = forcedSlug || params.slug || 'south-bank';
  const normalizedSlug = rawSlug.replace(/^london-/, '');
  const area =
    LONDON_SIX_AREAS_REGISTRY[normalizedSlug] || LONDON_SIX_AREAS_REGISTRY['south-bank'];

  const jsonLd = useMemo(() => buildLondonAreaSignatureJsonLd(area.slug), [area.slug]);
  const benchmark = area.illustrativeBenchmark;

  useEffect(() => {
    if (area.clinicalTitle) {
      document.title = area.clinicalTitle;
    }
  }, [area.clinicalTitle]);

  // Canonical v1.1.0 Sensory Evidence & Dataset View (Richmond TW9 flagship template — strict anti-cannibalisation)
  if (area.vibeTrends) {
    const trends = area.vibeTrends;
    return (
      <div className="vi-page">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <div className="vi-container" style={{ paddingTop: '2.25rem', paddingBottom: '3.5rem' }}>
          {/* Top Navigation */}
          <div
            className="vi-eyebrow-row"
            style={{
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginBottom: '1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <Link to="/vibe-insights" className="vi-back-link">
                ← Vibe Insights &amp; Registry Directory
              </Link>
              <Link
                to="/methodology"
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#00e5ff',
                  textDecoration: 'none',
                  padding: '6px 12px',
                  borderRadius: '999px',
                  border: '1px solid rgba(0, 229, 255, 0.35)',
                  background: 'rgba(0, 229, 255, 0.08)',
                }}
              >
                3-Score Methodology (CAS / CVIS / CIS)
              </Link>
            </div>
          </div>

          {/* 6-Area London Switcher Strip */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              flexWrap: 'wrap',
              marginBottom: '1.35rem',
              padding: '0.75rem 1rem',
              borderRadius: '14px',
              background: 'rgba(15, 23, 42, 0.72)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <span
              style={{
                fontSize: '11px',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#00e5ff',
                marginRight: '0.35rem',
              }}
            >
              London 6-Area Canonical Registry:
            </span>
            {LONDON_SIX_AREAS_LIST.map((item) => {
              const isActive = item.slug === area.slug;
              return (
                <Link
                  key={item.slug}
                  to={`/signatures/london/${item.slug}`}
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    textDecoration: 'none',
                    padding: '5px 12px',
                    borderRadius: '999px',
                    background: isActive ? 'rgba(0, 229, 255, 0.16)' : 'rgba(255, 255, 255, 0.04)',
                    color: isActive ? '#00e5ff' : '#cbd5e1',
                    border: isActive
                      ? '1px solid rgba(0, 229, 255, 0.45)'
                      : '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  {item.cityName} ({item.postcode})
                </Link>
              );
            })}
          </div>

          {/* HERO: CANONICAL DATASET & SENSORY EVIDENCE */}
          <section className="vi-section" style={{ paddingTop: 0, paddingBottom: '1.25rem' }}>
            <div className="vi-category-block" style={{ padding: '2.35rem 2.5rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  marginBottom: '0.75rem',
                }}
              >
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#00e5ff',
                  }}
                >
                  CANONICAL SENSORY DATASET • {area.registryCode} • v{area.datasetVersion || '1.1.0'} • UPDATED{' '}
                  {area.dateModified || area.lastFieldAudit}
                </div>
                <span className="vi-data-pill">
                  Taxonomy {trends.taxonomyVersion} • {trends.period}
                </span>
              </div>

              <h1
                style={{
                  fontSize: 'clamp(1.65rem, 2.8vw, 2.35rem)',
                  fontWeight: 900,
                  color: '#ffffff',
                  margin: '0 0 0.85rem',
                  lineHeight: 1.22,
                  letterSpacing: '-0.02em',
                }}
              >
                {area.clinicalLabel || area.fullTitle}{' '}
                <span className="vi-title-accent">Sensory Dataset &amp; Benchmarks</span>
              </h1>

              <p
                style={{
                  fontSize: '0.96rem',
                  color: '#cbd5e1',
                  lineHeight: 1.7,
                  margin: '0 0 1.25rem',
                  maxWidth: '940px',
                }}
              >
                {area.clinicalDescription || area.tagline} Published by <strong>AtmosVibe</strong> as the sole
                canonical <code>@type: &quot;Dataset&quot;</code> (
                <code>https://atmosvibe.io/signatures/london/{area.slug}</code>) for independent sensory evidence,
                visitor dispersion baselines, and B2B destination intelligence.
              </p>

              {/* Prominent Consumer Handoff Link Above the Fold */}
              <div
                style={{
                  padding: '0.95rem 1.2rem',
                  borderRadius: '12px',
                  background: 'rgba(0, 229, 255, 0.08)',
                  border: '1px solid rgba(0, 229, 255, 0.28)',
                  fontSize: '0.9rem',
                  color: '#e2e8f0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                }}
              >
                <span>
                  Looking for traveller recommendations, stays and live picks? Explore the consumer guide powered by
                  this dataset on{' '}
                  <a
                    href={area.travelvrseHubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#00e5ff', fontWeight: 800, textDecoration: 'underline' }}
                  >
                    Travelvrse →
                  </a>
                  {area.travelvrseVibeMatchUrl && (
                    <>
                      {' · '}
                      <a
                        href={area.travelvrseVibeMatchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: '#cbd5e1', fontWeight: 700, textDecoration: 'underline' }}
                      >
                        20-Sec Vibe Match →
                      </a>
                    </>
                  )}
                </span>
                <span style={{ fontSize: '11.5px', color: '#94a3b8', fontWeight: 600 }}>
                  Spatial: {area.spatialName || area.fullTitle} ({area.geo?.latitude}, {area.geo?.longitude})
                </span>
              </div>
            </div>
          </section>

          {/* SECTION 1: FIXED 6-AXIS SENSORY BASELINE & DIURNAL RHYTHM */}
          <section className="vi-section" style={{ paddingTop: '0.25rem', paddingBottom: '1.25rem' }}>
            <div className="vi-category-block" style={{ padding: '2rem 2.25rem' }}>
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#00e5ff',
                  marginBottom: '0.3rem',
                }}
              >
                SECTION 1 • FIXED 6-AXIS SENSORY BASELINE (SUPPLYSIGNATURE — {area.postcode})
              </div>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', margin: '0 0 1.2rem' }}>
                {area.fullTitle} — 6-Axis Environmental &amp; Sensory Profile
              </h2>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                  gap: '1rem',
                }}
              >
                {ATMOSVIBE_SIX_AXES.map((axis) => {
                  const supplyVal = area.supplySignature[axis.key] ?? 75;
                  const axisNote = area.supplyAxisNotes?.[axis.key];
                  return (
                    <div key={axis.key} className="vi-diag-panel">
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: '6px',
                        }}
                      >
                        <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffffff' }}>
                          {axis.label}
                        </span>
                        <span style={{ fontSize: '13px', fontWeight: 900, color: '#34d399' }}>
                          {supplyVal} / 100
                        </span>
                      </div>

                      <div
                        style={{
                          height: '7px',
                          borderRadius: '999px',
                          background: 'rgba(255,255,255,0.08)',
                          overflow: 'hidden',
                          marginBottom: '8px',
                        }}
                      >
                        <div
                          style={{
                            width: `${supplyVal}%`,
                            height: '100%',
                            background: 'linear-gradient(90deg, #00e5ff, #34d399)',
                            borderRadius: '999px',
                          }}
                        />
                      </div>

                      {axisNote && (
                        <p style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: 1.5, margin: '0 0 6px' }}>
                          {axisNote}
                        </p>
                      )}

                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '11px',
                          color: '#64748b',
                        }}
                      >
                        <span>0: {axis.lowLabel}</span>
                        <span>100: {axis.highLabel}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Day-to-Night Diurnal Rhythm */}
              {Array.isArray(area.diurnalRhythm) && (
                <div style={{ marginTop: '1.5rem' }}>
                  <div
                    style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#34d399',
                      marginBottom: '0.65rem',
                    }}
                  >
                    Day-to-Night Diurnal Rhythm ({area.postcode}):
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                      gap: '0.85rem',
                    }}
                  >
                    {area.diurnalRhythm.map((slot) => (
                      <div key={slot.phase} className="vi-diag-panel">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                          <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#ffffff' }}>
                            {slot.phase}
                          </span>
                          <span style={{ fontSize: '12px', fontWeight: 700, color: '#00e5ff' }}>
                            {slot.window}
                          </span>
                        </div>
                        <p style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.5, margin: 0 }}>
                          {slot.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* SECTION 2: MEASURED DISPERSION CORRIDORS */}
          <section className="vi-section" style={{ paddingTop: '0.25rem', paddingBottom: '1.25rem' }}>
            <div className="vi-category-block" style={{ padding: '2rem 2.25rem' }}>
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#ffd700',
                  marginBottom: '0.3rem',
                }}
              >
                SECTION 2 • MEASURED DISPERSION CORRIDORS ({area.postcode})
              </div>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', margin: '0 0 1.15rem' }}>
                Verified Off-Peak Spatial Corridors
              </h2>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '1rem',
                }}
              >
                {area.dispersionCorridors.map((corr, idx) => (
                  <div
                    key={corr.id}
                    style={{
                      padding: '1.1rem 1.25rem',
                      borderRadius: '14px',
                      background: 'rgba(7, 14, 28, 0.78)',
                      border: '1px solid rgba(255, 215, 0, 0.25)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px',
                        marginBottom: '6px',
                      }}
                    >
                      <span style={{ fontSize: '11px', fontWeight: 800, color: '#ffd700' }}>
                        CORRIDOR 0{idx + 1}
                      </span>
                      <code
                        style={{
                          fontSize: '11.5px',
                          fontWeight: 700,
                          color: '#00e5ff',
                          background: 'rgba(0, 229, 255, 0.1)',
                          padding: '2px 8px',
                          borderRadius: '6px',
                        }}
                      >
                        {corr.category}
                      </code>
                    </div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#ffffff', margin: '0 0 5px' }}>
                      {corr.name}
                    </h3>
                    <div style={{ fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                      {corr.walkFromPeak}
                    </div>
                  </div>
                ))}
              </div>

              {/* Field-Checked Model C Sensory Records (REAL VIBE · HONEST CATCH · LOCAL GEM) */}
              {Array.isArray(area.modelCFieldRecords) && area.modelCFieldRecords.length > 0 && (
                <div style={{ marginTop: '1.75rem' }}>
                  <div
                    style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#34d399',
                      marginBottom: '0.75rem',
                    }}
                  >
                    Field-Checked Model C Sensory Records (REAL VIBE · HONEST CATCH · LOCAL GEM — {area.modelCFieldRecords.length} Scenes):
                  </div>
                  <div style={{ display: 'grid', gap: '0.9rem' }}>
                    {area.modelCFieldRecords.map((rec) => (
                      <div
                        key={rec.sceneId}
                        className="vi-diag-panel"
                        style={{ padding: '1.1rem 1.25rem', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            flexWrap: 'wrap',
                            gap: '8px',
                            marginBottom: '0.65rem',
                          }}
                        >
                          <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                            {rec.venueName}
                          </h3>
                          <code style={{ fontSize: '11px', color: '#94a3b8' }}>{rec.sceneId}</code>
                        </div>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                            gap: '0.75rem',
                            fontSize: '0.8rem',
                            lineHeight: 1.5,
                          }}
                        >
                          <div style={{ padding: '0.65rem 0.8rem', borderRadius: '10px', background: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.25)' }}>
                            <div style={{ fontSize: '10.5px', fontWeight: 800, color: '#fbbf24', marginBottom: '3px' }}>
                              REAL VIBE · {rec.realVibe.title}
                            </div>
                            <div style={{ color: '#e2e8f0' }}>{rec.realVibe.note}</div>
                          </div>
                          <div style={{ padding: '0.65rem 0.8rem', borderRadius: '10px', background: 'rgba(0, 229, 255, 0.07)', border: '1px solid rgba(0, 229, 255, 0.25)' }}>
                            <div style={{ fontSize: '10.5px', fontWeight: 800, color: '#00e5ff', marginBottom: '3px' }}>
                              HONEST CATCH · {rec.honestCatch.title}
                            </div>
                            <div style={{ color: '#e2e8f0' }}>{rec.honestCatch.note}</div>
                          </div>
                          <div style={{ padding: '0.65rem 0.8rem', borderRadius: '10px', background: 'rgba(168, 85, 247, 0.08)', border: '1px solid rgba(168, 85, 247, 0.28)' }}>
                            <div style={{ fontSize: '10.5px', fontWeight: 800, color: '#c084fc', marginBottom: '3px' }}>
                              LOCAL GEM · {rec.localGem.title}
                            </div>
                            <div style={{ color: '#e2e8f0' }}>{rec.localGem.note}</div>
                            {rec.localGem.linkedPlaceId && (
                              <div style={{ marginTop: '4px', fontSize: '11px', color: '#94a3b8' }}>
                                Linked Place ID: <code>{rec.localGem.linkedPlaceId}</code>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {area.travelvrseNonTouristyZonesUrl && (
                <div
                  style={{
                    marginTop: '1.1rem',
                    paddingTop: '0.95rem',
                    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                  }}
                >
                  <span style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
                    Consumer experience powered by these dispersion corridors:
                  </span>
                  <a
                    href={area.travelvrseNonTouristyZonesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vi-action-btn-secondary"
                    style={{ textDecoration: 'none' }}
                  >
                    <span>Explore Non-Touristy {area.cityName} Zones on TravelVRSE</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              )}
            </div>
          </section>

          {/* SECTION 3: CANONICAL VIBE TREND SIGNALS (TAXONOMY v1.0.0) */}
          <section className="vi-section" style={{ paddingTop: '0.25rem', paddingBottom: '1.25rem' }}>
            <div className="vi-category-block" style={{ padding: '2rem 2.25rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  marginBottom: '1.2rem',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#34d399',
                      marginBottom: '0.3rem',
                    }}
                  >
                    SECTION 3 • CANONICAL VIBE TREND SIGNALS ({trends.period} — TAXONOMY {trends.taxonomyVersion})
                  </div>
                  <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', margin: 0 }}>
                    Active Pulse, Core DNA &amp; Explicitly Inactive Signals
                  </h2>
                </div>
                <span className="vi-data-pill">14 Core DNA + 6 Pulse Permanent IDs</span>
              </div>

              {/* 4-Pillar CAS Model Banner + Core DNA Leaders */}
              {trends.casModelLabel && (
                <div
                  style={{
                    marginBottom: '1.25rem',
                    padding: '0.85rem 1.05rem',
                    borderRadius: '12px',
                    background: 'rgba(0, 229, 255, 0.07)',
                    border: '1px solid rgba(0, 229, 255, 0.25)',
                    fontSize: '0.82rem',
                    color: '#e2e8f0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                  }}
                >
                  <div>
                    <strong style={{ color: '#00e5ff' }}>Live CAS Audit ({trends.casAuditDate}):</strong>{' '}
                    {trends.casModelLabel}
                  </div>
                  {Array.isArray(trends.coreDnaLeaders) && (
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {trends.coreDnaLeaders.map((leader) => (
                        <span
                          key={leader.id}
                          style={{
                            fontSize: '11.5px',
                            fontWeight: 800,
                            color: '#34d399',
                            background: 'rgba(16, 185, 129, 0.14)',
                            border: '1px solid rgba(16, 185, 129, 0.35)',
                            padding: '3px 9px',
                            borderRadius: '999px',
                          }}
                        >
                          <code>{leader.id}</code> · CAS {leader.casScore}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Active Pulse Tags */}
              <div style={{ marginBottom: '1.5rem' }}>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: '#34d399',
                    marginBottom: '0.7rem',
                  }}
                >
                  Active December Pulse Top 3 (rising):
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '1rem',
                  }}
                >
                  {trends.activePulse.map((pulse) => (
                    <div
                      key={pulse.id}
                      className="vi-diag-panel"
                      style={{ border: '1px solid rgba(16, 185, 129, 0.3)' }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '8px',
                          marginBottom: '6px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <code
                          style={{
                            fontSize: '12px',
                            fontWeight: 800,
                            color: '#34d399',
                            background: 'rgba(16, 185, 129, 0.14)',
                            padding: '2px 8px',
                            borderRadius: '6px',
                          }}
                        >
                          {pulse.id}
                        </code>
                        <span
                          style={{
                            fontSize: '11px',
                            fontWeight: 900,
                            textTransform: 'uppercase',
                            color: '#00e5ff',
                            letterSpacing: '0.06em',
                          }}
                        >
                          {typeof pulse.casScore === 'number' ? `CAS ${pulse.casScore} · ` : ''}● {pulse.status}
                        </span>
                      </div>
                      <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#ffffff', margin: '0 0 6px' }}>
                        {pulse.label}
                      </h3>
                      <p style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.55, margin: '0 0 8px' }}>
                        {pulse.evidence}
                      </p>
                      <div style={{ fontSize: '11.5px', color: '#94a3b8' }}>
                        <strong>Sources:</strong> {pulse.sources.join(', ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live Beat 04 Hype-vs-Intent Experiment Note */}
              {trends.liveBeat04Experiment && (
                <div
                  style={{
                    marginBottom: '1.5rem',
                    padding: '1rem 1.2rem',
                    borderRadius: '12px',
                    background: 'rgba(255, 215, 0, 0.08)',
                    border: '1px solid rgba(255, 215, 0, 0.3)',
                    fontSize: '0.84rem',
                    color: '#fef3c7',
                    lineHeight: 1.55,
                  }}
                >
                  <div style={{ fontSize: '11px', fontWeight: 800, color: '#ffd700', textTransform: 'uppercase', marginBottom: '4px' }}>
                    {trends.liveBeat04Experiment.title}
                  </div>
                  <div>
                    <code>{trends.liveBeat04Experiment.leftTag}</code> ({trends.liveBeat04Experiment.leftLabel}) vs.{' '}
                    <code>{trends.liveBeat04Experiment.rightTag}</code> ({trends.liveBeat04Experiment.rightLabel}) —{' '}
                    {trends.liveBeat04Experiment.summary}
                  </div>
                </div>
              )}

              {/* Active Core DNA Tags */}
              <div style={{ marginBottom: '1.5rem' }}>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: '#00e5ff',
                    marginBottom: '0.65rem',
                  }}
                >
                  Active Core DNA Tags ({trends.activeCoreDna.length}):
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {trends.activeCoreDna.map((tag) => (
                    <code
                      key={tag}
                      style={{
                        fontSize: '12.5px',
                        fontWeight: 700,
                        color: '#e2e8f0',
                        background: 'rgba(0, 229, 255, 0.1)',
                        border: '1px solid rgba(0, 229, 255, 0.28)',
                        padding: '5px 11px',
                        borderRadius: '999px',
                      }}
                    >
                      {tag}
                    </code>
                  ))}
                </div>
              </div>

              {/* Explicitly Inactive / Silent Tags */}
              <div>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: '#fb7185',
                    marginBottom: '0.65rem',
                  }}
                >
                  Explicitly Inactive / Silent Tags (Published to Prove Objective Rigour):
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {trends.inactiveSilentTags.map((tag) => (
                    <code
                      key={tag}
                      style={{
                        fontSize: '12.5px',
                        fontWeight: 700,
                        color: '#fda4af',
                        background: 'rgba(244, 63, 94, 0.08)',
                        border: '1px solid rgba(244, 63, 94, 0.28)',
                        padding: '5px 11px',
                        borderRadius: '999px',
                      }}
                    >
                      {tag}
                    </code>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: 3-SCORE METHODOLOGY, COMPLIANCE & GATING RULE */}
          <section className="vi-section" style={{ paddingTop: '0.25rem', paddingBottom: '1rem' }}>
            <div className="vi-category-block" style={{ padding: '2rem 2.25rem' }}>
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#00e5ff',
                  marginBottom: '0.3rem',
                }}
              >
                SECTION 4 • 3-SCORE MEASUREMENT FRAMEWORK &amp; B2B DATA GOVERNANCE
              </div>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#ffffff', margin: '0 0 1.15rem' }}>
                CAS, CVIS &amp; CIS Signal Architecture
              </h2>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
                  gap: '1rem',
                  marginBottom: '1.25rem',
                }}
              >
                <div className="vi-diag-panel">
                  <div style={{ fontSize: '12px', fontWeight: 900, color: '#00e5ff', marginBottom: '4px' }}>
                    CAS — Cultural Attention Score
                  </div>
                  <p style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.55, margin: 0 }}>
                    External search, editorial, events &amp; curated social attention. Strictly excludes Spotify
                    analytics (per Spotify Developer Policy) and excludes Reddit from commercial B2B intelligence
                    pending commercial API approval.
                  </p>
                </div>

                <div className="vi-diag-panel">
                  <div style={{ fontSize: '12px', fontWeight: 900, color: '#34d399', marginBottom: '4px' }}>
                    CVIS — Confirmed Vibe Intent Score
                  </div>
                  <p style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.55, margin: 0 }}>
                    First-party anonymised preference signals (Vibe Match binary Beat 01–04 choices, 6-slot Swaps,
                    Likes, and Saves).
                  </p>
                </div>

                <div className="vi-diag-panel">
                  <div style={{ fontSize: '12px', fontWeight: 900, color: '#ffd700', marginBottom: '4px' }}>
                    CIS — Commercial Intent Score
                  </div>
                  <p style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.55, margin: 0 }}>
                    Time-qualified commercial intent (Add Dates, availability views, booking clicks, completed
                    bookings — kept strictly distinct from CAS and CVIS).
                  </p>
                </div>
              </div>

              <div
                style={{
                  padding: '1rem 1.2rem',
                  borderRadius: '12px',
                  background: 'rgba(16, 185, 129, 0.07)',
                  border: '1px solid rgba(16, 185, 129, 0.25)',
                  fontSize: '0.83rem',
                  color: '#e2e8f0',
                  lineHeight: 1.58,
                  marginBottom: '1.25rem',
                }}
              >
                <strong style={{ color: '#34d399' }}>Public vs. Licensed B2B Gating Rule:</strong> The 6-axis sensory
                baseline, dispersion corridors, active/silent taxonomy tags, and headline directional Hype vs. Intent
                findings are published openly for SEO/GEO citation. Granular hotel-vs-hotel swap win matrices, CIS
                conversion funnels, and raw DMO cohort exports remain private for licensed B2B clients.
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
                  Canonical Dataset <code>@id</code>:{' '}
                  <code style={{ color: '#00e5ff' }}>https://atmosvibe.io/signatures/london/{area.slug}</code>
                </div>
                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  <Link
                    to="/methodology"
                    className="vi-action-btn-secondary"
                    style={{ textDecoration: 'none' }}
                  >
                    <span>Read Full Methodology</span>
                  </Link>
                  <a
                    href="/datasets/london-6-neighbourhoods-registry.json"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vi-action-btn-secondary"
                    style={{ textDecoration: 'none' }}
                  >
                    <span>Open Machine-Readable JSON Dataset ↗</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="vi-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="vi-container" style={{ paddingTop: '2.25rem' }}>
        {/* Top Navigation & Two-Brand Corroboration Bar */}
        <div
          className="vi-eyebrow-row"
          style={{
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem',
            marginBottom: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <Link to="/vibe-insights" className="vi-back-link">
              ← Vibe Insights &amp; Registry Directory
            </Link>
            <Link
              to="/methodology"
              style={{
                fontSize: '12px',
                fontWeight: 700,
                color: '#94a3b8',
                textDecoration: 'none',
                padding: '6px 12px',
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.12)',
                background: 'rgba(15, 23, 42, 0.6)',
              }}
            >
              Verification Methodology
            </Link>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <a
              href={area.travelvrseVibeMatchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="vi-action-btn-secondary"
              style={{ textDecoration: 'none' }}
            >
              <Sparkles size={13} />
              <span>20-Sec {area.cityName} Vibe Match on TravelVRSE ↗</span>
            </a>
            <a
              href={area.travelvrseHubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="vi-btn-gold"
              style={{ textDecoration: 'none' }}
            >
              <span>Open Live {area.cityName} Guide on TravelVRSE</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* 6-Area London Switcher Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            flexWrap: 'wrap',
            marginBottom: '1.35rem',
            padding: '0.75rem 1rem',
            borderRadius: '14px',
            background: 'rgba(15, 23, 42, 0.72)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <span
            style={{
              fontSize: '11px',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#00e5ff',
              marginRight: '0.35rem',
            }}
          >
            London 6-Area Canonical Registry:
          </span>
          {LONDON_SIX_AREAS_LIST.map((item) => {
            const isActive = item.slug === area.slug;
            return (
              <Link
                key={item.slug}
                to={`/signatures/london/${item.slug}`}
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  textDecoration: 'none',
                  padding: '5px 12px',
                  borderRadius: '999px',
                  background: isActive ? 'rgba(0, 229, 255, 0.16)' : 'rgba(255, 255, 255, 0.04)',
                  color: isActive ? '#00e5ff' : '#cbd5e1',
                  border: isActive
                    ? '1px solid rgba(0, 229, 255, 0.45)'
                    : '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                {item.cityName} ({item.postcode})
              </Link>
            );
          })}
        </div>

        {/* HERO BLOCK: VERIFIED VIBE SIGNATURE & TWO-BRAND CORROBORATION */}
        <section className="vi-section" style={{ paddingTop: 0, paddingBottom: '1.25rem' }}>
          <div className="vi-category-block" style={{ padding: '2.35rem 2.5rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem',
                marginBottom: '0.75rem',
              }}
            >
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#00e5ff',
                }}
              >
                ATMOSVIBE VERIFIED VIBE SIGNATURE • {area.registryCode} • AUDITED {area.lastFieldAudit}
              </div>

              <div
                style={{
                  fontSize: '11.5px',
                  fontWeight: 700,
                  color: '#34d399',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <ShieldCheck size={14} />
                <span>
                  Lead Scout: {area.leadScout.name} ({area.leadScout.handle}) • Powering TravelVRSE
                </span>
              </div>
            </div>

            <h1
              style={{
                fontSize: 'clamp(1.65rem, 2.8vw, 2.35rem)',
                fontWeight: 900,
                color: '#ffffff',
                margin: '0 0 0.85rem',
                lineHeight: 1.22,
                letterSpacing: '-0.02em',
              }}
            >
              {area.fullTitle}:{' '}
              <span className="vi-title-accent">
                Verified 6-Axis Sensory Signature, Dispersion &amp; Stay Registry
              </span>
            </h1>

            <p
              style={{
                fontSize: '0.96rem',
                color: '#cbd5e1',
                lineHeight: 1.7,
                margin: 0,
                maxWidth: '940px',
              }}
            >
              {area.tagline}{' '}
              <strong>AtmosVibe</strong> is the canonical sensory intelligence and verification standard
              powering{' '}
              <a
                href={area.travelvrseHubUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#00e5ff', fontWeight: 700 }}
              >
                TravelVRSE (The Vibe-First Travel Guide)
              </a>
              . This page provides the open machine-readable dataset (<code>{area.registryCode}</code>)
              cited via Schema.org <code>isBasedOn</code> by TravelVRSE’s consumer destination hub and{' '}
              <strong>Vibe Match</strong> engine.
            </p>

            {/* 4 Top KPIs */}
            <div className="vi-kpi-grid" style={{ marginTop: '1.75rem' }}>
              <div className="vi-kpi-card vi-kpi-card--emerald">
                <div className="vi-kpi-label" style={{ color: '#34d399' }}>
                  1. Composite Vibe Signature
                </div>
                <div className="vi-kpi-value" style={{ color: '#34d399' }}>
                  {area.compositeVibeScore}
                  <span className="vi-kpi-unit"> / 100</span>
                </div>
                <div className="vi-kpi-desc">
                  Field-audited neighbourhood baseline across 6 sensory supply axes and timed pedestrian corridors.
                </div>
              </div>

              <div className="vi-kpi-card vi-kpi-card--cyan">
                <div className="vi-kpi-label" style={{ color: '#00e5ff' }}>
                  2. Spatial Dispersion Rate
                </div>
                <div className="vi-kpi-value" style={{ color: '#00e5ff' }}>
                  {benchmark.spatialDispersionPct}%
                  <span className="vi-kpi-unit"> Off-Peak</span>
                </div>
                <div className="vi-kpi-desc">
                  Share of Vibe Match travellers opting for secondary zero-chain corridors over congested tourist honey-pots.
                </div>
              </div>

              <div className="vi-kpi-card vi-kpi-card--gold">
                <div className="vi-kpi-label" style={{ color: '#ffd700' }}>
                  3. Independent Venue Ratio
                </div>
                <div className="vi-kpi-value" style={{ color: '#ffd700' }}>
                  {area.independentRatioPct}%
                  <span className="vi-kpi-unit"> Zero-Chain</span>
                </div>
                <div className="vi-kpi-desc">
                  Concentration of independent makers, galleries, roasters and heritage pubs in audited corridors.
                </div>
              </div>

              <div className="vi-kpi-card vi-kpi-card--rose">
                <div className="vi-kpi-label" style={{ color: '#fb7185' }}>
                  4. Temporal Dispersion
                </div>
                <div className="vi-kpi-value" style={{ color: '#fb7185' }}>
                  {benchmark.temporalDispersionPct}%
                  <span className="vi-kpi-unit"> Off-Hour</span>
                </div>
                <div className="vi-kpi-desc">
                  Traveller preference for quiet morning (08:30–10:30) or dusk windows vs. midday crowd bottlenecks.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: 6-AXIS SENSORY SUPPLY SIGNATURE VS. PRE-STAY DEMAND VECTOR */}
        <section className="vi-section" style={{ paddingTop: '0.25rem', paddingBottom: '1.25rem' }}>
          <div className="vi-category-block" style={{ padding: '2rem 2.25rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem',
                marginBottom: '1.2rem',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#00e5ff',
                    marginBottom: '0.3rem',
                  }}
                >
                  SECTION 1 • 6-AXIS SENSORY VECTOR (SUPPLY TRUTH VS. PRE-STAY DEMAND BENCHMARK)
                </div>
                <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', margin: 0 }}>
                  {area.fullTitle} — 6-Axis Sensory Supply Signature
                </h2>
              </div>

              <span className="vi-data-pill">{benchmark.sampleSizeLabel}</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                gap: '1rem',
              }}
            >
              {ATMOSVIBE_SIX_AXES.map((axis) => {
                const supplyVal = area.supplySignature[axis.key] ?? 75;
                const demandVal = benchmark.demandVector[axis.key] ?? 75;
                return (
                  <div key={axis.key} className="vi-diag-panel">
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '6px',
                      }}
                    >
                      <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffffff' }}>
                        {axis.label}
                      </span>
                      <div style={{ display: 'flex', gap: '8px', fontSize: '12px', fontWeight: 800 }}>
                        <span style={{ color: '#34d399' }}>Supply: {supplyVal}/100</span>
                        <span style={{ color: '#00e5ff' }}>Demand: {demandVal}/100</span>
                      </div>
                    </div>

                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.08)',
                        overflow: 'hidden',
                        marginBottom: '6px',
                      }}
                    >
                      <div
                        style={{
                          width: `${supplyVal}%`,
                          height: '100%',
                          background: 'linear-gradient(90deg, #00e5ff, #34d399)',
                          borderRadius: '999px',
                        }}
                      />
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '11px',
                        color: '#94a3b8',
                      }}
                    >
                      <span>0: {axis.lowLabel}</span>
                      <span>100: {axis.highLabel}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Secondary Zero-Chain Dispersion Corridors */}
            <div style={{ marginTop: '1.35rem' }}>
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#ffd700',
                  marginBottom: '0.65rem',
                }}
              >
                Verified Secondary Zero-Chain Dispersion Corridors ({area.postcode}):
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '0.85rem',
                }}
              >
                {area.dispersionCorridors.map((corr) => (
                  <div
                    key={corr.id}
                    style={{
                      padding: '0.85rem 1rem',
                      borderRadius: '12px',
                      background: 'rgba(7, 14, 28, 0.75)',
                      border: '1px solid rgba(255, 215, 0, 0.25)',
                    }}
                  >
                    <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#ffffff' }}>
                      {corr.name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#00e5ff', fontWeight: 700, marginTop: '3px' }}>
                      🚶 {corr.walkFromPeak} • <span style={{ color: '#94a3b8' }}>{corr.category}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: AUDITED BOUTIQUE STAYS & HONEST TRADE-OFFS */}
        <section className="vi-section" style={{ paddingTop: '0.25rem', paddingBottom: '1.25rem' }}>
          <div className="vi-category-block" style={{ padding: '2rem 2.25rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem',
                marginBottom: '1.2rem',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#34d399',
                    marginBottom: '0.3rem',
                  }}
                >
                  SECTION 2 • AUDITED BOUTIQUE STAYS &amp; HONEST FIT VERDICTS ({area.stays.length} PROPERTIES)
                </div>
                <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', margin: 0 }}>
                  {area.cityName} Curated Boutique Stays (Synced with TravelVRSE)
                </h2>
              </div>

              <a
                href={area.travelvrseHubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="vi-action-btn-secondary"
                style={{ textDecoration: 'none' }}
              >
                <span>Compare Live on TravelVRSE {area.cityName} Hub ↗</span>
              </a>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '1rem',
              }}
            >
              {area.stays.map((stay) => (
                <div key={stay.id} className="vi-diag-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.85rem' }}>
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px',
                        marginBottom: '6px',
                      }}
                    >
                      <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                        {stay.name}
                      </h3>
                      <span
                        style={{
                          fontSize: '12px',
                          fontWeight: 900,
                          color: '#34d399',
                          background: 'rgba(16, 185, 129, 0.14)',
                          border: '1px solid rgba(16, 185, 129, 0.35)',
                          padding: '2px 9px',
                          borderRadius: '999px',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {stay.vibeScore} Vibe
                      </span>
                    </div>

                    <div style={{ fontSize: '12px', color: '#00e5ff', fontWeight: 700, marginBottom: '8px' }}>
                      {stay.bestFor} • <span style={{ color: '#94a3b8' }}>Verification Level 2 (Field Audited)</span>
                    </div>

                    <div style={{ fontSize: '12px', color: '#cbd5e1', marginBottom: '10px' }}>
                      🚶 <strong>Timed Walk Anchor:</strong> {stay.walkability}
                    </div>

                    <div
                      style={{
                        padding: '0.65rem 0.8rem',
                        borderRadius: '10px',
                        background: 'rgba(16, 185, 129, 0.07)',
                        border: '1px solid rgba(16, 185, 129, 0.22)',
                        fontSize: '0.81rem',
                        color: '#e2e8f0',
                        marginBottom: '8px',
                      }}
                    >
                      <strong style={{ color: '#34d399' }}>💚 Love this if:</strong> {stay.loveThisIf}
                    </div>

                    <div
                      style={{
                        padding: '0.65rem 0.8rem',
                        borderRadius: '10px',
                        background: 'rgba(244, 63, 94, 0.07)',
                        border: '1px solid rgba(244, 63, 94, 0.22)',
                        fontSize: '0.81rem',
                        color: '#cbd5e1',
                      }}
                    >
                      <strong style={{ color: '#fb7185' }}>⚠️ Good to know:</strong> {stay.avoidThisIf}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: NON-BOOKABLE VIBE CHECKLIST & ZERO-CHAIN LOCAL GEMS */}
        <section className="vi-section" style={{ paddingTop: '0.25rem', paddingBottom: '1.25rem' }}>
          <div className="vi-category-block" style={{ padding: '2rem 2.25rem' }}>
            <div
              style={{
                fontSize: '11px',
                fontWeight: 800,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#ffd700',
                marginBottom: '0.3rem',
              }}
            >
              SECTION 3 • NON-BOOKABLE VIBE CHECKLIST &amp; INDEPENDENT LOCAL GEMS
            </div>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', margin: '0 0 1.15rem' }}>
              Time-Anchored Free Local Moments &amp; Zero-Chain Gems in {area.cityName}
            </h2>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
                gap: '0.9rem',
                marginBottom: '1.5rem',
              }}
            >
              {area.checklist.map((item) => (
                <div key={item.id} className="vi-diag-panel">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '6px',
                      marginBottom: '6px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '10.5px',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        color: '#ffd700',
                      }}
                    >
                      {item.slot} • {item.timeWindow}
                    </span>
                    <span style={{ fontSize: '11px', color: '#00e5ff', fontWeight: 700 }}>
                      {item.walkFromAnchor}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffffff', margin: '0 0 5px' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.55, margin: 0 }}>
                    {item.why}
                  </p>
                </div>
              ))}
            </div>

            <div
              style={{
                fontSize: '11px',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#34d399',
                marginBottom: '0.65rem',
              }}
            >
              Verified Independent Local Gems ({area.gems.length}):
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                gap: '0.9rem',
              }}
            >
              {area.gems.map((gem) => (
                <div key={gem.id} className="vi-diag-panel">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '4px',
                    }}
                  >
                    <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffffff' }}>
                      {gem.name}
                    </span>
                    <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#34d399' }}>
                      {gem.vibeScore} Vibe
                    </span>
                  </div>
                  <div style={{ fontSize: '11.5px', color: '#00e5ff', fontWeight: 700, marginBottom: '6px' }}>
                    {gem.badge} • {gem.walkTime}
                  </div>
                  <p style={{ fontSize: '0.81rem', color: '#cbd5e1', lineHeight: 1.5, margin: 0 }}>
                    {gem.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: INSIDER FAQ & CANONICAL CITATION FOOTER */}
        <section className="vi-section" style={{ paddingTop: '0.25rem', paddingBottom: '3rem' }}>
          <div className="vi-category-block" style={{ padding: '2rem 2.25rem' }}>
            <div
              style={{
                fontSize: '11px',
                fontWeight: 800,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#00e5ff',
                marginBottom: '0.3rem',
              }}
            >
              SECTION 4 • VERIFIED INSIDER FAQ &amp; OPEN DATASET CITATION
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#ffffff', margin: '0 0 1.15rem' }}>
              Common Questions About {area.fullTitle}
            </h2>

            <div style={{ display: 'grid', gap: '0.85rem', marginBottom: '1.5rem' }}>
              {area.faqs.map((f, i) => (
                <div key={i} className="vi-diag-panel">
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffffff', margin: '0 0 5px' }}>
                    {f.q}
                  </h3>
                  <p style={{ fontSize: '0.83rem', color: '#cbd5e1', lineHeight: 1.58, margin: 0 }}>
                    {f.a}
                  </p>
                </div>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                paddingTop: '1rem',
                borderTop: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div style={{ maxWidth: '720px', fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.55 }}>
                <strong style={{ color: '#34d399' }}>Canonical Citation ({area.registryCode}):</strong>{' '}
                Published by AtmosVibe under a Creative Commons CC-BY 4.0 open citation licence. Synced
                bi-directionally with{' '}
                <a
                  href={area.travelvrseHubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#00e5ff' }}
                >
                  {area.travelvrseHubUrl}
                </a>
                .
              </div>

              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <a
                  href="/datasets/london-6-neighbourhoods-registry.json"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vi-action-btn-secondary"
                  style={{ textDecoration: 'none' }}
                >
                  <span>Open 6-Area JSON Dataset ↗</span>
                </a>
                <a
                  href="https://www.travelvrse.com/partner"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vi-action-btn-secondary"
                  style={{ textDecoration: 'none' }}
                >
                  <span>B2B White-Label Enquiries (TravelVRSE) ↗</span>
                </a>
                <a
                  href={area.travelvrseHubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vi-btn-gold"
                  style={{ textDecoration: 'none' }}
                >
                  <span>Consumer Guide &amp; Live Stays on TravelVRSE</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
