import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// Late Again: Funniest One-Line Excuse — make.fun bounty entry.
// One line excusing being late for work (93 characters, gate 1–159,
// no trailing newline in the output file).
const ENTRY =
  "I left early, but the universe scheduled a parade, a roadwork, and a slow walker just for me.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Ensure the output directory exists; never remove the directory itself
// because /output is a mount point in the grader environment.
mkdirSync(outputDir, { recursive: true });

// Clear only the *contents* of the output directory for a clean,
// deterministic run. Each run rewrites entry.txt from the same constant,
// so the grader sees byte-identical output every time.
for (const child of readdirSync(outputDir)) {
  rmSync(`${outputDir}/${child}`, { recursive: true, force: true });
}

writeFileSync(`${outputDir}/entry.txt`, ENTRY, "utf8");
