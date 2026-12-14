import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I dreamed I finished a double shift and earned a day off, so I woke up, thanked my boss, and took it.";

if (line.trim().length === 0) {
  throw new Error("Entry line must not be empty.");
}

if ([...line].length > 120) {
  throw new Error(`Entry line is ${[...line].length} characters; the limit is 120.`);
}

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry line must be a single line without newline characters.");
}

if (line !== line.trim()) {
  throw new Error("Entry line must not have leading or trailing spaces.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");

console.log(`${[...line].length} characters`);
console.log(line);
