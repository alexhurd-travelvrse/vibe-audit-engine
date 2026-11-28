import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const artifactDir = 'C:/Users/Student/.gemini/antigravity/brain/5cc83c57-59b9-4310-bc85-48e847297a8b';
const desktopDir = 'C:/Users/Student/Desktop';

const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@600;700;800&family=Outfit:wght@700;800;900&display=swap" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: #02050b;
    font-family: 'Outfit', sans-serif;
    color: #ffffff;
    padding: 32px;
  }

  .grid {
    display: grid;
    grid-template-columns: 500px 500px;
    gap: 32px;
    width: 1032px;
  }

  .logo-card {
    width: 500px;
    height: 500px;
    position: relative;
    overflow: hidden;
    border-radius: 28px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background:
      radial-gradient(340px 340px at 55% 42%, rgba(0, 229, 255, 0.16), transparent 72%),
      radial-gradient(280px 280px at 42% 62%, rgba(255, 215, 0, 0.10), transparent 72%),
      linear-gradient(145deg, #050a17 0%, #0a162c 55%, #040914 100%);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .grid-overlay {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
  }

  .card-tag {
    position: absolute;
    top: 18px;
    left: 22px;
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #64748b;
    background: rgba(15, 23, 42, 0.75);
    padding: 5px 12px;
    border-radius: 999px;
    border: 1px solid rgba(255,255,255,0.08);
    z-index: 5;
  }

  .wordmark {
    position: relative;
    z-index: 2;
    margin-top: 22px;
    font-size: 46px;
    font-weight: 900;
    letter-spacing: -0.025em;
    color: #ffffff;
    line-height: 1;
    text-align: center;
  }
  .wordmark span.cyan {
    color: #00e5ff;
  }

  .submark {
    position: relative;
    z-index: 2;
    margin-top: 8px;
    font-family: 'Inter', sans-serif;
    font-size: 15px;
    font-weight: 800;
    letter-spacing: 0.34em;
    text-transform: uppercase;
    color: #ffd700;
    padding-left: 0.34em;
    text-align: center;
  }
</style>
</head>
<body>

  <div class="grid" id="comparison-board">

    <!-- CONCEPT 1: The Touchpoint Ripple + M Monogram -->
    <div class="logo-card" id="logo-1">
      <div class="grid-overlay"></div>
      <div class="card-tag" id="tag-1">Concept 1 · Touch Ripple + M</div>
      <svg width="210" height="210" viewBox="0 0 210 210" fill="none" xmlns="http://www.w3.org/2000/svg" style="position:relative;z-index:2;">
        <!-- Outer Touch Ripple Rings (Cyan & Gold) -->
        <circle cx="105" cy="105" r="92" stroke="url(#grad1)" stroke-width="3" stroke-dasharray="140 35" opacity="0.45"/>
        <circle cx="105" cy="105" r="76" stroke="url(#grad2)" stroke-width="3.5" opacity="0.75"/>
        <!-- Bold Geometric M with Touch Node at Center Apex -->
        <path d="M52 142V72L105 118L158 72V142" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M105 118L158 72V142" stroke="#00E5FF" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Active Gold Touch Node at the Apex -->
        <circle cx="105" cy="118" r="12" fill="#FFD700"/>
        <circle cx="105" cy="118" r="21" stroke="#FFD700" stroke-width="3" opacity="0.55"/>
        <defs>
          <linearGradient id="grad1" x1="0" y1="0" x2="210" y2="210" gradientUnits="userSpaceOnUse">
            <stop stop-color="#00E5FF"/>
            <stop offset="1" stop-color="#FFD700"/>
          </linearGradient>
          <linearGradient id="grad2" x1="210" y1="0" x2="0" y2="210" gradientUnits="userSpaceOnUse">
            <stop stop-color="#00E5FF"/>
            <stop offset="1" stop-color="#0A162C"/>
          </linearGradient>
        </defs>
      </svg>
      <div class="wordmark">Max<span class="cyan">Touch</span></div>
      <div class="submark">VENTURES</div>
    </div>

    <!-- CONCEPT 2: The 2-Way Flywheel Loop M/T (Matches Banner Loop Icon!) -->
    <div class="logo-card" id="logo-2">
      <div class="grid-overlay"></div>
      <div class="card-tag" id="tag-2">Concept 2 · 2-Way Loop (Matches Banner)</div>
      <svg width="210" height="210" viewBox="0 0 210 210" fill="none" xmlns="http://www.w3.org/2000/svg" style="position:relative;z-index:2;">
        <!-- Top Cyan Flywheel Arc -->
        <path d="M28 84C48 30 162 30 182 84" stroke="#00E5FF" stroke-width="8" stroke-linecap="round"/>
        <path d="M166 59L184 86L156 91" stroke="#00E5FF" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Bottom Gold Flywheel Arc -->
        <path d="M182 126C162 180 48 180 28 126" stroke="#FFD700" stroke-width="8" stroke-linecap="round"/>
        <path d="M44 151L26 124L54 119" stroke="#FFD700" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Center Interlocking MT Monogram -->
        <text x="105" y="123" text-anchor="middle" font-family="Outfit, sans-serif" font-weight="900" font-size="56" fill="#FFFFFF" letter-spacing="-2">M<tspan fill="#00E5FF">T</tspan></text>
      </svg>
      <div class="wordmark">Max<span class="cyan">Touch</span></div>
      <div class="submark">VENTURES</div>
    </div>

    <!-- CONCEPT 3: The Mobile Thumbprint / Signal Wave M -->
    <div class="logo-card" id="logo-3">
      <div class="grid-overlay"></div>
      <div class="card-tag" id="tag-3">Concept 3 · Digital Thumbprint & Signal</div>
      <svg width="210" height="210" viewBox="0 0 210 210" fill="none" xmlns="http://www.w3.org/2000/svg" style="position:relative;z-index:2;">
        <!-- Rounded App Icon Squircle Frame -->
        <rect x="25" y="25" width="160" height="160" rx="38" fill="#071124" stroke="url(#sqGrad)" stroke-width="4.5"/>
        <!-- Concentric Touch / Thumbprint Signal Arcs -->
        <path d="M62 135V92C62 68 81 50 105 50C129 50 148 68 148 92V135" stroke="#00E5FF" stroke-width="7" stroke-linecap="round" opacity="0.35"/>
        <path d="M76 142V94C76 78 89 65 105 65C121 65 134 78 134 94V142" stroke="#00E5FF" stroke-width="7" stroke-linecap="round" opacity="0.7"/>
        <!-- Inner M-Wave Pulse inside the Thumbprint -->
        <path d="M64 128L84 88L105 118L126 88L146 128" stroke="#FFFFFF" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="105" cy="118" r="8" fill="#FFD700"/>
        <defs>
          <linearGradient id="sqGrad" x1="25" y1="25" x2="185" y2="185" gradientUnits="userSpaceOnUse">
            <stop stop-color="#00E5FF"/>
            <stop offset="0.6" stop-color="#1E293B"/>
            <stop offset="1" stop-color="#FFD700"/>
          </linearGradient>
        </defs>
      </svg>
      <div class="wordmark">Max<span class="cyan">Touch</span></div>
      <div class="submark">VENTURES</div>
    </div>

    <!-- CONCEPT 4: Minimalist Mobile Gesture / Slider Nodes ("The Pull" & Touch) -->
    <div class="logo-card" id="logo-4">
      <div class="grid-overlay"></div>
      <div class="card-tag" id="tag-4">Concept 4 · Mobile Gesture & Growth</div>
      <svg width="210" height="210" viewBox="0 0 210 210" fill="none" xmlns="http://www.w3.org/2000/svg" style="position:relative;z-index:2;">
        <!-- Sleek Hexagon / Shield Data Node -->
        <path d="M46 146V64L105 112L164 64V146" stroke="url(#mGrad)" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Crossbar forming the T inside M + Forward Growth Arrow -->
        <path d="M78 64H142" stroke="#FFD700" stroke-width="12" stroke-linecap="round"/>
        <circle cx="164" cy="64" r="11" fill="#00E5FF"/>
        <circle cx="46" cy="64" r="11" fill="#FFFFFF"/>
        <circle cx="105" cy="112" r="11" fill="#FFD700"/>
        <defs>
          <linearGradient id="mGrad" x1="46" y1="146" x2="164" y2="64" gradientUnits="userSpaceOnUse">
            <stop stop-color="#FFFFFF"/>
            <stop offset="0.5" stop-color="#00E5FF"/>
            <stop offset="1" stop-color="#00E5FF"/>
          </linearGradient>
        </defs>
      </svg>
      <div class="wordmark">Max<span class="cyan">Touch</span></div>
      <div class="submark">VENTURES</div>
    </div>

  </div>

</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1100, height: 1100 },
  deviceScaleFactor: 2,
});

await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);

// 1. Screenshot the 2x2 Comparison Board (with concept labels visible)
const board = await page.locator('#comparison-board');
await board.screenshot({ path: path.join(artifactDir, 'MaxTouch-Ventures-4-Logo-Concepts.png') });

// 2. Hide concept tags and export clean 1000x1000 individual square logos ready for LinkedIn
await page.evaluate(() => {
  document.querySelectorAll('.card-tag').forEach(el => el.style.display = 'none');
  document.querySelectorAll('.logo-card').forEach(el => el.style.borderRadius = '0px');
});

for (let i = 1; i <= 4; i++) {
  const card = await page.locator(`#logo-${i}`);
  const fn = `MaxTouch-Ventures-Logo-Concept-${i}.png`;
  await card.screenshot({ path: path.join(artifactDir, fn) });
  fs.copyFileSync(path.join(artifactDir, fn), path.join(desktopDir, fn));
}

console.log('Generated 4 MaxTouch Ventures logo concepts.');
await browser.close();
