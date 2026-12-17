// pillow-01 — make.fun entry for "The Pillow's Alibi: One Funny Line"
// (u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078).
//
// Node 22+, standard library only. Writes the judged line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), then
// reads it back and verifies it byte for byte.
// Deterministic: no network, no model call, no randomness.
//
// Draft entry; see git history for the revision pass.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;

const LINE =
  "I didn't make you late; I held your head hostage until you honored last night's sleep-talk promise: weekends off, a wash, and less drool.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(
      `entry line is ${text.length} characters, outside the 1-${LIMIT} gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry line is blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!/\bI\b/.test(text)) {
    throw new Error("the pillow must speak in its own voice");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== text) {
    throw new Error("read-back verification failed: entry.txt does not match");
  }
  console.log(`wrote ${text.length} characters to ${target}`);
  console.log(written);
}

main();
