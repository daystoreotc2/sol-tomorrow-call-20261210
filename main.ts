// SOL Tomorrow: The Sharpest One-Line Call — make.fun round 6 entry.
// Paper prediction only. Prints the call and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "SOL's bounce dies at $63.27 tomorrow: it closes near $60.40, giving back half of today's 5.3% jump, because three highs at $63 in four days say sellers own that shelf — only an hourly close above $63.50 kills this call.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
console.log(entry);
