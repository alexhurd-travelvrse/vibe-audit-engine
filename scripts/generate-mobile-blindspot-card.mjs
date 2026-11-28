import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const artifactDir = 'C:/Users/Student/.gemini/antigravity/brain/5cc83c57-59b9-4310-bc85-48e847297a8b';
const desktopDir = 'C:/Users/Student/Desktop';

const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&family=Outfit:wght@700;800;900&display=swap" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 675px;
    background: #040812;
    font-family: 'Inter', sans-serif;
    color: #ffffff;
  }

  .card {
    width: 1200px;
    height: 675px;
    position: relative;
    overflow: hidden;
    padding: 48px 60px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background:
      radial-gradient(600px 420px at 80% 25%, rgba(0, 229, 255, 0.14), transparent 70%),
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

  .top-bar {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .kicker {
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #00e5ff;
    background: rgba(0, 229, 255, 0.1);
    border: 1px solid rgba(0, 229, 255, 0.3);
    padding: 7px 16px;
    border-radius: 999px;
  }

  .brand-pill {
    font-family: 'Outfit', sans-serif;
    font-size: 18px;
    font-weight: 800;
    color: #e2e8f0;
    letter-spacing: -0.01em;
  }
  .brand-pill span.cyan { color: #00e5ff; }
  .brand-pill span.gold { color: #ffd700; font-size: 12px; letter-spacing: 0.2em; margin-left: 6px; }

  .headline-block {
    position: relative;
    z-index: 2;
    margin-top: 6px;
  }

  .title {
    font-family: 'Outfit', sans-serif;
    font-size: 44px;
    font-weight: 900;
    line-height: 1.12;
    letter-spacing: -0.025em;
    color: #ffffff;
  }
  .title span.cyan { color: #00e5ff; }
  .title span.gold { color: #ffd700; }

  .subtitle {
    margin-top: 10px;
    font-size: 18.5px;
    font-weight: 500;
    color: #94a3b8;
    line-height: 1.4;
  }

  .stats-grid {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 22px;
    margin: 14px 0;
  }

  .stat-box {
    background: rgba(15, 23, 42, 0.75);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 20px;
    padding: 24px 24px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .stat-box.highlight-zero {
    border-color: rgba(255, 215, 0, 0.45);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
  }
  .stat-box.highlight-cyan {
    border-color: rgba(0, 229, 255, 0.4);
  }

  .stat-label {
    font-size: 11.5px;
    font-weight: 800;
    letter-spacing: 0.11em;
    text-transform: uppercase;
    color: #94a3b8;
  }

  .stat-num {
    font-family: 'Outfit', sans-serif;
    font-size: 58px;
    font-weight: 900;
    line-height: 1.05;
    margin: 10px 0 8px 0;
    letter-spacing: -0.03em;
  }
  .stat-num.gold { color: #ffd700; }
  .stat-num.cyan { color: #00e5ff; }
  .stat-num.white { color: #ffffff; }

  .stat-desc {
    font-size: 14px;
    font-weight: 500;
    color: #cbd5e1;
    line-height: 1.42;
  }

  .footer-bar {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 14px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    font-size: 14px;
    font-weight: 600;
    color: #94a3b8;
  }
  .footer-flow {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 700;
    font-size: 15px;
  }
  .footer-flow span.cyan { color: #00e5ff; }
  .footer-flow span.gold { color: #ffd700; }
</style>
</head>
<body>

  <div class="card" id="blindspot-card">
    <div class="grid-overlay"></div>

    <div class="top-bar">
      <div class="kicker">2026 Travel Conference &amp; Mobile Audit</div>
      <div class="brand-pill">Max<span class="cyan">Touch</span> <span class="gold">VENTURES</span></div>
    </div>

    <div class="headline-block">
      <div class="title">Why Travel Ignores <span class="cyan">Mobile</span> (While <span class="gold">OTAs</span> Win It)</div>
      <div class="subtitle">72% of travel conference leaders have spent their careers inside travel. Only the giant OTAs hired outside mobile talent.</div>
    </div>

    <div class="stats-grid">
      <div class="stat-box highlight-zero">
        <div class="stat-label">FutureTravel Summit (459 Leaders)</div>
        <div class="stat-num gold">0 / 459</div>
        <div class="stat-desc">Have <strong>"Mobile"</strong> in their title or bio. Of 111 full bios, <strong>72%</strong> come from inside travel vs <strong>4.5%</strong> from outside consumer tech.</div>
      </div>

      <div class="stat-box highlight-cyan">
        <div class="stat-label">Booking Holdings (The Exception)</div>
        <div class="stat-num cyan">55%+</div>
        <div class="stat-desc">Of all room nights now booked on its <strong>mobile app</strong>, built by hiring product leaders from <strong>Amazon, Spotify, Uber &amp; fintech</strong>.</div>
      </div>

      <div class="stat-box">
        <div class="stat-label">Rest of Travel (Supplier Web)</div>
        <div class="stat-num white">&lt; 0.5x</div>
        <div class="stat-desc">Mobile conversion rate vs desktop (despite <strong>60%+ mobile traffic</strong>) due to 2008-style desktop filters on a 6-inch screen.</div>
      </div>
    </div>

    <div class="footer-bar">
      <div>Alex Hurd · Ex-Shazam, Play2Pay, Cortexica, InfoSpace &amp; Orange</div>
      <div class="footer-flow">
        <span class="cyan">Actionable Data</span> ⇄ <span class="gold">Gamification</span> → <span class="cyan">Revenue</span>
      </div>
    </div>
  </div>

</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 675 },
  deviceScaleFactor: 2,
});

await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);

const el = await page.locator('#blindspot-card');
const fn = 'Travel-Mobile-Blindspot-Card.png';
await el.screenshot({ path: path.join(artifactDir, fn) });
fs.copyFileSync(path.join(artifactDir, fn), path.join(desktopDir, fn));

console.log('Generated updated OTA vs Travel Mobile Blindspot card.');
await browser.close();
