// ============================================================
// All portfolio content data — edit here to update the site
// ============================================================

import type {
  NavItem,
  Project,
  Skill,
  Service,
  ExperienceItem,
  EducationItem,
  Testimonial,
  Stat,
} from '@/types'

// ─── Personal Info ───────────────────────────────────────────
export const PERSONAL = {
  nameEn: 'Nourhan Mohamed',
  nameAr: 'نورهان محمد',
  fullNameEn: 'Nourhan Mohamed Ramadan',
  fullNameAr: 'نورهان محمد رمضان',
  roleEn: 'Flutter Developer',
  roleAr: 'مطورة Flutter',
  taglineEn: 'Crafting beautiful, high-performance mobile experiences with Flutter.',
  taglineAr: 'أبني تجارب موبايل جميلة وعالية الأداء باستخدام Flutter.',
  bioEn:
    'Flutter Developer with 1.5 years of experience building mobile and web applications using Clean Architecture. I focus on writing clean, scalable code with efficient state management (Cubit/Bloc, Provider), RESTful API integration, and responsive UI design.',
  bioAr:
    'مطورة Flutter بخبرة 1.5 سنة في بناء تطبيقات الموبايل والويب باستخدام البنية النظيفة. أركز على كتابة كود نظيف وقابل للتوسع مع إدارة حالة فعّالة (Cubit/Bloc, Provider) وتكامل RESTful API وتصميم واجهات متجاوبة.',
  locationEn: 'Egypt',
  locationAr: 'مصر',
  experience: '1.5+',
  projectsCount: '10+',
  phone: '+20 101 351 1826',
  email: 'nourhan.software@gmail.com',
  github: 'https://github.com/nour283',
  linkedin: 'https://www.linkedin.com/in/nourhan-mohamed-baa440254/',
  whatsapp: 'https://wa.me/201013511826',
  cvUrl: '/cv/nourhan-cv.pdf',
  facebook: 'https://www.facebook.com/share/1D6GC47iZK/',
}

// ─── Navigation ───────────────────────────────────────────────
export const NAV_ITEMS: NavItem[] = [
  { id: 'home', labelEn: 'Home', labelAr: 'الرئيسية', href: '#home' },
  { id: 'about', labelEn: 'About', labelAr: 'عني', href: '#about' },
  { id: 'education', labelEn: 'Education', labelAr: 'التعليم', href: '#education' },
  { id: 'experience', labelEn: 'Experience', labelAr: 'الخبرة', href: '#experience' },
  { id: 'skills', labelEn: 'Skills', labelAr: 'المهارات', href: '#skills' },
  { id: 'projects', labelEn: 'Projects', labelAr: 'المشاريع', href: '#projects' },
  { id: 'services', labelEn: 'Services', labelAr: 'الخدمات', href: '#services' },
  { id: 'contact', labelEn: 'Contact', labelAr: 'تواصل', href: '#contact' },
]

// ─── Stats ────────────────────────────────────────────────────
export const STATS: Stat[] = [
  { value: '1.5', suffix: '+', labelEn: 'Years Experience', labelAr: 'سنوات خبرة' },
  { value: '10', suffix: '+', labelEn: 'Projects Completed', labelAr: 'مشروع مكتمل' },
  { value: '5', suffix: '+', labelEn: 'Technologies', labelAr: 'تقنيات' },
  { value: '1', suffix: '🏆', labelEn: 'Innovation Award', labelAr: 'جائزة ابتكار' },
]

// ─── Education ────────────────────────────────────────────────
export const EDUCATION: EducationItem[] = [
  {
    id: 'sci',
    degreeEn: "Bachelor's Degree",
    degreeAr: 'بكالوريوس',
    institutionEn: 'Suez Canal University',
    institutionAr: 'جامعة قناة السويس',
    facultyEn: 'Faculty of Computers and Information',
    facultyAr: 'كلية الحاسبات والمعلومات',
    startYear: '2021',
    endYear: '2025',
    gradeEn: 'Very Good',
    gradeAr: 'جيد جداً',
    descriptionEn:
      'Studied computer science fundamentals, software engineering, data structures, algorithms, and databases. Graduated with Very Good distinction.',
    descriptionAr:
      'درست أساسيات علوم الحاسب وهندسة البرمجيات وهياكل البيانات والخوارزميات وقواعد البيانات. تخرجت بتقدير جيد جداً.',
    color: '#3B82F6',
  },
]

