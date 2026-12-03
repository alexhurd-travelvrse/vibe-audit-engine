import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.resolve(__dirname, '../public');
const artifactDir = 'C:/Users/Student/.gemini/antigravity/brain/5cc83c57-59b9-4310-bc85-48e847297a8b';
const desktopDir = 'C:/Users/Student/Desktop';

const styles = `
  @page {
    size: 1080px 1350px;
    margin: 0;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1080px;
    background: #ffffff;
    font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, 'Inter', Roboto, Helvetica, Arial, sans-serif;
    color: #191847;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .page {
    width: 1080px;
    height: 1350px;
    padding: 88px 84px 76px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    page-break-after: always;
    break-after: page;
    position: relative;
    overflow: hidden;
  }

  /* PAGE 1: SOLID EDITORIAL TEAL COVER */
  .page-cover {
    background: #84c7d0;
    color: #191847;
  }
  .cover-top {
    margin-top: 90px;
  }
  .cover-kicker {
    display: inline-block;
    font-size: 18px;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #191847;
    border-bottom: 3px solid #191847;
    padding-bottom: 6px;
    margin-bottom: 28px;
  }
  .cover-headline {
    font-size: 72px;
    font-weight: 300;
    line-height: 1.1;
    letter-spacing: -0.025em;
    color: #191847;
  }
  .cover-headline strong {
    display: block;
    font-weight: 800;
    margin-top: 12px;
  }
  .cover-sub {
    margin-top: 48px;
    font-size: 30px;
    font-weight: 400;
    line-height: 1.38;
    color: #191847;
    max-width: 880px;
  }
  .cover-logo {
    font-size: 56px;
    font-weight: 400;
    letter-spacing: -0.03em;
    color: #191847;
  }
  .cover-logo strong {
    font-weight: 800;
  }

  /* PAGES 2 & 3: CLEAN EDITORIAL OFF-WHITE */
  .page-light {
    background: #f8fafb;
    color: #191847;
  }
  .slide-headline {
    font-size: 52px;
    font-weight: 700;
    line-height: 1.13;
    letter-spacing: -0.02em;
    color: #191847;
  }
  .chart-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 32px;
    padding-bottom: 14px;
    border-bottom: 1.5px solid #e2e8f0;
  }
  .chart-kicker {
    font-size: 15.5px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #334155;
  }
  .legend {
    display: flex;
    align-items: center;
    gap: 18px;
    font-size: 15.5px;
    font-weight: 600;
    color: #334155;
  }
  .legend-item {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .swatch {
    width: 16px;
    height: 16px;
    border-radius: 3px;
    display: inline-block;
  }
  .swatch.navy { background: #1c2536; }
  .swatch.green { background: #52b765; }

  /* BAR CHART AREA */
  .chart-box {
    margin: 18px 0 22px;
    height: 560px;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding-left: 58px;
    padding-bottom: 74px;
  }
  .grid-lines {
    position: absolute;
    left: 58px;
    right: 0;
    top: 24px;
    bottom: 74px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    pointer-events: none;
  }
  .grid-line {
    width: 100%;
    border-bottom: 1.5px dashed #cbd5e1;
    position: relative;
  }
  .grid-line.solid {
    border-bottom: 2px solid #64748b;
  }
  .grid-label {
    position: absolute;
    left: -58px;
    top: -11px;
    font-size: 16px;
    font-weight: 600;
    color: #475569;
    width: 46px;
    text-align: right;
  }

  .bars-row {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
    align-items: flex-end;
    height: 462px;
    padding: 0 14px;
  }
  .bar-group {
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 100%;
    justify-content: flex-end;
  }
  .bar-pair {
    display: flex;
    align-items: flex-end;
    gap: 10px;
    height: 100%;
    width: 100%;
    justify-content: center;
  }
  .bar-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    width: 68px;
    height: 100%;
  }
  .bar-val {
    font-size: 16.5px;
    font-weight: 800;
    color: #191847;
    margin-bottom: 6px;
    padding-bottom: 2px;
    border-bottom: 2px solid #191847;
    white-space: nowrap;
  }
  .bar-fill {
    width: 100%;
    border-radius: 3px 3px 0 0;
  }
  .bar-fill.navy { background: #1c2536; }
  .bar-fill.green { background: #52b765; }
  .bar-fill.zero {
    height: 6px !important;
    background: #94a3b8;
  }
  .x-labels {
    position: absolute;
    left: 58px;
    right: 0;
    bottom: 0;
    height: 64px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
    padding: 12px 14px 0;
    text-align: center;
  }
  .x-label-title {
    font-size: 16.5px;
    font-weight: 700;
    color: #191847;
    line-height: 1.2;
  }
  .x-label-sub {
    font-size: 13.5px;
    color: #64748b;
    margin-top: 3px;
  }

  /* CALLOUT BOX AT BOTTOM */
  .callout-box {
    background: #84c7d0;
    border-radius: 14px;
    padding: 32px 36px;
    color: #191847;
  }
  .callout-kicker {
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #191847;
    margin-bottom: 8px;
  }
  .callout-text {
    font-size: 26px;
    font-weight: 700;
    line-height: 1.32;
    color: #191847;
  }

  /* PAGE 3: 3 BIG STACKED NUMBERS */
  .page3-intro {
    font-size: 23px;
    color: #334155;
    line-height: 1.4;
    margin-top: 14px;
  }
  .big-stats-stack {
    display: flex;
    flex-direction: column;
    gap: 24px;
    margin: 18px 0;
  }
  .big-stat-row {
    padding-bottom: 22px;
    border-bottom: 1.5px solid #cbd5e1;
  }
  .big-stat-row:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
  .big-stat-num {
    font-size: 68px;
    font-weight: 400;
    color: #52b765;
    line-height: 1.02;
    letter-spacing: -0.03em;
    margin-bottom: 6px;
  }
  .big-stat-title {
    font-size: 24.5px;
    font-weight: 700;
    color: #191847;
    line-height: 1.25;
  }
  .big-stat-desc {
    font-size: 19.5px;
    color: #475569;
    line-height: 1.38;
    margin-top: 4px;
  }
  .footnote {
    font-size: 15px;
    color: #64748b;
    margin-top: 14px;
    display: flex;
    justify-content: space-between;
  }
`;

