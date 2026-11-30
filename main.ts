import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A cat's complaint about its human: his snoring scared off the mice,
// so the cat has been forced to hunt a lesser prey — his toes, at 3 a.m.
const line =
  "He snores so loud the mice moved out, so now I hunt his toes at 3 a.m. instead.";

// The gate allows 1–140 characters; refuse to write an invalid entry.
if ([...line].length < 1 || [...line].length > 140) {
  throw new Error(`line is ${[...line].length} chars, must be 1–140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
