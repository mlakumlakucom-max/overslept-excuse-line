import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I dreamed I finished a double shift and earned a day off, so I woke up, thanked my boss, and took it.";

const MAX_CHARACTERS = 120;

function validateLine(candidate: string): number {
  const characterCount = [...candidate].length;

  if (candidate.trim().length === 0) {
    throw new Error("Entry line must not be empty.");
  }

  if (characterCount > MAX_CHARACTERS) {
    throw new Error(
      `Entry line is ${characterCount} characters; the limit is ${MAX_CHARACTERS}.`,
    );
  }

  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("Entry line must be a single line without newline characters.");
  }

  if (candidate !== candidate.trim()) {
    throw new Error("Entry line must not have leading or trailing spaces.");
  }

  return characterCount;
}

const characterCount = validateLine(line);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");

console.log(`${characterCount} characters`);
console.log(line);
