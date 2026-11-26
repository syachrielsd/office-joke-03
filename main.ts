// One-Line Office Joke Laugh-Off — entry program.
//
// Writes one original one-line office joke to entry.txt.
// The output directory honours MAKEFUN_OUTPUT_DIR and defaults to /output.
// Paths resolve from this file's own directory, never from process.cwd().

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line from SCREENING.md: the "we're a family" setup snaps into
// an inheritance punchline — a sharp, surprising, instantly clear reframe.
const JOKE =
  "My boss says we're a family here, so I asked him when I get my inheritance.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Gate self-check: the sealed scorer requires 1-200 UTF-8 characters,
// non-blank, a single line. Fail loudly here rather than shipping a
// line the gate would refuse.
const chars = [...JOKE].length;
if (chars < 1 || chars > 200 || JOKE.trim().length === 0 || JOKE.includes("\n")) {
  throw new Error(`entry.txt would fail the gate: ${chars} chars`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, JOKE, "utf8");
