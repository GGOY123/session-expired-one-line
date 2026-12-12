// Entry for the Make.Fun bounty "Your Session Has Expired:
// The One-Line Version That Hurts": one line, max 199
// characters, rewriting the expired-session login notice.
// Round-2 rebuild: v1 (zombie-session angle) measured rank
// 1226/5390 at 48.3578% win rate, triggering the
// pre-registered REBUILD gate. 13 new candidates across five
// fresh mechanism families were script-counted and scored
// independently; the deadline-asymmetry line below beat v1
// in three scorings (economy, then final-word landing
// twice). It keeps the notice's own words up front and
// spends its last word on the reversal: the session's clock
// ran out, yours did not.
import { mkdirSync, writeFileSync } from "node:fs";

const noticeLine =
  "Please log in again. Your session expired, but your " +
  "deadline didn't.";

const MAX_CHARS = 199;

function assertValidLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry length ${chars} outside 1-${MAX_CHARS} chars`);
  }
  if (line.trim() !== line) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

assertValidLine(noticeLine);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", noticeLine + "\n", "utf8");
console.log(`entry written: ${[...noticeLine].length} chars`);
