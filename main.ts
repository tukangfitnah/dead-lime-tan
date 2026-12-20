// Output contract: entry.txt is exactly 88 characters, one line,
// no trailing newline — inside the 1-139 character gate.
// What the Fridge Grumbles at 2 AM: one complaint, in the fridge's
// own cold voice, written to /output/entry.txt.
//
// The line opens on the scene every fridge knows by heart — the
// third visit of the night, door open in the dark, nothing taken.
// Then the inventory talks back: the dead lime, the one resident
// nobody will ever throw away, asks whether this visit is another
// tanning session in the fridge light. The punchline lands on the
// last word, "again", because of course it is again.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "2 a.m., third visit, nothing taken. Even my dead lime asked if you're here to tan again.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
