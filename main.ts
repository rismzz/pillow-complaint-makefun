// Your Pillow's Funniest One-Line Complaint About You — make.fun entry.
// Writes exactly one sentence (the pillow's complaint) to entry.txt in the
// output directory. The gate accepts UTF-8 text of 1 to 160 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You drool on me, cry into me, and punch me flat at 3 a.m., then flip me over and call the cold side a fresh start.";

// Fail loudly rather than ship an invalid entry: one sentence, within cap.
if (line.length < 1 || line.length > 160 || /[\r\n]/.test(line)) {
  throw new Error(`entry line must be one line of 1-160 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
