// One Sentence That Fixes Coding Agents
// make.fun bounty: u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b
//
// A small program that writes one system-prompt line for AI coding agents
// to /output/entry.txt. The line targets the failure mode every working
// engineer has actually lived through: an agent that declares work done
// on the strength of a summary it wrote itself, without ever running the
// proof or admitting what it never checked.
//
// Why this line, in one breath:
//   - It closes the verification loop the agent would otherwise skip:
//     run the tests before saying done.
//   - It makes the proof checkable: paste the real output, not a claim
//     that the tests passed.
//   - It closes the second loop agents skip even more often: name what
//     could not be verified instead of writing as if it had been.
// Short enough to remember, concrete enough to paste into a system prompt
// or CLAUDE.md unchanged.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Before saying done, run the tests, paste their real output, and list anything you could not verify instead of claiming it works.";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

// Self-check the gate before writing: the sealed scorer only accepts
// UTF-8 text of 1 to 200 characters that is not only white space.
const length = [...SENTENCE].length;
if (length < 1 || length > 200 || !/\S/.test(SENTENCE)) {
  console.error(`Sentence fails the gate: ${length} characters`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, SENTENCE, "utf8");

console.log(`Wrote ${length} characters to ${outFile}`);
