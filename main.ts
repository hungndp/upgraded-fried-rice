// Salted-Egg Yolk Fried Rice — make.fun entry.
// Writes the complete recipe to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The recipe turns one plain bowl of day-old cooked rice into a seriously
// upgraded fried rice: salted-egg yolk sand, lap cheong, crispy garlic,
// wok smoke, finished with lime. Text only; nothing is cooked.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TITLE = "SALTED-EGG YOLK FRIED RICE";
const HOOK =
  "Golden yolk sand on every grain \u2014 rich yolk, sweet lap cheong, smoky garlic.";
const INGREDIENTS =
  "400 g day-old rice, 2 salted yolks, 60 g lap cheong, 2 eggs, 80 g peas, 3 spring onions, 4 garlic cloves.";
const SAUCE =
  "SAUCE: 15 ml light soy, 5 ml dark soy, 5 ml Shaoxing wine, 5 ml sesame oil, 2 g sugar, pinch white pepper.";

const STEPS = [
  "1. Sieve cooked yolks to sand, dice lap cheong, beat eggs.",
  "2. Heat 30 cm wok on high 1 min till smoking; 15 ml oil, fry lap cheong 2 min.",
  "3. Garlic 30 sec, eggs in; scramble 20 sec.",
  "4. Add rice on high; press flat 1 min, toss 2 min till jumping.",
  "5. Sauce round the edge; toss 1 min. Fold in yolk sand + peas, toss 1 min till grains turn gold.",
  "6. Off heat, spring onions in, 5 ml lime juice; taste, serve.",
];

const VARIATIONS =
  "VARIATIONS: (1) Prawn: 100 g prawns for lap cheong, 90 sec. (2) Mala: 1 tsp Sichuan pepper with the garlic.";
const TIPS =
  "TIPS: (1) Separate: cold day-old rice; fresh clumps. (2) Smoky: smoking wok, rice pressed 1 min. (3) Never soggy: sauce round the edge, toss till the hiss dries.";

function buildRecipe(): string {
  return [
    TITLE,
    HOOK,
    INGREDIENTS,
    SAUCE,
    "",
    ...STEPS,
    "",
    VARIATIONS,
    TIPS,
  ].join("\n");
}

function assertComplete(text: string): void {
  // Gate: 1-1000 characters of UTF-8 text, not only whitespace.
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`gate: recipe is ${text.length} chars, must be 1-1000`);
  }
  if (text.trim().length === 0) throw new Error("gate: recipe is blank");
  // Six ordered steps, each with a time and (where it matters) a heat level.
  const steps = text.split("\n").filter((l) => /^\d\. /.test(l));
  if (steps.length !== 6) {
    throw new Error(`completeness: expected 6 steps, found ${steps.length}`);
  }
  // Judge criteria: exact sauce + protein + veg + egg + aromatics,
  // 6 ordered steps with heat + times, 2 variations, 3 tips.
  const need = [
    "400 g day-old rice",
    "salted yolks",
    "lap cheong",
    "2 eggs",
    "80 g peas",
    "spring onions",
    "garlic cloves",
    "15 ml light soy",
    "5 ml dark soy",
    "5 ml Shaoxing wine",
    "5 ml sesame oil",
    "2 g sugar",
    "white pepper",
    "30 cm wok",
    "on high",
    "5 ml lime juice",
    "VARIATIONS: (1)",
    "VARIATIONS: (1) Prawn",
    "(2) Mala",
    "TIPS: (1) Separate",
    "(2) Smoky",
    "(3) Never soggy",
  ];
  for (const s of need) {
    if (!text.includes(s)) throw new Error(`completeness: missing ${s}`);
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const text = buildRecipe();
  assertComplete(text);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
  console.log(`wrote entry.txt (${text.length} chars + newline)`);
}

main();
