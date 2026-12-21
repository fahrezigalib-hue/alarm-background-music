import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Funniest Excuse for Sleeping Through Your Alarm — one-line entry for make.fun.
const line = "I didn't sleep through you; I promoted you to background music and gave myself the day off.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), line, "utf8");
