import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Validate the post reference before handing it to the grader.
const post = JSON.parse(readFileSync(join(here, "POST.json"), "utf8"));
if (typeof post.url !== "string" || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post.url)) {
  throw new Error("POST.json must hold an X post url");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "POST.json"), join(outDir, "POST.json"));
const id = post.url.split("/status/")[1];
console.log(`entered post ${id}: ${post.url}`);
