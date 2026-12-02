import { writeFileSync, mkdirSync } from "node:fs";

// One-line warning label for make.fun's "The Most Honest Warning Label
// for Humans": a human reads the instructions, ignores them, and then
// blames them anyway. Universal, quotable, and painfully accurate.
const LABEL =
  "WARNING: This human will read the instructions, ignore the instructions, and blame the instructions.";

// The gate only accepts UTF-8 text of 1 to 180 characters that is not
// whitespace-only, so verify the label meets the gate before writing it.
const chars = [...LABEL].length;
if (chars < 1 || chars > 180 || LABEL.trim().length === 0) {
  throw new Error(`label is ${chars} characters, outside the 1-180 gate`);
}

// The brief demands at most 25 words in one plain line: a label that is
// longer, or that spills onto a second line, loses to any honest warning
// label that respects the limit, so count the words and refuse the rest.
const words = LABEL.trim().split(/\s+/);
if (words.length > 25) {
  throw new Error(`label has ${words.length} words, must be at most 25`);
}
if (LABEL.includes("\u2014") || LABEL.includes("\u2013")) {
  throw new Error("label must not contain a dash");
}

// One plain sentence on one line: a label with a newline is not a
// one-line label, and a label without a full stop is not one sentence,
// so refuse either instead of shipping a text the judge would dock.
if (LABEL.includes("\n") || LABEL.includes("\r")) {
  throw new Error("label must be a single line");
}
if (!LABEL.endsWith(".")) {
  throw new Error("label must end with a full stop");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LABEL, "utf8");
