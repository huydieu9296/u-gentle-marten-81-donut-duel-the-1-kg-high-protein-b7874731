import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The 1 kg high-protein donut recipe, kept under the 1000-character gate:
// dough, method, two glazes, three fail-proof tips. Serves ~24 donuts.
const ENTRY = `## Dough (makes ~24)
- 1 kg high-protein flour, 14 g instant yeast
- 100 g sugar, 15 g salt
- 4 eggs (~200 g), 600 ml lukewarm milk (35–38°C)
- 100 g softened butter, 1 tsp vanilla
- Oil for frying, ~1.5 L

## Method
1. Mix dry ingredients; add eggs, vanilla, milk. Mix to a shaggy dough.
2. Knead 10–12 min until elastic. Work in butter; knead 5 min more until silky.
3. Proof 60–90 min, covered, until doubled.
4. Roll 1.5 cm thick; cut 9 cm rings, 3 cm hole. Re-roll scraps once.
5. Proof 30–45 min until puffy; a poke springs back.
6. Fry at 175°C, 2–3 min a side, until deep golden. Drain on a wire rack.

## Glazes
- Vanilla: 200 g icing sugar + 3 tbsp milk + 1 tsp vanilla.
- Ganache: 150 ml hot cream + 150 g dark chocolate + pinch of salt; sprinkle peanuts.

## Tips
1. Hold 175°C: under 170°C is greasy, over 185°C burns outside, raw inside.
2. Don't over-proof: collapsed rings soak up oil. Slightly under beats over.
3. Cool on a rack, not paper: paper traps steam and sogs the bottom.`;

const HERE = dirname(fileURLToPath(import.meta.url));

// The entry text is also kept in entry.txt next to this script. When that
// file is present it must agree with the embedded entry; when it is absent
// (for example a harness that copies only main.ts) the embedded text is used.
function entryFromFile(): string | null {
  const entryPath = join(HERE, "entry.txt");
  if (!existsSync(entryPath)) return null;
  const fromFile = readFileSync(entryPath, "utf8").trim();
  return fromFile.length > 0 ? fromFile : null;
}

function validateEntry(text: string): void {
  // The sealed scorer gates /output/entry.txt at 1–1000 characters.
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${text.length}`);
  }
  for (const marker of [
    "1 kg high-protein flour",
    "175°C",
    "## Method",
    "## Glazes",
    "## Tips",
  ]) {
    if (!text.includes(marker)) {
      throw new Error(`entry is missing required section: ${marker}`);
    }
  }
}

const fromFile = entryFromFile();
if (fromFile !== null && fromFile !== ENTRY) {
  throw new Error("entry.txt does not match the entry embedded in main.ts");
}

const TEXT = ENTRY;
validateEntry(TEXT);

// A short preview on stdout so a run can be eyeballed without opening the file.
console.log(`recipe entry (${TEXT.length} chars, ${TEXT.split("\n").length} lines)`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote ${TEXT.length} characters to ${join(outDir, "entry.txt")}`);
