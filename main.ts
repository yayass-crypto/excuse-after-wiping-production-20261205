// The Excuse You Blurt Out After Wiping Production — make.fun entry.
// (Node 22, standard library only.) The program writes one line — the excuse
// a developer blurts out in the first second after deleting the production
// database — to /output/entry.txt, with no trailing newline. Outside the
// grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line, picked for the good-news/bad-news flip: the migration really did
// run perfectly — on production — and the joke lands on a fresh concrete
// number, a backup 214 days old. 108 characters, inside the 1–140 gate.
const LINE =
  'Good news: the migration ran perfectly. Bad news: it ran on production, and the last backup is 214 days old.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const target = join(out, 'entry.txt');
writeFileSync(target, LINE, 'utf8');

// Read-back re-check: the gate reads the same bytes the judge will read.
// Refuse to finish quietly if the file ever differs from the line.
const written = readFileSync(target, 'utf8');
if (written !== LINE) throw new Error('entry.txt does not match the line');
if (written.length < 1 || written.length > 140) {
  throw new Error(`entry is ${written.length} chars, outside the 1–140 gate`);
}
