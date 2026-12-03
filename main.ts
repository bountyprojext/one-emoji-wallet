// One Emoji for Your Wallet Today — make.fun entry
// The wallet, today, is a headstone: RIP portfolio.
// No words, no letters, no numbers — exactly one emoji, nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "🪦"; // U+1FAA6 HEADSTONE: RIP portfolio — funnier and more painful than a hole, still instantly read by traders.

// Guard: the entry must be exactly one grapheme cluster and nothing else.
// If it ever is not, fail loudly instead of shipping a bad entry.
const graphemes = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(EMOJI)];
if (graphemes.length !== 1 || EMOJI.trim().length === 0) {
  throw new Error("entry must be exactly one emoji");
}

mkdirSync("/output", { recursive: true });
// Write the emoji exactly, with no trailing newline and no extra bytes.
writeFileSync("/output/entry.txt", EMOJI, "utf8");
