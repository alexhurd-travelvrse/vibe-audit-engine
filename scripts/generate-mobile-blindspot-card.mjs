import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const artifactDir = 'C:/Users/Student/.gemini/antigravity/brain/5cc83c57-59b9-4310-bc85-48e847297a8b';
const desktopDir = 'C:/Users/Student/Desktop';

// Clean, high-contrast Mobile Smartphone SVG icon
const phoneIconSvg = `
<svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0;">
  <rect x="13" y="5" width="30" height="46" rx="7" fill="#071326" stroke="#00E5FF" stroke-width="3.5"/>
  <line x1="23" y1="11" x2="33" y2="11" stroke="#64748B" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="28" cy="44" r="2.2" fill="#FFD700"/>
  <!-- Screen pulse bars -->
  <rect x="19" y="18" width="18" height="4" rx="2" fill="#00E5FF" opacity="0.85"/>
  <rect x="19" y="25" width="12" height="4" rx="2" fill="#FFD700" opacity="0.9"/>
  <rect x="19" y="32" width="15" height="4" rx="2" fill="#00E5FF" opacity="0.5"/>
</svg>
`;

const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&family=Outfit:wght@700;800;900&display=swap" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 627px;
    background: #040812;
    font-family: 'Inter', sans-serif;
    color: #ffffff;
  }

  /* 1200 x 627 = Official LinkedIn Compact Landscape Ratio (1.91:1) */
  .card {
    width: 1200px;
    height: 627px;
    position: relative;
    overflow: hidden;
    padding: 42px 52px 44px 52px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background:
      radial-gradient(600px 420px at 80% 25%, rgba(0, 229, 255, 0.15), transparent 70%),
      radial-gradient(500px 380px at 20% 80%, rgba(255, 215, 0, 0.09), transparent 70%),
      linear-gradient(135deg, #040914 0%, #0a1529 55%, #050b16 100%);
  }

  .grid-overlay {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px);
    background-size: 48px 48px;
    pointer-events: none;
  }

  .header-row {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 20px;
  }

  .title-wrap {
    display: flex;
    align-items: center;
    gap: 18px;
  }

  .title {
    font-family: 'Outfit', sans-serif;
    font-size: 52px;
    font-weight: 900;
    line-height: 1.06;
    letter-spacing: -0.025em;
    color: #ffffff;
  }
  .title span.cyan { color: #00e5ff; }
  .title span.gold { color: #ffd700; }

  .brand-pill {
    font-family: 'Outfit', sans-serif;
    font-size: 20px;
    font-weight: 800;
    color: #e2e8f0;
    letter-spacing: -0.01em;
    background: rgba(15, 23, 42, 0.75);
    border: 1px solid rgba(255, 255, 255, 0.12);
    padding: 9px 18px;
    border-radius: 999px;
    white-space: nowrap;
    margin-top: 4px;
  }
  .brand-pill span.cyan { color: #00e5ff; }
  .brand-pill span.gold { color: #ffd700; font-size: 13px; letter-spacing: 0.2em; margin-left: 6px; }

  .subtitle {
    position: relative;
    z-index: 2;
    margin-top: 10px;
    font-size: 20px;
    font-weight: 600;
    color: #cbd5e1;
    line-height: 1.35;
    white-space: nowrap;
  }

  .stats-grid {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 24px;
    margin-top: 12px;
  }

  .stat-box {
    background: rgba(15, 23, 42, 0.82);
    border: 1.5px solid rgba(255, 255, 255, 0.13);
    border-radius: 22px;
    padding: 28px 26px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 350px;
  }
  .stat-box.highlight-zero {
    border-color: rgba(255, 215, 0, 0.55);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
  }
  .stat-box.highlight-cyan {
    border-color: rgba(0, 229, 255, 0.5);
  }

  .stat-label {
    font-size: 14px;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #94a3b8;
  }

  .stat-num {
    font-family: 'Outfit', sans-serif;
    font-size: 74px;
    font-weight: 900;
    line-height: 1.0;
    margin: 14px 0;
    letter-spacing: -0.03em;
  }
  .stat-num.gold { color: #ffd700; }
  .stat-num.cyan { color: #00e5ff; }
  .stat-num.white { color: #ffffff; }

  .stat-desc {
    font-size: 19px;
    font-weight: 500;
    color: #e2e8f0;
    line-height: 1.38;
  }
  .stat-desc strong {
    color: #ffffff;
    font-weight: 800;
  }
</style>
</head>
<body>

  <div class="card" id="blindspot-card">
    <div class="grid-overlay"></div>

    <div>
      <div class="header-row">
        <div class="title-wrap">
          ${phoneIconSvg}
          <div class="title">Why <span class="gold">OTAs</span> Win <span class="cyan">Mobile Bookings?</span></div>
        </div>
        <div class="brand-pill">Max<span class="cyan">Touch</span> <span class="gold">VENTURES</span></div>
      </div>
      <div class="subtitle">72% of travel conference leaders spent their careers inside travel. Only the OTAs hired outside mobile talent.</div>
    </div>

    <div class="stats-grid">
      <div class="stat-box highlight-zero">
        <div class="stat-label">FutureTravel Summit</div>
        <div class="stat-num gold">0 / 459</div>
        <div class="stat-desc">Leaders have <strong>"Mobile"</strong> in their title or bio. <strong>72%</strong> of bios come from inside travel vs <strong>4.5%</strong> from outside consumer tech.</div>
      </div>

      <div class="stat-box highlight-cyan">
        <div class="stat-label">Booking.com Mobile App</div>
        <div class="stat-num cyan">55%+</div>
        <div class="stat-desc">Of all room nights now booked on its <strong>mobile app</strong>, built by hiring product leaders from <strong>Amazon, Spotify &amp; Uber</strong>.</div>
      </div>

      <div class="stat-box">
        <div class="stat-label">Rest of Travel (Mobile Web)</div>
        <div class="stat-num white">&lt; 0.5x</div>
        <div class="stat-desc">Mobile conversion vs desktop (despite <strong>60%+ mobile traffic</strong>) due to 2008-style desktop filters on a 6-inch screen.</div>
      </div>
    </div>

  </div>

</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 627 },
  deviceScaleFactor: 2,
});

await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);

const el = await page.locator('#blindspot-card');
const fn = 'Travel-Mobile-Blindspot-Card.png';
await el.screenshot({ path: path.join(artifactDir, fn) });
fs.copyFileSync(path.join(artifactDir, fn), path.join(desktopDir, fn));

console.log('Generated compact mobile-readable 1200x627 card.');
await browser.close();
