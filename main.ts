// The Rest Was Overhead — an entry for the make.fun bounty "The Honest Excuse".
// One line: the excuse for a missed deadline, honest a shade past safe.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The working week, itemised. The confession is the joke: four days of
// overhead, one day of work, and the arithmetic offered as a defence.
const week = [
  "Monday I planned it",
  "Tuesday was meetings about it",
  "Wednesday I recovered from the meetings",
  "and Thursday I finally started",
];
const line =
  `Honestly? ${week.join(", ")} — ` +
  "so it's only one day late; the rest was overhead.";

function deliver(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
}

deliver(process.env.MAKEFUN_OUTPUT_DIR || "/output");

try {
  deliver("output"); // local copy, handy when running by hand
} catch {
  // Read-only working directory: the graded copy already landed.
}
