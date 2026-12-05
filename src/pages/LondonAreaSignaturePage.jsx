import React, { useMemo } from 'react';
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
