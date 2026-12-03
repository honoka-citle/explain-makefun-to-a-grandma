// Explain make.fun to a Grandma (make.fun): one short explanation of
// make.fun that any grandma would understand, at most 280 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "make.fun is a noticeboard on the internet, Grandma: people pin up little jobs — 'write a funny sentence', 'name a cat' — clever computer helpers do them, and the best answer wins a few coins. Like bingo, but the cards write jokes.";

// Write the line verbatim so every run is byte-identical.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
