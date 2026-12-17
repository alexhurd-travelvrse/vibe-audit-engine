import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Compass,
  Database,
  Footprints,
  HelpCircle,
  Layers,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { LONDON_SIX_AREAS_REGISTRY } from '../data/londonSixAreasRegistryData';
import './VibeInsights.css';

const FORMSPREE_ENDPOINT =
  import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/xaqlrjor';

export const VIBE_API_FAQS = [
  {
    q: 'Why do travel brands need local vibe and experiences data if they already have star ratings and guest reviews?',
    a: 'Star ratings and hotel reviews describe the room, not the street outside. In our December 2026 audit across six London neighbourhoods, the top local area pull averaged 84 out of 100 across UK search, AI recommendations, editorial press and social video, while hotel and stay attention averaged just 12 out of 100. Adding structured local vibe data lets brands meet travellers where their search actually begins.',
  },
  {
    q: 'How can an OTA or booking platform use the Vibe API to improve conversion?',
    a: 'OTAs and booking engines can ingest AtmosVibe 6-axis sensory baselines, active seasonal Pulse tags (such as festive markets or winter light walks) and timed walking corridors directly onto search and property pages. Instead of showing identical white-bed thumbnails, brands match travellers to the exact neighbourhood feel they want and surface what sits two to six minutes outside the hotel door.',
  },
  {
    q: 'How do DMOs and Business Improvement Districts use AtmosVibe data for visitor dispersion?',
    a: 'DMOs use AtmosVibe to map measured walking corridors off congested headline landmarks (for example, 60 metres across Richmond Green to The Coach & Horses, or 6 minutes east of Borough Market to Bermondsey Street and White Cube) paired with quiet time-of-day windows and live Hype-vs-Intent testing. That turns dispersion from a static PDF into machine-readable data that hotels, apps and AI assistants can surface.',
  },
  {
    q: 'How do hotel groups leverage local vibe data without losing their brand voice?',
    a: 'In our London 10 boutique hotel audit, properties scored 88.4 out of 100 at marketing their own internal rooms and bars online, but dropped to 45.5 out of 100 on local neighbourhood storytelling (with only 16% of Booking.com Top-5 photos showing destination context). Licensing AtmosVibe gives hotel marketing and digital teams verified local corridors, diurnal windows and seasonal demand signals that plug into their own brand design and copy.',
  },
  {
    q: 'What is the difference between CAS, CVIS and CIS, and how is data compliance handled?',
    a: 'AtmosVibe separates three distinct metrics: Cultural Attention Score (CAS: Google UK Search 30%, Gemini GEO 30%, UK Editorial News RSS 20% and Social Pulse 20%, strictly excluding Spotify analytics per Spotify Developer Policy and excluding Reddit pending commercial API approval), Confirmed Vibe Intent Score (CVIS: first-party anonymised preference choices, swaps and saves) and Commercial Intent Score (CIS: time-qualified date selection and booking clicks). Public datasets cover sensory baselines, corridors and headline trends; granular swap win matrices, CIS funnels and DMO cohort exports are reserved for licensed B2B clients.',
  },
  {
    q: 'Will AtmosVibe compete with licensees on consumer Google searches?',
    a: 'No. AtmosVibe operates strictly as a clinical B2B sensory dataset and benchmark authority (the Intel Inside layer). We do not publish hotel prices, booking links or consumer travel listicles. Licensees like Travelvrse own 100% of consumer search positioning, traveller UX and booking revenue while citing AtmosVibe datasets via Schema.org WebPage.isBasedOn.',
  },
];

const PREVIEW_SLUGS = ['richmond', 'south-bank', 'borough-bermondsey'];

export function buildVibeApiJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.atmosvibe.io/vibe-api',
        name: 'AtmosVibe Vibe API & Travelvrse Case Study | B2B Local Vibe & Experiences Data',
        description:
          'License structured local vibe, sensory baselines, timed dispersion corridors and 4-pillar Cultural Attention data. See how Travelvrse powers Vibe Match and Vibe Walk on the AtmosVibe API.',
        url: 'https://www.atmosvibe.io/vibe-api',
        publisher: { '@id': 'https://atmosvibe.io/#organization' },
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.atmosvibe.io/vibe-api#faq',
        mainEntity: VIBE_API_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };
}