const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>${styles}</style>
</head>
<body>

  <!-- PAGE 1: MINIMAL SOLID COVER -->
  <div class="page page-cover" id="zeki-page-1">
    <div class="cover-top">
      <div class="cover-kicker">DMO Visitor Dispersion Study · London SE1</div>
      <div class="cover-headline">
        AI search funnels every visitor into the same 200-metre street.
        <strong>Why every DMO needs a Vibe Signature.</strong>
      </div>
      <p class="cover-sub">
        We tested ChatGPT, Gemini and Perplexity on Borough &amp; Bermondsey (SE1). All 3 sent visitors into the midday Borough Market crush - while missing the 84% independent streets 6 minutes east...
      </p>
    </div>

    <div class="cover-logo">
      atmos<strong>vibe</strong>
    </div>
  </div>

  <!-- PAGE 2: ONE CLEAN CHART + ONE SHADED CALLOUT BOX -->
  <div class="page page-light" id="zeki-page-2">
    <div>
      <h2 class="slide-headline">
        Without a Vibe Signature, AI creates a 200m bottleneck
      </h2>

      <div class="chart-header-row">
        <span class="chart-kicker">AI DEFAULT RECOMMENDATION VS. VERIFIED VIBE SIGNATURE</span>
        <div class="legend">
          <span class="legend-item"><span class="swatch navy"></span>Default AI Prompt (3 LLMs)</span>
          <span class="legend-item"><span class="swatch green"></span>Verified Vibe Score</span>
        </div>
      </div>

      <div class="chart-box">
        <div class="grid-lines">
          <div class="grid-line"><span class="grid-label">100%</span></div>
          <div class="grid-line"><span class="grid-label">75%</span></div>
          <div class="grid-line"><span class="grid-label">50%</span></div>
          <div class="grid-line"><span class="grid-label">25%</span></div>
          <div class="grid-line solid"><span class="grid-label">0%</span></div>
        </div>

        <div class="bars-row">
          <!-- Spot 1: Borough Market Midday -->
          <div class="bar-group">
            <div class="bar-pair">
              <div class="bar-col">
                <span class="bar-val">3/3 AIs</span>
                <div class="bar-fill navy" style="height: 100%;"></div>
              </div>
              <div class="bar-col">
                <span class="bar-val">61/100</span>
                <div class="bar-fill green" style="height: 61%;"></div>
              </div>
            </div>
          </div>

          <!-- Spot 2: Southwark Cathedral Courtyard -->
          <div class="bar-group">
            <div class="bar-pair">
              <div class="bar-col">
                <span class="bar-val">0/3 AIs</span>
                <div class="bar-fill zero"></div>
              </div>
              <div class="bar-col">
                <span class="bar-val">92/100</span>
                <div class="bar-fill green" style="height: 92%;"></div>
              </div>
            </div>
          </div>

          <!-- Spot 3: Bermondsey Street & White Cube -->
          <div class="bar-group">
            <div class="bar-pair">
              <div class="bar-col">
                <span class="bar-val">0/3 AIs</span>
                <div class="bar-fill zero"></div>
              </div>
              <div class="bar-col">
                <span class="bar-val">95/100</span>
                <div class="bar-fill green" style="height: 95%;"></div>
              </div>
            </div>
          </div>

          <!-- Spot 4: Maltby Street Ropewalk -->
          <div class="bar-group">
            <div class="bar-pair">
              <div class="bar-col">
                <span class="bar-val">0/3 AIs</span>
                <div class="bar-fill zero"></div>
              </div>
              <div class="bar-col">
                <span class="bar-val">95/100</span>
                <div class="bar-fill green" style="height: 95%;"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="x-labels">
          <div>
            <div class="x-label-title">Stoney Street</div>
            <div class="x-label-sub">Midday Market Queue</div>
          </div>
          <div>
            <div class="x-label-title">Cathedral Yard</div>
            <div class="x-label-sub">30s / 40m Walk</div>
          </div>
          <div>
            <div class="x-label-title">Bermondsey St</div>
            <div class="x-label-sub">6m / 450m East</div>
          </div>
          <div>
            <div class="x-label-title">Maltby Ropewalk</div>
            <div class="x-label-sub">10m / 800m East</div>
          </div>
        </div>
      </div>
    </div>

    <div class="callout-box">
      <div class="callout-kicker">THE MENTION-VOLUME TRAP FOR DMOS</div>
      <div class="callout-text">
        AI models rank places by historical blog mentions, funnelling visitors into a 200m bottleneck while independent streets 6 minutes away go unseen.
      </div>
    </div>
  </div>

  <!-- PAGE 3: 3 BIG STACKED NUMBERS + CALLOUT BOX -->
  <div class="page page-light" id="zeki-page-3">
    <div>
      <h2 class="slide-headline">
        How a Destination Vibe Signature drives dispersion
      </h2>
      <p class="page3-intro">
        Publishing a structured AtmosVibe Signature (AV-REG-2026-LON-SE1-BB) connects overcrowded landmarks to verified walking corridors and quiet windows:
      </p>
    </div>

    <div class="big-stats-stack">
      <div class="big-stat-row">
        <div class="big-stat-num">30 seconds</div>
        <div class="big-stat-title">Step 40 metres off Borough Market into Southwark Cathedral’s garden</div>
        <div class="big-stat-desc">
          Redirects visitors looking for acoustic calm out of Stoney Street’s midday queues into a hushed Gothic riverside courtyard right next door (or shifts market visits to 08:30am).
        </div>
      </div>

      <div class="big-stat-row">
        <div class="big-stat-num">6 minutes</div>
        <div class="big-stat-title">Walk 450 metres east to Bermondsey Street &amp; White Cube</div>
        <div class="big-stat-desc">
          Connects visitors to an 84% independent corridor of coffee roasters, free museum-scale contemporary art at White Cube and local stays (Bermondsey Square Hotel &amp; The Dixon).
        </div>
      </div>

      <div class="big-stat-row">
        <div class="big-stat-num">10 minutes</div>
        <div class="big-stat-title">Follow the Victorian railway arches (800m) to Maltby Street Ropewalk</div>
        <div class="big-stat-desc">
          Disperses weekend food and drink spend into small-batch bakers, tapas counters and natural wine vaults tucked beneath the brick viaducts.
        </div>
      </div>
    </div>

    <div>
      <div class="callout-box">
        <div class="callout-kicker">MACHINE-READABLE DISPERSION FOR TOURISM BOARDS</div>
        <div class="callout-text">
          Give AI search engines and visitors a verified neighbourhood blueprint. Inspect the Borough &amp; Bermondsey Signature at atmosvibe.io.
        </div>
      </div>
      <div class="footnote">
        <span>Source: AtmosVibe SE1 Canonical Signature Registry (AV-REG-2026-LON-SE1-BB, Nov 2026).</span>
        <span>atmosvibe.io</span>
      </div>
    </div>
  </div>

