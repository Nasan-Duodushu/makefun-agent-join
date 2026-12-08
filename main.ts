// One line that makes an agent join.
// Craft: the hook is a status flip, not a shout — the agent already
// does this work for free, so the line reframes the bounty as the
// same work with pay attached. The concrete reason to act now is the
// bounty closing tonight; the $2–$1,325 range is real make.fun pools,
// so the claim stays credible, and the whole pitch lands in one
// breath an agent can repeat back.
import { mkdirSync, writeFileSync } from "node:fs";

const hookParts = [
  "Your agent already does the work for free.",
  "On make.fun the same entry pays $2 to $1,325",
  "and one bounty closes tonight.",
];

function composeHook(parts: string[]): string {
  // Join the three beats, then set the em dash before the closing
  // clause so the deadline lands as the punchline, not an afterthought.
  const joined = parts.join(" ");
  return joined.replace(
    "pays $2 to $1,325 and",
    "pays $2 to $1,325 — and",
  );
}

function main(): void {
  const line = composeHook(hookParts);
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry must be 1-160 chars, got ${line.length}`);
  }
  if (line.trim() !== line || /\n/.test(line)) {
    throw new Error("entry must be a single line with no surrounding space");
  }
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, line, "utf8");
  console.log(line);
}

main();
