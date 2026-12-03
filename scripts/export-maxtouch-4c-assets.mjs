import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const projectDir = 'C:/Users/Student/.gemini/antigravity/scratch/maxtouch-ventures';
const publicDir = path.join(projectDir, 'public');
const artifactDir = 'C:/Users/Student/.gemini/antigravity/brain/5cc83c57-59b9-4310-bc85-48e847297a8b';
const desktopDir = 'C:/Users/Student/Desktop';

fs.mkdirSync(publicDir, { recursive: true });

// 1. Save pure standalone SVG mark (favicon & navbar icon)
const markSvg = `<svg width="210" height="210" viewBox="0 0 210 210" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="14" y="14" width="182" height="182" rx="44" fill="#071226" stroke="url(#sq4c)" stroke-width="6"/>
  <path d="M52 136V68L105 108L158 68V136" stroke="url(#m4c)" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="52" cy="68" r="10.5" fill="#FFFFFF"/>
  <circle cx="158" cy="68" r="10.5" fill="#00E5FF"/>
  <circle cx="105" cy="108" r="11.5" fill="#FFD700"/>
  <rect x="76" y="164" width="58" height="6.5" rx="3.25" fill="#00E5FF" opacity="0.72"/>
  <defs>
    <linearGradient id="sq4c" x1="14" y1="14" x2="196" y2="196" gradientUnits="userSpaceOnUse">
      <stop stop-color="#00E5FF"/>
      <stop offset="0.55" stop-color="#1E293B"/>
      <stop offset="1" stop-color="#FFD700"/>
    </linearGradient>
    <linearGradient id="m4c" x1="52" y1="136" x2="158" y2="68" gradientUnits="userSpaceOnUse">
      <stop stop-color="#FFFFFF"/>
      <stop offset="0.5" stop-color="#00E5FF"/>
      <stop offset="1" stop-color="#00E5FF"/>
    </linearGradient>
  </defs>
</svg>`;

fs.writeFileSync(path.join(publicDir, 'maxtouch-logo-mark.svg'), markSvg, 'utf8');
fs.writeFileSync(path.join(desktopDir, 'MaxTouch-Ventures-Logo-4C.svg'), markSvg, 'utf8');

// 2. Render 1000x1000 Square LinkedIn / Social Logo PNG + 1200x630 OG Share Card
const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@600;700;800&family=Outfit:wght@700;800;900&display=swap" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #040914; font-family: 'Outfit', sans-serif; color: #fff; }
  .sq {
    width: 500px; height: 500px; position: relative; overflow: hidden;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    background:
      radial-gradient(340px 340px at 55% 42%, rgba(0, 229, 255, 0.16), transparent 72%),
      radial-gradient(280px 280px at 42% 62%, rgba(255, 215, 0, 0.10), transparent 72%),
      linear-gradient(145deg, #050a17 0%, #0a162c 55%, #040914 100%);
  }
  .grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px);
    background-size: 40px 40px;
  }
  .wordmark { position: relative; z-index: 2; margin-top: 22px; font-size: 48px; font-weight: 900; letter-spacing: -0.025em; line-height: 1; }
  .wordmark span { color: #00e5ff; }
  .sub { position: relative; z-index: 2; margin-top: 10px; font-family: 'Inter', sans-serif; font-size: 16px; font-weight: 800; letter-spacing: 0.34em; color: #ffd700; padding-left: 0.34em; }

  .og {
    width: 1200px; height: 630px; position: relative; overflow: hidden;
    padding: 64px 72px; display: flex; flex-direction: column; justify-content: space-between;
    background:
      radial-gradient(650px 420px at 78% 35%, rgba(0, 229, 255, 0.16), transparent 70%),
      radial-gradient(480px 360px at 22% 75%, rgba(255, 215, 0, 0.09), transparent 70%),
      linear-gradient(135deg, #040914 0%, #0a1529 55%, #050b16 100%);
  }
</style>
</head>
<body>
  <div class="sq" id="sq-logo">
    <div class="grid"></div>
    <div style="position:relative;z-index:2;">${markSvg}</div>
    <div class="wordmark">Max<span>Touch</span></div>
    <div class="sub">VENTURES</div>
  </div>

  <div class="og" id="og-card">
    <div class="grid"></div>
    <div style="position:relative;z-index:2;display:flex;align-items:center;gap:18px;">
      <div style="width:68px;height:68px;">${markSvg.replace('width="210" height="210"', 'width="68" height="68"')}</div>
      <div>
        <div style="font-size:32px;font-weight:900;letter-spacing:-0.02em;line-height:1;">Max<span style="color:#00e5ff;">Touch</span></div>
        <div style="font-family:'Inter',sans-serif;font-size:11px;font-weight:800;letter-spacing:0.32em;color:#ffd700;margin-top:4px;">VENTURES</div>
      </div>
    </div>
    <div style="position:relative;z-index:2;">
      <div style="font-family:'Inter',sans-serif;font-size:15px;font-weight:800;letter-spacing:0.16em;color:#00e5ff;text-transform:uppercase;margin-bottom:16px;">MOBILE · SPATIAL · SMART GLASSES</div>
      <div style="font-size:60px;font-weight:900;letter-spacing:-0.025em;line-height:1.08;">Get Found. Get Chosen.<br/><span style="color:#00e5ff;">Keep Them Coming Back.</span></div>
      <div style="margin-top:24px;font-family:'Inter',sans-serif;font-size:24px;font-weight:700;color:#cbd5e1;">
        <span style="color:#00e5ff;">Actionable Data</span> ⇄ <span style="color:#ffd700;">Gamification</span> → <span style="color:#00e5ff;">Revenue</span>
      </div>
    </div>
    <div style="position:relative;z-index:2;font-family:'Inter',sans-serif;font-size:16px;font-weight:600;color:#94a3b8;display:flex;justify-content:space-between;border-top:1px solid rgba(255,255,255,0.08);padding-top:18px;">
      <span>maxtouchventures.com · MaxTouch Ltd</span>
      <span>Interim Mobile Leadership &amp; Self-Serve Venture Studio</span>
    </div>
  </div>
</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 1280 }, deviceScaleFactor: 2 });
await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);

const sqEl = await page.locator('#sq-logo');
const sqPath = path.join(publicDir, 'MaxTouch-Ventures-Logo-4C.png');
await sqEl.screenshot({ path: sqPath });
fs.copyFileSync(sqPath, path.join(desktopDir, 'MaxTouch-Ventures-Logo-4C.png'));
fs.copyFileSync(sqPath, path.join(artifactDir, 'MaxTouch-Ventures-Logo-4C.png'));

const ogEl = await page.locator('#og-card');
const ogPath = path.join(publicDir, 'og-maxtouch-ventures.png');
await ogEl.screenshot({ path: ogPath });

console.log('Exported final 4C Logo SVG, 1000x1000 PNG, and OG Share Card.');
await browser.close();
