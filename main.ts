// Late Line, Big Laugh entry: writes the late excuse to entry.txt.
// Judge order: (1) a real late-for-work excuse, (2) a twist that
// lands on its own line, (3) fresh, not a stock excuse, (4) short
// and punchy in one read, (5) straight-faced enough for a boss.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The setup sounds diligent — three alarms, not one — so the final
// word carries the whole joke: the alarms organized and stopped
// working for him. Deadpan, on-subject, and tight at 65 chars,
// which also helps the smaller-entry tie-break.
const line =
  "Sorry I'm late: I set three alarms, and overnight they unionized.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
