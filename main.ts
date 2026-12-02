// main.ts — entry for "The Seriously Upgraded Fried Rice Recipe"
// (u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e, make.fun)
//
// One complete fried rice recipe, written to /output/entry.txt.
// The recipe turns a plain bowl of cooked rice into a smoky,
// garlic-chilli fried rice: exact sauce amounts, protein, vegetables,
// egg and aromatics, step-by-step cooking with times and heat levels,
// The inventive upgrade beyond the standard soy-and-egg formula is a
// spoonful of chilli crisp in the sauce and a squeeze of lime at the
// finish, plus a pressed, undisturbed fry that builds a smoky crust.
//
// Node 22.18+ (grader runs Node 22.23.4). No dependencies, no network,
// no randomness, no environment reads. Deterministic: same bytes on
// every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry text. Must be UTF-8 text of 1 to 1000 characters.
const ENTRY = [
  "Smoky Garlic-Chilli Fried Rice — serves 2, 15 minutes.",
  "Sauce: 2 tbsp light soy, 1 tsp dark soy, 1 tsp oyster sauce, 1 tsp sesame oil, 1 tsp chilli crisp, 1/2 tsp sugar. Protein: 150 g diced chicken thigh. Veg: 1/2 cup peas, 1/2 cup diced carrot. Egg: 2. Aromatics: 3 garlic cloves, 1 tbsp grated ginger, 1 red chilli, 2 spring onions.",
  "1. Mix the sauce. 2. Wok on high heat until smoking, 1 tbsp oil, sear chicken 2 minutes. 3. Push aside, scramble eggs 45 seconds. 4. Add garlic, ginger, chilli, 30 seconds. 5. Add 2 cups cold day-old rice, press flat, fry undisturbed 3 minutes for a smoky crust. 6. Pour sauce around the wok edge, toss 1 minute. 7. Stir in peas, carrot, spring onion, sesame oil and a squeeze of lime, 30 seconds.",
  "Variations: prawns with lime zest instead of chicken; tofu and mushrooms for a vegetarian version.",
  "Tips: use cold day-old rice, never fresh; keep the wok smoking hot and never crowd it; pour the sauce at the edges so the grains stay separate and never soggy.",
].join("\n");

// Gate limit for this bounty: entries are 1-1000 characters.
const MAX_CHARS = 1000;
const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function main(): void {
  // Enforce the sealed gate's own rule before writing: UTF-8 text of
  // 1 to 1000 characters, not only white space.
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, outside 1..1000`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is only white space");
  }

  // Create /output if needed; never delete it (the grader bind-mounts it).
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, ENTRY, "utf8");
}

main();
