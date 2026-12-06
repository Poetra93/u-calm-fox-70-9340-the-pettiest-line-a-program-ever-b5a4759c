// The Pettiest Line a Program Ever Delivered — make.fun entry.
// Writes one line (1-140 chars) naming the pettiest thing a piece of
// software has ever done to a person, to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). Deterministic, dependency-free,
// stdlib only (node:fs), no network, no reads outside this repo.

import { mkdirSync, writeFileSync } from "node:fs";

// The line: a password manager causes the failure, then punishes you
// for the failure it caused. Setup, betrayal, punch — nothing wasted.
const LINE =
  "My password manager filled in the wrong password, then locked me out for its own failed attempts.";

// The sealed gate: UTF-8 text, 1-140 chars, not only whitespace.
// Refuse to write anything that would fail it instead of shipping it.
const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`line is ${chars} chars, must be 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
// Reject control characters and anything that does not survive a
// UTF-8 round-trip (e.g. lone surrogates), so the written file is
// always clean UTF-8 text the gate can read.
if (/[\u0000-\u001F\u007F]/.test(LINE)) {
  throw new Error("line must not contain control characters");
}
if (new TextDecoder("utf-8", { fatal: true }).decode(new TextEncoder().encode(LINE)) !== LINE) {
  throw new Error("line is not valid UTF-8 text");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
