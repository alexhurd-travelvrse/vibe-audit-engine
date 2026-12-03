import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const publicDir = 'C:/Users/Student/.gemini/antigravity/scratch/maxtouch-ventures/public';
const artifactDir = 'C:/Users/Student/.gemini/antigravity/brain/5cc83c57-59b9-4310-bc85-48e847297a8b';
const desktopDir = 'C:/Users/Student/Desktop';

const mark4cSvg = (size) => `<svg width="${size}" height="${size}" viewBox="0 0 210 210" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="14" y="14" width="182" height="182" rx="44" fill="#071226" stroke="url(#b-sq4c)" stroke-width="6.5"/>
  <path d="M52 136V68L105 108L158 68V136" stroke="url(#b-m4c)" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="52" cy="68" r="10.5" fill="#FFFFFF"/>
  <circle cx="158" cy="68" r="10.5" fill="#00E5FF"/>
  <circle cx="105" cy="108" r="11.5" fill="#FFD700"/>
  <rect x="76" y="164" width="58" height="6.5" rx="3.25" fill="#00E5FF" opacity="0.72"/>
  <defs>
    <linearGradient id="b-sq4c" x1="14" y1="14" x2="196" y2="196" gradientUnits="userSpaceOnUse">
      <stop stop-color="#00E5FF"/>
      <stop offset="0.55" stop-color="#1E293B"/>
      <stop offset="1" stop-color="#FFD700"/>
    </linearGradient>
    <linearGradient id="b-m4c" x1="52" y1="136" x2="158" y2="68" gradientUnits="userSpaceOnUse">
      <stop stop-color="#FFFFFF"/>
      <stop offset="0.5" stop-color="#00E5FF"/>
      <stop offset="1" stop-color="#00E5FF"/>
    </linearGradient>
  </defs>
</svg>`;

const loopExchangeSvg = `
<svg width="46" height="28" viewBox="0 0 46 28" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align: middle; margin: 0 14px;">
  <path d="M5 11C11 4 33 4 39 11" stroke="#00E5FF" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M34 5L40 11.5L32.5 13.5" stroke="#00E5FF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M41 17C35 24 13 24 7 17" stroke="#FFD700" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M12 23L6 16.5L13.5 14.5" stroke="#FFD700" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

const forwardArrowSvg = `
<svg width="34" height="24" viewBox="0 0 34 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align: middle; margin: 0 14px;">
  <path d="M4 12H29M29 12L22 6M29 12L22 18" stroke="#94A3B8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

