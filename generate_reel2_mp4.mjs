/**
 * Render the 9:16 Sunset Vows Tablet-on-Satin Reel (Reel 2) to a 1080x1920 MP4 video.
 * Usage:
 *   npm run build && npm run reel2
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import ffmpegPath from 'ffmpeg-static';
import { chromium } from 'playwright-core';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const AUDIO_PATH = path.resolve(process.cwd(), 'public', 'royal-wedding-chime.wav');
const OUTPUT_MP4 = path.resolve(process.cwd(), 'Tejas & Mouli Sunset Vows Reel.mp4');

const FPS = 30;
const DURATION_MS = 28000;
const TOTAL_FRAMES = Math.round((DURATION_MS / 1000) * FPS);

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

function writeFrame(stream, buffer) {
  return new Promise((resolve, reject) => {
    const ok = stream.write(buffer, (err) => {
      if (err) reject(err);
    });
    if (ok) resolve();
    else stream.once('drain', resolve);
  });
}

async function waitForDocAndImages(doc) {
  await doc.fonts.ready;
  const imgs = Array.from(doc.querySelectorAll('img'));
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
}

async function run() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error('dist/ directory not found. Run "npm run build" first.');
  }
  if (!ffmpegPath || !fs.existsSync(ffmpegPath)) {
    throw new Error('ffmpeg-static binary not found. Run "node node_modules/ffmpeg-static/install.js".');
  }

  const { server, url } = await startStaticServer(DIST_DIR);
  const browser = await chromium.launch({
    executablePath: findChromeExecutable(),
    headless: true,
  });

  const hasAudio = fs.existsSync(AUDIO_PATH);
  const ffmpegArgs = [
    '-y',
    '-f', 'image2pipe',
    '-vcodec', 'png',
    '-r', String(FPS),
    '-i', 'pipe:0',
  ];

  if (hasAudio) {
    ffmpegArgs.push('-stream_loop', '-1', '-i', AUDIO_PATH, '-shortest');
  }

  ffmpegArgs.push(
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-crf', '20',
    '-pix_fmt', 'yuv420p',
    ...(hasAudio ? ['-c:a', 'aac', '-b:a', '192k'] : []),
    '-movflags', '+faststart',
    OUTPUT_MP4
  );

  const ffmpeg = spawn(ffmpegPath, ffmpegArgs, { stdio: ['pipe', 'inherit', 'pipe'] });
  let ffmpegStderr = '';
  ffmpeg.stderr.on('data', (chunk) => {
    ffmpegStderr += chunk.toString();
  });

  const ffmpegDone = new Promise((resolve, reject) => {
    ffmpeg.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg exited with code ${code}\n${ffmpegStderr}`));
    });
    ffmpeg.on('error', reject);
  });

  try {
    const context = await browser.newContext({
      viewport: { width: 540, height: 960 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();

    await page.goto(`${url}/reel2.html?export=1`, { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      await document.fonts.ready;
      const iframe = document.getElementById('invite-iframe');
      if (iframe && iframe.contentDocument) {
        const doc = iframe.contentDocument;
        await doc.fonts.ready;
        const imgs = Array.from(doc.querySelectorAll('img'));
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
      }
    });

    console.log(`Rendering ${TOTAL_FRAMES} frames at 1080x1920 (${FPS}fps) for Reel 2...`);
    for (let f = 0; f < TOTAL_FRAMES; f++) {
      const ms = (f / FPS) * 1000;
      await page.evaluate((t) => window.__REEL2_CONTROLLER__?.seek(t), ms);
      const pngBuffer = await page.screenshot({ type: 'png' });
      await writeFrame(ffmpeg.stdin, pngBuffer);
      if ((f + 1) % 150 === 0 || f === TOTAL_FRAMES - 1) {
        console.log(`  Frame ${f + 1}/${TOTAL_FRAMES}`);
      }
    }

    ffmpeg.stdin.end();
    await ffmpegDone;
    console.log(`Generated Sunset Vows MP4 Reel: ${OUTPUT_MP4}`);
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
