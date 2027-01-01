const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export interface StatItem {
  value: string;
  label: string;
}

export type MockupType =
  | 'acadexa'
  | 'academicsync'
  | 'expenses'
  | 'medicine'
  | 'alumni'
  | 'events'
  | 'crowd'
  | 'leofest'
  | 'mkportfolio'
  | 'mouneesportfolio';

export interface VideoReel {
  id: string;
  title: string;
  duration: string;
  description: string;
  tag: string;
  metrics: string[];
  scene: MockupType;
  captions: string[];
  videoUrl?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  badge: string;
  isLive: boolean;
  description: string;
  liveUrl?: string;
  repoUrl?: string;
  mockupType: MockupType;
  kind: string;
  device: 'phone' | 'wide';
  stat?: string;
  statUnit?: string;
  techStack: string[];
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  subtitle: string;
  skills: string[];
  icon: 'code' | 'server' | 'brain' | 'database' | 'smartphone' | 'wrench';
}

export interface CertItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
}

export interface JourneyItem {
  id: string;
  year: string;
  phase: string;
  title: string;
  highlightStat?: string;
  unit?: string;
  note: string;
  art: 'campus' | 'conscientia' | 'hackathon' | 'shipped' | 'acadexa';
  summary: string;
  details: string[];
  tilt: number;
  swayDuration: number;
  badgeColor: string;
  linkLabel?: string;
  linkUrl?: string;
  certs?: CertItem[];
  photoLabel: string;
}

export interface TimelineEntry {
  role: string;
  org: string;
  period: string;
  badge: string;
  isCurrent?: boolean;
  detail?: string;
}

export interface SoftSkillCard {
  title: string;
  metric: string;
  description: string;
  icon: 'users' | 'handshake' | 'target';
}

/* ------------------------------------------------------------------ */
/* Certificates — real scans from Mounees's own records               */
/* ------------------------------------------------------------------ */
const CERT_CONSICIENTIA: CertItem = {
  id: 'conscientia-2023',
  title: "Conscientia '23 — C-Cubed (2nd place)",
  issuer: 'Indian Institute of Space Science and Technology, Thiruvananthapuram',
  date: 'December 2023',
  image: asset('certs/conscientia-2023.jpg'),
};

const CERT_SIH: CertItem = {
  id: 'sih-2024',
  title: 'Smart India Hackathon 2024 — Grand Finale',
  issuer: 'Ministry of Education, AICTE & I4C, Government of India',
  date: '11–12 December 2024',
  image: asset('certs/sih-2024.jpg'),
};

const CERT_MENDIX: CertItem = {
  id: 'mendix-rapid-developer',
  title: 'Mendix Rapid Developer Certification',
  issuer: 'Mendix · Certificate No. 95745',
  date: '22 July 2025',
  image: asset('certs/mendix-rapid-developer.jpg'),
};

const CERT_CODSOFT: CertItem = {
  id: 'codsoft-java',
  title: 'Java Programming Virtual Internship',
  issuer: 'CodSoft · 4-week remote internship',
  date: 'Dec 2023',
  image: asset('certs/codsoft-java.jpg'),
};

