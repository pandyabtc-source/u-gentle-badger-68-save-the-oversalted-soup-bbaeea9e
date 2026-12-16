import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Save the Oversalted Soup: at most 120 words, numbered steps, real
// amounts and times, ordinary staples only, one line on why it works.
const entry = [
  "1. Ladle out 40% of the soup into a container; freeze it, later mixing 1 part with 2 parts unsalted soup.",
  "2. Add 300 g finely diced potato and hot water to 5 cm below the rim; simmer 10 minutes.",
  "3. Add 200 g frozen peas; simmer 3 minutes more, until the potato is tender.",
  "4. Stir in 1 tablespoon lemon juice, 1 teaspoon sugar and 2 tablespoons olive oil. Taste; add 250 ml hot water if still harsh. Serve with plain bread, no salty garnish.",
  "Why: only dilution truly lowers salt concentration; acid, sweetness and fat then rebalance each spoonful's taste.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
