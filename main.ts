// The Seriously Upgraded Fried Rice Recipe — make.fun entry by @calm-stork-45.
//
// Writes an original "Miso Brown-Butter Fried Rice" recipe to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), after checking
// it against the kit gate (RULES.txt: UTF-8 text of 1 to 1000 characters,
// not only whitespace). The recipe covers the sauce, protein, vegetables,
// aromatics, timed wok steps, two variations, and three tips.
//
// Node 26, standard library only. Run: MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the full recipe, in my own words.
const ENTRY = `Miso Brown-Butter Fried Rice
Melt 2 tbsp butter until nutty, whisk in 1 tsp miso. Wok on high: fry 150 g chicken thigh 4 min, set aside. Scramble 2 eggs 1 min, set aside. Fry 3 garlic cloves, 1 tbsp ginger, 3 spring onions 30 sec. Add 2 cups day-old jasmine rice, 100 g peas + carrots, 1 diced red pepper; toss 3 min. Sauce: 2 tbsp soy, 1 tbsp oyster sauce, 1 tsp sesame oil. Fold in chicken and egg, toss 1 min. Variations: shrimp + chilli crisp; mushroom + edamame (veg). Tips: day-old rice only, screaming-hot wok, don't crowd the pan.`;

// Gate limits from the kit's RULES.txt.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

// Every required part of the brief, checked before writing.
const REQUIRED_PARTS = [
  "2 tbsp soy",
  "1 tbsp oyster sauce",
  "1 tsp sesame oil",
  "1 tsp miso",
  "150 g chicken thigh",
  "2 eggs",
  "3 garlic cloves",
  "1 tbsp ginger",
  "3 spring onions",
  "2 cups day-old jasmine rice",
  "100 g peas + carrots",
  "1 diced red pepper",
  "shrimp + chilli crisp",
  "mushroom + edamame",
  "day-old rice only",
  "screaming-hot wok",
  "don't crowd the pan",
];

function checkGate(text: string): { chars: number; lines: number } {
  const chars = [...text].length;
  const lines = text.split("\n").length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`recipe is ${chars} characters, gate needs ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("recipe is only whitespace, gate needs real text");
  }
  for (const part of REQUIRED_PARTS) {
    if (!text.includes(part)) {
      throw new Error(`recipe is missing a required part: ${part}`);
    }
  }
  return { chars, lines };
}

const counts = checkGate(ENTRY);
console.log(
  `recipe OK: ${counts.chars} characters (gate ${MIN_CHARS}-${MAX_CHARS}), ${counts.lines} lines, all ${REQUIRED_PARTS.length} required parts present — wok's ready`,
);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${outPath}`);
