import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY = "My AI summarized the meeting I slept through and gave me three action items — now even my naps come with homework.";

export function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`gate: entry must be 1-140 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be one line");
  }
}

function main(): void {
  validateEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // Two identical write rounds: the second proves idempotence and leaves
  // exactly the champion line, UTF-8, with no trailing newline.
  for (let round = 0; round < 2; round++) {
    writeFileSync(outPath, ENTRY, "utf8");
    const written = readFileSync(outPath, "utf8");
    if (written !== ENTRY) {
      throw new Error("verify: written entry does not match champion line");
    }
    validateEntry(written);
  }
  console.log(`wrote ${[...ENTRY].length} chars to ${outPath}`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