// ─── Experience ───────────────────────────────────────────────
export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'freelance',
    titleEn: 'Flutter Developer',
    titleAr: 'مطورة Flutter',
    companyEn: 'Freelance',
    companyAr: 'عمل حر',
    typeEn: 'Remote · Freelance',
    typeAr: 'عن بُعد · مستقلة',
    startDate: '2023',
    endDate: 'Present',
    duration: '1.5+ Years',
    durationAr: '+1.5 سنة',
    descriptionEn: [
      'Built cross-platform Flutter applications for clients across multiple industries.',
      'Implemented Clean Architecture with Bloc/Cubit state management.',
      'Integrated Firebase services including Auth, Firestore, and Storage.',
      'Delivered pixel-perfect UI designs with custom animations.',
      'Worked with REST APIs and third-party integrations.',
    ],
    descriptionAr: [
      'بناء تطبيقات Flutter متعددة المنصات لعملاء في مجالات متنوعة.',
      'تطبيق البنية النظيفة مع إدارة الحالة باستخدام Bloc/Cubit.',
      'تكامل خدمات Firebase بما في ذلك Auth وFirestore وStorage.',
      'تسليم تصاميم UI دقيقة مع رسوم متحركة مخصصة.',
      'العمل مع REST APIs والتكاملات مع أطراف ثالثة.',
    ],
    technologies: ['Flutter', 'Dart', 'Firebase', 'Bloc', 'REST APIs'],
    color: '#3B82F6',
  },
  {
    id: 'intern',
    titleEn: 'Flutter Developer Intern',
    titleAr: 'متدربة مطور Flutter',
    companyEn: 'Elevate Marketing Solutions',
    companyAr: 'Elevate Marketing Solutions',
    typeEn: 'On-site · Internship',
    typeAr: 'حضوري · تدريب',
    startDate: '2023',
    endDate: '2023',
    duration: '2 Months',
    durationAr: 'شهرين',
    descriptionEn: [
      'Developed Flutter mobile applications under senior developer mentorship.',
      'Learned agile development methodologies and team collaboration.',
      'Contributed to UI component library and feature development.',
    ],
    descriptionAr: [
      'طوّرت تطبيقات Flutter تحت إشراف مطور أول.',
      'تعلمت منهجيات التطوير الرشيق والتعاون الجماعي.',
      'ساهمت في مكتبة مكونات UI وتطوير الميزات.',
    ],
    technologies: ['Flutter', 'Dart', 'Git'],
    color: '#8B5CF6',
  },
  {
    id: 'hr',
    titleEn: 'HR Specialist',
    titleAr: 'أخصائي موارد بشرية',
    companyEn: 'Redaa Hendam',
    companyAr: 'رضا هندام',
    typeEn: 'On-site · Full-time',
    typeAr: 'حضوري · دوام كامل',
    startDate: '2022',
    endDate: '2023',
    duration: '5 Months',
    durationAr: '5 أشهر',
    descriptionEn: [
      'Managed recruitment processes and employee relations.',
      'Coordinated onboarding and training programs.',
      'Developed strong communication and organizational skills.',
    ],
    descriptionAr: [
      'إدارة عمليات التوظيف وعلاقات الموظفين.',
      'تنسيق برامج الإعداد والتدريب.',
      'تطوير مهارات التواصل والتنظيم.',
    ],
    color: '#06B6D4',
  },
]

