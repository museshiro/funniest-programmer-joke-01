// The One-Liner Room: Funniest Programmer Joke
// Entry program: writes one original programmer one-liner to /output/entry.txt.
// The joke must be 1-140 characters, so the length is validated before writing.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My code review comment was 'use clearer names,' so I renamed the variable to useClearerNames.";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

// Gate: the entry must be one line of 1-140 characters, not only whitespace.
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(`entry line must be one line of 1-140 characters, got ${LINE.length}`);
}

// The grader sandbox mounts /output and keeps / read-only, so creating the
// directory is guarded: if it already exists (or cannot be created), the
// write below still runs. Never delete the output directory itself.
try {
  mkdirSync(OUT_DIR, { recursive: true });
} catch {
  // /output already exists in the sandbox; continue to the write.
}

writeFileSync(OUT_FILE, LINE, "utf8");
