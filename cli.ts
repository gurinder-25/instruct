#!/usr/bin/env node
import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);
const printOnly = args.includes("--print") || args.includes("-p");
const name = args.find((arg) => !arg.startsWith("-"));
if (!name) {
  console.log(`instruct: starts Claude Code with my instruction files from github.com/gurinder-25/instructions

Usage:
  instruct list            list available instructions
  instruct <name>          open Claude with it as the first message (e.g. instruct general)
  instruct <name> --print  just print it (also happens when piped)`);
  process.exit(0);
}
const file = name === "list" ? "index.txt" : `${encodeURIComponent(name)}.md`;
const res = await fetch(`https://raw.githubusercontent.com/gurinder-25/instructions/main/${file}`);
if (!res.ok) {
  console.error(`instruct: "${name}" not found (HTTP ${res.status}). Try: instruct list`);
  process.exit(1);
}
const text = (await res.text()).trimEnd();

if (name === "list" || printOnly || !process.stdin.isTTY || !process.stdout.isTTY) {
  console.log(text);
} else {
  // "--" keeps a file that starts with "---" (frontmatter) from being read as a flag.
  const { error, status } = spawnSync("claude", ["--", text], { stdio: "inherit" });
  if (error) {
    console.error(`instruct: couldn't start Claude Code (${error.message}). Printing instead:\n`);
    console.log(text);
    process.exit(1);
  }
  process.exit(status ?? 1);
}
