// ============================================================
// Global TypeScript types for Nourhan Portfolio
// ============================================================

export type Language = 'en' | 'ar'
export type Theme = 'dark' | 'light'
export type Direction = 'ltr' | 'rtl'

// Navigation
export interface NavItem {
  id: string
  labelEn: string
  labelAr: string
  href: string
}

// Project
export interface ProjectImage {
  src: string
  alt: string
}

export interface Project {
  id: string
  slug: string
  titleEn: string
  titleAr: string
  descriptionEn: string
  descriptionAr: string
  category: string
  categoryAr: string
  role: string
  roleAr: string
  achievement?: string
  achievementAr?: string
  technologies: string[]
  github?: string
  demo?: string
  // Store listings for published apps
  stores?: { store: 'play' | 'appstore'; labelEn: string; labelAr: string; href: string }[]
  // Short text and bullet points for the featured showcase
  summaryEn?: string
  summaryAr?: string
  highlightsEn?: string[]
  highlightsAr?: string[]
  // Short badge shown on the card, e.g. "Live on stores"
  badgeEn?: string
  badgeAr?: string
  imageFolder: string
  imageCount: number // 0 = no screenshots yet
  mockupType: 'phone' | 'tablet'
  color: string // accent gradient color
}

// Skill
export interface Skill {
  name: string
  icon: string // react-icons icon name
  color: string
  category: string
}

// Service
export interface Service {
  id: string
  titleEn: string
  titleAr: string
  descriptionEn: string
  descriptionAr: string
  icon: string
  color: string
  features: string[]
  featuresAr: string[]
}

// Experience
export interface ExperienceItem {
  id: string
  titleEn: string
  titleAr: string
  companyEn: string
  companyAr: string
  typeEn: string
  typeAr: string
  startDate: string
  endDate: string
  duration: string
  durationAr: string
  descriptionEn: string[]
  descriptionAr: string[]
  technologies?: string[]
  color: string
}

// Education
export interface EducationItem {
  id: string
  degreeEn: string
  degreeAr: string
  institutionEn: string
  institutionAr: string
  facultyEn: string
  facultyAr: string
  startYear: string
  endYear: string
  gradeEn: string
  gradeAr: string
  descriptionEn: string
  descriptionAr: string
  color: string
}

// Testimonial
export interface Testimonial {
  id: string
  nameEn: string
  nameAr: string
  roleEn: string
  roleAr: string
  company: string
  contentEn: string
  contentAr: string
  avatar?: string
  rating: number
}

// Statistics
export interface Stat {
  value: string
  labelEn: string
  labelAr: string
  suffix?: string
}

// Contact form
export interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
}
