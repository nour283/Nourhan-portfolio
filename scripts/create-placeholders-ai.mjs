/**
 * Creates styled placeholder images for the AI project
 * using sharp/canvas alternative via pure SVG-to-PNG conversion.
 * 
 * Run: node scripts/create-placeholders-ai.mjs
 */
import { writeFileSync, mkdirSync } from 'fs'
import { join } from 'path'

const dir = join(process.cwd(), 'public', 'projects', 'ai')
mkdirSync(dir, { recursive: true })

// Screen definitions for AI Educational Platform
const screens = [
  { n: '01', label: 'Onboarding 1', bg: '#E8F4FD', accent: '#5B8DEF', emoji: '📚' },
  { n: '02', label: 'Onboarding 2', bg: '#EAF7F0', accent: '#4CAF50', emoji: '⚡' },
  { n: '03', label: 'Onboarding 3', bg: '#FFF3E0', accent: '#FF9800', emoji: '📋' },
  { n: '04', label: 'Sign Up', bg: '#E3F2FD', accent: '#2196F3', emoji: '✍️' },
  { n: '05', label: 'Log In', bg: '#E8EAF6', accent: '#3F51B5', emoji: '🔑' },
  { n: '06', label: 'Verify Phone', bg: '#F3E5F5', accent: '#9C27B0', emoji: '📱' },
  { n: '07', label: 'Forget Password', bg: '#FCE4EC', accent: '#E91E63', emoji: '🔒' },
  { n: '08', label: 'New Password', bg: '#E0F2F1', accent: '#009688', emoji: '🔐' },
  { n: '09', label: 'Home Screen', bg: '#F5F5F5', accent: '#2563EB', emoji: '🏠' },
  { n: '10', label: 'Courses', bg: '#EDE7F6', accent: '#673AB7', emoji: '🎓' },
  { n: '11', label: 'Library', bg: '#E8F5E9', accent: '#4CAF50', emoji: '📖' },
  { n: '12', label: 'Course Detail', bg: '#E3F2FD', accent: '#1976D2', emoji: '🎯' },
  { n: '13', label: 'Video Lesson', bg: '#FAFAFA', accent: '#F44336', emoji: '🎬' },
  { n: '14', label: 'Quiz', bg: '#E8EAF6', accent: '#3F51B5', emoji: '✅' },
  { n: '15', label: 'Partners', bg: '#FFFFFF', accent: '#FF6F00', emoji: '🤝' },
  { n: '16', label: 'AI Assistant', bg: '#EDE7F6', accent: '#7C3AED', emoji: '🤖' },
  { n: '17', label: 'Contact Us', bg: '#E3F2FD', accent: '#1565C0', emoji: '✉️' },
  { n: '18', label: 'Edit Profile', bg: '#FFF8E1', accent: '#FFA000', emoji: '👤' },
]

for (const s of screens) {
  // Create a simple SVG that looks like a mobile screen
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="430" height="932" viewBox="0 0 430 932">
  <rect width="430" height="932" fill="${s.bg}"/>
  <!-- Status bar -->
  <rect width="430" height="44" fill="${s.accent}20"/>
  <text x="20" y="30" font-family="Arial" font-size="14" fill="${s.accent}">9:41</text>
  <!-- Screen content placeholder -->
  <circle cx="215" cy="340" r="80" fill="${s.accent}20" stroke="${s.accent}" stroke-width="2"/>
  <text x="215" y="350" font-family="Arial" font-size="50" text-anchor="middle" dominant-baseline="middle">${s.emoji}</text>
  <text x="215" y="460" font-family="Arial" font-size="24" font-weight="bold" text-anchor="middle" fill="${s.accent}">${s.label}</text>
  <text x="215" y="495" font-family="Arial" font-size="14" text-anchor="middle" fill="#666">AI Educational Platform</text>
  <!-- Bottom nav hint -->
  <rect x="0" y="880" width="430" height="52" fill="white" opacity="0.8"/>
  <text x="215" y="910" font-family="Arial" font-size="11" text-anchor="middle" fill="#999">Replace with real screenshot: ${s.n}.png</text>
</svg>`

  // Write SVG file (browsers can display these, and Next.js handles them fine)
  const svgPath = join(dir, `${s.n}.svg`)
  writeFileSync(svgPath, svg)
}

console.log('Created 18 placeholder screens in public/projects/ai/')
console.log('Now replace each .png with the real screenshots from the chat images.')
