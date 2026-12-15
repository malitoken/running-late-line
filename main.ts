// The funniest reason you are running late today, entry writer.
// Why this line works: the culprit is not traffic or an alarm but a
// cat asleep on black trousers — the one garment that records every
// hair. The ten minutes of lint-rolling is the recognisable cost,
// and the alternative, arriving dressed as the cat's favorite
// chair, turns a household chore into the visual punchline.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lateLine =
  "Sorry I'm late — my cat slept on my black trousers, and I spent ten minutes lint-rolling rather than arrive dressed as her favorite chair.";
const lateLimit = 200;

// The gate counts characters, so spread into code points before measuring.
const lateCount = [...lateLine].length;
if (lateCount < 1 || lateCount > lateLimit) {
  throw new Error(
    `late line has ${lateCount} code points, outside 1..${lateLimit}`,
  );
}
if (lateLine.includes("\n") || lateLine.includes("\r")) {
  throw new Error("late line must stay on one line, however furry the trousers");
}
if (lateLine.trim() === "") {
  throw new Error("late line is whitespace-only; blame the cat properly");
}
// Revised after the first local run (138/200): keep the excuse
// byte-identical and guard the punchline instead. It must end on
// the favorite-chair image, with no leading/trailing whitespace,
// tabs, or double spaces — late, yes; sloppily typed, never.
if (lateLine !== lateLine.trim()) {
  throw new Error("late line must not start or end with whitespace");
}
if (lateLine.includes("\t") || lateLine.includes("  ")) {
  throw new Error("late line must use single spaces, no tabs");
}
if (!lateLine.endsWith("her favorite chair.")) {
  throw new Error("late line must end on the favorite-chair punchline");
}

const lateOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(lateOutDir, { recursive: true });
const lateEntryPath = join(lateOutDir, "entry.txt");
writeFileSync(lateEntryPath, lateLine, "utf8");
chmodSync(lateEntryPath, 0o644);
console.log(`${lateLine} (${lateCount}/${lateLimit} characters)`);
