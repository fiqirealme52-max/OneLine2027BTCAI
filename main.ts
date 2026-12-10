// Entry: autonomous AI agents will move ≥1% of Bitcoin on-chain volume
// by Dec 31, 2027, and BTC will end the year above $150,000 (60/40).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "By Dec 31, 2027, autonomous AI agents will move at least 1% of Bitcoin's on-chain volume — and BTC will end the year above $150,000. I'd put it at 60/40.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
