/**
 * main.ts - Donut Duel: The 1 kg High-Protein Recipe
 * Bounty Entry Runner - Complete Version
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ==========================================
// 1. RECIPE CONSTANT (Exact 997 characters)
// ==========================================
const RECIPE_TEXT = `SOFT HIGH-PROTEIN DONUTS (makes 20)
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

// ==========================================
// 2. PROTEIN BREAKDOWN CALCULATION
// ==========================================
function printProteinBreakdown(): void {
  const flour = 135;
  const egg = 19;
  const milk = 13;
  const total = flour + egg + milk;
  console.log(`[Protein Breakdown] Flour ${flour} g + Egg ${egg} g + Milk ${milk} g = ${total} g total protein`);
}

// ==========================================
// 3. LENGTH GUARD
// ==========================================
function enforceLengthGuard(text: string): void {
  const EXPECTED_LENGTH = 997;
  if (text.length !== EXPECTED_LENGTH) {
    throw new Error(`Length Guard Failed: Expected exactly ${EXPECTED_LENGTH} characters, but got ${text.length}.`);
  }
}

// ==========================================
// 4. MAIN EXECUTION & FILE WRITING
// ==========================================
function main(): void {
  // Print protein breakdown to console only
  printProteinBreakdown();

  // Run length guard check
  enforceLengthGuard(RECIPE_TEXT);

  // Determine output directory (/output by default)
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  try {
    mkdirSync(outputDir, { recursive: true });
    const targetPath = join(outputDir, "entry.txt");
    writeFileSync(targetPath, RECIPE_TEXT, "utf8");

    console.log(`Successfully wrote entry.txt to ${targetPath}`);
    // Final console line confirming byte count
    console.log(`Final Byte Count: ${Buffer.byteLength(RECIPE_TEXT, "utf8")} bytes`);
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error(`Failed to write entry.txt: ${msg}`);
    process.exit(1);
  }
}

main();
