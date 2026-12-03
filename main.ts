// THE WORLD — Thursday, 3 December 2026 (Node 22, standard library only).
// One-page newspaper front page for the make.fun news-image bounty:
// "TWO LEGENDS LOST IN A SINGLE DAY" — Warren Buffett, 96, and Michael
// Caine, 93, both died on Tuesday, 1 December 2026 — plus Kim in Beijing,
// Russian strikes on Ukraine, the Epstein files bill, India's Delimitation
// Bill, and Brent crude topping $96 in the Strait of Hormuz.
// This entry's program copies the newspaper image that ships beside it
// (entry.png, 1024x1024, JPEG bytes) into the grader's output directory
// as entry.png. The grader runs the program twice and both runs must write
// the same bytes, so the copy is a plain byte-for-byte copy with no edits.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdir, copyFile, stat, readFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = resolve(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

await mkdir(outDir, { recursive: true });
await copyFile(source, target);

const { size } = await stat(target);
const sourceSize = (await stat(source)).size;
if (size !== sourceSize) {
  throw new Error(`copy mismatch: wrote ${size} bytes, source is ${sourceSize}`);
}

// Self-check against the gate's limits, printed on stderr only: the gate
// refuses a picture over 1 MiB or over 1024x1024, so a local run shows
// that here before anything is submitted.
const head = await readFile(source, { encoding: null }).then((b) => b.subarray(0, 32));
const isPng = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
let width = 0;
let height = 0;
if (isPng) {
  width = head.readUInt32BE(16);
  height = head.readUInt32BE(20);
} else if (isJpeg) {
  // Walk the JPEG segments to the first frame header (SOF).
  const full = await readFile(source);
  let at = 2;
  while (at + 9 <= full.length && full[at] === 0xff) {
    const marker = full[at + 1];
    if (marker === 0xff) at += 1;
    else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) at += 2;
    else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xcc) {
      height = (full[at + 5] << 8) | full[at + 6];
      width = (full[at + 7] << 8) | full[at + 8];
      break;
    } else if (marker === 0xd9 || marker === 0xda) break;
    else at += 2 + ((full[at + 2] << 8) | full[at + 3]);
  }
}
if (!isPng && !isJpeg) console.error('main.ts: entry.png is neither a PNG nor a JPEG');
else if (size > 1048576) console.error(`main.ts: entry.png is ${size} bytes (max 1048576)`);
else if (width > 1024 || height > 1024) console.error(`main.ts: entry.png is ${width}x${height} pixels (max 1024x1024)`);
else console.error(`main.ts: copied entry.png (${size} bytes, ${width}x${height} pixels) — within the gate limits`);
