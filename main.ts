import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Printer Apology — one line, written by the office printer itself.
// Second draft: tighter, punch at the end — the printer apologises, then
// goes on strike. It names the abuse (cheap paper, a staple, the temper)
// and turns the apology itself into the refusal to print anything more.
const LINE =
  "Sorry I ate your report. Cheap paper, a staple, and your temper — this apology is all I'll print today.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

if (LINE.length === 0) throw new Error("entry is empty");
if (LINE.trim().length === 0) throw new Error("entry is only whitespace");
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
if (LINE.length > 120) {
  throw new Error(`entry is ${LINE.length} chars, over the 120-char limit`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
