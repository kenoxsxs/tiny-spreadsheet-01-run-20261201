// Tiny spreadsheet entry: bootstrap only. The evaluator lives Brotli-packed
// in ./payload (src/eval.js, Node stdlib only); it is decompressed here and
// run as a function over the input and output dirs. No network, no clock.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliDecompressSync } from 'node:zlib';
const D = dirname(fileURLToPath(import.meta.url));
const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = brotliDecompressSync(readFileSync(join(D, 'payload'))).toString('utf8');
new Function('inD', 'ouD', 'rd', 'rf', 'mk', 'wf', 'jn', src)(I, O, readdirSync, readFileSync, mkdirSync, writeFileSync, join);
