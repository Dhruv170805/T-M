/**
 * Generate a 5-page 9:16 Reel Invitation PDF from the Mughal Palace Reel scenes.
 * Usage:
 *   npm run build && npm run pdf:reel
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const OUTPUT_PDF = path.resolve(process.cwd(), 'Tejas & Mouli Reel Invitation.pdf');

const SCENE_SNAPSHOTS_MS = [6800, 15000, 22200, 28800, 36200, 43200];

const CHROME_PATHS = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.wav': 'audio/wav',
  '.json': 'application/json',
};

function findChromeExecutable() {
  for (const p of CHROME_PATHS) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Could not find Google Chrome. Please install Chrome or update CHROME_PATHS.');
}

function startStaticServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      const safePath = path.normalize(reqPath === '/' ? '/index.html' : reqPath);
      const filePath = path.join(rootDir, safePath);
      if (!filePath.startsWith(rootDir) || !fs.existsSync(filePath)) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function run() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error('dist/ directory not found. Run "npm run build" first.');
  }

  const { server, url } = await startStaticServer(DIST_DIR);
  const browser = await chromium.launch({
    executablePath: findChromeExecutable(),
    headless: true,
  });

  try {
    const context = await browser.newContext({
      viewport: { width: 540, height: 960 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();

    await page.goto(`${url}/reel.html?export=1`, { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      await document.fonts.ready;
      const imgs = Array.from(document.querySelectorAll('img'));
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((res) => {
                img.addEventListener('load', res, { once: true });
                img.addEventListener('error', res, { once: true });
              })
        )
      );
    });

    const pageDataUris = [];
    for (const ms of SCENE_SNAPSHOTS_MS) {
      await page.evaluate((t) => window.__REEL_CONTROLLER__?.seek(t), ms);
      await page.waitForTimeout(80);
      const buf = await page.screenshot({ type: 'png' });
      pageDataUris.push(`data:image/png;base64,${buf.toString('base64')}`);
    }

    const pdfPage = await context.newPage();
    const html = `<!DOCTYPE html>
      <html>
        <head>
          <style>
            @page { size: 540px 960px; margin: 0; }
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { background: #f4dcd1; }
            .page { width: 540px; height: 960px; page-break-after: always; overflow: hidden; }
            .page:last-child { page-break-after: auto; }
            img { width: 540px; height: 960px; display: block; object-fit: cover; }
          </style>
        </head>
        <body>
          ${pageDataUris.map((src) => `<div class="page"><img src="${src}" /></div>`).join('')}
        </body>
      </html>`;

    await pdfPage.setContent(html, { waitUntil: 'load' });
    await pdfPage.pdf({
      path: OUTPUT_PDF,
      width: '540px',
      height: '960px',
      printBackground: true,
      margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
    });

    console.log(`Generated 5-page Reel PDF: ${OUTPUT_PDF}`);
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
