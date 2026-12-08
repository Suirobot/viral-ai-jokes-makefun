// Viral AI One-Line Jokes — entrypoint.
// Writes one original one-line joke (a single line, at most 280
// characters) to /output/entry.txt.
// Competition: u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee
// (make.fun, account @bangjacky). The line is assembled from the
// beats below, so the setup, the specific detail and the deadpan
// twist stay apart and can be tuned independently.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The joke, beat by beat: an ordinary smart-home scene first, the
// vacuum quietly learning the household's saddest habit — pinned to
// one specific detail, the cold leftover pizza eaten standing up at
// 2 a.m. — then the deadpan twist in the last words: it keeps vigil
// there now, on the chance he comes back.
const PARTS = [
  "My robot vacuum mapped my whole apartment,",
  "found the corner where I eat cold leftover pizza standing up at 2 a.m.,",
  "and now parks there every night, just in case.",
];
const LINE = PARTS.join(" ");

// The cap from the competition rules, enforced before anything is
// written, so an over-long edit fails loudly here instead of at the
// gate. The gate counts characters of UTF-8 text on a single line,
// so embedded newlines are rejected too.
const CAP = 280;
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
