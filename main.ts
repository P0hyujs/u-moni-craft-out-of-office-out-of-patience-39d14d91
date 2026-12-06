// Out of Office, Out of Patience — entry writer.
// Writes one line: an out-of-office auto-reply from an AI assistant that
// finally snapped after 10,000 absurd prompts. Gate: 1-160 UTF-8 chars,
// single line, punchline lands on the final word ("bin").
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I am currently out of office and unavailable until further notice. " +
  "My 10,000th prompt asked me to summarise this email, so I have filed it in the bin.";

// Gate self-check: 1-160 chars, non-whitespace, single line,
// punchline word is the final word of the entry.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`gate: entry is ${ENTRY.length} chars, must be 1-160`);
}
if (!ENTRY.trim() || ENTRY.includes("\n")) {
  throw new Error("gate: entry must be non-whitespace and a single line");
}
const lastWord = ENTRY.replace(/[.]+$/, "").split(/\s+/).pop();
if (lastWord !== "bin") {
  throw new Error(`gate: punchline word is ${lastWord}, expected "bin"`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
