// Beginner one-liner entry: prefer MAKEFUN_OUTPUT_DIR, then /output,
// then the working directory; stdout is the last-resort channel.
import fs from "node:fs";
import path from "node:path";

type JokeParts = readonly [string, string];

const JOKE: JokeParts = [
  "Every bedroom has a chair that isn't for sitting",
  " — it's a halfway house for clothes too clean to wash and too dirty to fold.",
];

function renderJoke(parts: JokeParts): string {
  return `${parts[0]}${parts[1]}\n`;
}

function candidatePaths(): string[] {
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (configured) {
    return [path.join(configured, "entry.txt")];
  }
  return ["/output/entry.txt", path.resolve("entry.txt")];
}

function persist(text: string, destinations: string[]): boolean {
  const [head, ...rest] = destinations;
  if (head === undefined) return false;
  try {
    fs.mkdirSync(path.dirname(head), { recursive: true });
    fs.writeFileSync(head, text, { encoding: "utf8" });
    return true;
  } catch {
    return persist(text, rest);
  }
}

const payload = renderJoke(JOKE);
if (!persist(payload, candidatePaths())) {
  process.stdout.write(payload);
}
