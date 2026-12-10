// Letter to Your Future Self: One Crypto Lesson
// Writes one short letter (1-500 chars, UTF-8) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

const LETTER = `Dear future me,

Remember the night the power went out and my phone died with it — the night I learned my whole wallet lived on a sticky note already curling in a drawer? I sat in the dark copying twelve words onto steel, hands shaking.

Whatever the charts say when you open this: the fortune was never the token. It was the keys, and the calm to guard them. Keep both dry.

— you, at 3 a.m., by candlelight`;

// Gate guard: the scorer only accepts UTF-8 text of 1-500 characters
// that is not only whitespace, so refuse to write anything outside it.
const charCount = [...LETTER].length;
if (charCount < 1 || charCount > 500 || LETTER.trim().length === 0) {
  throw new Error(`letter out of gate bounds: ${charCount} chars`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LETTER, "utf8");
console.log(`wrote ${charCount} chars to ${OUT}`);
