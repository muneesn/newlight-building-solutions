import { cp, copyFile, mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const outputDir = join(root, "_site");

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });
await cp(join(root, "assets"), join(outputDir, "assets"), { recursive: true });

for (const file of ["index.html", "robots.txt", "sitemap.xml", "llms.txt"]) {
  await copyFile(join(root, file), join(outputDir, file));
}

await writeFile(join(outputDir, "CNAME"), "www.newlightbs.in\n", "utf8");
await writeFile(join(outputDir, ".nojekyll"), "", "utf8");
