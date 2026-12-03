import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star: the locals worship glowing rectangles, queue for hours to buy water in plastic, and call it 'living the dream.' Would not reincarnate here.";

if (ENTRY.length > 250) {
  throw new Error(`Entry too long: ${ENTRY.length} chars (max 250)`);
}

const SENTENCES = ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
if (SENTENCES > 2) {
  throw new Error(`Entry must be at most 2 sentences, got ${SENTENCES}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