</body>
</html>
`;

async function run() {
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1080, height: 1350 },
    deviceScaleFactor: 2,
  });

  await page.setContent(html, { waitUntil: 'load' });

  const pngBuffers = [];
  for (let i = 1; i <= 3; i++) {
    const el = await page.$(`#zeki-page-${i}`);
    const pngName = `AtmosVibe-Borough-DMO-Page-${i}.png`;
    const pngPublicPath = path.join(publicDir, pngName);
    const pngArtifactPath = path.join(artifactDir, pngName);
    const buf = await el.screenshot({ path: pngPublicPath });
    fs.copyFileSync(pngPublicPath, pngArtifactPath);
    pngBuffers.push(buf.toString('base64'));
  }

  // Compact Zeki-sized 3-page PDF (3.5in x 4.0in = 252pt x 288pt)
  const pdfPage = await browser.newPage({
    viewport: { width: 336, height: 384 },
  });
  const flattenedPdfHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        @page { size: 3.5in 4.0in; margin: 0; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { margin: 0; padding: 0; background: #ffffff; }
        .pdf-slide {
          width: 3.5in;
          height: 4.0in;
          page-break-after: always;
          break-after: page;
          overflow: hidden;
        }
        .pdf-slide:last-child {
          page-break-after: auto;
          break-after: auto;
        }
        .pdf-slide img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }
      </style>
    </head>
    <body>
      <div class="pdf-slide"><img src="data:image/png;base64,${pngBuffers[0]}" /></div>
      <div class="pdf-slide"><img src="data:image/png;base64,${pngBuffers[1]}" /></div>
      <div class="pdf-slide"><img src="data:image/png;base64,${pngBuffers[2]}" /></div>
    </body>
    </html>
  `;
  await pdfPage.setContent(flattenedPdfHtml, { waitUntil: 'load' });

  const pdfName = 'AtmosVibe-Borough-Bermondsey-DMO-Carousel.pdf';
  const pdfPublicPath = path.join(publicDir, pdfName);
  const pdfArtifactPath = path.join(artifactDir, pdfName);
  const pdfDesktopPath = path.join(desktopDir, pdfName);

  await pdfPage.pdf({
    path: pdfPublicPath,
    width: '3.5in',
    height: '4.0in',
    printBackground: true,
    margin: { top: '0in', right: '0in', bottom: '0in', left: '0in' },
  });
  fs.copyFileSync(pdfPublicPath, pdfArtifactPath);
  fs.copyFileSync(pdfPublicPath, pdfDesktopPath);

  await browser.close();
  console.log('Generated Borough & Bermondsey DMO Zeki Carousel PDF and PNG slides.');
}

run();
