import { mkdirSync, writeFileSync } from "node:fs";

// Final plan: a laminated emergency drill assigns each family member a
// role — router CPR, charger border control, and meeting the neighbours.
const sentence =
  "When the Wi-Fi dies, our laminated drill has Dad doing CPR on the router, Mum guarding the last phone charger like a border crossing, and the kids meeting the mysterious people known as the neighbours.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
console.log(sentence.length, sentence);
