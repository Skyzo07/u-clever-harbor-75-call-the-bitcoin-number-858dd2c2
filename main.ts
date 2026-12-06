// Call the Bitcoin number — entry for u-clever-harbor-75-call-the-bitcoin-number-858dd2c2
// Writes one Bitcoin price call for 00:00 UTC on 8 December 2026, plus one sentence
// of reasoning, to /output/entry.txt. Node 22, stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "$45,691 at 00:00 UTC on 8 December 2026. Bitcoin completes the 50% retracement of the $50,585-to-$40,797 flush, rising from $44,323 as short covering from the liquidation cascade pushes price through the $44,536 38.2% level into thin weekend liquidity.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
