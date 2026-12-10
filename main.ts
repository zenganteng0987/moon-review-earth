// One Line: The Moon's Review of Earth
// After four billion years of pulling tides, the Moon delivers its verdict.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I pulled your tides for 4 billion years and I'm still receding 3.8 centimeters a year; take the hint.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
