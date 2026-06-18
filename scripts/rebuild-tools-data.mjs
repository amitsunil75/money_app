/**
 * Rebuild js/tools-data.js by replaying Write + StrReplace from transcript.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const TRANSCRIPT =
  "C:\\Users\\sereg\\.cursor\\projects\\d-Projects-how-to-make-money\\agent-transcripts\\830f038f-f9e3-4614-98f3-b676a2603995\\830f038f-f9e3-4614-98f3-b676a2603995.jsonl";

let toolsData = null;

for (const line of fs.readFileSync(TRANSCRIPT, "utf8").split("\n")) {
  if (!line.trim()) continue;
  let obj;
  try {
    obj = JSON.parse(line);
  } catch {
    continue;
  }
  const blocks = obj?.message?.content;
  if (!Array.isArray(blocks)) continue;

  for (const b of blocks) {
    const p = b.input?.path || "";
    if (!/tools-data\.js$/i.test(p)) continue;

    if (b.name === "Write" && b.input.contents) {
      toolsData = b.input.contents;
    }
    if (b.name === "StrReplace" && toolsData && b.input.old_string != null) {
      const { old_string, new_string } = b.input;
      if (toolsData.includes(old_string)) {
        toolsData = toolsData.replace(old_string, new_string);
      }
    }
  }
}

if (!toolsData) {
  console.error("Could not rebuild tools-data.js from transcript");
  process.exit(1);
}

const out = path.join(ROOT, "js", "tools-data.js");
fs.writeFileSync(out, toolsData, "utf8");

const fn = new Function(`${toolsData}\nreturn Object.keys(TOOLS);`);
const keys = fn();
console.log("Rebuilt tools-data.js with categories:", keys.join(", "));
console.log("Count:", keys.length);
