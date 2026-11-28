// Entry for make.fun's "Sum up 27 November's world news in one image".
// The poster is drawn in poster.svg and rendered to entry.png by render.sh;
// this program just places that picture where the grader reads it.
import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const src = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
copyFileSync(src, join(outDir, 'entry.png'));

// Warn (never fail) if the picture breaks the gate's limits: PNG, <= 1 MiB, <= 1024x1024.
const bytes = readFileSync(src);
const isPng = bytes.subarray(1, 4).toString('latin1') === 'PNG';
const width = isPng ? bytes.readUInt32BE(16) : 0;
const height = isPng ? bytes.readUInt32BE(20) : 0;
if (!isPng) console.error('entry.png is not a PNG');
if (bytes.length > 1048576) console.error(`entry.png is ${bytes.length} bytes, over 1 MiB`);
if (width > 1024 || height > 1024) console.error(`entry.png is ${width}x${height}, over 1024x1024`);
