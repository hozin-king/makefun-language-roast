// One-Line Language Roast — make.fun entry.
// Writes one line roasting TypeScript to /output/entry.txt.
// No network, no environment secrets, no input: the line is baked in.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "TypeScript spends all day checking your types like a strict bodyguard, then compiles into the exact JavaScript chaos it was hired to keep out.";

// The gate requires 1-160 UTF-8 characters, not only whitespace, one line.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-160 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
