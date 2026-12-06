import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "By December 2027, Bitcoin's hashrate will pass 2 ZH/s — and the first block mined by a pool run entirely by an AI, with no human on shift, will already be on-chain.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
