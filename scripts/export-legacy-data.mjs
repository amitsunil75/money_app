/**
 * Export legacy js/*.js → src/data/*.json
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const LEGACY = path.join(ROOT, "js");
const OUT = path.join(ROOT, "src/data");

function runLegacyConcat(files, exportNames) {
  let code = "";
  for (const f of files) code += fs.readFileSync(path.join(LEGACY, f), "utf8") + "\n";
  const returns = exportNames.map((n) => `${n}: typeof ${n} !== "undefined" ? ${n} : undefined`).join(", ");
  const fn = new Function(`${code}\nreturn { ${returns} };`);
  const result = fn();
  for (const name of exportNames) {
    if (result[name] === undefined) throw new Error(`Missing ${name}`);
  }
  return result;
}

function writeJson(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf8");
  console.log("Wrote", path.relative(ROOT, file));
}

const { TOOLS } = runLegacyConcat(
  [
    "tools-data.js",
    "tools-data-extended.js",
    "tools-data-health.js",
    "tools-data-local.js",
    "tools-data-local-2.js",
    "tools-data-local-3.js",
  ],
  ["TOOLS"]
);

fs.mkdirSync(path.join(OUT, "tools"), { recursive: true });
for (const [cat, rows] of Object.entries(TOOLS)) {
  writeJson(path.join(OUT, "tools", `${cat}.json`), rows);
}

const { MONEY_FLOW_SECTORS } = runLegacyConcat(
  ["money-flow-data.js", "money-flow-local.js"],
  ["MONEY_FLOW_SECTORS"]
);

const sectorsMeta = {};
for (const [key, val] of Object.entries(MONEY_FLOW_SECTORS)) {
  const { paths, ...rest } = val;
  sectorsMeta[key] = { ...rest, paths: paths || [] };
}

writeJson(path.join(OUT, "sectors.json"), sectorsMeta);

const { MARKETING_FLOWS_RAW } = runLegacyConcat(["marketing-flows.js"], ["MARKETING_FLOWS_RAW"]);
writeJson(path.join(OUT, "marketing-paths.json"), MARKETING_FLOWS_RAW);

let enrichCode = fs.readFileSync(path.join(LEGACY, "money-flow-enrich.js"), "utf8");
enrichCode = enrichCode.replace(/Object\.keys\(MONEY_FLOW_SECTORS\)[\s\S]*$/, "");
const { HIGH_CAPITAL_FLOWS } = new Function(
  `${fs.readFileSync(path.join(LEGACY, "money-flow-data.js"), "utf8")}\n${enrichCode}\nreturn { HIGH_CAPITAL_FLOWS };`
)();
writeJson(path.join(OUT, "high-capital.json"), HIGH_CAPITAL_FLOWS);

console.log("\nDone. Tool categories:", Object.keys(TOOLS).length);
console.log("Sectors:", Object.keys(sectorsMeta).length);
