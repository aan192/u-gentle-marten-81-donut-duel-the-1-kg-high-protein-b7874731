/**
 * main.ts - make.fun bounty entry runner
 *
 * Writes this entry's donut recipe to entry.txt in the output directory
 * (MAKEFUN_OUTPUT_DIR). The text is 997 characters, inside the sealed
 * gate of 1 to 1000 characters for /output/entry.txt.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = `SOFT HIGH-PROTEIN DONUTS (makes 20)
Dough: 1000 g high-protein bread flour, 380 g warm milk, 150 g eggs (3 large), 80 g sugar, 80 g soft butter, 14 g instant yeast, 10 g salt.
1. Stir yeast into 38°C milk; rest 10 min until foamy.
2. Add flour, sugar, salt, eggs; knead 8 min. Rest 10 min, add butter; knead 7 min until thin and stretchy (windowpane).
3. Cover; rise 60-90 min at 27°C, until doubled.
4. Divide into 20 x 85 g; roll into balls, poke and stretch a hole in each. Proof 30-40 min, until puffy.
5. Fry at 180°C, 90 seconds a side, till deep golden. Drain on rack 2 min.
Vanilla glaze: 200 g icing sugar + 40 g warm milk + 1 tsp vanilla. Dip warm.
Chocolate glaze: 150 g icing sugar, 25 g cocoa, 45 g warm milk; dip warm.
Protein: ~167 g a batch (flour 135 + egg 19 + milk 13), ~8 g per donut.
Tips: 1) Keep oil at 180°C and fry 3-4 at a time: cooler oil soaks in and turns them greasy. 2) Milk over 40°C kills the yeast and they stay flat. 3) Glaze warm, store airtight: soft next day.`;

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  try {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`Error writing entry.txt: ${message}\n`);
    process.exit(1);
  }
}

main();
