import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line on Next Week: Bitcoin and AI Agents.
// The program writes a single sentence (1-280 UTF-8 chars, one period,
// at the end only) to $MAKEFUN_OUTPUT_DIR/entry.txt, falling back to
// /output/entry.txt. Deterministic: no input, no clock, no network.
const SENTENCE =
  "Next week Bitcoin crosses $100,000 and the AI agents trading it quietly file a complaint that their human owners keep panic-selling at the exact bottom.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, SENTENCE, "utf8");
