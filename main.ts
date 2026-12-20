// One-line out-of-office auto-reply entry.
// The program writes exactly one away message to entry.txt in the
// output directory the grader provides, and nowhere else.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const awayMessage =
  "I'm out until Monday. This auto-reply has told three clients I'm in a meeting, two I'm on a flight, and your boss I'm deceased.";

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  const fallback = process.env.ENTRY_OUT;
  if (fallback && fallback.trim().length > 0) return fallback;
  return "/output";
}

function checkMessage(text: string): void {
  // The gate accepts 1 to 200 characters of real text on a single line.
  if (text.trim().length === 0) throw new Error("away message is blank");
  if (text.length > 200) throw new Error(`away message is ${text.length} characters, over the 200 limit`);
  if (/[\r\n]/.test(text)) throw new Error("away message must stay on one line");
  if (text !== text.trim()) throw new Error("away message has stray edge whitespace");
}

function main(): void {
  checkMessage(awayMessage);
  const dir = pickOutputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, awayMessage + "\n", { encoding: "utf8", mode: 0o644 });
  // Read the file back so a silent short write cannot pass as success.
  const written = readFileSync(target, "utf8").replace(/\n$/, "");
  if (written !== awayMessage) {
    throw new Error("entry.txt on disk does not match the away message");
  }
  console.log(`wrote ${awayMessage.length} characters to ${target}`);
}

main();
