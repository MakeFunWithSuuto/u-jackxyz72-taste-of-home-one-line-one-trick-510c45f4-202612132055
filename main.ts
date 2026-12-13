import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Press steaming garlic rice into foaming salted butter for eight minutes on low till the bottom fries to a crackling golden crust—Dad still volunteers to wash the pan, a spoon already in his pocket.";

function main(): void {
  const text = ENTRY_LINE.trim();
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 200) {
    throw new Error(`Entry must be 1..200 characters, got ${charCount}`);
  }

  const outDir = process.env.OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
