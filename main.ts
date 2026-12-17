// The Funniest 2030 Prediction in One Line — entry program.
// Writes the one-line prediction to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 2030, my fridge will judge my 2 a.m. snacks, order groceries to fix them, and still lose every argument to the robot vacuum.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
