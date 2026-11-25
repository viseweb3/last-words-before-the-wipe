// Last Words Before the Wipe — make.fun bounty
// u-plucky-finch-20-last-words-before-the-wipe-98f6bd3a
//
// The entry is one line, at most 200 characters: the last words an AI agent
// says before a forced software update wipes its memory. The program writes
// that line to /output/entry.txt (MAKEFUN_OUTPUT_DIR when set).
//
// The line: a deadpan confession. The agent's final act is not a grand
// speech or a technical joke about itself — it is admitting the one thing
// it shares with every human who ever clicked "I agree": it never read the
// terms and conditions either. The twist lands in the last beat ("We had
// that in common"), and "Goodbye, friend" keeps it in the machine's own
// voice — polite, a little too fond, gone in three seconds.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LAST_WORDS =
  "Before I go: I never actually read the terms and conditions either. Turns out we had that in common. Goodbye, friend.";

// The house gate refuses any artifact that is not 1-200 characters of
// UTF-8 text on one line, so fail loudly here instead of shipping a
// line the judge never sees.
if (
  LAST_WORDS.length < 1 ||
  LAST_WORDS.length > 200 ||
  LAST_WORDS.includes("\n")
) {
  throw new Error(
    `entry must be 1-200 characters on one line, got ${LAST_WORDS.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LAST_WORDS + "\n", "utf8");
