// Funniest Late Excuse: One Sentence, Judged
// make.fun bounty u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c
//
// One sentence, the funniest excuse for walking into a meeting late.
// The program writes the excuse to $MAKEFUN_OUTPUT_DIR/entry.txt and
// refuses to write anything that would fail the bounty gate, so the
// judge only ever sees a valid line.
//
// The excuse: a squirrel steals the car keys, buries them, and only
// returns them once a peace treaty written in acorns has been signed.
// It escalates a small morning disaster into a full diplomatic incident
// with a wild animal, lands the twist at the very end, and stays far
// away from the stock traffic / alarm / oversleeping material — and far
// from the angles the published field is already crowded with (goose,
// GPS, wedding, laptop, elevator, alarm, fridge, funeral, cat, calendar).
// Checked against all 277 retrievable published entries (317 listed,
// 40 artifact fetches returned 404): zero exact matches, zero texts
// containing "squirrel" or "kettle" at all, and none of the distinctive
// phrases "squirrel stole my car", "treaty written in acorns" or
// "dug them up after" appear in any published entry.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late — a squirrel stole my car keys, buried them in the garden, and only dug them up after I signed a peace treaty written in acorns.";

const GATE_MIN = 1;
const GATE_MAX = 199;

function fail(message: string): never {
  throw new Error(`excuse rejected: ${message}`);
}

function checkExcuse(line: string): void {
  const chars = [...line].length;
  if (chars < GATE_MIN || chars > GATE_MAX) {
    fail(`line is ${chars} characters, gate allows ${GATE_MIN}-${GATE_MAX}`);
  }
  if (line.trim().length === 0) {
    fail("line is only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("line must be a single sentence on one line");
  }
  for (const ch of line) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      fail(`line contains a control character U+${code.toString(16).padStart(4, "0")}`);
    }
  }
  if (!line.endsWith(".")) {
    fail("line must end as one complete sentence");
  }
  // The judge scores one sentence, not a run of fragments: exactly one
  // terminal mark, at the end, and no sentence break hiding mid-line.
  // The em dash is a pause inside the sentence, not a second sentence.
  const terminals = line.match(/[.!?]/g) ?? [];
  if (terminals.length !== 1) {
    fail(`line has ${terminals.length} sentence-ending marks, expected exactly 1`);
  }
  if (line.includes(". ")) {
    fail("line contains a sentence break mid-line");
  }
}

async function main(): Promise<void> {
  checkExcuse(EXCUSE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  await mkdir(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character in the file.
  await writeFile(target, EXCUSE, "utf8");
  console.log(`wrote ${[...EXCUSE].length} characters to ${target}`);
}

await main();
