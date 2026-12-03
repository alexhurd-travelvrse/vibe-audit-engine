import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITEMAP_PATH = path.resolve(__dirname, '..', 'public', 'sitemap.xml');

const HOST = 'www.atmosvibe.io';
const KEY = '4a7e2c91d8b54f03a6e19c8d2f4b7e52';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/gi)]
  .map((m) => m[1].trim())
  .filter((u) => u.startsWith(`https://${HOST}/`));

console.log(`[IndexNow] Verifying key file at ${KEY_LOCATION}...`);
const keyRes = await fetch(KEY_LOCATION);
const keyText = (await keyRes.text()).trim();
if (keyRes.status !== 200 || keyText !== KEY) {
  console.error(
    `[IndexNow] Key file not live yet (status=${keyRes.status}, body=${keyText.slice(0, 40)}). Push to deploy on Vercel and re-run.`
  );
  process.exit(1);
}

console.log(`[IndexNow] Key verified! Submitting ${urlList.length} URLs to api.indexnow.org...`);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

const body = await res.text();
console.log(`[IndexNow] Response: HTTP ${res.status} ${res.statusText}${body ? ` | ${body}` : ''}`);
if (res.status !== 200 && res.status !== 202) {
  process.exit(1);
}
console.log('[IndexNow] Submitted URLs:');
for (const u of urlList) console.log(' -', u);
