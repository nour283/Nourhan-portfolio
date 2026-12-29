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

// ─── Colours ──────────────────────────────────────────────────
// One accent for the whole site; PARK keeps its own brand colour.
const ACCENT = '#3B82F6'
const PARK_COLOR = '#E0527A'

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
    color: ACCENT,
  },
]

// ─── Experience ───────────────────────────────────────────────
export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'park',
    titleEn: 'Flutter Developer',
    titleAr: 'مطورة Flutter',
    companyEn: 'PARK',
    companyAr: 'PARK',
    typeEn: 'On-site · Full-time',
    typeAr: 'حضوري · دوام كامل',
    startDate: 'Aug 2026',
    endDate: 'Present',
    duration: 'Aug 2026 – Present',
    durationAr: 'أغسطس 2026 – الآن',
    descriptionEn: [
      'Flutter developer on the mobile team behind PARK, a ride-hailing service with a rider app and a captain app. Both are live on Google Play, and the rider app is on the App Store.',
      'Rider app: built the send-items delivery flow, mid-trip destination change, stop management, rating with tips, and the account settings and privacy screens.',
      'Captain app: built much of the registration flow, including document upload, review outcomes, and on-device checks that an ID photo is really an ID.',
      'Added automatic trip audio recording to the safety center, and moved the notifications inbox to a package shared by both apps.',
      'Both apps support Arabic and English, light and dark themes, and real-time trip updates over Socket.IO.',
    ],
    descriptionAr: [
      'مطورة Flutter ضمن فريق الموبايل لتطبيق PARK، خدمة توصيل لها تطبيق للراكب وتطبيق للكابتن. التطبيقان متاحان على Google Play، وتطبيق الراكب متاح على App Store.',
      'تطبيق الراكب: بنيت خدمة إرسال الأغراض، وتغيير الوجهة أثناء الرحلة، وإدارة نقاط التوقف، والتقييم مع الإكرامية، وشاشات إعدادات الحساب والخصوصية.',
      'تطبيق الكابتن: بنيت جزءاً كبيراً من خطوات التسجيل، منها رفع المستندات ونتائج المراجعة والتحقق على الجهاز من أن صورة البطاقة بطاقة فعلاً.',
      'أضفت التسجيل الصوتي التلقائي للرحلة في مركز الأمان، ونقلت صندوق الإشعارات إلى حزمة مشتركة بين التطبيقين.',
      'التطبيقان يدعمان العربية والإنجليزية، والوضعين الفاتح والداكن، وتحديثات الرحلة اللحظية عبر Socket.IO.',
    ],
    technologies: ['Flutter', 'Dart', 'Bloc/Cubit', 'Clean Architecture', 'Socket.IO', 'Google Maps', 'Firebase Messaging', 'Dio'],
    color: PARK_COLOR,
  },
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
    color: ACCENT,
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
    color: ACCENT,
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
    color: ACCENT,
  },
]

// ─── Skills ───────────────────────────────────────────────────
export const SKILLS: Skill[] = [
  { name: 'Flutter', icon: 'SiFlutter', color: ACCENT, category: 'Mobile' },
  { name: 'Dart', icon: 'SiDart', color: ACCENT, category: 'Language' },
  { name: 'Bloc', icon: 'SiFlutter', color: ACCENT, category: 'State Mgmt' },
  { name: 'Firebase', icon: 'SiFirebase', color: ACCENT, category: 'Backend' },
  { name: 'REST APIs', icon: 'TbApi', color: ACCENT, category: 'Integration' },
  { name: 'Git', icon: 'SiGit', color: ACCENT, category: 'DevOps' },
  { name: 'GitHub', icon: 'SiGithub', color: ACCENT, category: 'DevOps' },
  { name: 'Figma', icon: 'SiFigma', color: ACCENT, category: 'Design' },
  { name: 'Postman', icon: 'SiPostman', color: ACCENT, category: 'Tools' },
  { name: 'Clean Arch', icon: 'TbStack2', color: ACCENT, category: 'Architecture' },
  { name: 'Responsive UI', icon: 'TbDevicesMobile', color: ACCENT, category: 'Design' },
  { name: 'Cubit', icon: 'SiFlutter', color: ACCENT, category: 'State Mgmt' },
  { name: 'Provider', icon: 'SiFlutter', color: ACCENT, category: 'State Mgmt' },
  { name: 'Socket.IO', icon: 'Radio', color: ACCENT, category: 'Real-time' },
  { name: 'Google Maps', icon: 'MapPin', color: ACCENT, category: 'Integration' },
  { name: 'Push (FCM)', icon: 'Bell', color: ACCENT, category: 'Integration' },
  { name: 'Stripe', icon: 'CreditCard', color: ACCENT, category: 'Payments' },
  { name: 'Hive', icon: 'Database', color: ACCENT, category: 'Storage' },
  { name: 'Unit Testing', icon: 'FlaskConical', color: ACCENT, category: 'Quality' },
]

