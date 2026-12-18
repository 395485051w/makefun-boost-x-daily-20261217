// Entry program for make.fun bounty boost-x-daily-20261217-2000.
//
// The entry itself is POSTS.json: up to four public X posts from
// @HaroonKasi0nck, each quoting a different @makefunai pool post,
// each carrying make.fun, @makefunai and the play code
// makefun-meteor-lamb-moon, with a like on every quoted original.
// This program validates that list and copies it unchanged to the
// output directory, which is all the bounty asks the program to do.
//
// Run locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// A canonical X status address: a handle, then a numeric status id.
const statusPattern = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/;

function reject(reason: string): never {
  console.error(`POSTS.json rejected: ${reason}`);
  process.exit(1);
}

let raw = "";
try {
  raw = readFileSync(join(sourceDir, "POSTS.json"), "utf8");
} catch (error) {
  reject(`cannot read POSTS.json (${(error as Error).message})`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  reject("POSTS.json is not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  reject("expected an object holding a posts array");
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  reject("posts must hold between 1 and 4 addresses");
}

const seen = new Set<string>();
let author: string | null = null;

for (const entry of posts) {
  if (typeof entry !== "string") {
    reject("every post address must be a string");
  }
  const match = statusPattern.exec(entry);
  if (match === null) {
    reject(`not an x.com status address: ${entry}`);
  }
  const handle = match[1].toLowerCase();
  const statusId = match[2];
  if (author === null) {
    author = handle;
  } else if (handle !== author) {
    reject("all posts must come from the same account");
  }
  if (seen.has(statusId)) {
    reject(`status ${statusId} appears twice`);
  }
  seen.add(statusId);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
console.log(`ok: ${posts.length} posts by @${author} copied to ${outputDir}`);
