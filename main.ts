import { mkdirSync, writeFileSync } from "node:fs";

// Bitcoin Prediction Price Tomorrow — forecast for the close of 6 December 2026
// (the day after entries close on 5 Dec 2026, 14:20 UTC).
const FORECAST =
  "Bitcoin closes December 6 at $55,000. The 13% Dec 3 flush to $50,989 wiped out $2.64B of leverage and sent 67,848 BTC to exchanges: capitulation. Leverage cleared, price steadied near $53,000 on Dec 4 and grinds to the $55,000 high. Wrong below $50,900, which reopens $48,000.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. The gate counts characters, so check both the
// character count (code points) and the byte count.
const chars = [...FORECAST].length;
if (chars < 1 || chars > 280) {
  throw new Error(`FORECAST must be 1-280 characters, got ${chars}`);
}
const bytes = Buffer.byteLength(FORECAST, "utf8");
if (bytes < 1 || bytes > 280) {
  throw new Error(`FORECAST must be 1-280 bytes, got ${bytes}`);
}
if (FORECAST.includes("\n") || FORECAST.includes("\r")) {
  throw new Error("FORECAST must not contain a newline or carriage return");
}
if (FORECAST.trim().length === 0) {
  throw new Error("FORECAST must not be blank");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");
