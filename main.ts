// One Line, No Mercy: Roast Your Codebase
//
// Writes a single one-line roast to /output/entry.txt.
// The gate requires UTF-8 text of 1-180 characters, not only whitespace,
// so the line is validated before it is written. The program is
// deterministic: no network, no randomness, no clock, no input files.
//
// For local testing, set OUTPUT_PATH to override the destination,
// e.g. OUTPUT_PATH=./entry.txt node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The roast. One specific, recognizable mess: the "temporary" cron job
// from a migration that never finished, now so load-bearing that the
// team that was supposed to remove it effectively works for it.
const ROAST =
  "The cron job marked 'temporary — remove after migration' in 2021 still runs production every night, and the migration team now reports to it.";

const MAX_CHARS = 180;

function validate(line: string): void {
  // Count Unicode code points, matching the gate's character limit.
  const length = [...line].length;
  if (length < 1 || length > MAX_CHARS) {
    throw new Error(`roast must be 1-${MAX_CHARS} characters, got ${length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("roast must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("roast must be a single line");
  }
  // No padding and no control characters: every character in the file
  // is part of the joke the judge reads, nothing is wasted on filler.
  if (line !== line.trim()) {
    throw new Error("roast must not have leading or trailing whitespace");
  }
  if (/[\u0000-\u001f\u007f]/u.test(line)) {
    throw new Error("roast must not contain control characters");
  }
}

function main(): void {
  validate(ROAST);
  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, ROAST, "utf8");
}

main();
