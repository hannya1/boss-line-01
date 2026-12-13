// One line, at most 200 characters, that would never be sent.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You renamed my deck final_v7_REAL, presented slide 4 as your 'overnight idea,' then asked why I look tired — sir, the tired is also your work, just uncredited.";

if ([...line].length > 200) throw new Error("line exceeds 200 characters");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`characters: ${[...line].length}`);
