import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import https from 'https';

const OUT = 'scrape-data';
const IMG = path.join(OUT, 'images');
fs.mkdirSync(IMG, { recursive: true });

const origin = 'https://www.hatchandtrade.com';
const seeds = [
  '/',
  '/about-hatch-and-trade',
  '/category/all-products',
  '/category/top-3',
  '/category/micro-services',
  '/category/recommended',
  '/cart-page',
  '/privacy-policy',
  '/privacy-policy-1',
  '/privacy-policy-2',
  '/privacy-policy-2-1',
  '/privacy-policy-2-1-1-1',
  '/product-page/certainty-calm-bundle',
  '/product-page/post-purchase-sripts',
  '/product-page/certainity-copy-pack',
  '/product-page/first-screen-risk-scan',
  '/product-page/clicks-to-orders',
  '/product-page/etsy-shop-read',
  '/product-page/quick-check',
];

const visited = new Set();
const queue = seeds.map(s => origin + s);
const pages = [];
const imgUrls = new Set();

function downloadImage(url, filename) {
  return new Promise((resolve) => {
    const file = fs.createWriteStream(path.join(IMG, filename));
    https.get(url, (res) => {
      if (res.statusCode !== 200) { file.close(); resolve(false); return; }
      res.pipe(file);
      file.on('finish', () => file.close(() => resolve(true)));
    }).on('error', () => resolve(false));
  });
}

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });

async function crawl(url) {
  const clean = url.split('#')[0].split('?')[0].replace(/\/$/, '') || origin;
  if (visited.has(clean)) return;
  visited.add(clean);
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(3500);
    await page.evaluate(async () => {
      await new Promise((res) => {
        let y = 0; const t = setInterval(() => { window.scrollBy(0, 700); y += 700; if (y > document.body.scrollHeight + 1200) { clearInterval(t); res(); } }, 90);
      });
    });
    await page.waitForTimeout(1500);
    const data = await page.evaluate(() => {
      const links = [...document.querySelectorAll('a[href]')].map(a => a.href);
      const imgs = [...document.querySelectorAll('img')].map(i => ({ src: i.currentSrc || i.src, alt: i.alt }));
      const bg = [...document.querySelectorAll('*')].map(e => getComputedStyle(e).backgroundImage).filter(b => b && b.includes('url('));
      const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5')].map(h => ({ tag: h.tagName, text: h.innerText.trim() })).filter(h => h.text);
      return { title: document.title, bodyText: document.body.innerText, links, imgs, bg, headings };
    });
    pages.push({ url, ...data });
    console.log('OK', url, '| imgs', data.imgs.length, '| h', data.headings.length, '| len', data.bodyText.length);
    for (const l of data.links) {
      try { const u = new URL(l); if (u.origin === origin) { const c = (u.origin + u.pathname).replace(/\/$/, '') || origin; if (!visited.has(c)) queue.push(u.origin + u.pathname); } } catch {}
    }
    for (const im of data.imgs) if (im.src && im.src.startsWith('http')) imgUrls.add(im.src);
    for (const b of data.bg) { const m = b.match(/url\(["']?(.*?)["']?\)/); if (m && m[1].startsWith('http')) imgUrls.add(m[1]); }
  } catch (e) { console.log('FAIL', url, e.message.split('\n')[0]); }
  await page.close();
}

while (queue.length && visited.size < 45) {
  await crawl(queue.shift());
}
await browser.close();

fs.writeFileSync(path.join(OUT, 'pages.json'), JSON.stringify(pages, null, 2));

let i = 0;
const imgManifest = [];
for (const url of imgUrls) {
  const base = url.split('?')[0];
  const ext = (base.match(/\.(jpg|jpeg|png|webp|svg|gif|avif)$/i) || [, 'jpg'])[1];
  const name = `img_${String(i).padStart(3, '0')}.${ext}`;
  const ok = await downloadImage(url, name);
  if (ok) imgManifest.push({ file: name, url, ext });
  i++;
}
fs.writeFileSync(path.join(OUT, 'images.json'), JSON.stringify(imgManifest, null, 2));
console.log('TOTAL pages', pages.length, 'images', imgManifest.length, 'imgUrls', imgUrls.size);