// ─── Skills ───────────────────────────────────────────────────
export const SKILLS: Skill[] = [
  { name: 'Flutter', icon: 'SiFlutter', color: '#54C5F8', category: 'Mobile' },
  { name: 'Dart', icon: 'SiDart', color: '#00B4AB', category: 'Language' },
  { name: 'Bloc', icon: 'SiFlutter', color: '#3B82F6', category: 'State Mgmt' },
  { name: 'Firebase', icon: 'SiFirebase', color: '#FFCA28', category: 'Backend' },
  { name: 'REST APIs', icon: 'TbApi', color: '#10B981', category: 'Integration' },
  { name: 'Git', icon: 'SiGit', color: '#F05032', category: 'DevOps' },
  { name: 'GitHub', icon: 'SiGithub', color: '#ffffff', category: 'DevOps' },
  { name: 'Figma', icon: 'SiFigma', color: '#F24E1E', category: 'Design' },
  { name: 'Postman', icon: 'SiPostman', color: '#FF6C37', category: 'Tools' },
  { name: 'Clean Arch', icon: 'TbStack2', color: '#8B5CF6', category: 'Architecture' },
  { name: 'Responsive UI', icon: 'TbDevicesMobile', color: '#06B6D4', category: 'Design' },
  { name: 'Cubit', icon: 'SiFlutter', color: '#A78BFA', category: 'State Mgmt' },
]

// ─── Projects ─────────────────────────────────────────────────
export const PROJECTS: Project[] = [
  {
    id: 'ai',
    slug: 'ai-educational-platform',
    titleEn: 'AI Educational Platform',
    titleAr: 'منصة تعليمية بالذكاء الاصطناعي',
    descriptionEn:
      'An AI-powered educational platform that won First Place at the Innovation Award. Features intelligent learning paths, real-time progress tracking, and personalized content delivery through advanced AI algorithms.',
    descriptionAr:
      'منصة تعليمية مدعومة بالذكاء الاصطناعي فازت بالمركز الأول في جائزة الابتكار. تتميز بمسارات تعلم ذكية وتتبع التقدم في الوقت الفعلي وتقديم محتوى مخصص.',
    category: 'Education Technology',
    categoryAr: 'تكنولوجيا التعليم',
    role: 'Flutter Developer',
    roleAr: 'مطورة Flutter',
    achievement: '🏆 First Place Innovation Award',
    achievementAr: '🏆 المركز الأول جائزة الابتكار',
    technologies: ['Flutter', 'Bloc', 'Firebase', 'REST APIs', 'Clean Architecture'],
    github: 'https://github.com/nour283/fci-online',
    imageFolder: 'ai',
    imageCount: 18,
    mockupType: 'phone',
    color: '#3B82F6',
  },
  {
    id: 'restaurant',
    slug: 'restaurant-reservation-system',
    titleEn: 'Restaurant Reservation System',
    titleAr: 'نظام حجز المطاعم',
    descriptionEn:
      'A complete restaurant management ecosystem with a customer-facing app and a kitchen management app (CDS). Real-time order management, table reservations, and seamless communication between front and back of house.',
    descriptionAr:
      'نظام متكامل لإدارة المطاعم يشمل تطبيق العميل وتطبيق إدارة المطبخ. إدارة الطلبات في الوقت الفعلي وحجوزات الطاولات والتواصل السلس.',
    category: 'Restaurant Tech',
    categoryAr: 'تقنية المطاعم',
    role: 'Flutter Developer',
    roleAr: 'مطورة Flutter',
    technologies: ['Flutter', 'Bloc', 'Firebase'],
    github: 'https://github.com/nour283/CDS',
    imageFolder: 'restaurant',
    imageCount: 8,
    mockupType: 'tablet',
    color: '#F59E0B',
  },
  {
    id: 'community',
    slug: 'beauty-health-community',
    titleEn: 'Beauty & Health Community',
    titleAr: 'مجتمع الجمال والصحة',
    descriptionEn:
      'A comprehensive beauty and health platform combining marketplace, membership management, appointment bookings, news feed, and an admin dashboard — all in one elegant Flutter application.',
    descriptionAr:
      'منصة شاملة للجمال والصحة تجمع سوقاً إلكترونياً وإدارة عضوية وحجز مواعيد وخلاصة أخبار ولوحة إدارة في تطبيق Flutter أنيق.',
    category: 'Health & Wellness',
    categoryAr: 'الصحة والعافية',
    role: 'Flutter Developer',
    roleAr: 'مطورة Flutter',
    technologies: ['Flutter', 'Bloc', 'Firebase'],
    github: 'https://github.com/nour283/committee_beauty_health',
    imageFolder: 'community',
    imageCount: 9,
    mockupType: 'phone',
    color: '#EC4899',
  },
  {
    id: 'ecommerce',
    slug: 'ecommerce-app',
    titleEn: 'E-Commerce App',
    titleAr: 'تطبيق التجارة الإلكترونية',
    descriptionEn:
      'A full-featured e-commerce application with authentication, product catalog, shopping cart, secure checkout, and order management. Built with Flutter for a smooth shopping experience.',
    descriptionAr:
      'تطبيق تجارة إلكترونية متكامل مع المصادقة وكتالوج المنتجات وسلة التسوق والدفع الآمن وإدارة الطلبات.',
    category: 'E-Commerce',
    categoryAr: 'التجارة الإلكترونية',
    role: 'Flutter Developer',
    roleAr: 'مطورة Flutter',
    technologies: ['Flutter', 'Firebase', 'REST APIs'],
    github: 'https://github.com/nour283/news',
    imageFolder: 'ecommerce',
    imageCount: 17,
    mockupType: 'phone',
    color: '#10B981',
  },
]

