import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowUpRight, ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  REGISTRY_URLS,
  ATMOSVIBE_METHODOLOGY_DATA,
  SOUTH_BANK_DESTINATION_SIGNATURE,
  buildMethodologyJsonLd,
} from '../data/southBankRegistryData';
import './VibeInsights.css';

export default function MethodologyPage() {
  const jsonLd = useMemo(() => buildMethodologyJsonLd(), []);

  return (
    <div className="vi-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="vi-container" style={{ paddingTop: '2.25rem', paddingBottom: '3.5rem' }}>
        <div
          className="vi-eyebrow-row"
          style={{
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem',
            marginBottom: '1.25rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <Link to="/vibe-insights" className="vi-back-link">
              ← Vibe Insights Directory
            </Link>
            <Link
              to="/signatures/london/richmond"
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
              Inspect Richmond, London (TW9) Canonical Signature →
            </Link>
            <Link
              to="/registry/london-south-bank"
              style={{
                fontSize: '12px',
                fontWeight: 700,
                color: '#94a3b8',
                textDecoration: 'none',
                padding: '6px 12px',
                borderRadius: '999px',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                background: 'rgba(15, 23, 42, 0.6)',
              }}
            >
              South Bank (SE1) Registry →
            </Link>
          </div>
        </div>

        <section className="vi-section" style={{ paddingTop: 0 }}>
          <div className="vi-category-block" style={{ padding: '2.5rem' }}>
            <div
              style={{
                fontSize: '11px',
                fontWeight: 800,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#00e5ff',
                marginBottom: '0.6rem',
              }}
            >
              ATMOSVIBE VERIFICATION PROTOCOL • {ATMOSVIBE_METHODOLOGY_DATA.code} • UPDATED{' '}
              {ATMOSVIBE_METHODOLOGY_DATA.lastUpdated}
            </div>

            <h1
              style={{
                fontSize: 'clamp(1.65rem, 2.8vw, 2.3rem)',
                fontWeight: 900,
                color: '#ffffff',
                margin: '0 0 1rem',
                lineHeight: 1.22,
              }}
            >
              {ATMOSVIBE_METHODOLOGY_DATA.title}
            </h1>

            <p style={{ fontSize: '0.96rem', color: '#cbd5e1', lineHeight: 1.72, margin: '0 0 1.75rem', maxWidth: '900px' }}>
              {ATMOSVIBE_METHODOLOGY_DATA.subtitle}
            </p>

            {/* 3-Score Measurement Framework (CAS / CVIS / CIS) */}
            {Array.isArray(ATMOSVIBE_METHODOLOGY_DATA.threeScoreFramework) && (
              <div style={{ marginBottom: '2rem' }}>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#34d399',
                    marginBottom: '0.75rem',
                  }}
                >
                  3-SCORE MEASUREMENT FRAMEWORK (STRICTLY SEPARATED METRICS)
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                    gap: '1rem',
                  }}
                >
                  {ATMOSVIBE_METHODOLOGY_DATA.threeScoreFramework.map((score) => (
                    <div
                      key={score.code}
                      className="vi-diag-panel"
                      style={{
                        padding: '1.25rem 1.35rem',
                        border: '1px solid rgba(0, 229, 255, 0.22)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span
                          style={{
                            fontSize: '12px',
                            fontWeight: 900,
                            letterSpacing: '0.08em',
                            color: '#00e5ff',
                            background: 'rgba(0, 229, 255, 0.12)',
                            padding: '3px 9px',
                            borderRadius: '999px',
                          }}
                        >
                          {score.code}
                        </span>
                        <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 700 }}>{score.scope}</span>
                      </div>
                      <h2 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.45rem' }}>
                        {score.name}
                      </h2>
                      <p style={{ fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.58, margin: 0 }}>
                        {score.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: 'grid', gap: '1.15rem' }}>
              {ATMOSVIBE_METHODOLOGY_DATA.pillars.map((pillar) => (
                <div key={pillar.id} className="vi-diag-panel" style={{ padding: '1.35rem 1.5rem' }}>
                  <h2 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.5rem' }}>
                    {pillar.title}
                  </h2>
                  <p style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.65, margin: 0 }}>
                    {pillar.summary}
                  </p>
                </div>
              ))}
            </div>

            {ATMOSVIBE_METHODOLOGY_DATA.gatingRule && (
              <div
                style={{
                  marginTop: '1.5rem',
                  padding: '1.25rem 1.5rem',
                  borderRadius: '14px',
                  background: 'rgba(56, 189, 248, 0.08)',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#38bdf8', textTransform: 'uppercase', marginBottom: '6px' }}>
                  Public SEO/GEO vs. Licensed B2B Intelligence Gating Rule
                </div>
                <p style={{ fontSize: '0.86rem', color: '#e2e8f0', lineHeight: 1.6, margin: 0 }}>
                  {ATMOSVIBE_METHODOLOGY_DATA.gatingRule}
                </p>
              </div>
            )}

            <div
              style={{
                marginTop: '1.5rem',
                padding: '1.35rem 1.5rem',
                borderRadius: '14px',
                background: 'rgba(16, 185, 129, 0.07)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
              }}
            >
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#34d399', textTransform: 'uppercase', marginBottom: '6px' }}>
                Editorial Independence, UK CMA / DMCC Act &amp; Platform Data Compliance
              </div>
              <p style={{ fontSize: '0.86rem', color: '#e2e8f0', lineHeight: 1.6, margin: 0 }}>
                {ATMOSVIBE_METHODOLOGY_DATA.editorialDisclosure}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
