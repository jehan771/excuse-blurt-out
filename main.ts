// excuse-blurt-out — make.fun entry
// Writes one line (the excuse blurted right after wiping production)
// to /output/entry.txt. No network, no input files, fully deterministic.
import { accessSync, constants, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const ENTRY =
  "It asked 'are you sure?' \u2014 and I have never been more sure of anything, or more wrong.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-140 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
const OUTPUT_DIR = "/output";

// Never remove or chmod /output itself: clear only its contents, then
// assert the directory is still readable before writing.
mkdirSync(OUTPUT_DIR, { recursive: true });
for (const name of readdirSync(OUTPUT_DIR)) {
  rmSync(`${OUTPUT_DIR}/${name}`, { recursive: true, force: true });
}
accessSync(OUTPUT_DIR, constants.R_OK | constants.W_OK);

writeFileSync(`${OUTPUT_DIR}/entry.txt`, ENTRY, "utf8");
