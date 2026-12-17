import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outputPdfPath = path.join(rootDir, 'Tejas_Mouli_Single_Scroll_Invitation.pdf');

const CHROME_PATHS = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
];

function findChromeExecutable() {
  for (const p of CHROME_PATHS) {
    if (existsSync(p)) return p;
  }
  throw new Error(
    'Could not find Google Chrome at /Applications/Google Chrome.app. Please install Chrome or update CHROME_PATHS in scripts/generate-pdf.mjs.'
  );
}

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Server not ready yet
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Preview server did not start within ${timeoutMs}ms`);
}

async function main() {
  const executablePath = findChromeExecutable();
  const port = 4179;
  const previewUrl = `http://127.0.0.1:${port}/`;

  const server = spawn(
    'npx',
    ['vite', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'],
    { cwd: rootDir, stdio: 'ignore' }
  );

  let browser;
  try {
    await waitForServer(previewUrl);

    browser = await chromium.launch({
      executablePath,
      headless: true,
      args: ['--no-sandbox', '--disable-gpu'],
    });

    const page = await browser.newPage({
      viewport: { width: 740, height: 1000 },
      deviceScaleFactor: 2,
    });

    await page.goto(previewUrl, { waitUntil: 'networkidle' });

    // Unroll the royal scroll and reveal all cards + lazy SVGs
    await page.evaluate(async () => {
      const closedState = document.getElementById('scroll-closed-state');
      const unrollPanel = document.getElementById('scroll-unroll-panel');
      const scrollShell = document.getElementById('royal-scroll-shell');
      const unrollBtn = document.getElementById('unroll-scroll-btn');

      if (unrollBtn) {
        unrollBtn.click();
      }
      scrollShell?.classList.add('is-unrolled');
      closedState?.classList.add('hidden');
      if (unrollPanel) {
        unrollPanel.classList.add('is-open');
        unrollPanel.setAttribute('aria-hidden', 'false');
      }

      // Reveal all cards immediately
      document.querySelectorAll('.reveal-card').forEach((card) => {
        card.classList.add('visible');
      });

      // Make the date pill a clickable Google Calendar link in the PDF
      const calBtn = document.getElementById('open-calendar-modal-btn');
      if (calBtn && calBtn.parentElement) {
        const gcalLink = document.createElement('a');
        gcalLink.href =
          'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Tejas+%26+Mouli+-+Shubh+Vivah&dates=20270202T093000Z/20270202T163000Z&location=Umang+Party+Plot%2C+near+Chikhodra+Chokdi%2C+Anand%2C+Gujarat&details=Jaan+Prasthan+at+3%3A00+PM+%26+Hast+Melap+at+6%3A00+PM.';
        gcalLink.target = '_blank';
        gcalLink.rel = 'noopener';
        gcalLink.className = calBtn.className;
        gcalLink.innerHTML = calBtn.innerHTML;
        calBtn.replaceWith(gcalLink);
      }

      // Ensure map links use universal Google Maps URLs for WhatsApp recipients
      const universalMaps = {
        day1: 'https://maps.app.goo.gl/tEiiVKHUGUMnJ3oB7',
        day2: 'https://maps.app.goo.gl/upXpwjCNZtTwhwiV9',
        residence: 'https://maps.app.goo.gl/Y262JwQ8y6KVUP7g8',
      };
      document.querySelectorAll('a[data-smart-map]').forEach((a) => {
        const key = a.getAttribute('data-smart-map');
        if (key && universalMaps[key]) {
          a.setAttribute('href', universalMaps[key]);
        }
      });

      await document.fonts.ready;
    });

    // Wait until every [data-indian-svg] slot is hydrated and all images (including PNG icon swaps) are loaded
    await page.waitForFunction(
      () => {
        const slots = Array.from(document.querySelectorAll('[data-indian-svg]'));
        return slots.length > 0 && slots.every((s) => s.getAttribute('data-svg-loaded') === 'true');
      },
      { timeout: 10000 }
    );
    await page.waitForTimeout(600);
    await page.evaluate(async () => {
      const imgs = Array.from(document.querySelectorAll('img'));
      imgs.forEach((img) => {
        img.loading = 'eager';
      });
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.addEventListener('load', resolve, { once: true });
                img.addEventListener('error', resolve, { once: true });
              })
        )
      );
    });

    // Switch to print media so @media print hides floating UI & petals
    await page.emulateMedia({ media: 'print' });
    await page.addStyleTag({
      content: `
        html, body { height: auto !important; min-height: 0 !important; overflow: visible !important; }
        body { padding: 12px 0 !important; }
        .scroll-unroll-panel { display: block !important; }
        .scroll-unroll-inner { overflow: visible !important; }
        .invite-card, footer { break-inside: auto !important; page-break-inside: auto !important; }
      `,
    });
    await page.waitForTimeout(300);

    const totalHeight = await page.evaluate(() => {
      const mainEl = document.querySelector('main');
      return Math.ceil(
        Math.max(
          document.documentElement.scrollHeight,
          document.body.scrollHeight,
          mainEl ? mainEl.getBoundingClientRect().height + 32 : 0
        )
      );
    });

    const finalHeight = totalHeight + 32;
    await page.addStyleTag({
      content: `@page { size: 740px ${finalHeight}px !important; margin: 0 !important; }`,
    });

    await page.pdf({
      path: outputPdfPath,
      width: '740px',
      height: `${finalHeight}px`,
      scale: 1,
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
    });

    console.log(`Generated interactive single-scroll PDF: ${outputPdfPath} (740px x ${finalHeight}px)`);
  } finally {
    if (browser) await browser.close();
    server.kill('SIGTERM');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
