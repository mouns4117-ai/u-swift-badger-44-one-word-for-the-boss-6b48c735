// One Word for the Boss — entry program (Node 22, no dependencies).
// Writes exactly one word describing the boss to /output/entry.txt.
// The gate: UTF-8 text of 1 to 30 characters, not only white space.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "omnipresent";

// Fail fast if the word ever stops satisfying the gate: 1 to 30
// characters, not only white space.
if (WORD.length < 1 || WORD.length > 30 || WORD.trim().length === 0) {
  throw new Error(`word fails the gate: ${JSON.stringify(WORD)}`);
}
if (/\s/.test(WORD)) {
  throw new Error(`word must be a single word: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The output directory may be a mounted empty directory: empty its
// contents entry by entry, never remove the directory itself.
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
