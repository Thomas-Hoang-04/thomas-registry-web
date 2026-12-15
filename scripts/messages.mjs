import { readFileSync, writeFileSync } from "node:fs";

const COPY = "../docs/UI copy · EN ↔ VI.md";
const ROW = /^\| `([^`]+)` \| (.+) \| (.+) \|$/;
const ESCAPED = /\\([_*])/g;

const en = {};
const vi = {};
let count = 0;
for (const line of readFileSync(COPY, { encoding: "utf8" }).split("\n")) {
  const row = line.match(ROW);
  if (!row) continue;
  const groups = row[1].split(".");
  const key = groups.pop();
  for (const [messages, text] of [
    [en, row[2]],
    [vi, row[3]],
  ]) {
    let group = messages;
    for (const name of groups) {
      group[name] ??= {};
      group = group[name];
    }
    group[key] = text.replace(ESCAPED, "$1");
  }
  count++;
}
writeFileSync("src/messages/en.json", `${JSON.stringify(en, null, 2)}\n`);
writeFileSync("src/messages/vi.json", `${JSON.stringify(vi, null, 2)}\n`);
console.log(`${count} keys`);
