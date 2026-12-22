// Turns each featured project image into a pencil-sketch layer for the "sketch to screen" reveal.
// Run: node scripts/make-sketches.mjs   (uses the sharp that ships with Next.js)
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const require = createRequire(import.meta.url);
const sharp = require(require.resolve('sharp', { paths: [require.resolve('next')] }));

const W = 1600, H = 900;
// [slug, source, edge gain, ink threshold]
export const sketchJobs = [
  ['mark-cuban-universe', 'public/projects/markcuban/sharktank.jpg', 1.4, 60],
  ['basil-joseph', 'public/projects/basil/oops.jpg', 1, 70],
  ['call-me-santa', 'public/projects/santa/home.jpg', 1, 70],
  ['road-to-doomsday', 'public/projects/doomsday/home.jpg', 1, 80],
  ['huntiq', 'public/projects/huntiq/product.png', 1, 70],
];

mkdirSync('public/sketches', { recursive: true });
for (const [slug, src, gain, threshold] of sketchJobs) {
  // Local contrast first, so night scenes keep their edges.
  const g = await sharp(src).resize(W, H, { fit: 'cover', position: 'top' })
    .greyscale().clahe({ width: 48, height: 48, maxSlope: 5 }).blur(1.2)
    .extractChannel(0).raw().toBuffer();
  const ink = Buffer.alloc(W * H, 255);
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const i = y * W + x;
      const a = g[i - W - 1], b = g[i - W], c = g[i - W + 1];
      const d = g[i - 1], f = g[i + 1];
      const h = g[i + W - 1], k = g[i + W], l = g[i + W + 1];
      const gx = c + 2 * f + l - a - 2 * d - h;
      const gy = h + 2 * k + l - a - 2 * b - c;
      const m = Math.hypot(gx, gy) * gain;
      // Soft graphite: tone ramps in above the threshold.
      if (m > threshold) ink[i] = Math.max(35, 255 - (m - threshold) * 1.5);
    }
  }
  await sharp(ink, { raw: { width: W, height: H, channels: 1 } })
    .median(3).webp({ quality: 72 }).toFile(`public/sketches/${slug}.webp`);
  console.log('sketch', slug);
}
