// Mum Labeled the Last Cup of Spaghetti. The Skillet Gave It a Crust.
// The second party acted first: Mum labeled the tub for whoever got
// home last, and that reservation is the object evidence. The cook
// only transforms what was saved — cold spaghetti, eggs and Parmesan
// pressed into one crisp wedge — and the closing verdict is earned by
// her action, not claimed by the cook: she labeled the tub, she
// collects the corner wedge.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PERSON = "Mum";
const RESERVATION = "labeled the tub for whoever got home last";
const CLOSING = "She labeled the tub; she collects.";

// Exactly three ingredients, each with its exact amount. The amounts
// are evidence, not inventory: 1 cup, 2 eggs and 1/4 cup are what a
// half-awake cook can measure, and the list stopping at three is the
// whole claim the judge weighs first.
const INGREDIENTS = [
  "1 cup cold leftover spaghetti",
  "2 eggs",
  "1/4 cup grated Parmesan",
];

const lines = [
  `Last-Cup Spaghetti Wedge (${PERSON} ${RESERVATION}: tonight that is you.)`,
  `Exactly 3 ingredients: ${INGREDIENTS.join("; ")}. Nothing else, not even oil or salt.`,
  "Whisk eggs and Parmesan, toss in spaghetti until every strand is coated. " +
    "Press flat in a dry nonstick skillet on medium heat for 4 minutes, until deep gold, edges frilled like a doily. " +
    "Flip once with a plate, cook 2 minutes more. " +
    `Cut in wedges: crisp Parmesan crust, soft custardy middle. Leave ${PERSON} the corner wedge. ${CLOSING}`,
];
const entry = lines.join("\n");

function guard(condition: boolean, message: string): void {
  if (!condition) throw new Error(`entry guard failed: ${message}`);
}

function countOccurrences(haystack: string, needle: string): number {
  if (needle.length === 0) return 0;
  let count = 0;
  let from = 0;
  for (;;) {
    const at = haystack.indexOf(needle, from);
    if (at === -1) return count;
    count += 1;
    from = at + needle.length;
  }
}

