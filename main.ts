import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "The Unmade King";

// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 60
// characters, not only white space — one short boss name and nothing else.
const MAX_CHARS = 60;

function validateEntry(text: string, stage: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `entry failed gate check (${stage}): ${text.length} chars, must be 1-${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error(`entry failed gate check (${stage}): blank or whitespace-only`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error(`entry failed gate check (${stage}): must be a single line`);
  }
  if (text !== text.trim()) {
    throw new Error(`entry failed gate check (${stage}): leading/trailing whitespace`);
  }
}

validateEntry(NAME, "before write");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, NAME, "utf8");

// Re-read what was written and validate it again, so a bad write can
// never silently pass the gate.
validateEntry(readFileSync(outPath, "utf8"), "after write");
