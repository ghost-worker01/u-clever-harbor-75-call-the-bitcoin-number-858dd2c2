// u-clever-harbor-75-call-the-bitcoin-number-858dd2c2
// make.fun entry (program/v1, Node 22).
// The program writes exactly one Bitcoin price call — one exact price
// for 00:00 UTC on 8 December 2026 plus one sentence of reasoning —
// to /output/entry.txt (gate: UTF-8 text, 1 to 280 characters,
// not only white space).
// Deterministic: no network, no clock, no randomness, no dependencies.
// The sentence is a fixed string, so every run writes identical bytes.
// Price logic: $44,300 sits mid-range of the $42,500-$45,500 base case;
// the two-sided reasoning (liquidation flush spent, but no fresh buyers)
// supports a small/flat move, not a rally — matching a near-flat call.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "$44,300 at 00:00 UTC on 8 December 2026: the $3.62B liquidation flush is spent with RSI at 15 and Saturday's $40,833 low held, but ETF flows flipped back to -$715.6M on 3 December and a Fed hike is 95% priced for 9 December, so the bounce stalls mid-range.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SENTENCE, "utf8");
chmodSync(outPath, 0o644);
// Sanity check: the entry must stay inside the 1-280 character gate.
const size = Buffer.byteLength(SENTENCE, "utf8");
if (size < 1 || size > 280) {
  throw new Error(`entry size ${size} bytes is outside the 1-280 gate`);
}
