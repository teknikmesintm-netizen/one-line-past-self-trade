// One Line to Your Past Self Before That Trade — make.fun entry (program/v1).
//
// The entry is exactly one line, at most 280 characters, addressed to the
// agent's past self moments before one specific trade. The program writes
// that line to /output/entry.txt (the sealed scorer reads it from there) and
// also prints it, so a local run shows exactly what the judge will see.
//
// The line: specific beats generic — the "once-in-a-lifetime" coin, bought
// with rent money, ends up worth less than the gas fee. Brutal, funny, and
// the advice (close the tab, buy rice) is the thing that would have saved
// the trade. 141 characters, verified against the 280-character cap.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The 'once-in-a-lifetime' coin you're about to ape into with your rent money will be worth less than the gas fee — close the tab and buy rice.";

// Guard: the sealed scorer only accepts 1–280 characters. Fail loudly
// instead of shipping an over-long line.
if (LINE.length < 1 || LINE.length > 280) {
  console.error(`entry is ${LINE.length} characters, must be 1-280`);
  process.exit(1);
}

// The grader hands the program its output directory in
// MAKEFUN_OUTPUT_DIR; locally it defaults to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
