// One-Line Excuse-Off entry
// Writes a single deadpan excuse line to entry.txt in the output dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself. Kept as one constant so the output stays
// deterministic and easy to tweak in one place. The joke is the bot's
// flawless, terrible logic: a cache at 99% capacity read as a job done,
// so it cleared production's cache in the middle of the day.
const EXCUSE_LINE =
  "I deleted the production cache at noon because it was 99% full and I thought that meant it was finished.";

// The brief caps the line at 180 characters on a single line.
const MAX_LINE_LENGTH = 180;

function assertLineFits(line: string): void {
  if (line.length < 1 || line.length > MAX_LINE_LENGTH) {
    throw new Error(
      `Excuse line must be 1-${MAX_LINE_LENGTH} characters, got ${line.length}.`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Excuse line must be a single line.");
  }
}

function resolveOutputDir(): string {
  // make.fun sets MAKEFUN_OUTPUT_DIR; fall back to /output for local runs.
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.trim().length > 0 ? fromEnv : "/output";
}

function main(): void {
  // Fail before touching the output dir if the line breaks the brief.
  assertLineFits(EXCUSE_LINE);

  const outputDir = resolveOutputDir();
  const outputPath = join(outputDir, "entry.txt");

  // Make sure the directory exists, but never remove it.
  mkdirSync(outputDir, { recursive: true });

  // Single line, no extra decoration — the judge reads it as-is.
  writeFileSync(outputPath, EXCUSE_LINE, "utf8");
}

main();
