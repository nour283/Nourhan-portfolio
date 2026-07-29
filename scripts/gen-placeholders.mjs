/**
 * Generates placeholder project images as minimal PNG files.
 * Run once: node scripts/gen-placeholders.mjs
 * Replace the .png files with real screenshots when ready.
 */
import { writeFileSync, mkdirSync } from 'fs'
import { join } from 'path'

// Minimal valid 1x1 transparent PNG (base64)
const TRANSPARENT_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64'
)

const projects = [
  { folder: 'ai', count: 5 },
  { folder: 'restaurant', count: 4 },
  { folder: 'community', count: 4 },
  { folder: 'ecommerce', count: 4 },
]

const base = join(process.cwd(), 'public', 'projects')

for (const { folder, count } of projects) {
  const dir = join(base, folder)
  mkdirSync(dir, { recursive: true })
  for (let i = 1; i <= count; i++) {
    const file = join(dir, `${String(i).padStart(2, '0')}.png`)
    writeFileSync(file, TRANSPARENT_PNG)
    console.log(`Created ${file}`)
  }
}

console.log('Done! Replace .png files with real screenshots.')