// ─── Services ─────────────────────────────────────────────────
export const SERVICES: Service[] = [
  {
    id: 'mobile',
    titleEn: 'Flutter App Development',
    titleAr: 'تطوير تطبيقات Flutter',
    descriptionEn: 'Cross-platform iOS & Android apps with native performance, clean architecture, and pixel-perfect UI.',
    descriptionAr: 'تطبيقات iOS وAndroid متعددة المنصات بأداء أصلي وبنية نظيفة وواجهة مستخدم دقيقة.',
    icon: 'smartphone',
    color: '#3B82F6',
    features: ['iOS & Android', 'Clean Architecture', 'Bloc/Cubit', 'Custom Animations'],
    featuresAr: ['iOS و Android', 'بنية نظيفة', 'Bloc/Cubit', 'رسوم متحركة مخصصة'],
  },
  {
    id: 'web',
    titleEn: 'Flutter Web',
    titleAr: 'Flutter للويب',
    descriptionEn: 'Responsive Flutter web apps that run beautifully across all browsers and devices with PWA support.',
    descriptionAr: 'تطبيقات Flutter للويب متجاوبة تعمل بشكل رائع على جميع المتصفحات والأجهزة مع دعم PWA.',
    icon: 'globe',
    color: '#8B5CF6',
    features: ['Responsive Design', 'PWA Support', 'Fast Loading', 'Cross-browser'],
    featuresAr: ['تصميم متجاوب', 'دعم PWA', 'تحميل سريع', 'جميع المتصفحات'],
  },
  {
    id: 'management',
    titleEn: 'Project Management',
    titleAr: 'إدارة المشاريع',
    descriptionEn: 'End-to-end project management from planning and design to delivery, ensuring quality and deadlines.',
    descriptionAr: 'إدارة المشاريع من التخطيط والتصميم حتى التسليم، مع ضمان الجودة والمواعيد النهائية.',
    icon: 'layers',
    color: '#F59E0B',
    features: ['Agile Workflow', 'Timeline Planning', 'Quality Assurance', 'On-time Delivery'],
    featuresAr: ['منهجية Agile', 'تخطيط الجدول الزمني', 'ضمان الجودة', 'التسليم في الوقت المحدد'],
  },
]

// ─── Testimonials ─────────────────────────────────────────────
// Leave empty to auto-hide the section
export const TESTIMONIALS: Testimonial[] = []
