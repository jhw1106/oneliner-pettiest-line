// The Pettiest Line a Program Ever Delivered
// Writes one original line (<=140 chars) to /output/entry.txt and verifies it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My laptop crashed the second I hit Save, then helpfully offered to recover the document it had just eaten.";

function main(): void {
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`line must be 1-140 characters, got ${chars.length}`);
  }
  if (LINE !== LINE.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  if (/[\r\n]/.test(LINE)) {
    throw new Error("line must be a single line");
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");

  // Read back and verify byte-for-byte.
  const back = readFileSync(outPath, "utf8");
  if (back !== LINE) {
    throw new Error("verification failed: entry.txt does not match the line");
  }
  if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
    throw new Error("verification failed: byte length mismatch");
  }
  console.log(`wrote ${outPath}: ${chars.length} chars, ${Buffer.byteLength(LINE, "utf8")} bytes`);
}

main();
