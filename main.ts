import { mkdirSync, writeFileSync } from "node:fs";

// One number, one reason: BTC daily close at 00:00 UTC on 7 Dec 2026.
// Live data behind the call (CoinGecko, fetched 5 Dec 2026 ~23:09 WIB):
//   price $42,098, -17.66% in 24h, 24h high $50,727, 24h low $41,034.
//   Hourly tape: bleed from $50,687 (00:00 WIB) to $43,303 (09:00), dead-cat
//   bounce to $45,130 (16:00), then a second leg to a lower low of $41,334
//   (20:00) — the bounce was rejected and the structure is lower highs
//   into lower lows, so the next magnet is the $40,000 round level.
const CALL =
  "BTC closes at $40,000 on 7 Dec 00:00 UTC. " +
  "The bounce high at $45,130 was rejected and the second leg printed a lower low at $41,334, " +
  "so the sell-off keeps grinding toward the next round level.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Gate guard: the sealed scorer accepts only UTF-8 text of 1-280 chars.
// Fail loudly instead of writing an entry the gate would refuse.
if (CALL.length < 1 || CALL.length > 280 || CALL.trim().length === 0) {
  throw new Error(`CALL is ${CALL.length} chars; gate requires 1-280`);
}
const callPrices = CALL.match(/\$[0-9][0-9,]*/g) ?? [];
if (!/^BTC closes at \$[0-9,]+ on 7 Dec 00:00 UTC\. /.test(CALL) || callPrices[0] !== "$40,000") {
  throw new Error("CALL must open with the single predicted price $40,000");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, CALL);
