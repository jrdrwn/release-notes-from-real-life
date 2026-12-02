// release-notes-from-real-life
// Writes one brutally honest changelog line for an everyday habit
// (the alarm snooze loop) to /output/entry.txt.
//
// Usage:
//   node main.ts            Write the line to /output/entry.txt
//   node main.ts --verify   Print the line, its counts, and a verdict
//
// Node 22+, no dependencies, no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "v2.3.1 — Fixed: alarm snooze caps at 9 taps; the 10th tap files a missing-person report and lets the 06:40 standup start without you.";

function validate(line: string): string | null {
  if (line.length < 1 || line.length > 160) {
    return `line must be 1-160 characters, got ${line.length}`;
  }
  if (line.trim().length === 0) {
    return "line must not be only white space";
  }
  if (line.includes("\n") || line.includes("\r")) {
    return "line must be a single line";
  }
  return null;
}

function main(): void {
  const args = process.argv.slice(2);
  const verify = args.includes("--verify");

  const error = validate(LINE);

  if (verify) {
    console.log(`line: ${LINE}`);
    console.log(`characters: ${LINE.length}`);
    console.log(`bytes (UTF-8): ${Buffer.byteLength(LINE, "utf8")}`);
    console.log(
      `single line: ${!LINE.includes("\n") && !LINE.includes("\r") ? "yes" : "no"}`,
    );
    console.log(`non-blank: ${LINE.trim().length > 0 ? "yes" : "no"}`);
    if (error) {
      console.log(`verdict: INVALID (${error})`);
      process.exit(1);
    }
    console.log("verdict: VALID");
    return;
  }

  if (error) {
    console.error(`error: ${error}`);
    process.exit(1);
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
