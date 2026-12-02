// Late Line, Big Laugh entry: writes the late excuse to entry.txt.
// The judge compares excuses pairwise: on-subject late excuse first,
// then a sharper twist that lands on its own line, fresh not stock,
// short and punchy, and straight-faced enough to say to a boss.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "Sorry I'm late: I set three alarms, and overnight they unionized.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