// ─── Projects ─────────────────────────────────────────────────
export const PROJECTS: Project[] = [
  {
    id: 'park',
    slug: 'park-ride-hailing',
    titleEn: 'PARK: Ride-Hailing Apps',
    titleAr: 'PARK: تطبيقات التوصيل',
    descriptionEn:
      'Rider and captain apps for the PARK ride-hailing service, built with Flutter by a small mobile team. The rider app covers ride booking, scheduled and intercity rides, airport trips, item delivery, family groups, a wallet, offers, trip chat, and a safety center. The captain app covers registration with document checks, trip handling with turn-by-turn navigation, reservations, and support. The source code is private.',
    descriptionAr:
      'تطبيقا الراكب والكابتن لخدمة التوصيل PARK، مبنيان بـ Flutter ضمن فريق موبايل صغير. تطبيق الراكب يشمل حجز الرحلات، والرحلات المجدولة وبين المدن، ورحلات المطار، وإرسال الأغراض، والمجموعات العائلية، والمحفظة، والعروض، ومحادثة الرحلة، ومركز الأمان. تطبيق الكابتن يشمل التسجيل مع فحص المستندات، وإدارة الرحلات مع الملاحة، والحجوزات، والدعم. الكود المصدري خاص.',
    category: 'Ride-Hailing',
    categoryAr: 'خدمات التوصيل',
    role: 'Flutter Developer',
    roleAr: 'مطورة Flutter',
    summaryEn:
      'A ride-hailing service with two Flutter apps, one for riders and one for captains. I work on both as a Flutter developer on the mobile team.',
    summaryAr:
      'خدمة توصيل بتطبيقين مبنيين بـ Flutter، واحد للراكب وواحد للكابتن. أعمل على الاثنين كمطورة Flutter ضمن فريق الموبايل.',
    highlightsEn: [
      'Rider app: send-items delivery, mid-trip destination change, rating with tips',
      'Captain app: registration flow with on-device ID photo checks',
      'Real-time trips over Socket.IO, Arabic and English, light and dark themes',
    ],
    highlightsAr: [
      'تطبيق الراكب: إرسال الأغراض، تغيير الوجهة أثناء الرحلة، التقييم مع الإكرامية',
      'تطبيق الكابتن: خطوات التسجيل مع التحقق من صورة البطاقة على الجهاز',
      'رحلات لحظية عبر Socket.IO، عربي وإنجليزي، وضع فاتح وداكن',
    ],
    badgeEn: 'Live on stores',
    badgeAr: 'متاح على المتاجر',
    technologies: ['Flutter', 'Bloc/Cubit', 'Clean Architecture', 'Socket.IO', 'Google Maps', 'Firebase Messaging', 'Dio'],
    stores: [
      {
        store: 'play',
        labelEn: 'Rider on Google Play',
        labelAr: 'الراكب على Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.park.user',
      },
      {
        store: 'appstore',
        labelEn: 'Rider on the App Store',
        labelAr: 'الراكب على App Store',
        href: 'https://apps.apple.com/eg/app/park-rider/id6835107174',
      },
      {
        store: 'play',
        labelEn: 'Captain on Google Play',
        labelAr: 'الكابتن على Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.park.captain',
      },
    ],
    imageFolder: 'park',
    imageCount: 0, // add public/projects/park/01.png … and set the count to show screenshots
    mockupType: 'phone',
    color: PARK_COLOR,
  },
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
    color: ACCENT,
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
    color: ACCENT,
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
    color: ACCENT,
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
    color: ACCENT,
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
    color: ACCENT,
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
    color: ACCENT,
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
    color: ACCENT,
    features: ['Agile Workflow', 'Timeline Planning', 'Quality Assurance', 'On-time Delivery'],
    featuresAr: ['منهجية Agile', 'تخطيط الجدول الزمني', 'ضمان الجودة', 'التسليم في الوقت المحدد'],
  },
]

// ─── Testimonials ─────────────────────────────────────────────
// Leave empty to auto-hide the section
export const TESTIMONIALS: Testimonial[] = []
