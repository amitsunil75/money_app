/**
 * Recover project files from Cursor agent transcript Write events.
 * Run: node scripts/recover-from-transcript.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const TRANSCRIPT =
  process.env.TRANSCRIPT ||
  "C:\\Users\\sereg\\.cursor\\projects\\d-Projects-how-to-make-money\\agent-transcripts\\830f038f-f9e3-4614-98f3-b676a2603995\\830f038f-f9e3-4614-98f3-b676a2603995.jsonl";

const files = new Map();

function normalizePath(p) {
  return p.replace(/\//g, path.sep);
}

function extractWrites(obj) {
  const content = obj?.message?.content;
  if (!Array.isArray(content)) return;
  for (const block of content) {
    if (block.type === "tool_use" && block.name === "Write" && block.input?.path) {
      const p = block.input.path;
      if (/how to make money/i.test(p) && block.input.contents != null) {
        const rel = p.replace(/^.*how to make money[\\/]/i, "");
        if (rel && !rel.startsWith("..")) {
          files.set(normalizePath(rel), block.input.contents);
        }
      }
    }
  }
}

console.log("Reading transcript:", TRANSCRIPT);
const raw = fs.readFileSync(TRANSCRIPT, "utf8");
for (const line of raw.split("\n")) {
  if (!line.trim()) continue;
  try {
    extractWrites(JSON.parse(line));
  } catch {
    /* skip malformed lines */
  }
}

let count = 0;
for (const [rel, contents] of files) {
  if (rel.includes("index.html") && !rel.includes("web")) continue;
  let targetRel = rel;
  if (rel === "styles.css") targetRel = "src/app/legacy.css";
  if (targetRel.startsWith("web\\") || targetRel.startsWith("web/")) {
    targetRel = targetRel.replace(/^web[\\/]/, "");
  }
  const out = path.join(ROOT, targetRel);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, contents, "utf8");
  console.log("Restored:", rel);
  count++;
}

console.log(`\nDone: ${count} files restored to ${ROOT}`);
