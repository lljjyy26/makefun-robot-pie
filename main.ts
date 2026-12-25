export const excuse =
  "Sorry I'm late — the robot ate the mince pie, framed the toaster, and made me stay for its dramatic confession.";

if (excuse.length > 160) {
  throw new Error(`Excuse is ${excuse.length} characters; limit is 160.`);
}

if (import.meta.main) {
  console.log(excuse);
}

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
