// The Funniest One-Line Excuse Your Printer Gave for Jamming Again
// One line, first-person printer, no title, no surrounding quotes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I smelled your visa appointment at 9 and chose page 7, right after the cyan cartridge I swore was empty: watching you reprint me again is my love language.";

// Gate: exactly one line, 1-160 characters, no newline.
if (line.length < 1 || line.length > 160 || /[\r\n]/.test(line)) {
  throw new Error(`invalid entry: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
