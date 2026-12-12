import { readFileSync, writeFileSync, existsSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const { TITLES, GUIDES, UNIVERSES } = new Function(read("titles.js") + "; return { TITLES, GUIDES, UNIVERSES };")();

const ids = new Set([...TITLES, ...GUIDES].map(t => t.id));
const sections = ["Why it matters", "The full story", "End credits", "Characters", "Remember this"];
const problems = [];
const missing = [];
const names = {};
let words = 0;

const placed = UNIVERSES.flatMap(u => u.ids);
for (const t of TITLES) {
  const times = placed.filter(id => id === t.id).length;
  if (times !== 1) problems.push(`${t.id}: in the story order ${times} times`);
}

for (const { id, need } of [...TITLES, ...GUIDES]) {
  const path = `story/${id}.js`;
  if (!existsSync(new URL(path, root))) { missing.push(id); continue; }
  let text;
  try {
    new Function("story", read(path))(t => { text = t; });
  } catch (e) {
    problems.push(`${id}: ${e.message}`);
    continue;
  }
  const count = text.split(/\s+/).length;
  words += count;
  if (need) names[id] = [...text.matchAll(/^@ (.+?) \| /gm)].map(m => m[1]).join(", ");
  if (need) for (const s of sections) if (!text.includes(`# ${s}\n`)) problems.push(`${id}: no "${s}" section`);
  if (need && count < (need <= 2 ? 1200 : 500)) problems.push(`${id}: only ${count} words`);
  if (text.includes("—")) problems.push(`${id}: em dash`);
  for (const [line] of text.matchAll(/^>.*$/gm)) if (!/^> [\w-]{11} \| \S/.test(line)) problems.push(`${id}: bad clip line "${line}"`);
  for (const [, link] of text.matchAll(/\[\[([\w-]+)/g)) if (!ids.has(link)) problems.push(`${id}: link to unknown title "${link}"`);
}

writeFileSync(new URL("names.js", root), `// Written by scripts/check.mjs from the story files. Do not edit.\nconst NAMES = ${JSON.stringify(names, null, 1)};\n`);

console.log(`${ids.size - missing.length} of ${ids.size} pages written, ${words} words`);
if (missing.length) console.log(`Missing: ${missing.join(" ")}`);
if (problems.length) console.log(problems.join("\n"));
process.exitCode = missing.length || problems.length ? 1 : 0;
