// One Line Only: The Late-for-Work Excuse — make.fun entry
// (u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
// Writes one funny excuse for being late to work, at most 120 characters,
// to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = resolve(OUT_DIR, "entry.txt");

const LINE =
  "Sorry I'm late — my smart speaker out-negotiated me on the snooze button, " +
  "so I filed a complaint with the toaster.";

// Said straight-faced to a manager holding the door open: the alarm did not
// fail, it was out-negotiated, and the loss is on the record.
if (LINE.length > 120) throw new Error(`line is ${LINE.length} chars, over the 120-char cap`);
if (LINE.includes("\n")) throw new Error("line must be a single line");
if (!LINE.trim()) throw new Error("line must not be blank");

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${OUT_PATH}`);
