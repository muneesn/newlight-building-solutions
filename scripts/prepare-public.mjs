import { cp, copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const publicDir = join(root, "public");

await mkdir(publicDir, { recursive: true });
await cp(join(root, "assets"), join(publicDir, "assets"), { recursive: true });

for (const file of ["index.html", "robots.txt", "sitemap.xml", "llms.txt"]) {
  await copyFile(join(root, file), join(publicDir, file));
}
