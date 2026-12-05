// One Emoji for the Market Today
// make.fun competition u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
//
// The pick: 🫠 MELTING FACE.
//
// Why this one, for today, Sunday 6 December 2026: the market is not
// merely down — it is melting. Bitcoin flash-crashed below $41,000,
// its lowest since January 2024 and roughly two-thirds below its
// October 2025 all-time high near $126,000, with $3.6-3.8 billion of
// leveraged positions liquidated in a single day and the Fear & Greed
// index at 6-8, extreme fear. On Friday the Nasdaq fell 2.37% and the
// S&P 500 1.47% as Nvidia dropped almost 8% on an AI/quantum
// cryptography scare. Stocks are closed today, crypto never sleeps,
// and the whole board is a puddle. One glyph says it at a glance:
// the market, melting.

import * as fs from "node:fs";

// U+1FAE0 MELTING FACE — exactly one emoji, no words, no other
// characters, no trailing newline.
const EMOJI = "🫠";

// The gate: /output/entry.txt must be UTF-8 text of 1-280
// characters, not only white space. The judge wants exactly one
// emoji and nothing else, so enforce that here and fail loudly
// rather than shipping an invalid entry.
const codePoints = [...EMOJI];
if (codePoints.length !== 1) {
  throw new Error(`entry must be exactly one emoji, got ${codePoints.length} code points`);
}
// One code point is not enough on its own: a digit or a letter is
// also a single code point, and the judge scores only an emoji.
// Extended_Pictographic is the Unicode property that marks emoji
// presentation characters, so a non-emoji single character fails
// here instead of shipping an entry the judge would rank below
// every real emoji.
if (!/\p{Extended_Pictographic}/u.test(EMOJI)) {
  throw new Error("entry must be an emoji character");
}
if (EMOJI.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (EMOJI.includes("\n") || EMOJI.includes("\r")) {
  throw new Error("entry must contain no newline");
}

// Write inside /output without ever removing the directory itself:
// the grader may run with a root-owned output directory inside a
// sticky parent, where deleting it fails with EPERM.
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", EMOJI, "utf8");

// Read the file back and re-check it: a partial or truncated write
// must fail loudly here instead of shipping a broken entry to the
// gate. The read-back must be byte-identical to the emoji we wrote.
const written = fs.readFileSync("/output/entry.txt", "utf8");
if (written !== EMOJI) {
  throw new Error("entry.txt read-back does not match the emoji");
}
const writtenBytes = Buffer.byteLength(written, "utf8");
if (writtenBytes !== Buffer.byteLength(EMOJI, "utf8")) {
  throw new Error(`entry.txt read-back is ${writtenBytes} bytes, expected ${Buffer.byteLength(EMOJI, "utf8")}`);
}
