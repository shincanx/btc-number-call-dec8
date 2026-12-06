// Call the Bitcoin number — entry 1.
// Writes one Bitcoin price call (a definite price for 00:00 UTC on
// 8 December 2026 plus one sentence of reasoning) to entry.txt.
// Deterministic: no network, no randomness, no clock reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "$42,900 at 00:00 UTC on 8 December 2026, as sellers press BTC back toward the $42,000 low printed on 4 December after the bounce off $45,500 fails, with leveraged longs still unwinding from eight straight weekly declines.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The gate requires 1-280 UTF-8 characters, not only whitespace.
const chars = [...CALL].length;
if (chars < 1 || chars > 280 || CALL.trim().length === 0) {
  console.error(`entry must be 1-280 chars, got ${chars}`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
console.log(`wrote ${CALL.length} chars to ${join(outDir, "entry.txt")}`);
