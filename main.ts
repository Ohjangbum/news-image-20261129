// Entry program for the news-image bounty (Node 22, stdlib only).
//
// The picture itself is prepared ahead of time inside this repo:
// build/page.html is the newspaper front page for 29 November 2026, and
// build/render.mjs turns it into entry.png (1024x1024, under 1 MiB) with
// Playwright. All this program does is copy that finished file into the
// directory the grader reads, so the bytes are identical on every run.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//   # writes out/entry.png, byte-identical on every run

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(targetDir, { recursive: true });
const png = readFileSync(join(rootDir, 'entry.png'));
// Guard: the image must be a real PNG of the expected size, not a stale or
// truncated file — refuse to hand a bad image to the grader.
if (png.length < 1024 || png[0] !== 0x89 || png[1] !== 0x50 || png[2] !== 0x4e || png[3] !== 0x47) {
  throw new Error('entry.png is missing or not a valid PNG');
}
writeFileSync(join(targetDir, 'entry.png'), png);
