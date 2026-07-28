import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const distDir = join(root, "dist");

await copyFile(
  join(distDir, "server", "index.mjs"),
  join(distDir, "server", "index.js")
);

await mkdir(join(distDir, ".openai"), { recursive: true });
await copyFile(
  join(root, ".openai", "hosting.json"),
  join(distDir, ".openai", "hosting.json")
);
