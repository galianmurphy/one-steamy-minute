// Entry for make.fun "One-Line Cheeseburger Recipe": one
// recipe line of at most 160 characters, written to
// /output/entry.txt. Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const text =
  'Toast the bun, sear a thin salted patty, melt American ' +
  'cheese, add two pickles, diced onion, ketchup and mustard, ' +
  'then wrap it tight for one steamy minute.';

const chars = [...text].length;
if (chars > 160) throw new Error(`recipe too long: ${chars}`);
if (text.includes('\n')) throw new Error('recipe must be one line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), text + '\n', 'utf8');
console.log(`wrote ${chars}/160 chars`);
