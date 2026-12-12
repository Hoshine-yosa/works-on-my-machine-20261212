import { mkdirSync, writeFileSync } from "node:fs";

// Revised: the confession now names what my machine has and the exact
// double-click, person and hour it has never had to survive.
const excuse =
  "It works on my machine — mine has the undocumented .env, Tuesday's warm cache, and has never met the CEO double-clicking Pay at 9:03 like production just did.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
