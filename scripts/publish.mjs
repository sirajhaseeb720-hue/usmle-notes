#!/usr/bin/env node
import { execFileSync } from "node:child_process"

function run(cmd, args) {
  execFileSync(cmd, args, { stdio: "inherit", cwd: process.cwd() })
}

run(process.execPath, ["scripts/sync-vault.mjs"])
run("git", ["add", "content/"])

try {
  execFileSync("git", ["diff", "--cached", "--quiet"], { cwd: process.cwd() })
  console.log("No note changes to publish.")
  process.exit(0)
} catch {
  // Staged changes exist — commit and push
}

run("git", ["commit", "-m", "Update published notes"])
run("git", ["push"])
console.log("Pushed to GitHub — Cloudflare Pages will rebuild your live site automatically.")
