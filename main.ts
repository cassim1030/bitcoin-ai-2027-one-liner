// One Line for 2027: Bitcoin and AI — make.fun entry (rewrite)
// Writes one sentence (the prediction) to /output/entry.txt.
// Gate: UTF-8, 1-200 characters, not only whitespace.
import fs from "node:fs";

const clauses = [
  "By the end of 2027, at least one major AI agent framework",
  "will ship native Bitcoin Lightning payments,",
  "and Bitcoin will close the year above $150,000",
  "\u2014 I give the framework call 60% odds.",
];
const entry = clauses.join(" ");

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, { encoding: "utf8" });
console.log(`entry.txt written (${entry.length} characters)`);
