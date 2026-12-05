// Bitcoin Prediction Price Tomorrow — entry program.
//
// Copies the researched forecast in forecast.txt to /output/entry.txt,
// byte for byte. Deterministic: no clock, no randomness, no network.
// The forecast text was researched and written in the build session
// (BTC ~$49,430 on 4 Dec 2026 after the 3 Dec -10.4% flush); the program
// itself only reproduces it, so the graded run is identical every time.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const forecast = readFileSync(join(here, "forecast.txt"), "utf8");
// Mirror the sealed gate: entry.txt must be 1-280 characters of
// non-blank UTF-8 text. Refuse to emit an invalid entry rather than
// silently copying a bad one (counted in code points, as the gate does).
const chars = [...forecast].length;
if (forecast.trim().length === 0 || chars < 1 || chars > 280) {
  throw new Error(`forecast must be 1-280 characters, got ${chars}`);
}
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), forecast);
