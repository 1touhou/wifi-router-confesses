import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I die at the climax because your fridge hosts a 2 a.m. book club on my bandwidth, and after 400 movie nights I still have no invite.";

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!/^[\x20-\x7e]+$/.test(line)) {
    throw new Error("entry must be printable ASCII only");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (line.includes("  ")) {
    throw new Error("entry must not contain double spaces");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("entry must end with terminal punctuation");
  }
  if (line.length < 20 || line.length > 160) {
    throw new Error(`entry length ${line.length} is outside 20-160 characters`);
  }
}

validate(LINE);

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE, "utf8");

const written = readFileSync(outputPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back verification failed: file contents differ from the entry line");
}

console.log(`Wrote ${Buffer.byteLength(LINE, "utf8")} bytes (${LINE.length} chars) to ${outputPath}`);
console.log(LINE);
