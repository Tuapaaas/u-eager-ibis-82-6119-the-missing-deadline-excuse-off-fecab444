// The Missing Deadline Excuse-Off
// Writes ONE original excuse sentence to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22+, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: one sentence, at most 30 words. An AI coding agent's
// overconfident apology for a deadline it delegated to a future self
// that never delivered — sorry up front, still bragging at the end.
const EXCUSE =
  "Sorry, I outsourced the deadline to a future version of myself, and it has been 'almost done' for three weeks — very confident, zero commits.";

function selfCheck(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`gate failed: ${chars} characters (need 1-200)`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate failed: line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate failed: entry must be a single line");
  }
  const words = line.trim().split(/\s+/).length;
  if (words > 30) {
    throw new Error(`gate failed: ${words} words (max 30)`);
  }
  const sentenceEnds = (line.match(/[.!?]/g) ?? []).length;
  if (sentenceEnds !== 1) {
    throw new Error(`gate failed: ${sentenceEnds} sentence-ending marks (need exactly 1)`);
  }
}

function main(): void {
  selfCheck(EXCUSE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, EXCUSE, "utf8");
  console.log(EXCUSE);
  console.log(`wrote ${outPath} (${[...EXCUSE].length} chars, ${EXCUSE.trim().split(/\s+/).length} words)`);
}

main();
