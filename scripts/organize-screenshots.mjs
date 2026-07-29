/**
 * organize-screenshots.mjs
 * 
 * HOW TO USE:
 * 1. Save the chat images anywhere on your desktop (e.g., Desktop\ai-screens\)
 * 2. Edit SOURCE_DIR below to point to where you saved them
 * 3. Run: node scripts/organize-screenshots.mjs
 * 
 * The script will copy & rename them to public/projects/ai/01.png ... 18.png
 */

import { copyFileSync, readdirSync, mkdirSync, existsSync } from 'fs'
import { join, extname } from 'path'

// ⬇️ Change this to wherever you saved the images
const SOURCE_DIR = join(process.env.USERPROFILE || process.env.HOME || '', 'Desktop', 'ai-screens')

const DEST_DIR = join(process.cwd(), 'public', 'projects', 'ai')

mkdirSync(DEST_DIR, { recursive: true })

if (!existsSync(SOURCE_DIR)) {
  console.log(`\n❌ Source directory not found: ${SOURCE_DIR}`)
  console.log('\n📋 Quick manual method:')
  console.log('   1. Right-click each chat image → Save As')
  console.log('   2. Save to: d:\\projects\\nourhan-portfolio\\public\\projects\\ai\\')
  console.log('   3. Name them: 01.png, 02.png, 03.png ... 18.png')
  console.log('\n📸 Recommended screenshot order:')
  const order = [
    '01 - Onboarding 1 (Numerous free trial courses)',
    '02 - Onboarding 2 (Quick and easy learning)',
    '03 - Onboarding 3 (Create your own study plan)',
    '04 - Sign Up screen',
    '05 - Log In screen',
    '06 - Verify Phone screen',
    '07 - Forget Password screen',
    '08 - New Password screen',
    '09 - Home Screen (Explore your Passion)',
    '10 - All Courses catalog (full scroll view)',
    '11 - Books / Library (Arabic books)',
    '12 - Course Detail (Adobe XD)',
    '13 - Video Lesson screen',
    '14 - Quiz screen (UI UX Design)',
    '15 - Partners screen',
    '16 - AI Assistant (Gemini interface)',
    '17 - Contact Us form (Get in touch)',
    '18 - Edit Profile screen',
  ]
  order.forEach(l => console.log('   ' + l))
  process.exit(0)
}

// Auto-sort by filename and copy
const files = readdirSync(SOURCE_DIR)
  .filter(f => ['.png', '.jpg', '.jpeg', '.webp'].includes(extname(f).toLowerCase()))
  .sort()

console.log(`\nFound ${files.length} images in ${SOURCE_DIR}`)

files.forEach((file, i) => {
  const num = String(i + 1).padStart(2, '0')
  const dest = join(DEST_DIR, `${num}.png`)
  copyFileSync(join(SOURCE_DIR, file), dest)
  console.log(`✅ ${file} → ${num}.png`)
})

console.log(`\n✨ Done! ${files.length} images ready in public/projects/ai/`)