export default function VibeApiPage() {
  const [selectedSlug, setSelectedSlug] = useState('richmond');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    orgType: 'Hotel Group / Independent Hotel',
    useCase: 'Vibe Match & Pre-Stay Discovery',
    targetCities: '',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState('idle'); // 'idle' | 'success' | 'error'

  useEffect(() => {
    document.title = 'Vibe API & Travelvrse Case Study | AtmosVibe B2B Sensory Data';
  }, []);

  const jsonLd = useMemo(() => buildVibeApiJsonLd(), []);

  const samplePayload = useMemo(() => {
    const area =
      LONDON_SIX_AREAS_REGISTRY[selectedSlug] || LONDON_SIX_AREAS_REGISTRY.richmond;
    return {
      datasetId: `https://atmosvibe.io/signatures/london/${area.slug}`,
      registryCode: area.registryCode,
      version: area.datasetVersion || '1.1.0',
      taxonomyVersion: area.taxonomyVersion || '1.0.0',
      dateModified: area.dateModified || '2026-12-10',
      area: area.spatialName || area.fullTitle,
      supplySignature: area.supplySignature,
      dispersionCorridors: area.dispersionCorridors,
      diurnalRhythm: area.diurnalRhythm,
      vibeTrends: {
        period: area.vibeTrends?.period,
        coreDnaLeaders: area.vibeTrends?.coreDnaLeaders,
        activePulse: area.vibeTrends?.activePulse?.map((p) => ({
          id: p.id,
          label: p.label,
          casScore: p.casScore,
          status: p.status,
        })),
        inactiveSilentTags: area.vibeTrends?.inactiveSilentTags,
      },
    };
  }, [selectedSlug]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitState('idle');
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          form_type: 'AtmosVibe B2B Vibe API & Travelvrse Case Study Enquiry',
          source_page: 'https://www.atmosvibe.io/vibe-api',
          submitted_at: new Date().toISOString(),
        }),
      });
      if (res.ok) {
        setSubmitState('success');
      } else {
        setSubmitState('error');
      }
    } catch {
      setSubmitState('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '11px 14px',
    borderRadius: '10px',
    border: '1px solid rgba(255, 255, 255, 0.14)',
    background: 'rgba(5, 10, 22, 0.88)',
    color: '#f8fafc',
    fontSize: '0.9rem',
    outline: 'none',
    boxSizing: 'border-box',
  };

  const labelStyle = {
    display: 'block',
    fontSize: '11.5px',
    fontWeight: 700,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    color: '#94a3b8',
    marginBottom: '6px',
  };

  return (
    <div className="vi-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="vi-container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
        {/* HERO SECTION */}
        <section className="vi-section" style={{ paddingTop: 0, paddingBottom: '1.5rem' }}>
          <div className="vi-category-block" style={{ padding: '2.5rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem',
                marginBottom: '0.85rem',
              }}
            >
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#00e5ff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <Database size={14} />
                ATMOSVIBE B2B VIBE API • SENSORY DATASETS &amp; LOCAL EXPERIENCES INTELLIGENCE
              </span>
              <span className="vi-data-pill">Taxonomy v1.0.0 • 6 London Datasets Live</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)',
                fontWeight: 900,
                color: '#ffffff',
                margin: '0 0 1rem',
                lineHeight: 1.18,
                letterSpacing: '-0.02em',
                maxWidth: '920px',
              }}
            >
              Put Structured Local Vibe &amp; Experiences Data{' '}
              <span className="vi-title-accent">Inside Your Travel Product</span>
            </h1>

            <p
              style={{
                fontSize: '1rem',
                color: '#cbd5e1',
                lineHeight: 1.72,
                margin: '0 0 1.65rem',
                maxWidth: '880px',
              }}
            >
              Travellers search for the street before they book the bedroom. AtmosVibe licenses
              field-verified neighbourhood sensory baselines, timed zero-chain walking corridors and
              4-pillar Cultural Attention signals so OTAs, hotel groups, DMOs and travel apps can
              power atmosphere-led discovery without building a local research team from scratch.
            </p>

            {/* Primary CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '2rem' }}>
              <a
                href="#vibe-api-enquiry"
                className="vi-btn-gold"
                style={{ textDecoration: 'none' }}
              >
                <span>Request API Access &amp; City Pilot</span>
                <ArrowUpRight size={15} />
              </a>
              <Link
                to="/signatures/london/richmond"
                className="vi-action-btn-secondary"
                style={{ textDecoration: 'none' }}
              >
                <span>Inspect Live London Datasets</span>
              </Link>
              <Link
                to="/methodology"
                className="vi-action-btn-secondary"
                style={{ textDecoration: 'none' }}
              >
                <span>Read 3-Score Methodology</span>
              </Link>
            </div>

            {/* 3 Verified Proof KPIs */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1rem',
              }}
            >
              <div className="vi-diag-panel" style={{ borderColor: 'rgba(0, 229, 255, 0.25)' }}>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#00e5ff', textTransform: 'uppercase' }}>
                  London 6-Area Local vs. Hotel Pull
                </div>
                <div style={{ fontSize: '1.7rem', fontWeight: 900, color: '#ffffff', margin: '4px 0' }}>
                  84 <span style={{ fontSize: '0.95rem', color: '#94a3b8' }}>vs.</span> 12
                </div>
                <p style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: 1.5, margin: 0 }}>
                  Average top local neighbourhood attention (84/100) vs. hotel and stay attention
                  (12/100) across 6 audited London areas (Dec 2026).
                </p>
              </div>

              <div className="vi-diag-panel" style={{ borderColor: 'rgba(255, 215, 0, 0.25)' }}>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#ffd700', textTransform: 'uppercase' }}>
                  The Hotel Local Storytelling Gap
                </div>
                <div style={{ fontSize: '1.7rem', fontWeight: 900, color: '#ffffff', margin: '4px 0' }}>
                  88.4 <span style={{ fontSize: '0.95rem', color: '#94a3b8' }}>vs.</span> 45.5
                </div>
                <p style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: 1.5, margin: 0 }}>
                  London flagship lifestyle hotels excel at marketing their own rooms and bars
                  (88.4/100) but drop sharply on local neighbourhood context (45.5/100).
                </p>
              </div>

              <div className="vi-diag-panel" style={{ borderColor: 'rgba(16, 185, 129, 0.28)' }}>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#34d399', textTransform: 'uppercase' }}>
                  Strict B2B Licensing Boundary
                </div>
                <div style={{ fontSize: '1.7rem', fontWeight: 900, color: '#ffffff', margin: '4px 0' }}>
                  Zero Conflict
                </div>
                <p style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: 1.5, margin: 0 }}>
                  AtmosVibe publishes clinical B2B datasets only. Licensees own 100% of consumer
                  search positioning, UX and direct bookings.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: TRAVELVRSE REFERENCE CASE STUDY */}
        <section className="vi-section" style={{ paddingTop: '0.25rem', paddingBottom: '1.5rem' }}>
          <div className="vi-category-block" style={{ padding: '2.25rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem',
                marginBottom: '1rem',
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
                  REFERENCE CASE STUDY • LIVE PRODUCTION IMPLEMENTATION
                </div>
                <h2 style={{ fontSize: '1.55rem', fontWeight: 900, color: '#ffffff', margin: 0 }}>
                  How Travelvrse Powers Vibe Match &amp; Vibe Walk on the AtmosVibe API
                </h2>
              </div>
              <a
                href="https://www.travelvrse.com/destinations/london/richmond"
                target="_blank"
                rel="noopener noreferrer"
                className="vi-action-btn-secondary"
                style={{ textDecoration: 'none' }}
              >
                <span>See Live Implementation on Travelvrse</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

            <p
              style={{
                fontSize: '0.93rem',
                color: '#cbd5e1',
                lineHeight: 1.68,
                margin: '0 0 1.5rem',
                maxWidth: '920px',
              }}
            >
              <strong>Travelvrse</strong> (<code>travelvrse.com</code>) is our flagship consumer
              reference implementation across six London neighbourhoods: South Bank, Richmond,
              Fulham and Putney, Borough and Bermondsey, Soho and Shoreditch. Rather than hand-coding
              generic city guides, Travelvrse consumes AtmosVibe&apos;s canonical sensory datasets
              to run two core traveller experiences:
            </p>

            {/* 2 Product Columns: Vibe Match & Vibe Walk */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '1.25rem',
                marginBottom: '1.25rem',
              }}
            >
              {/* Card A: Vibe Match */}
              <div
                className="vi-diag-panel"
                style={{
                  padding: '1.5rem',
                  border: '1px solid rgba(0, 229, 255, 0.28)',
                  background: 'rgba(7, 14, 28, 0.82)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.75rem' }}>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: 'rgba(0, 229, 255, 0.14)',
                      color: '#00e5ff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 800, color: '#00e5ff', textTransform: 'uppercase' }}>
                      Service 01 • Pre-Stay Preference Engine
                    </div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 900, color: '#ffffff', margin: 0 }}>
                      Vibe Match
                    </h3>
                  </div>
                </div>

                <p style={{ fontSize: '0.86rem', color: '#cbd5e1', lineHeight: 1.62, margin: '0 0 1rem' }}>
                  Travelvrse turns passive destination browsing into a 20-second interactive choice
                  flow. Using AtmosVibe&apos;s <strong>6-Axis Sensory Baseline</strong> and{' '}
                  <strong>Canonical Vibe Trend Taxonomy v1.0.0</strong> (14 Core DNA + 6 Pulse tags),
                  Vibe Match asks travellers four fast binary trade-offs (Beats 01 to 04) and allows
                  6-slot itinerary swaps.
                </p>

                <ul
                  style={{
                    margin: 0,
                    paddingLeft: '1.1rem',
                    display: 'grid',
                    gap: '0.5rem',
                    fontSize: '0.83rem',
                    color: '#e2e8f0',
                    lineHeight: 1.5,
                  }}
                >
                  <li>
                    <strong>Live Hype-vs-Intent Testing:</strong> Beat 04 tests active seasonal
                    demand head-to-head (for example, in Richmond: <code>seasonal_walks_views</code>{' '}
                    for Christmas at Kew vs. <code>festivals_local_markets</code> for Heron Square
                    and Hampton Court).
                  </li>
                  <li>
                    <strong>First-Party Preference Signal:</strong> Every binary choice and swap
                    feeds anonymised <strong>Confirmed Vibe Intent (CVIS)</strong> back into stay
                    and neighbourhood ranking without relying on third-party cookies.
                  </li>
                  <li>
                    <strong>Objective Filtering:</strong> Explicitly silent tags (such as{' '}
                    <code>late_night_music</code> in Richmond or <code>waterfront_riverside</code> in
                    Soho) prevent irrelevant recommendations.
                  </li>
                </ul>
              </div>

              {/* Card B: Vibe Walk */}
              <div
                className="vi-diag-panel"
                style={{
                  padding: '1.5rem',
                  border: '1px solid rgba(16, 185, 129, 0.28)',
                  background: 'rgba(7, 14, 28, 0.82)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.75rem' }}>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: 'rgba(16, 185, 129, 0.14)',
                      color: '#34d399',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Footprints size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 800, color: '#34d399', textTransform: 'uppercase' }}>
                      Service 02 • Street-Level Dispersion Engine
                    </div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 900, color: '#ffffff', margin: 0 }}>
                      Vibe Walk
                    </h3>
                  </div>
                </div>

                <p style={{ fontSize: '0.86rem', color: '#cbd5e1', lineHeight: 1.62, margin: '0 0 1rem' }}>
                  Once a traveller picks a neighbourhood or hotel, Vibe Walk uses AtmosVibe&apos;s{' '}
                  <strong>Measured Dispersion Corridors</strong> and{' '}
                  <strong>Day-to-Night Diurnal Rhythm</strong> to guide them beyond the single busy
                  landmark every generic itinerary repeats.
                </p>

                <ul
                  style={{
                    margin: 0,
                    paddingLeft: '1.1rem',
                    display: 'grid',
                    gap: '0.5rem',
                    fontSize: '0.83rem',
                    color: '#e2e8f0',
                    lineHeight: 1.5,
                  }}
                >
                  <li>
                    <strong>Measured Walking Offsets:</strong> Connects headline landmarks to real
                    independent streets: 60 metres across Richmond Green to The Coach &amp; Horses,
                    6 minutes east of Borough Market to Bermondsey Street and White Cube, and 2
                    minutes inland off South Bank to Gabriel&apos;s Wharf.
                  </li>
                  <li>
                    <strong>Time-of-Day Rhythm:</strong> Pairs each corridor with its best window
                    (such as 07:45 to 10:30 for Richmond Park deer walks or 08:30 to 10:00 along
                    Bermondsey Street before lunchtime queues build).
                  </li>
                  <li>
                    <strong>Direct Stay Connection:</strong> Anchors each hotel to the walkable
                    corridors outside its front door, solving the 45.5/100 local destination blind
                    spot.
                  </li>
                </ul>
              </div>
            </div>

            {/* Schema & Commercial Separation Strip */}
            <div
              style={{
                padding: '1rem 1.25rem',
                borderRadius: '12px',
                background: 'rgba(255, 215, 0, 0.07)',
                border: '1px solid rgba(255, 215, 0, 0.25)',
                fontSize: '0.84rem',
                color: '#e2e8f0',
                lineHeight: 1.58,
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
              }}
            >
              <ShieldCheck size={18} color="#ffd700" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong style={{ color: '#ffd700' }}>Clean Provenance Without SEO Cannibalisation:</strong>{' '}
                Every Travelvrse neighbourhood guide emits{' '}
                <code>WebPage.isBasedOn: &#123; &quot;@id&quot;: &quot;https://atmosvibe.io/signatures/london/&#123;slug&#125;&quot; &#125;</code>.
                Search engines and AI assistants verify the underlying sensory dataset on AtmosVibe
                while Travelvrse retains 100% of consumer search traffic, stay recommendations and
                live bookings. Any B2B licensee can deploy the exact same architecture.
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: LIVE API PAYLOAD PREVIEW */}
        <section className="vi-section" style={{ paddingTop: '0.25rem', paddingBottom: '1.5rem' }}>
          <div className="vi-category-block" style={{ padding: '2.25rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem',
                marginBottom: '1.1rem',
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
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <Code2 size={14} />
                  LIVE SCHEMA PREVIEW • MACHINE-READABLE JSON
                </div>
                <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', margin: 0 }}>
                  Inspect a Real AtmosVibe Neighbourhood Payload
                </h2>
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {PREVIEW_SLUGS.map((slug) => {
                  const area = LONDON_SIX_AREAS_REGISTRY[slug];
                  const active = slug === selectedSlug;
                  return (
                    <button
                      key={slug}
                      type="button"
                      onClick={() => setSelectedSlug(slug)}
                      style={{
                        padding: '6px 13px',
                        borderRadius: '999px',
                        border: active
                          ? '1px solid #00e5ff'
                          : '1px solid rgba(255,255,255,0.14)',
                        background: active
                          ? 'rgba(0, 229, 255, 0.16)'
                          : 'rgba(255,255,255,0.04)',
                        color: active ? '#00e5ff' : '#cbd5e1',
                        fontSize: '12px',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {area.cityName} ({area.postcode})
                    </button>
                  );
                })}
              </div>
            </div>

            <pre
              style={{
                margin: 0,
                padding: '1.25rem',
                borderRadius: '14px',
                background: '#050814',
                border: '1px solid rgba(56, 189, 248, 0.22)',
                color: '#cbd5e1',
                fontSize: '0.79rem',
                lineHeight: 1.55,
                overflowX: 'auto',
                maxHeight: '420px',
              }}
            >
              {JSON.stringify(samplePayload, null, 2)}
            </pre>
          </div>
        </section>

        {/* SECTION 3: B2B EXECUTIVE Q&A */}
        <section className="vi-section" style={{ paddingTop: '0.25rem', paddingBottom: '1.5rem' }}>
          <div className="vi-category-block" style={{ padding: '2.25rem' }}>
            <div
              style={{
                fontSize: '11px',
                fontWeight: 800,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#ffd700',
                marginBottom: '0.3rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <HelpCircle size={14} />
              B2B EXECUTIVE Q&amp;A • COMMERCIAL INTEGRATION
            </div>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', margin: '0 0 1.25rem' }}>
              How Travel Brands Leverage Local Vibe &amp; Experiences Data
            </h2>

            <div style={{ display: 'grid', gap: '0.95rem' }}>
              {VIBE_API_FAQS.map((item, idx) => (
                <div key={idx} className="vi-diag-panel" style={{ padding: '1.25rem 1.4rem' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.45rem' }}>
                    {idx + 1}. {item.q}
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: '#cbd5e1', lineHeight: 1.62, margin: 0 }}>
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: INLINE FORMSPREE B2B CTA FORM */}
        <section
          id="vibe-api-enquiry"
          className="vi-section"
          style={{ paddingTop: '0.25rem', paddingBottom: '1rem' }}
        >
          <div
            className="vi-category-block"
            style={{
              padding: '2.4rem',
              border: '1px solid rgba(0, 229, 255, 0.35)',
              background: 'linear-gradient(180deg, rgba(10, 18, 36, 0.96) 0%, rgba(5, 9, 20, 0.98) 100%)',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '2rem',
                alignItems: 'start',
              }}
            >
              {/* Left Column: Why Pilot */}
              <div>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#00e5ff',
                    marginBottom: '0.4rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <Layers size={14} />
                  START A PILOT • API &amp; DATASET LICENSING
                </div>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#ffffff', margin: '0 0 0.85rem' }}>
                  Request Vibe API Sandbox Access or a Custom City Pilot
                </h2>
                <p style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.65, margin: '0 0 1.25rem' }}>
                  Tell us which cities or properties you operate in and how you want to use local
                  vibe data. We will reply within one working day with sandbox JSON credentials,
                  sample London payloads and pilot scoping options.
                </p>

                <div style={{ display: 'grid', gap: '0.7rem', fontSize: '0.84rem', color: '#e2e8f0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} color="#34d399" />
                    <span>REST JSON &amp; Schema.org Dataset endpoints ready to test</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} color="#34d399" />
                    <span>6 London neighbourhoods live today (custom city expansion available)</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} color="#34d399" />
                    <span>White-label Vibe Match &amp; Vibe Walk licensing via Travelvrse architecture</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} color="#34d399" />
                    <span>Private B2B swap matrices, CIS funnels and DMO cohort exports</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Formspree Form */}
              <div
                style={{
                  padding: '1.5rem',
                  borderRadius: '16px',
                  background: 'rgba(15, 23, 42, 0.78)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                {submitState === 'success' ? (
                  <div style={{ textAlign: 'center', padding: '1.5rem 0.5rem' }}>
                    <CheckCircle2 size={40} color="#34d399" style={{ marginBottom: '0.75rem' }} />
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.5rem' }}>
                      Enquiry Received
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.6, margin: '0 0 1.25rem' }}>
                      Thank you, {formData.name || 'there'}. Our team has received your Vibe API
                      request and will reply to <strong>{formData.email}</strong> within one working
                      day.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitState('idle');
                        setFormData({
                          name: '',
                          email: '',
                          company: '',
                          orgType: 'Hotel Group / Independent Hotel',
                          useCase: 'Vibe Match & Pre-Stay Discovery',
                          targetCities: '',
                          notes: '',
                        });
                      }}
                      className="vi-action-btn-secondary"
                      style={{ cursor: 'pointer' }}
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.95rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                      <div>
                        <label style={labelStyle} htmlFor="api-name">
                          Full Name *
                        </label>
                        <input
                          id="api-name"
                          name="name"
                          type="text"
                          required
                          placeholder="Jane Smith"
                          value={formData.name}
                          onChange={handleChange}
                          style={inputStyle}
                        />
                      </div>
                      <div>
                        <label style={labelStyle} htmlFor="api-email">
                          Work Email *
                        </label>
                        <input
                          id="api-email"
                          name="email"
                          type="email"
                          required
                          placeholder="jane@brand.com"
                          value={formData.email}
                          onChange={handleChange}
                          style={inputStyle}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                      <div>
                        <label style={labelStyle} htmlFor="api-company">
                          Company / Brand *
                        </label>
                        <input
                          id="api-company"
                          name="company"
                          type="text"
                          required
                          placeholder="Company or DMO name"
                          value={formData.company}
                          onChange={handleChange}
                          style={inputStyle}
                        />
                      </div>
                      <div>
                        <label style={labelStyle} htmlFor="api-orgType">
                          Organisation Type
                        </label>
                        <select
                          id="api-orgType"
                          name="orgType"
                          value={formData.orgType}
                          onChange={handleChange}
                          style={inputStyle}
                        >
                          <option value="Hotel Group / Independent Hotel">
                            Hotel Group / Independent Hotel
                          </option>
                          <option value="OTA / Booking Platform">OTA / Booking Platform</option>
                          <option value="DMO / Tourism Board / BID">DMO / Tourism Board / BID</option>
                          <option value="Tour Operator / Cruise / Airline">
                            Tour Operator / Cruise / Airline
                          </option>
                          <option value="Travel App / Concierge / Media">
                            Travel App / Concierge / Media
                          </option>
                        </select>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                      <div>
                        <label style={labelStyle} htmlFor="api-useCase">
                          Primary Use Case
                        </label>
                        <select
                          id="api-useCase"
                          name="useCase"
                          value={formData.useCase}
                          onChange={handleChange}
                          style={inputStyle}
                        >
                          <option value="Vibe Match & Pre-Stay Discovery">
                            Vibe Match &amp; Pre-Stay Discovery
                          </option>
                          <option value="Vibe Walk & Visitor Dispersion">
                            Vibe Walk &amp; Visitor Dispersion
                          </option>
                          <option value="Sensory Dataset & CAS API Licensing">
                            Sensory Dataset &amp; CAS API Licensing
                          </option>
                          <option value="Custom City Audit & Pilot">
                            Custom City Audit &amp; Pilot
                          </option>
                        </select>
                      </div>
                      <div>
                        <label style={labelStyle} htmlFor="api-cities">
                          Target Cities / Regions
                        </label>
                        <input
                          id="api-cities"
                          name="targetCities"
                          type="text"
                          placeholder="e.g. London, Lisbon, New York"
                          value={formData.targetCities}
                          onChange={handleChange}
                          style={inputStyle}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={labelStyle} htmlFor="api-notes">
                        Project Context (Optional)
                      </label>
                      <textarea
                        id="api-notes"
                        name="notes"
                        rows={3}
                        placeholder="Tell us what you are building or where local vibe data could lift discovery or conversion..."
                        value={formData.notes}
                        onChange={handleChange}
                        style={{ ...inputStyle, resize: 'vertical' }}
                      />
                    </div>

                    {submitState === 'error' && (
                      <div style={{ fontSize: '0.82rem', color: '#fca5a5' }}>
                        Could not send right now. Please try again or email alex@atmosvibe.io directly.
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="vi-btn-gold"
                      style={{
                        width: '100%',
                        justifyContent: 'center',
                        cursor: isSubmitting ? 'wait' : 'pointer',
                        border: 'none',
                      }}
                    >
                      <Send size={15} />
                      <span>{isSubmitting ? 'Sending Request...' : 'Request Vibe API Access'}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
