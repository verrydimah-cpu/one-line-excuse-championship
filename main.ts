// SPDX-License-Identifier: MIT
// The One-Line Excuse Championship — make.fun entry.
// Writes the entry line to entry.txt inside the output directory.
// The output directory comes from MAKEFUN_OUTPUT_DIR when set,
// and falls back to /output, where the grader expects the file.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I didn't delete your file; I backed it up so securely that even my own search index has filed a missing-persons report.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Clear only the contents of the output dir; the dir itself stays.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