export const portfolio = {
  // Everything on the site is driven by this object.
  monogram: 'MK',
  fullName: 'MOUNEES KUMAR R',
  firstName: 'Mounees',
  lastName: 'Kumar',
  greeting: "Hello, I'm",
  roleLines: ['Full Stack Developer', 'Mendix & UI/UX Designer'],
  tagline:
    'I turn classrooms, campuses, expenses and health into simple web and mobile apps.',
  location: 'Tamil Nadu, India',
  timezone: 'Asia/Kolkata',
  cityLabel: 'Tiruppur',
  currentlyRole: 'Freelancer',
  statusHeadline: 'Full-Stack & Mendix Developer',
  availability: 'Open to Freelance & Collaborations',
  statusSubline:
    'CS grad building scalable apps with React, Spring Boot, Node.js & Mendix.',
  email: 'mounees072004@gmail.com',
  phoneDisplay: '+91 63811 64194',
  whatsappUrl:
    'https://wa.me/916381164194?text=Hi%20Mounees%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect.',
  resumeUrl: 'Mounesh_Kumar_Resume.pdf',
  quote: 'GREAT SOFTWARE IS BUILT ONE THOUGHTFUL LINE OF CODE AT A TIME.',

  // Real photos: pre-keyed looping studio video (transparent WebM over PORTFOLIO) with crisp PNG fallback.
  heroVideoUrl: asset('mk-hero.webm'),
  heroPortraitUrl: asset('mk-hero-cutout.png'),
  heroBlinkUrl: asset('mk-hero-blink-clean.png'),
  aboutPhotoUrl: asset('mk-hero.jpg'),
  avatarUrl: asset('mk-profile.jpg'),

  stats: [
    { value: '8.47', label: 'CGPA up to 7th semester' },
    { value: '10+', label: 'apps & sites built' },
    { value: '4', label: 'national hackathons & contests' },
  ] as StatItem[],

  recordHighlight: {
    value: '8.47',
    suffix: '',
    text: 'CGPA up to the seventh semester of B.E. Computer Science & Engineering at Bannari Amman Institute of Technology, Erode.',
  },

  tickerItems: [
    'REACT',
    'NEXT.JS',
    'TYPESCRIPT',
    'NODE.JS',
    'EXPRESS',
    'SPRING BOOT',
    'JAVA',
    'PYTHON',
    'MYSQL',
    'POSTGRESQL',
    'MONGODB',
    'MENDIX',
  ],

  agents: [
    'React',
    'Next.js',
    'TypeScript',
    'Node.js',
    'Express',
    'Spring Boot',
    'Java',
    'Python',
    'MySQL',
    'Mendix',
  ],

  bioSegments: [
    {
      text: "I'm a Computer Science graduate from Bannari Amman Institute of Technology who turns everyday workflows into ",
      highlight: false,
    },
    { text: 'working software.', highlight: true },
    {
      text: ' I build full-stack apps with React, Spring Boot and Node.js, design interfaces in Figma, and was a ',
      highlight: false,
    },
    { text: 'Smart India Hackathon 2024 finalist', highlight: true },
    { text: ' and ', highlight: false },
    { text: "2nd-place finisher at Conscientia '23.", highlight: true },
  ],

  aboutFacts: [
    { label: 'Based in', value: 'Tiruppur, Tamil Nadu' },
    { label: 'Education', value: 'B.E. CSE, BIT · 2022–2026' },
    { label: 'Focus', value: 'Full-stack, Mendix & UI/UX' },
  ],

  /* four project walkthroughs — the reel cards fly in on scroll */
  videoReels: [
    {
      id: 'reel-acadexa',
      title: 'Acadexa',
      duration: '2:10',
      tag: 'ED-TECH PLATFORM',
      description:
        'A learning-content, question-bank and assessment platform with an admin console, API and student app.',
      metrics: ['Question bank', 'Bulk import', 'Attempt analytics'],
      scene: 'acadexa',
      captions: [
        'Courses, chapters and topics organised in one place',
        'Import question banks in bulk and assemble assessments',
        'Attempts, evaluation and results tracked end to end',
      ],
    },
    {
      id: 'reel-expenses',
      title: 'Expense Tracker',
      duration: '1:20',
      tag: 'PERSONAL FINANCE',
      description:
        'Track income and spending, set budgets and export statements — a React front end with an Express API.',
      metrics: ['Budget tracking', 'Category charts', 'PDF export'],
      scene: 'expenses',
      captions: [
        'See what came in, what went out and what is left',
        'Budgets and categories flag where the money goes',
        'Export a clean PDF statement for any month',
      ],
    },
    {
      id: 'reel-medicine',
      title: 'Medicine Reminder',
      duration: '0:50',
      tag: 'REACT NATIVE APP',
      description:
        'An Expo app that reminds you to take medicines on time and keeps a private history of every dose.',
      metrics: ['Expo + TypeScript', 'Local notifications', 'Refill tracking'],
      scene: 'medicine',
      captions: [
        'Add a medicine with dose, timing and repeat days',
        'Local notifications nudge you when a dose is due',
        'Calendar history and refill countdowns stay on device',
      ],
    },
    {
      id: 'reel-crowd',
      title: 'CrowdSource',
      duration: '0:46',
      tag: 'CIVIC TECH',
      description:
        'A React Native app for reporting civic issues — roads, water, sanitation or electricity — with a photo and location.',
      metrics: ['Photo + location', 'Issue categories', 'Status feed'],
      scene: 'crowd',
      captions: [
        'Snap the problem and pin where it is',
        'Pick a category: roads, water, sanitation or power',
        'Follow the feed as issues get reported and resolved',
      ],
    },
  ] as VideoReel[],

  projects: [
    {
      id: 'acadexa',
      title: 'Acadexa',
      badge: 'Live',
      isLive: true,
      description:
        'A centralised learning-content, question-bank and assessment platform for institutions — admin console, API and student app in one monorepo.',
      liveUrl: 'https://acadexa-admin-sable.vercel.app',
      repoUrl: 'https://github.com/Mounees07/Acadexa',
      mockupType: 'acadexa',
      kind: 'Ed-tech assessment platform',
      device: 'wide',
      techStack: [
        'React',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Express',
        'Prisma',
        'PostgreSQL',
        'Supabase',
      ],
      highlights: [
        'Admin console for courses, chapters, topics, learning materials and versioned resources',
        'Question bank with bulk import, marking configs and topic-wise assessment blueprints',
        'Assessment attempts, theory evaluation and result analytics with Recharts',
        'Node/Express + Prisma API on PostgreSQL with JWT auth and role-based menus',
        'Companion student app built with React, Vite, TypeScript and Tailwind CSS',
      ],
    },
    {
      id: 'medicine-reminder',
      title: 'Medicine Reminder',
      badge: 'Expo app',
      isLive: false,
      description:
        'A React Native app that schedules medicine reminders, logs every dose and tracks refills — built with Expo Router and TypeScript.',
      repoUrl: 'https://github.com/Mounees07/Medicine_Reminder_APP',
      mockupType: 'medicine',
      kind: 'Health reminder app',
      device: 'phone',
      techStack: [
        'React Native',
        'Expo',
        'TypeScript',
        'Expo Router',
        'Expo Notifications',
        'SecureStore',
      ],
      highlights: [
        'Scheduled medicine reminders with repeat days and local notifications',
        'Secure, on-device storage for medicines and dose history',
        'Calendar, history and refill tracker screens built with Expo Router',
      ],
    },
    {
      id: 'academic-sync',
      title: 'Academic Sync',
      badge: 'Live',
      isLive: true,
      description:
        'A smart, unified academic management and analytics platform with role-based dashboards for students, faculty and administrators.',
      liveUrl: 'https://adadamic-sync-frontend.vercel.app',
      repoUrl: 'https://github.com/Mounees07/Academic_Sync_Frontend',
      mockupType: 'academicsync',
      kind: 'Campus ERP & analytics',
      device: 'wide',
      techStack: [
        'React 19',
        'Vite',
        'Spring Boot',
        'Spring Security',
        'MySQL',
        'Firebase Auth',
        'Recharts',
      ],
      highlights: [
        'Role-based dashboards for students, faculty and administrators',
        'Real-time attendance analytics and performance insights with Recharts',
        'Assignment tracking, evaluation and an academic calendar in one place',
        'Firebase Auth with RBAC on top of a Spring Boot 3 / MySQL REST API',
        'PDF and Excel exports for reports and records',
      ],
    },
    {
      id: 'crowdsource',
      title: 'CrowdSource',
      badge: 'Civic app',
      isLive: false,
      description:
        'A React Native app for citizens to report civic issues — roads, sanitation, electricity and water — with photos and location.',
      repoUrl: 'https://github.com/Mounees07/CrowdSourceManagement',
      mockupType: 'crowd',
      kind: 'Civic issue reporting',
      device: 'phone',
      techStack: ['React Native', 'Expo', 'AsyncStorage', 'Expo Location', 'Image Picker'],
      highlights: [
        'Report an issue with a photo, category and pinned location',
        'Categories for roads, sanitation, electricity and water',
        'Issue feed with status tracking, stored locally with AsyncStorage',
      ],
    },
    {
      id: 'expense-tracker',
      title: 'Expense Tracker',
      badge: 'Live',
      isLive: true,
      description:
        'A personal-finance dashboard to track income and spending, set budgets and export statements — React front end with an Express API.',
      liveUrl: 'https://expense-tracker-frontend-chi-nine.vercel.app/login',
      repoUrl: 'https://github.com/Mounees07/Expense-Tracker-Frontend',
      mockupType: 'expenses',
      kind: 'Personal finance tracker',
      device: 'wide',
      techStack: [
        'React 19',
        'Chart.js',
        'Express',
        'Sequelize',
        'PostgreSQL',
        'JWT',
        'Nodemailer',
      ],
      highlights: [
        'Income and expense dashboard with category charts and budget tracking',
        'JWT auth, validation and rate-limited Express API on PostgreSQL via Sequelize',
        'Scheduled email reminders and reports with node-cron and Nodemailer',
        'PDF statement exports with jsPDF + autotable',
        'Backend lives in its own Expense-Tracker-Backend repository',
      ],
    },
    {
      id: 'alumni-connect',
      title: 'Student–Alumni Connect',
      badge: "SIH '24 Finalist",
      isLive: false,
      description:
        'An intelligent platform connecting students with alumni for mentorship, guidance and opportunities — built for Smart India Hackathon 2024.',
      repoUrl: 'https://github.com/Mounees07/Student_Alumini_Interconnect_Platform',
      mockupType: 'alumni',
      kind: 'Alumni networking platform',
      device: 'wide',
      techStack: ['React', 'Express', 'MongoDB', 'AWS', 'Docker'],
      highlights: [
        'Smart matching between students and alumni by branch, skills and interests',
        'Mentorship, opportunities and messaging in one platform',
        'Smart India Hackathon 2024 Grand Finale project — team of six',
        'Containerised with Docker for consistent deployment',
      ],
    },
    {
      id: 'event-portal',
      title: 'Event Portal · BIT Sathy',
      badge: 'Campus portal',
      isLive: false,
      description:
        'A full-stack event management portal for Bannari Amman Institute of Technology — browse events, register and manage them from a dashboard.',
      repoUrl: 'https://github.com/Mounees07/FULLSTACK_EVENTMANAGEMENT_BIT',
      mockupType: 'events',
      kind: 'Event management portal',
      device: 'wide',
      techStack: ['HTML', 'CSS', 'JavaScript', 'Django', 'MySQL', 'Docker'],
      highlights: [
        'Central listing of campus events with details and schedules',
        'Online registration flow for students and participants',
        'Admin dashboard to create events and track registrations',
        'Django + MySQL backend with a Docker-ready setup',
      ],
    },
    {
      id: 'leofest',
      title: 'LEOFEST 2K24',
      badge: 'Live',
      isLive: true,
      description:
        'The official website for Leofest 2K24, our inter-college symposium at Bannari Amman Institute of Technology — events, accommodation and registration.',
      liveUrl: 'https://mounees07.github.io/Leofest2k24/',
      repoUrl: 'https://github.com/Mounees07/Leofest2k24',
      mockupType: 'leofest',
      kind: 'Symposium website',
      device: 'wide',
      techStack: ['HTML', 'CSS', 'JavaScript'],
      highlights: [
        'Event listings, accommodation info and an online registration section',
        'Built and shipped as overall student co-ordinator of Leofest2K24',
        'Static site hosted on GitHub Pages',
      ],
    },
    {
      id: 'mk-portfolio',
      title: 'MK Portfolio',
      badge: 'Live',
      isLive: true,
      description:
        'The site you are on - a dark crimson portfolio with a neon canvas title, a pre-keyed portrait video, animated project demos and real certificate scans.',
      liveUrl: 'https://mounees-kumar.vercel.app/',
      repoUrl: 'https://github.com/Mounees07/MK-Portfolio',
      mockupType: 'mkportfolio',
      kind: 'Current portfolio · this site',
      device: 'wide',
      techStack: ['React 18', 'TypeScript', 'Vite', 'Canvas 2D', 'WebM', 'Vercel'],
      highlights: [
        'Neon canvas PORTFOLIO hero and hollow footer name ported from the reference animation',
        'Pre-keyed transparent portrait video with sway, breathing and subtle pointer lean',
        'Ten live project demos, certificate scans and an animated scroll journey',
        'Agent cursors that frame and reveal each section, with reduced-motion fallbacks',
      ],
    },
    {
      id: 'mounees-portfolio',
      title: 'Mounees Kumar Portfolio',
      badge: 'Live',
      isLive: true,
      description:
        'My first personal portfolio - a classic purple React single-page site with typewriter roles, skills, project modals, certificates, education and a contact form.',
      liveUrl: 'https://mounees-kumar-portfolio.vercel.app/',
      repoUrl: 'https://github.com/Mounees07/MouneesKumar_Portfolio',
      mockupType: 'mouneesportfolio',
      kind: 'First portfolio · 2025 build',
      device: 'wide',
      techStack: ['React 18', 'Create React App', 'Styled Components', 'MUI', 'EmailJS', 'Vercel'],
      highlights: [
        'Typewriter hero cycling through Full Stack, Mendix, UI/UX and Programmer roles',
        'Skills grouped into frontend, backend and tools with their real logos',
        'Projects with screenshots and detail modals, plus certificates and education timeline',
        'Working contact form powered by EmailJS, still live on Vercel',
      ],
    },
  ] as ProjectItem[],

  skillGroups: [
    {
      category: 'Frontend',
      subtitle: 'Responsive, accessible interfaces with modern React.',
      icon: 'code',
      skills: ['React.js', 'Next.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS'],
    },
    {
      category: 'Backend',
      subtitle: 'APIs, auth and business logic that hold up.',
      icon: 'server',
      skills: ['Node.js', 'Express.js', 'Spring Boot', 'REST APIs', 'JWT Auth', 'Spring Security', 'Prisma'],
    },
    {
      category: 'Languages',
      subtitle: 'The fundamentals behind every framework.',
      icon: 'brain',
      skills: ['Java', 'Python', 'C', 'SQL', 'JavaScript', 'TypeScript'],
    },
    {
      category: 'Data & cloud',
      subtitle: 'Choosing the right store and keeping it clean.',
      icon: 'database',
      skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Firebase', 'Supabase', 'AWS'],
    },
    {
      category: 'Mobile & low-code',
      subtitle: 'Apps for phones and rapid enterprise builds.',
      icon: 'smartphone',
      skills: ['React Native', 'Expo', 'Mendix', 'Django', 'Streamlit'],
    },
    {
      category: 'Tools & design',
      subtitle: 'Shipping, testing and designing the details.',
      icon: 'wrench',
      skills: ['Git', 'GitHub', 'Docker', 'Vercel', 'Netlify', 'Postman', 'VS Code', 'Figma'],
    },
  ] as SkillGroup[],

  journey: [
    {
      id: 'y2022',
      year: '2022',
      phase: 'First year',
      title: 'STARTED AT BIT',
      note: 'Class of 2026',
      art: 'campus',
      summary:
        'Joined Bannari Amman Institute of Technology for B.E. Computer Science & Engineering and wrote my first real programs.',
      details: [
        'Bannari Amman Institute of Technology, Erode',
        'B.E. Computer Science & Engineering · 2022–2026',
        'Higher Secondary · Ponnu Matric. Hr. Sec. School, 96.5%',
      ],
      tilt: -4,
      swayDuration: 5.4,
      badgeColor: '#ff2e3a',
      photoLabel: 'Campus · Bannari Amman Institute of Technology',
    },
    {
      id: 'y2023',
      year: '2023',
      phase: 'Second year',
      title: "2ND PLACE AT CONSCIENTIA '23",
      highlightStat: '2nd',
      unit: 'place · C-Cubed, Conscientia ’23',
      note: 'Certified!',
      art: 'conscientia',
      summary:
        'Secured second place in the C-Cubed competition at IIST Thiruvananthapuram — and started coordinating our own inter-college symposiums.',
      details: [
        'IIST, Thiruvananthapuram · Dec 2023',
        'Student Co-ordinator · Leofest2K24 & LUNARA’24',
        'Leo Club (Lions Club) member since 2023',
        'CodSoft Java Programming internship · Dec 2023',
      ],
      tilt: 3.2,
      swayDuration: 6.1,
      badgeColor: '#ff5252',
      certs: [CERT_CONSICIENTIA, CERT_CODSOFT],
      photoLabel: 'Conscientia 2023 · IIST Thiruvananthapuram',
    },
    {
      id: 'y2024',
      year: '2024',
      phase: 'Third year',
      title: 'SMART INDIA HACKATHON FINALIST',
      note: 'Grand Finale!',
      art: 'hackathon',
      summary:
        'Reached the Grand Finale of Smart India Hackathon 2024 with a team of six, building a platform that interconnects students and alumni.',
      details: [
        'Team of 6 · Frontend developer',
        'React, Express, MongoDB & AWS',
        'Problem statement: Technical Education Dept, Govt. of Rajasthan',
      ],
      tilt: -2.8,
      swayDuration: 5.8,
      badgeColor: '#e11d48',
      certs: [CERT_SIH],
      photoLabel: 'Smart India Hackathon 2024 · Grand Finale',
    },
    {
      id: 'y2025',
      year: '2025',
      phase: 'Fourth year',
      title: 'SHIPPED & CERTIFIED',
      note: 'Mendix certified',
      art: 'shipped',
      summary:
        'Became a Mendix Rapid Developer and shipped a run of apps — Expense Tracker, Medicine Reminder, CrowdSource, Calendar and more.',
      details: [
        'Mendix Rapid Developer · Jul 2025',
        'Medicine Reminder · Expo + TypeScript',
        'Expense Tracker · React + Express + PostgreSQL',
        'Paper presentation · Govt. College of Engineering, Erode',
      ],
      tilt: 3.8,
      swayDuration: 4.9,
      badgeColor: '#ff3b47',
      certs: [CERT_MENDIX],
      linkLabel: 'See the projects ↗',
      linkUrl: '#work',
      photoLabel: 'Shipping season · 2025',
    },
    {
      id: 'y2026',
      year: '2026',
      phase: 'Graduation year',
      title: 'GRADUATED & BUILDING ACADEXA',
      highlightStat: '8.47',
      unit: 'CGPA up to 7th semester',
      note: 'B.E. CSE',
      art: 'acadexa',
      summary:
        'Graduated with a B.E. in Computer Science and shipped Acadexa — a full learning and assessment platform — alongside Academic Sync and Expense Tracker.',
      details: [
        'B.E. Computer Science & Engineering · 2022–2026',
        'Acadexa · learning, question banks & assessments',
        'Academic Sync · campus management & analytics',
      ],
      tilt: -3.2,
      swayDuration: 5.5,
      badgeColor: '#ff2e3a',
      photoLabel: 'Acadexa · 2026',
    },
  ] as JourneyItem[],

  experienceAndEducation: [
    {
      role: 'B.E. Computer Science & Engineering',
      org: 'Bannari Amman Institute of Technology, Erode',
      period: '2022 – 2026',
      badge: '8.47 CGPA',
    },
    {
      role: 'Mendix Rapid Developer',
      org: 'Certified by Mendix · Certificate No. 95745',
      period: 'Jul 2025',
      badge: 'Cert',
    },
    {
      role: 'Finalist, Smart India Hackathon 2024',
      org: 'Ministry of Education, Govt. of India · Grand Finale, Dec 11–12',
      period: '2024',
      badge: 'SIH',
    },
    {
      role: 'Java Programming Virtual Intern',
      org: 'CodSoft · 4-week remote internship',
      period: 'Dec 2023',
      badge: 'Intern',
    },
    {
      role: "2nd place, C-Cubed · Conscientia '23",
      org: 'IIST Thiruvananthapuram · inter-college tech fest',
      period: 'Dec 2023',
      badge: '2023',
    },
    {
      role: 'Higher Secondary (XII), Science with Computer',
      org: 'Ponnu Matriculation Higher Secondary School, Dharapuram',
      period: '2021 – 2022',
      badge: '96.5%',
    },
    {
      role: 'Secondary School (X)',
      org: 'Ponnu Matriculation Higher Secondary School, Dharapuram',
      period: '2019 – 2020',
      badge: '98.2%',
    },
  ] as TimelineEntry[],

  softSkills: [
    {
      title: 'Leadership',
      metric: '2 symposiums',
      description:
        'Overall student co-ordinator for Leofest2K24 and LUNARA’24, and an active Leo Club member since 2023.',
      icon: 'users',
    },
    {
      title: 'Teamwork',
      metric: 'Team of 6',
      description:
        'Frontend developer on the Smart India Hackathon 2024 finalist team, building with React, Express and MongoDB.',
      icon: 'handshake',
    },
    {
      title: 'Problem solving',
      metric: '10+ builds',
      description:
        'Campus ERP, expense tracking, medicine reminders, civic reporting — everyday friction turned into working software.',
      icon: 'target',
    },
  ] as SoftSkillCard[],

  socials: [
    { key: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/mouneeskumar0704' },
    { key: 'github', label: 'GitHub', url: 'https://github.com/Mounees07' },
    { key: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/mounees__dj07/' },
  ],
};
