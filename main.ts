// Life with AI — one-line entry writer.
//
// The joke is the whole payload: a whispered grocery list, a sleeping
// baby, and a voice assistant that answers at full volume. This file
// exists only to put that single line on disk exactly as written,
// byte for byte, with no decoration and no trailing newline.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The champion line. Do not reword, repunctuate, or trim it.
export const ENTRY = "I whispered my grocery list so I wouldn't wake the baby; the assistant loudly confirmed, 'ADDING WINE AND DIAPERS.'";

// Gate checks run before anything touches the filesystem, and again
// on the bytes read back, so a bad line can never pass silently.
export function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`gate: entry must be 1-140 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("gate: entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be one line");
  }
}

function main(): void {
  validateEntry(ENTRY);

  // Output location comes from the runner; /output is the fallback
  // for a plain local run with nothing configured.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");

  // Write, read back, and compare — twice. The second pass proves
  // the write is idempotent and leaves the file in its final state:
  // the champion line in UTF-8, nothing after the last character.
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

// Unconditional top-level execution: importing or running this file
// always produces the entry. There is no flag to forget.
main();
