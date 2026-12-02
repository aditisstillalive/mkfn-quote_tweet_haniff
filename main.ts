// Quote-post entry for make.fun: u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc.
// The entry is the X post itself (a quote of x.com/HanifF_28/status/2128073829348266378 carrying
// @HanifF_28, a play code and the picture card/gapeka.png). This program only hands the post's
// address to the grader: it validates POST.json from the repository and copies it to /output/POST.json.
// Locally: MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// x.com or twitter.com (optional www./mobile.), /<handle>/status/<id> or /i/web/status/<id>.
const POST_URL = /^https:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/(?:[A-Za-z0-9_]{1,15}|i\/web)\/status\/\d+(?:[?#].*)?$/;

function readPost(): string {
  const raw = readFileSync(join(BOT_DIR, "POST.json"), "utf8");
  const post = JSON.parse(raw) as { url?: unknown };
  if (typeof post.url !== "string" || !POST_URL.test(post.url)) {
    throw new Error(`POST.json url is not an X post address: ${JSON.stringify(post.url)}`);
  }
  return raw;
}

try {
  const raw = readPost();
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "POST.json"), raw, "utf8");
  console.log(`copied POST.json to ${OUTPUT_DIR}`);
} catch (err) {
  console.error((err as Error).message);
  process.exit(1);
}
