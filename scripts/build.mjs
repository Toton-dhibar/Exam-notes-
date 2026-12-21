import { copyFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = join(root, "dist");
const deployFiles = [
  "index.html",
  "pather-panchali-bollali-balai.html",
  "pather-panchali-am-antir-bhepu.html",
  "pather-panchali-akrur-sambad.html",
  "pather-panchali-question-answer.html",
  "_headers",
];

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });

for (const file of deployFiles) {
  copyFileSync(join(root, file), join(output, file));
}

console.log(`Built ${deployFiles.length - 1} HTML pages in dist/`);
