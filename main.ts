// One Egg, One Seriously Upgraded Breakfast — make.fun entry.
// One smart addition does all the work: a spoonful of 'nduja melts into
// red, spicy pork fat that crisps the white lacy while the yolk stays
// molten and jammy. The line ends on a five-star verdict hook.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Fry one egg in a spoonful of melting 'nduja: its red, spicy pork " +
  "fat crisps the white lacy, the yolk stays molten and jammy—drag " +
  "it through the heat. Five stars.";

if (line.length > 180) {
  throw new Error(`entry line is ${line.length} characters, over the 180 cap`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`wrote ${line.length} characters to /output/entry.txt`);
