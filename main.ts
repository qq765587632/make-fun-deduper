import { readFileSync } from "node:fs";

const buf = readFileSync(process.argv[2]);
const text = buf.toString("utf8");
const lines = text.split("\n");
if (lines.length && lines[lines.length - 1] === "") lines.pop();

const lastIndex = new Map();
lines.forEach((line, i) => lastIndex.set(line, i));

const kept = lines.filter((line, i) => lastIndex.get(line) === i);
process.stdout.write(kept.join("\n") + (kept.length ? "\n" : ""));
