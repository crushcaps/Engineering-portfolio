import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const dist = new URL("../dist", import.meta.url).pathname;
const htmlFiles = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name.endsWith(".html")) htmlFiles.push(path);
  }
}

walk(dist);
const unexpected = htmlFiles.filter((file) => file.includes("/assets/"));
if (unexpected.length) {
  console.error("Unexpected HTML emitted into assets:");
  for (const file of unexpected) console.error(" -", file);
  process.exit(1);
}

const missing = [];
const refs = new Set();

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const url = match[1];
    if (!url.startsWith("/") || url.startsWith("//")) continue;
    refs.add(url.split("#")[0]);
  }
}

for (const url of refs) {
  if (url === "/" || url.startsWith("/#")) continue;
  const clean = url.split("?")[0];
  let target = join(dist, clean);
  if (clean.endsWith("/")) target = join(target, "index.html");
  if (!existsSync(target)) missing.push(url);
}

if (htmlFiles.length < 10) {
  missing.push(`expected 10 html pages, found ${htmlFiles.length}`);
}

if (missing.length) {
  console.error("Broken local references:");
  for (const item of missing) console.error(" -", item);
  process.exit(1);
}

console.log(`Checked ${htmlFiles.length} pages and ${refs.size} local references.`);
