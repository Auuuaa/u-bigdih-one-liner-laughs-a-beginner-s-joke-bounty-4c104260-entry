// One-Liner Laughs: a single friendly joke, written to the output file.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line =
  "Every bedroom has a chair that isn't for sitting — it's a halfway house for clothes too clean to wash and too dirty to fold.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
const targets = outDir
  ? [join(outDir, "entry.txt")]
  : ["/output/entry.txt", join(process.cwd(), "entry.txt")];

let written = false;
for (const target of targets) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
    written = true;
    break;
  } catch {
    // Try the next fallback location.
  }
}

if (!written) {
  console.log(line);
}
