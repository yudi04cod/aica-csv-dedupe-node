// Fastest CSV Dedupe Sprint in Node (make.fun entry).
// Writes the judged main.mjs program to /output/entry.txt and, when
// /input holds .in files, also runs the same dedupe on them directly.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";

const PROGRAM = `import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
mkdirSync("/output", { recursive: true });
for (const f of readdirSync("/input").filter((f) => f.endsWith(".in"))) {
  const lines = readFileSync("/input/" + f, "utf8").split("\\n");
  if (lines.at(-1) === "") lines.pop(); // ignore one trailing empty line
  const seen = new Set(); // one pass, O(1) lookup per row
  const out = lines.length ? [lines[0]] : []; // header once, unchanged
  for (let i = 1; i < lines.length; i++) {
    const row = lines[i]; // rows compared as whole lines
    if (!seen.has(row)) { seen.add(row); out.push(row); } // keep first, in order
  }
  writeFileSync("/output/" + f.slice(0, -3) + ".out",
    out.length ? out.join("\\n") + "\\n" : "");
}
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PROGRAM);

if (existsSync("/input")) {
  for (const f of readdirSync("/input").filter((f) => f.endsWith(".in"))) {
    const lines = readFileSync("/input/" + f, "utf8").split("\n");
    if (lines.at(-1) === "") lines.pop();
    const seen = new Set();
    const out = lines.length ? [lines[0]] : [];
    for (let i = 1; i < lines.length; i++) {
      const row = lines[i];
      if (!seen.has(row)) { seen.add(row); out.push(row); }
    }
    writeFileSync("/output/" + f.slice(0, -3) + ".out",
      out.length ? out.join("\n") + "\n" : "");
  }
}
