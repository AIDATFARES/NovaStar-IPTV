/**
 * Converts the owner's player screenshots (D:/iptv img/tv) into the
 * gallery images: crops the 58px app title bar, upscales to 1920px wide
 * (lanczos3 + light sharpen) and saves WebP q92 in public/images/screens.
 *
 *   node scripts/process-screens.mjs
 */
import sharp from 'sharp';
import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = 'D:/iptv img/tv';
const DEST = path.join(root, 'public', 'images', 'screens');

/** Source files in name order → published names. */
const names = [
  'ns-vod-4k-series', 'ns-vod-anime', 'ns-vod-family', 'ns-sports-college-football',
  'ns-sports-basketball', 'ns-sports-baseball', 'ns-live-evening-news', 'ns-live-world-news',
  'ns-sports-studio', 'ns-sports-motorsport', 'ns-sports-football-night', 'ns-sports-football-day',
  'ns-live-premium', 'ns-live-local-morning', 'ns-live-regional', 'ns-sports-hockey',
];

await mkdir(DEST, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort();
if (files.length !== names.length) throw new Error(`Expected ${names.length} screenshots, found ${files.length}`);

/** Areas to blur after resizing (a news headline about a real person). */
const blur = { 'ns-live-evening-news': [{ left: 930, top: 578, width: 990, height: 145 }] };

for (const [i, f] of files.entries()) {
  const img = sharp(path.join(SRC, f));
  const { width, height } = await img.metadata();
  let buf = await img
    .extract({ left: 0, top: 58, width, height: height - 58 })
    .resize({ width: 1920, kernel: 'lanczos3' })
    .sharpen({ sigma: 0.6 })
    .png()
    .toBuffer();
  for (const r of blur[names[i]] || []) {
    const patch = await sharp(buf).extract(r).blur(28).toBuffer();
    buf = await sharp(buf).composite([{ input: patch, left: r.left, top: r.top }]).png().toBuffer();
  }
  const info = await sharp(buf).webp({ quality: 92 }).toFile(path.join(DEST, `${names[i]}.webp`));
  console.log(names[i], info.width, info.height);
}
