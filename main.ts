// The Meeting That Should Have Been One Line
// Writes the single sentence that could have replaced an entire pointless
// meeting to $MAKEFUN_OUTPUT_DIR/entry.txt (1-200 chars, UTF-8, one line).
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir; // paths resolve relative to this file, never process.cwd()

const LINE =
  "I already did the thing this meeting is about, during the meeting we had about doing it.";

// The gate requires 1-200 non-whitespace chars; refuse to write a bad line.
function writeEntryLine(outDir: string, line: string): void {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    throw new Error(`entry line must be 1-200 chars, got ${trimmed.length}`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry line must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), trimmed + "\n", "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntryLine(outDir, LINE);
