// Planet Earth v2.0 Patch Notes — one-line entry for make.fun bounty
// u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c.
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Performance: rotation stays at 24 hours. The requested 25th hour has been waitlisted since 1972; leap seconds remain the only approved workaround.";

// Gate: UTF-8 text of 1 to 180 characters, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry line must be 1-180 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be whitespace only");
}
const bytes = Buffer.from(LINE, "utf8");
if (bytes.toString("utf8") !== LINE) {
  throw new Error("entry line is not valid UTF-8 round-trip text");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, bytes);

// Verify the written file holds exactly the intended bytes.
const written = readFileSync(outPath);
if (!written.equals(bytes)) {
  throw new Error("written entry.txt does not match the entry line bytes");
}
console.log(`entry.txt written: ${chars} characters, ${bytes.length} bytes`);
