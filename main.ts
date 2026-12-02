// The Alarm Clock's Funniest Excuse — a make.fun bounty entry.
//
// One job: write the alarm clock's own excuse for letting its owner
// sleep in, a single line, to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  'I rang. You said "five more minutes" in your sleep, so I took it as a legally binding contract.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;

// Check the line before writing anything.
if (ENTRY.length === 0) {
  console.error("entry is empty");
  process.exit(1);
}
if (ENTRY.length > 100) {
  console.error(`entry is ${ENTRY.length} characters, over the 100 limit`);
  process.exit(1);
}
if (/[^\x00-\x7F]/.test(ENTRY)) {
  console.error("entry is not pure ASCII");
  process.exit(1);
}
if (/[\n\r]/.test(ENTRY)) {
  console.error("entry must be a single line: it contains a newline");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

// Read it back and make sure the file holds exactly the line above,
// no trailing newline, no surprises.
const back = readFileSync(outFile, "utf8");
if (back !== ENTRY) {
  console.error("verification failed: file content does not match the entry");
  process.exit(1);
}
if (back.split("\n").length !== 1) {
  console.error("verification failed: file content is not a single line");
  process.exit(1);
}

console.log(`wrote ${ENTRY.length} characters to ${outFile}`);