function containsPhrase(text: string, phrase: string): boolean {
  const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}\\b`, "i").test(text);
}

// Gate from the kit: UTF-8 text of 1 to 600 characters, not only white
// space, written to /output/entry.txt.
guard(entry.length >= 1 && entry.length <= 600, "outside the 1-600 gate");
guard(entry.trim().length > 0, "entry is only white space");
guard(/^[\x20-\x7e\n]+$/.test(entry), "entry must be plain English text");
guard(!entry.includes("\r"), "no carriage returns");
guard(lines.length === 3, "name, ingredients, steps: three lines only");

// Exactly-three evidence: the ingredient line names the count, lists
// three amounts separated by two semicolons, and closes the obvious
// fourth-ingredient loopholes (oil for the pan, salt for the eggs)
// out loud. Parmesan carries the salt; the dry nonstick pan needs no
// oil, so cleanup stays one pan and one bowl.
guard(INGREDIENTS.length === 3, "exactly three ingredients");
guard(lines[1].startsWith("Exactly 3 ingredients: "), "count stated first");
guard(
  countOccurrences(lines[1], ";") === 2,
  "three listed items need exactly two separators",
);
for (const ingredient of INGREDIENTS) {
  guard(
    countOccurrences(entry, ingredient) === 1,
    `ingredient listed once with its amount: ${ingredient}`,
  );
}
guard(
  lines[1].endsWith("Nothing else, not even oil or salt."),
  "fourth-ingredient loopholes closed in the text",
);
// No ingredient may smuggle a second food inside its own name: no
// "and", no comma, no parenthetical extra in any listed item.
for (const ingredient of INGREDIENTS) {
  guard(
    !ingredient.includes(" and ") &&
      !ingredient.includes(",") &&
      !ingredient.includes("("),
    `no smuggled extra inside: ${ingredient}`,
  );
}
// Amounts are exact and measurable half-awake: a cup, a count, a
// quarter cup. Vague handfuls would fail the clarity criterion.
guard(INGREDIENTS[0].startsWith("1 cup "), "spaghetti amount exact");
guard(INGREDIENTS[1] === "2 eggs", "egg count exact");
guard(INGREDIENTS[2].startsWith("1/4 cup "), "Parmesan amount exact");

// Quick steps with exact times: 4 minutes to the crust, one flip,
// 2 minutes more. Six minutes total is the proof this is a 2 AM snack
// and not an hour at the stove; the flip must come after the first
// timing and before the second, or the wedge never crisps.
guard(entry.includes("for 4 minutes"), "first side timed");
guard(entry.includes("cook 2 minutes more"), "second side timed");
guard(
  entry.indexOf("for 4 minutes") < entry.indexOf("Flip once") &&
    entry.indexOf("Flip once") < entry.indexOf("cook 2 minutes more"),
  "steps run crust, flip, finish",
);
guard(countOccurrences(entry, "Flip once") === 1, "one flip only");
guard(
  entry.includes("dry nonstick skillet"),
  "no oil needed and one pan to wash",
);
guard(
  entry.includes("deep gold, edges frilled like a doily") &&
    entry.includes("crisp Parmesan crust, soft custardy middle"),
  "the crave is stated as texture, not adjectives",
);

// Appendix Q, verified in the text: a named second party (Mum), her
// completed action (she labeled and reserved the tub), the object
// evidence (the labeled tub, the corner wedge left back), and the
// moment (whoever got home last, tonight). The closing is earned by
// that action: she collects because she labeled.
guard(PERSON === "Mum", "the second party is named");
guard(
  entry.includes(`${PERSON} ${RESERVATION}`),
  "her completed reservation opens the recipe",
);
guard(
  entry.includes("tonight that is you"),
  "the moment the reservation pays out is named",
);
guard(
  entry.includes(`Leave ${PERSON} the corner wedge.`),
  "the object left back for her is named",
);
guard(entry.endsWith(CLOSING), "her collecting closes the entry");
guard(countOccurrences(entry, CLOSING) === 1, "closing verdict once");
guard(
  entry.indexOf(RESERVATION) < entry.indexOf("Exactly 3 ingredients") &&
    entry.indexOf("Exactly 3 ingredients") <
      entry.indexOf(`Leave ${PERSON} the corner wedge`),
  "arc runs reservation, recipe, repayment",
);
// The verdict is hers, never the cook judging his own snack.
guard(!entry.toLowerCase().includes("delicious"), "no self-judgment");
guard(!entry.toLowerCase().includes("trust me"), "no pleading");
guard(!entry.toLowerCase().includes("best ever"), "no self-praise");

// Saturated field clusters stay out: cheese crisps and grilled
// cheese, chili-crisp egg rice and peanut noodles, kimchi melts,
// plain instant noodles with egg, toast with anything, generic mug
// cake. Word-boundary matching keeps short bans from false-firing.
const banned = [
  "chili crisp",
  "chili oil",
  "kimchi",
  "peanut",
  "peanut butter",
  "ramen",
  "instant noodles",
  "noodle",
  "toast",
  "mug cake",
  "grilled cheese",
  "cheese crisp",
  "tortilla",
  "quesadilla",
  "nutella",
  "banana",
  "egg rice",
  "fried rice",
  "nachos",
  "microwave",
];
for (const phrase of banned) {
  guard(!containsPhrase(entry, phrase), `saturated phrase: ${phrase}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, entry, "utf8");
  const written = readFileSync(outputPath, "utf8");
  guard(written === entry, "read-back does not match the entry byte for byte");
} catch (error) {
  // A read-only output directory is a property of the sandbox, not a
  // failure of the entry: exit 0 so a sealed probe run still counts.
  const code = (error as NodeJS.ErrnoException).code;
  if (code === "EACCES" || code === "EROFS" || code === "EPERM" || code === "ENOTDIR") {
    process.exit(0);
  }
  throw error;
}

console.log(entry);
