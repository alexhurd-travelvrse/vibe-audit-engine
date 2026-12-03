import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const publicDir = 'C:/Users/Student/.gemini/antigravity/scratch/maxtouch-ventures/public';
const artifactDir = 'C:/Users/Student/.gemini/antigravity/brain/5cc83c57-59b9-4310-bc85-48e847297a8b';
const desktopDir = 'C:/Users/Student/Desktop';

const mark4cSvg = (size) => `<svg width="${size}" height="${size}" viewBox="0 0 210 210" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="14" y="14" width="182" height="182" rx="44" fill="#071226" stroke="url(#li-sq4c)" stroke-width="7"/>
  <path d="M52 136V68L105 108L158 68V136" stroke="url(#li-m4c)" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="52" cy="68" r="11" fill="#FFFFFF"/>
  <circle cx="158" cy="68" r="11" fill="#00E5FF"/>
  <circle cx="105" cy="108" r="12" fill="#FFD700"/>
  <rect x="76" y="164" width="58" height="7" rx="3.5" fill="#00E5FF" opacity="0.78"/>
  <defs>
    <linearGradient id="li-sq4c" x1="14" y1="14" x2="196" y2="196" gradientUnits="userSpaceOnUse">
      <stop stop-color="#00E5FF"/>
      <stop offset="0.55" stop-color="#1E293B"/>
      <stop offset="1" stop-color="#FFD700"/>
    </linearGradient>
    <linearGradient id="li-m4c" x1="52" y1="136" x2="158" y2="68" gradientUnits="userSpaceOnUse">
      <stop stop-color="#FFFFFF"/>
      <stop offset="0.5" stop-color="#00E5FF"/>
      <stop offset="1" stop-color="#00E5FF"/>
    </linearGradient>
  </defs>
</svg>`;

const loopExchangeSvg = `
<svg width="36" height="22" viewBox="0 0 46 28" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align: middle; margin: 0 10px;">
  <path d="M5 11C11 4 33 4 39 11" stroke="#00E5FF" stroke-width="2.8" stroke-linecap="round"/>
  <path d="M34 5L40 11.5L32.5 13.5" stroke="#00E5FF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M41 17C35 24 13 24 7 17" stroke="#FFD700" stroke-width="2.8" stroke-linecap="round"/>
  <path d="M12 23L6 16.5L13.5 14.5" stroke="#FFD700" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@600;700;800&family=Outfit:wght@700;800;900&display=swap" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #040914; font-family: 'Outfit', sans-serif; color: #fff; }

  /* 1. Bold Icon-Only Square Logo (500x500 @ 2x = 1000x1000 — crisp at 48x48 LinkedIn Experience size) */
  .icon-sq {
    width: 500px; height: 500px; position: relative; overflow: hidden;
    display: flex; align-items: center; justify-content: center;
    background:
      radial-gradient(360px 360px at 55% 42%, rgba(0, 229, 255, 0.18), transparent 72%),
      radial-gradient(280px 280px at 42% 62%, rgba(255, 215, 0, 0.12), transparent 72%),
      linear-gradient(145deg, #050a17 0%, #0a162c 55%, #040914 100%);
  }

  /* 2. LinkedIn Company Page Cover Banner (1128 x 191 @ 2x = 2256 x 382) */
  .co-banner {
    width: 1128px; height: 191px; position: relative; overflow: hidden;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 56px;
    background:
      radial-gradient(500px 220px at 72% 50%, rgba(0, 229, 255, 0.15), transparent 72%),
      radial-gradient(340px 200px at 26% 55%, rgba(255, 215, 0, 0.08), transparent 72%),
      linear-gradient(135deg, #040914 0%, #0a1529 55%, #050b16 100%);
  }
  .grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px);
    background-size: 36px 36px;
  }
</style>
</head>
<body>
  <div class="icon-sq" id="icon-only">
    <div class="grid"></div>
    <div style="position:relative;z-index:2;">${mark4cSvg(380)}</div>
  </div>

  <div class="co-banner" id="company-banner">
    <div class="grid"></div>
    <div style="position:relative;z-index:2;display:flex;align-items:center;gap:18px;">
      ${mark4cSvg(72)}
      <div style="line-height:1;">
        <div style="font-size:36px;font-weight:900;letter-spacing:-0.025em;">Max<span style="color:#00e5ff;">Touch</span></div>
        <div style="font-family:'Inter',sans-serif;font-size:12px;font-weight:800;letter-spacing:0.34em;color:#ffd700;margin-top:5px;">VENTURES</div>
      </div>
    </div>
    <div style="position:relative;z-index:2;text-align:right;">
      <div style="font-size:28px;font-weight:900;letter-spacing:-0.02em;line-height:1.1;">
        Get Found. Get Chosen. <span style="color:#00e5ff;">Keep Them Coming Back.</span>
      </div>
      <div style="margin-top:9px;font-family:'Inter',sans-serif;font-size:17px;font-weight:700;color:#e2e8f0;display:flex;align-items:center;justify-content:flex-end;">
        <span style="color:#00e5ff;">Actionable Data</span>${loopExchangeSvg}<span style="color:#ffd700;">Gamification</span><span style="color:#94a3b8;margin:0 10px;">→</span><span style="color:#00e5ff;">Revenue</span>
      </div>
      <div style="margin-top:7px;font-family:'Inter',sans-serif;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#94a3b8;text-transform:uppercase;">
        MOBILE · SPATIAL · SMART GLASSES · MAXTOUCHVENTURES.COM
      </div>
    </div>
  </div>
</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 800 }, deviceScaleFactor: 2 });
await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);

const iconPath = path.join(artifactDir, 'MaxTouch-Ventures-LinkedIn-Icon-4C.png');
await page.locator('#icon-only').screenshot({ path: iconPath });
fs.copyFileSync(iconPath, path.join(publicDir, 'MaxTouch-Ventures-LinkedIn-Icon-4C.png'));
fs.copyFileSync(iconPath, path.join(desktopDir, 'MaxTouch-Ventures-LinkedIn-Icon-4C.png'));

const bannerPath = path.join(artifactDir, 'MaxTouch-Ventures-LinkedIn-Company-Banner.png');
await page.locator('#company-banner').screenshot({ path: bannerPath });
fs.copyFileSync(bannerPath, path.join(publicDir, 'MaxTouch-Ventures-LinkedIn-Company-Banner.png'));
fs.copyFileSync(bannerPath, path.join(desktopDir, 'MaxTouch-Ventures-LinkedIn-Company-Banner.png'));

console.log('Generated LinkedIn Icon-Only 4C Logo and Company Page Banner.');
await browser.close();
