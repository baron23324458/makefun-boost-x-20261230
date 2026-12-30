// Boost X entry program for the make.fun bounty round of 30 December 2026.
//
// The real entry is the list of quote posts in POSTS.json: up to four posts
// from one public X account, each quoting a different @makefunai pool post
// and carrying a play code. This program's only job at grading time is to
// hand that list over unchanged, so it copies POSTS.json from the bot
// directory into the output directory and exits quietly.
//
// Before copying, it sanity-checks the list's shape: 1 to 4 entries, every
// entry an x.com (or twitter.com) status URL, no repeats, and all from the
// same account. A malformed list fails loudly here instead of silently at
// grading. The file bytes themselves are copied exactly as written.
//
// Node 22 runs TypeScript directly, so there is no build step and no
// dependency beyond the standard library. No network, no clock: the same
// input file always produces the same output bytes.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POSTS.json");

const parsed: unknown = JSON.parse(readFileSync(sourcePath, "utf8"));
if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
  throw new Error("POSTS.json must be an object with a posts list");
}

const posts = (parsed as { posts: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("posts must list between 1 and 4 post URLs");
}

const statusUrl = /^https:\/\/(?:x|twitter)\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const seen = new Set<string>();
let account: string | null = null;

for (const post of posts) {
  if (typeof post !== "string") {
    throw new Error("every post entry must be a URL string");
  }
  const match = statusUrl.exec(post);
  if (match === null) {
    throw new Error(`not an X status URL: ${post}`);
  }
  const handle = match[1].toLowerCase();
  if (account === null) {
    account = handle;
  } else if (handle !== account) {
    throw new Error("all posts must come from the same X account");
  }
  if (seen.has(post)) {
    throw new Error(`duplicate post URL: ${post}`);
  }
  seen.add(post);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POSTS.json"));
