import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// An upgraded recipe for one pack of instant noodles. Limit: 1000 characters.
const LIMIT = 1000;
const text = [
  "Peanut-Lime Sesame Ramen (1 pack instant ramen, 1 bowl)",
  "Broth boost: 1/2 seasoning packet, 1 tbsp peanut butter, 1 tsp soy sauce, 1 tsp rice vinegar, 1 tsp chili crisp, 1 grated garlic clove. Protein: 80 g frozen edamame. Veg: 30 g baby spinach, 1 spring onion. Egg: 1 large. Toppings: 1 tsp sesame seeds, 1 lime wedge, coriander.",
  "1. Boil egg 6 1/2 min, cool in cold water 2 min, peel.",
  "2. In the bowl whisk peanut butter, soy, vinegar, chili crisp, garlic and half packet.",
  "3. Boil 450 ml water on high; add noodles and edamame, cook 2 1/2 min.",
  "4. Off heat, stir in spinach 15 s.",
  "5. Whisk 250 ml cooking water into the bowl, add noodles and veg.",
  "6. Top with the halved jammy egg, sliced spring onion, sesame and coriander; squeeze over the lime.",
  "Variations: 80 g rotisserie chicken for edamame; 1 tbsp tahini + 1 tsp miso for peanut butter.",
  "Tips: cook noodles 30 s under the packet time so they stay springy; whisk the sauce smooth before the water; add lime last, then eat within 5 min.",
].join("\n");

const n = [...text].length;
if (n < 1 || n > LIMIT) throw new Error(`entry is ${n} characters, outside 1..${LIMIT}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
