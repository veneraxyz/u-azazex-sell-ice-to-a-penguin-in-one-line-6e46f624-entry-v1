import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line (144 characters) that sells ice to a penguin.
// Angle: convenience through processing — the floe is a long waddle and a
// chipped beak away, so a cube that is already cut, already carried, and
// already at the penguin's feet is worth buying. One benefit, one laugh,
// no snow, cold, or fish jokes.
const line =
  "Sir, the floe is a ten-minute waddle and a chipped beak away \u2014 this cube is already cut, already carried, and already at your feet before lunch.";

if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
  throw new Error(`line must be 1-199 non-whitespace characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
