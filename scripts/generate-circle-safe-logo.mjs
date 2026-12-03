import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const artifactDir = 'C:/Users/Student/.gemini/antigravity/brain/5cc83c57-59b9-4310-bc85-48e847297a8b';
const desktopDir = 'C:/Users/Student/Desktop';

const mark4cSvg = `<svg width="286" height="286" viewBox="0 0 210 210" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="14" y="14" width="182" height="182" rx="44" fill="#071226" stroke="url(#pf-sq4c)" stroke-width="7"/>
  <path d="M52 136V68L105 108L158 68V136" stroke="url(#pf-m4c)" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="52" cy="68" r="11" fill="#FFFFFF"/>
  <circle cx="158" cy="68" r="11" fill="#00E5FF"/>
  <circle cx="105" cy="108" r="12" fill="#FFD700"/>
  <rect x="76" y="164" width="58" height="7" rx="3.5" fill="#00E5FF" opacity="0.8"/>
  <defs>
    <linearGradient id="pf-sq4c" x1="14" y1="14" x2="196" y2="196" gradientUnits="userSpaceOnUse">
      <stop stop-color="#00E5FF"/>
      <stop offset="0.55" stop-color="#1E293B"/>
      <stop offset="1" stop-color="#FFD700"/>
    </linearGradient>
    <linearGradient id="pf-m4c" x1="52" y1="136" x2="158" y2="68" gradientUnits="userSpaceOnUse">
      <stop stop-color="#FFFFFF"/>
      <stop offset="0.5" stop-color="#00E5FF"/>
      <stop offset="1" stop-color="#00E5FF"/>
    </linearGradient>
  </defs>
</svg>`;

const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #040914; }
  .avatar {
    width: 500px; height: 500px; position: relative; overflow: hidden;
    display: flex; align-items: center; justify-content: center;
    background:
      radial-gradient(320px 320px at 55% 42%, rgba(0, 229, 255, 0.2), transparent 72%),
      radial-gradient(260px 260px at 42% 62%, rgba(255, 215, 0, 0.13), transparent 72%),
      linear-gradient(145deg, #050a17 0%, #0a162c 55%, #040914 100%);
  }
  .grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px);
    background-size: 36px 36px;
  }
</style>
</head>
<body>
  <div class="avatar" id="avatar">
    <div class="grid"></div>
    <div style="position:relative;z-index:2;">${mark4cSvg}</div>
  </div>
</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 500, height: 500 }, deviceScaleFactor: 2 });
await page.setContent(html, { waitUntil: 'load' });

const outPath = path.join(artifactDir, 'MaxTouch-Ventures-Profile-Logo-CircleSafe.png');
await page.locator('#avatar').screenshot({ path: outPath });
fs.copyFileSync(outPath, path.join(desktopDir, 'MaxTouch-Ventures-Profile-Logo-CircleSafe.png'));

console.log('Generated circle-safe personal profile logo.');
await browser.close();
