import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "The Unmade King";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");
