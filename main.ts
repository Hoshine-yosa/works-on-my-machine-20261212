import { mkdirSync, writeFileSync } from "node:fs";

// The excuse, confessed plainly: my laptop had secret ingredients.
const excuse =
  "It works on my machine — production is missing my undocumented .env, my warm cache, and the 9:03 demo where the CEO only clicked once.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
