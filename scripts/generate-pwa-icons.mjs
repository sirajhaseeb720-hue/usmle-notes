#!/usr/bin/env node
import fs from "node:fs"
import path from "node:path"
import sharp from "sharp"

const STATIC_DIR = path.resolve(process.cwd(), "quartz/static")
const standardSvg = fs.readFileSync(path.join(STATIC_DIR, "icon.svg"))
const maskableSvg = fs.readFileSync(path.join(STATIC_DIR, "icon-maskable.svg"))

const targets = [
  { svg: standardSvg, out: "icon.png", size: 256 },
  { svg: standardSvg, out: "pwa-192.png", size: 192 },
  { svg: standardSvg, out: "pwa-512.png", size: 512 },
  { svg: maskableSvg, out: "pwa-maskable-192.png", size: 192 },
  { svg: maskableSvg, out: "pwa-maskable-512.png", size: 512 },
  { svg: maskableSvg, out: "apple-touch-icon.png", size: 180 },
]

for (const t of targets) {
  const dest = path.join(STATIC_DIR, t.out)
  await sharp(t.svg, { density: 384 })
    .resize(t.size, t.size)
    .png({ compressionLevel: 9 })
    .toFile(dest)
  const stat = fs.statSync(dest)
  console.log(`Generated ${t.out} (${t.size}x${t.size}, ${(stat.size / 1024).toFixed(1)} KB)`)
}
