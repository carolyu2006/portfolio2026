// Renders the stop-motion Orango game covers for the play page.
//
//   node scripts/orango-covers/render.mjs [ortris|unripe|crow ...] [--sheet]
//
// Needs Google Chrome, ffmpeg, and the Orango repo next door for its art and
// fonts (ORANGO_FRONTEND, default ~/Desktop/Dreamaway/Orango/OrangoWorker/frontend);
// playwright-core is borrowed from that repo's marketing/videos.
// Writes public/assets/images/play/orango-<game>.mp4 (+ .webp poster and thumb).
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const frontend = process.env.ORANGO_FRONTEND || path.join(os.homedir(), 'Desktop/Dreamaway/Orango/OrangoWorker/frontend');
const require = createRequire(path.join(frontend, '../marketing/videos/package.json'));
const { chromium } = require('playwright-core');

const args = process.argv.slice(2);
const sheet = args.includes('--sheet');
const games = args.filter((a) => !a.startsWith('--'));
const list = games.length ? games : ['ortris', 'unripe', 'crow'];
const out = path.join(root, 'public/assets/images/play');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'orango-covers-'));
const assets = pathToFileURL(frontend).href;
const html = path.join(tmp, 'composer.html');
fs.writeFileSync(html, fs.readFileSync(path.join(here, 'composer.html'), 'utf8').replaceAll('__ASSETS__', assets));

const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--allow-file-access-from-files'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(html).href);

for (const game of list) {
  const dir = path.join(tmp, game);
  fs.mkdirSync(dir, { recursive: true });
  const { n, fps, poster } = await page.evaluate(([g, a]) => window.setup(g, a), [game, assets]);
  for (let p = 0; p < n; p++) {
    await page.evaluate((q) => window.pose(q), p);
    await page.screenshot({ path: path.join(dir, `${String(p).padStart(4, '0')}.png`), clip: { x: 0, y: 0, width: 1280, height: 720 } });
  }
  const ff = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: 'inherit' });
  if (sheet) {
    ff('-framerate', String(fps), '-i', path.join(dir, '%04d.png'), '-vf', `select=not(mod(n\\,${Math.ceil(n / 24)})),scale=320:-1,tile=4x6`, '-frames:v', '1', path.join(here, `sheet-${game}.jpg`));
    console.log(`sheet → scripts/orango-covers/sheet-${game}.jpg`);
    continue;
  }
  // a game may draw fewer poses a second than 24 (stop motion): each is then held
  ff('-framerate', String(fps), '-i', path.join(dir, '%04d.png'), '-r', String(Math.max(24, fps)), '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
    '-crf', '24', '-preset', 'slow', '-movflags', '+faststart', '-an', path.join(out, `orango-${game}.mp4`));
  const still = path.join(dir, `${String(poster).padStart(4, '0')}.png`);
  // this ffmpeg has no webp encoder, so the stills go through cwebp
  const cwebp = (...a) => execFileSync('cwebp', ['-quiet', ...a], { stdio: 'inherit' });
  cwebp('-q', '82', still, '-o', path.join(out, `orango-${game}.webp`));
  cwebp('-q', '80', '-resize', '960', '0', still, '-o', path.join(out, 'thumbs', `orango-${game}.webp`));
  console.log(`${game} → public/assets/images/play/orango-${game}.mp4`);
}

await browser.close();
fs.rmSync(tmp, { recursive: true, force: true });
