import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rm, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {spawnSync} from 'node:child_process';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const audit=spawnSync(process.execPath,['scripts/audit.mjs'],{cwd:project,stdio:'inherit',windowsHide:true});
if(audit.status!==0)process.exit(audit.status||1);
const output = path.join(project, "dist");
if (path.dirname(output) !== project || path.basename(output) !== "dist") throw new Error("رفض مسار بناء غير متوقع.");
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

const files = ["index.html", "styles.css", "favicon.svg", "CURRICULUM.md"];
for (const file of files) await copyFile(path.join(project, file), path.join(output, file));
const publicCoveragePath = path.join("specs", "general-training-coverage.md");
await mkdir(path.join(output, "specs"), { recursive: true });
await copyFile(path.join(project, publicCoveragePath), path.join(output, publicCoveragePath));
async function copyTree(source, target) {
  await mkdir(target, { recursive: true });
  for (const entry of await readdir(source, { withFileTypes: true })) {
    const from = path.join(source, entry.name);
    const to = path.join(target, entry.name);
    if (entry.isDirectory()) await copyTree(from, to);
    else await copyFile(from, to);
  }
}
await copyTree(path.join(project, "src"), path.join(output, "src"));
await writeFile(path.join(output, ".nojekyll"), "");

const manifest = {};
async function collect(directory, prefix = "") {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    const relative = path.posix.join(prefix, entry.name);
    if (entry.isDirectory()) await collect(file, relative);
    else manifest[relative] = createHash("sha256").update(await readFile(file)).digest("hex");
  }
}
await collect(output);
const sourceFingerprint = createHash("sha256").update(JSON.stringify(manifest)).digest("hex");
const {version}=JSON.parse(await readFile(path.join(project,'package.json'),'utf8'));
await writeFile(path.join(output, "release.json"), JSON.stringify({ name: "Midad Arabic Learning", version, commit: process.env.GITHUB_SHA || spawnSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).stdout?.trim() || null, run_id: process.env.GITHUB_RUN_ID || null, sourceFingerprint, files: manifest }, null, 2) + "\n");
process.stdout.write(`بُنيت نسخة مِداد في dist/ (${Object.keys(manifest).length} ملفًا، بصمة ${sourceFingerprint.slice(0, 16)}).\n`);
