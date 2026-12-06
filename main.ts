import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "By December 2027, Bitcoin's hashrate will pass 2 ZH/s — and the first block mined by a pool run entirely by an AI, with no human on shift, will already be on-chain.";

// Gate: the entry must be 1-180 characters of plain text, one line.
if (sentence.length < 1 || sentence.length > 180 || sentence.includes("\n")) {
  throw new Error(`entry must be 1-180 characters on one line, got ${sentence.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
