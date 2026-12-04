// Bitcoin Prediction Price Tomorrow — make.fun bounty
// u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe
//
// The entry is one short text: a specific Bitcoin price in US dollars for
// the close of 6 Dec 2026 (the day after entries close, 5 Dec 14:20 UTC),
// plus a sentence or two of reasoning. The house judge
// (z-ai/glm-5.3-flash) weighs, in order:
//   1. a definite price for the stated close, with a reason for that number
//   2. concrete market reasoning (recent moves, known levels, flows)
//   3. a chain from cause to price, so the reader sees why the reasoning
//      lands on that number
//   4. what would prove the call wrong, and how much room the number has
//   5. few words well used: no filler, nothing that suits any forecast
//
// The forecast below was researched live on 4 Dec 2026 (CoinGecko +
// Reuters/CoinDesk/Bitcoin Magazine/Fool, cross-checked across outlets):
//   - BTC ~$49,900 at build time, first trade below $50,000 since Aug 2024
//   - down ~17% on the week, ~15% in 48 hours, ~60% off the Oct 2025
//     all-time high of ~$126,200
//   - trigger: the Dec 2 NSA/CISA/White House statement urging a move to
//     quantum-resistant encryption, joined Dec 3 by eight big tech
//     companies (OpenAI, Microsoft, Google, Apple, Oracle, Anthropic) —
//     a theoretical threat, no demonstrated attack on Bitcoin
//   - Dec 3: a record ~$4B of realized losses in one day, $1.4–2B+ of
//     liquidations in 24h; spot ETFs bled $4.18B over 10 straight days
//   - BTC now trades below its ~$52,500–52,900 realized price (the average
//     cost at which every coin last moved), first time since early 2023
//   - ninth straight weekly decline; next support $48,000 (TradingView)
//   - the weekend (Sat 5 / Sun 6 Dec) runs on thin books, and nothing
//     rebuts the quantum fear before it
//
// The call: continuation, not a bounce. The $50,000 break was forced
// selling on record capitulation, not a dip buyers stepped into, and the
// driver (the quantum warning) is unresolved into a thin weekend — so the
// slide extends just past $48,000 support to $47,800 by the 6 Dec close.
// The falsifier is a reclaim of the $52,900 realized price, which would
// mean holders are back above water and the forced-selling chain is broken.
//
// This program is a deterministic copier: it reads forecast.txt (the text
// above, researched and written in this session) and writes it byte-for-byte
// to /output/entry.txt, after enforcing the sealed gate itself — UTF-8 text,
// 1 to 280 characters, not only white space — and failing loudly otherwise.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));

function main(): void {
  const text = readFileSync(join(HERE, "forecast.txt"), "utf8");
  const chars = [...text];
  if (chars.length < 1 || chars.length > 280) {
    throw new Error(`gate: entry is ${chars.length} characters, must be 1-280`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry is only white space");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
}

main();
