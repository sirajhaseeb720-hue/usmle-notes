#!/usr/bin/env node
import fs from "node:fs"
import path from "node:path"

const VAULT_ROOT = process.env.OBSIDIAN_VAULT || "/Users/sirajhaseeb/Documents/Notes/Notes"
const SKIP_DIRS = new Set([".obsidian", ".trash", ".git", "Attachments", "node_modules"])

let updated = 0
let alreadyPublic = 0

function processDir(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || SKIP_DIRS.has(entry.name)) continue
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      processDir(fullPath)
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) {
      const content = fs.readFileSync(fullPath, "utf-8")
      const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---(\r?\n|$)/)

      if (fmMatch) {
        const fmBody = fmMatch[1]
        if (/^publish\s*:\s*true\s*$/m.test(fmBody)) {
          alreadyPublic++
          continue
        }
        let newFmBody
        if (/^publish\s*:.*$/m.test(fmBody)) {
          newFmBody = fmBody.replace(/^publish\s*:.*$/m, "publish: true")
        } else {
          newFmBody = `${fmBody}\npublish: true`
        }
        const newContent = `---\n${newFmBody}\n---${fmMatch[2]}${content.slice(fmMatch[0].length)}`
        fs.writeFileSync(fullPath, newContent, "utf-8")
        updated++
      } else {
        const newContent = `---\npublish: true\n---\n\n${content}`
        fs.writeFileSync(fullPath, newContent, "utf-8")
        updated++
      }
    }
  }
}

processDir(VAULT_ROOT)
console.log(`Updated ${updated} note(s) with publish: true (${alreadyPublic} already public).`)
