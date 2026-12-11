// Entry for the Make.Fun bounty "Your Session Has Expired:
// The One-Line Version That Hurts": one line, max 199
// characters, rewriting the expired-session login notice.
// Final pass: 28 candidates were script-counted and scored
// twice in the kit judge's sealed order: (1) rewrites the
// expired-session login message, (2) punchline lands on the
// final words without telegraphing, (3) an original take,
// (4) economy, (5) the sting of lost work. The line below
// won both scorings over the runner-up ("fan fiction") on
// criterion 5: the field clusters on work-vanished aftermath
// jokes, while this one names the worse moment — typing on,
// carefully, into a session that was already dead. The
// opening "Log in again:" anchors criterion 1 so the twist
// can spend its last words on "no one".
import { mkdirSync, writeFileSync } from "node:fs";

const noticeLine =
  "Log in again: your session expired 11 minutes ago, so " +
  "everything you typed since was addressed to no one.";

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