const sharedStyles = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1584px;
    background: #040812;
    font-family: 'Outfit', -apple-system, BlinkMacSystemFont, sans-serif;
    color: #ffffff;
  }
  .banner {
    width: 1584px;
    height: 396px;
    position: relative;
    overflow: hidden;
    background:
      radial-gradient(650px 360px at 68% 50%, rgba(0, 229, 255, 0.14), transparent 70%),
      radial-gradient(450px 320px at 38% 60%, rgba(255, 215, 0, 0.08), transparent 70%),
      linear-gradient(135deg, #040914 0%, #0a1529 55%, #050b16 100%);
  }
  .grid-overlay {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px);
    background-size: 52px 52px;
    pointer-events: none;
  }
  .tagline {
    font-size: 42px;
    font-weight: 900;
    letter-spacing: -0.025em;
    color: #ffffff;
    white-space: nowrap;
    line-height: 1.08;
  }
  .tagline span.cyan { color: #00e5ff; }
  .pillars-line {
    font-family: 'Inter', sans-serif;
    font-size: 25px;
    font-weight: 700;
    letter-spacing: 0.01em;
    color: #e2e8f0;
    white-space: nowrap;
    display: flex;
    align-items: center;
  }
  .pillars-line span.cyan { color: #00e5ff; }
  .pillars-line span.gold { color: #ffd700; }
  .cred-line {
    margin-top: 4px;
    font-family: 'Inter', sans-serif;
    font-size: 13.5px;
    font-weight: 700;
    letter-spacing: 0.13em;
    text-transform: uppercase;
    color: #cbd5e1;
    white-space: nowrap;
  }
  .cred-line span.sep { color: #475569; margin: 0 12px; }
  .brand-lockup {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .brand-text {
    display: flex;
    flex-direction: column;
    line-height: 1;
  }
  .brand-name {
    font-family: 'Outfit', sans-serif;
    font-size: 24px;
    font-weight: 900;
    letter-spacing: -0.02em;
    color: #ffffff;
  }
  .brand-name span.cyan { color: #00e5ff; }
  .brand-sub {
    font-family: 'Inter', sans-serif;
    font-size: 9.5px;
    font-weight: 800;
    letter-spacing: 0.34em;
    color: #ffd700;
    margin-top: 4px;
  }
  .domain-tag {
    position: absolute;
    bottom: 24px;
    right: 44px;
    z-index: 3;
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.04em;
    color: #64748b;
  }
`;

// Version 1: Top-Right Brand Lockup + Right-of-Centre Headline Stack
const htmlV1 = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&family=Outfit:wght@700;800;900&display=swap" rel="stylesheet">
<style>
  ${sharedStyles}
  .banner-v1 {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 15px;
    padding: 34px 64px 0 360px;
  }
  .top-right-brand {
    position: absolute;
    top: 26px;
    right: 44px;
    z-index: 3;
  }
</style>
</head>
<body>
  <div class="banner banner-v1" id="banner">
    <div class="grid-overlay"></div>
    <div class="top-right-brand">
      <div class="brand-lockup">
        ${mark4cSvg(44)}
        <div class="brand-text">
          <div class="brand-name">Max<span class="cyan">Touch</span></div>
          <div class="brand-sub">VENTURES</div>
        </div>
      </div>
    </div>
    <div class="tagline">
      Get Found. Get Chosen. <span class="cyan">Keep Them Coming Back.</span>
    </div>
    <div class="pillars-line">
      <span class="cyan">Actionable Data</span>${loopExchangeSvg}<span class="gold">Gamification</span>${forwardArrowSvg}<span class="cyan">Revenue</span>
    </div>
    <div class="cred-line">
      MOBILE ACQUISITION<span class="sep">•</span>ENGAGEMENT<span class="sep">•</span>RETENTION<span class="sep">•</span>REVENUE
    </div>
    <div class="domain-tag">maxtouchventures.com</div>
  </div>
</body>
</html>`;

// Version 2: Prominent Brand Mark Inline to the Left of the Text Stack (Inside Safe Zone)
const htmlV2 = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&family=Outfit:wght@700;800;900&display=swap" rel="stylesheet">
<style>
  ${sharedStyles}
  .banner-v2 {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 56px 0 365px;
  }
  .inline-wrap {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 32px;
  }
  .logo-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-right: 32px;
    border-right: 1px solid rgba(255,255,255,0.12);
  }
  .logo-col .brand-name { font-size: 22px; margin-top: 10px; }
  .logo-col .brand-sub { font-size: 8.5px; letter-spacing: 0.32em; padding-left: 0.32em; }
  .text-col {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
  }
  .text-col .tagline { font-size: 38px; }
  .text-col .pillars-line { font-size: 23px; }
</style>
</head>
<body>
  <div class="banner banner-v2" id="banner">
    <div class="grid-overlay"></div>
    <div class="inline-wrap">
      <div class="logo-col">
        ${mark4cSvg(88)}
        <div class="brand-name">Max<span class="cyan">Touch</span></div>
        <div class="brand-sub">VENTURES</div>
      </div>
      <div class="text-col">
        <div class="tagline">
          Get Found. Get Chosen.<br/><span class="cyan">Keep Them Coming Back.</span>
        </div>
        <div class="pillars-line">
          <span class="cyan">Actionable Data</span>${loopExchangeSvg}<span class="gold">Gamification</span>${forwardArrowSvg}<span class="cyan">Revenue</span>
        </div>
        <div class="cred-line">
          MOBILE<span class="sep">•</span>SPATIAL<span class="sep">•</span>SMART GLASSES<span class="sep">•</span>MAXTOUCHVENTURES.COM
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1584, height: 396 }, deviceScaleFactor: 2 });

// Render V1
await page.setContent(htmlV1, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const f1 = 'Alex-Hurd-LinkedIn-Personal-Banner-4C-Corner.png';
const p1 = path.join(artifactDir, f1);
await page.locator('#banner').screenshot({ path: p1 });
fs.copyFileSync(p1, path.join(publicDir, f1));
fs.copyFileSync(p1, path.join(desktopDir, 'Alex-Hurd-LinkedIn-Personal-Banner.png'));

// Render V2
await page.setContent(htmlV2, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const f2 = 'Alex-Hurd-LinkedIn-Personal-Banner-4C-Lockup.png';
const p2 = path.join(artifactDir, f2);
await page.locator('#banner').screenshot({ path: p2 });
fs.copyFileSync(p2, path.join(publicDir, f2));
fs.copyFileSync(p2, path.join(desktopDir, 'Alex-Hurd-LinkedIn-Personal-Banner-Lockup.png'));

console.log('Generated both LinkedIn personal banners with 4C logo.');
await browser.close();
