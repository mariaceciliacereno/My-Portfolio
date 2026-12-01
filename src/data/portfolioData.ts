export type ProjectCategory = 'Web Apps' | 'Algorithms & AI' | 'Systems & Security';
export type DeploymentHost = 'Vercel' | 'Netlify';

export interface AcademicProject {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  course: string;
  year: string;
  host: DeploymentHost;
  complexity: number;
  image: string;
  summary: string;
  architecture: string;
  outcomes: string[];
  stack: string[];
  liveUrl: string;
  repoUrl: string;
}

export interface TechnicalSkill {
  id: string;
  name: string;
  category: 'Frontend & UI' | 'Backend & Cloud' | 'CS Core & Algorithms';
  proficiency: number;
  experience: string;
  projectsUsed: number;
  detail: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: 'Architecture' | 'Algorithms' | 'Deployment' | 'Web Audio';
  publishedAt: string;
  readTime: string;
  excerpt: string;
  coverImage?: string;
  content: string[];
  keyTakeaways: string[];
}

export interface CareerProfile {
  id: string;
  platform: 'Upwork' | 'LinkedIn' | 'JobStreet' | 'Indeed' | 'Glassdoor' | 'GitHub Profile';
  verificationNote: string;
  headline: string;
  handle: string;
  focus: string;
  url: string;
  highlights: string[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  period: string;
  standing: string;
  focus: string;
  coursework: string[];
}

export interface ResumeExperience {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface CombinationResumeData {
  fullName: string;
  address: string;
  contactNumber: string;
  email: string;
  photoUrl: string;
  pdfPath: string;
  professionalSummary: string;
  coreCompetencies: string[];
  capstoneProject: {
    title: string;
    bullets: string[];
  };
  practicalExperience: ResumeExperience[];
  educationalBackground: {
    level: string;
    institution: string;
    location?: string;
    yearLabel: string;
  }[];
  technicalSkills: string[];
}

export const OWNER_PROFILE = {
  brandTitle: 'SHINOBU KOCHO · DARK MAGI',
  themeSubtitle: 'Demon Slayer · Insect Hashira Edition',
  portraitImage: '/src/assets/images/shinobu_kocho_portrait_1795475793323.jpg',
  fullName: 'Maria Cecilia Cereno',
  degree: 'Bachelor of Science in Computer Science',
  roleStatus: 'Computer Science Student',
  email: 'mariaceciliacereno58@gmail.com',
  phone: '09674013751',
  location: 'San Francisco, Balatan, Camarines Sur, Philippines',
  tagline:
    'Motivated Bachelor of Science in Computer Science student & aspiring developer with academic experience in system development and practical office OJT experience at ACLC College of Iriga, Inc.',
  availability: 'Open to Software Engineering Internships, Office & Tech Support Roles & Freelance Web Builds',
  bioParagraphs: [
    'I am Maria Cecilia Cereno, a Bachelor of Science in Computer Science student from San Francisco, Balatan, Camarines Sur, Philippines, blending disciplined system development foundations with Shinobu Kocho & Demon Slayer-inspired wisteria and obsidian craftsmanship.',
    'My academic and practical background spans basic programming, web development fundamentals, database management concepts, computer laboratory monitoring with fingerprint authentication (Capstone Project), and hands-on workplace operations as an Office OJT Trainee at ACLC College of Iriga, Inc.',
    'Beyond coursework, I actively maintain six verified freelance and career profiles—including Valid ID-verified Upwork and LinkedIn accounts—alongside technical study notes shared with fellow Computer Science builders.',
  ],
};

export const HERO_METRICS = [
  { label: 'Degree Program', value: 'BSCS', note: 'ACLC College of Iriga, Inc. (2026–2027)' },
  { label: 'Capstone System', value: 'Biometric Lab', note: 'Fingerprint Authentication Concept' },
  { label: 'Practical Experience', value: 'Office OJT', note: 'ACLC College of Iriga, Inc.' },
  { label: 'Verified Career Profiles', value: '6', note: 'Upwork, LinkedIn, JobStreet & More' },
];

export const EDUCATION_RECORDS: EducationEntry[] = [
  {
    id: 'bscs-degree',
    degree: 'Bachelor of Science in Computer Science',
    institution: 'ACLC College of Iriga, Inc. · Iriga City, Camarines Sur',
    period: 'Graduation Year: 2026–2027',
    standing: 'Undergraduate Program · Capstone & System Development',
    focus: 'Programming, Web Development Fundamentals, Database Concepts & System Monitoring',
    coursework: [
      'Capstone: Computer Laboratory Monitoring and Management System Using Fingerprint Authentication',
      'Basic Programming & Web Development Fundamentals',
      'Database Management Fundamentals & Usage Information Organization',
      'Computer Operations, Diagnostics & Basic Troubleshooting',
      'Office OJT Training — Workplace Procedures & Document Organization',
    ],
  },
  {
    id: 'secondary-foundation',
    degree: 'Senior High, Junior High & Elementary Foundation',
    institution: 'Malawag National High School & San Francisco Elementary School',
    period: '2018 — 2022',
    standing: 'Completed Secondary & Primary Education',
    focus: 'Academic Readiness, Communication, Time Management & Teamwork',
    coursework: [
      'Senior High School — Malawag National High School (Completion Year: 2021–2022)',
      'Junior High School — Malawag National High School (Completion Year: 2019–2020)',
      'Elementary — San Francisco Elementary School (Completion Year: 2018–2019)',
      'Microsoft Office Applications & Structured Document Preparation',
    ],
  },
];

export const COMBINATION_RESUME: CombinationResumeData = {
  fullName: 'MARIA CECILIA CERENO',
  address: 'San Francisco, Balatan, Camarines Sur, Philippines',
  contactNumber: '09674013751',
  email: 'mariaceciliacereno58@gmail.com',
  photoUrl: '/assets/aistudio/picture-maker-2x2-1793090860144_f9f0004c.png',
  pdfPath: '/assets/aistudio/Combination_Resume_860b0c39.pdf',
  professionalSummary:
    "A motivated Bachelor of Science in Computer Science graduate with academic experience in system development and practical office experience through on-the-job training at ACLC College of Iriga, Inc. Interested in applying computer science knowledge, developing technical skills, and contributing to an organization's daily operations and technology-related projects.",
  coreCompetencies: [
    'Basic programming and web development',
    'Database management fundamentals',
    'Computer operations and troubleshooting',
    'Office administration support',
    'Document organization',
    'Teamwork and communication',
    'Time management and problem-solving',
  ],
  capstoneProject: {
    title:
      'Computer Laboratory Monitoring and Management System Using Fingerprint Authentication for ACLC College of Iriga, Inc.',
    bullets: [
      'Focused on developing a system concept for computer laboratory monitoring and management.',
      'Applied computer science concepts to user authentication and computer usage monitoring.',
      'Explored ways to record laboratory sessions and improve the organization of usage information.',
    ],
  },
  practicalExperience: [
    {
      id: 'ojt-aclc',
      role: 'Office OJT Trainee',
      organization: 'ACLC College of Iriga, Inc.',
      location: 'Iriga City, Camarines Sur',
      period: 'Practical Training',
      bullets: [
        'Assisted with assigned office activities.',
        'Gained exposure to workplace procedures and office organization.',
        'Practiced professional communication and teamwork.',
        'Developed responsibility and time-management skills.',
      ],
    },
  ],
  educationalBackground: [
    {
      level: 'Bachelor of Science in Computer Science',
      institution: 'ACLC College of Iriga, Inc.',
      location: 'Iriga City, Camarines Sur',
      yearLabel: 'Graduation Year: 2026–2027',
    },
    {
      level: 'Senior High School',
      institution: 'Malawag National High School',
      yearLabel: 'Completion Year: 2021–2022',
    },
    {
      level: 'Junior High School',
      institution: 'Malawag National High School',
      yearLabel: 'Completion Year: 2019–2020',
    },
    {
      level: 'Elementary',
      institution: 'San Francisco Elementary School',
      yearLabel: 'Completion Year: 2018–2019',
    },
  ],
  technicalSkills: [
    'Microsoft Office applications',
    'Basic programming concepts',
    'Web development fundamentals',
    'Database concepts',
    'Basic computer troubleshooting',
  ],
};

export const ACADEMIC_PROJECTS: AcademicProject[] = [
  {
    id: 'fingerprint-lab-monitoring',
    title: 'Computer Laboratory Monitoring and Management System Using Fingerprint Authentication',
    subtitle: 'Capstone Project for ACLC College of Iriga, Inc. featuring biometric lab session tracking',
    category: 'Systems & Security',
    course: 'Capstone Project · ACLC College of Iriga, Inc.',
    year: '2026',
    host: 'Vercel',
    complexity: 96,
    image: '/src/assets/images/fingerprint_lab_preview_1795480075422.jpg',
    summary:
      'Focused on developing a system concept for computer laboratory monitoring and management at ACLC College of Iriga, Inc., applying computer science concepts to biometric user authentication and usage monitoring.',
    architecture:
      'Structured biometric enrollment and attendance validation paired with relational session logs to record laboratory usage, workstation assignments, and organized audit history.',
    outcomes: [
      'Applied computer science concepts to fingerprint-based user authentication and lab monitoring',
      'Designed structured session logging to organize student and workstation usage information',
      'Built dedicated dashboard monitoring views tailored for ACLC College of Iriga, Inc. lab workflows',
    ],
    stack: ['Biometrics', 'Database Concepts', 'System Development', 'Web UI', 'Vercel'],
    liveUrl: 'https://vercel.com',
    repoUrl: 'https://github.com/mariaceciliacereno',
  },
  {
    id: 'snap-to-study-ai-flashcard-app',
    title: 'Snap-to-Study-AI-Flashcard-App',
    subtitle: 'AI-assisted study deck builder turning captured notes into interactive flashcards',
    category: 'Algorithms & AI',
    course: 'GitHub Repository · AI Study & Flashcard App',
    year: '2026',
    host: 'Vercel',
    complexity: 93,
    image: '/src/assets/images/snap_study_preview_1795480074466.jpg',
    summary:
      'Interactive study application enabling students to convert snapped lecture notes into structured question-and-answer flashcards with active recall ratings and mastery tracking.',
    architecture:
      'Modular frontend card review engine integrated with structured text extraction, deck persistence, and spaced-repetition mastery progress indicators.',
    outcomes: [
      'Streamlines exam review by generating Q&A flashcard decks from lecture material',
      'Tracks active recall confidence levels across subjects with clean progress indicators',
      'Published and version-controlled on GitHub with modern dark-mode UI responsiveness',
    ],
    stack: ['React', 'TypeScript', 'AI Prompting', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://vercel.com',
    repoUrl: 'https://github.com/mariaceciliacereno/Snap-to-Study-AI-Flashcard-App',
  },
  {
    id: 'library-system',
    title: 'library_system',
    subtitle: 'Academic library catalog, borrowing circulation, and borrower status tracker',
    category: 'Web Apps',
    course: 'GitHub Repository · Library Management System',
    year: '2025',
    host: 'Netlify',
    complexity: 88,
    image: '/src/assets/images/library_system_preview_1795480072364.jpg',
    summary:
      'Full-featured library management system organizing book catalogs, ISBN circulation records, borrower status monitoring, and overdue return tracking in a structured interface.',
    architecture:
      'Relational database modeling for books, borrowers, and issue/due-date transactions paired with search and category filtering controls.',
    outcomes: [
      'Organizes book availability, call numbers, and borrower circulation histories cleanly',
      'Applies relational database management fundamentals to prevent duplicate or missing checkouts',
      'Maintained on GitHub under the library_system repository for campus workflow demonstrations',
    ],
    stack: ['Database Concepts', 'HTML5', 'CSS3', 'JavaScript', 'Netlify'],
    liveUrl: 'https://netlify.com',
    repoUrl: 'https://github.com/mariaceciliacereno/library_system',
  },
  {
    id: 'queueing-system',
    title: 'Queueing-System',
    subtitle: 'Real-time service counter ticket queue display and wait-time management system',
    category: 'Web Apps',
    course: 'GitHub Repository · Queue Operations System',
    year: '2025',
    host: 'Netlify',
    complexity: 87,
    image: '/src/assets/images/queueing_system_preview_1795480073605.jpg',
    summary:
      'Digital queueing and service counter dashboard managing live ticket numbers, counter assignments, calling alerts, and waiting queue order for organized office operations.',
    architecture:
      'FIFO queue state management coordinating active counter windows, next-ticket dispatch, and real-time board updates across client screens.',
    outcomes: [
      'Eliminates manual queue confusion with clear ticket numbering and counter calling status',
      'Applies FIFO queue data structures to practical campus and office service workflows',
      'Versioned on GitHub under Queueing-System with responsive multi-window layout',
    ],
    stack: ['Data Structures', 'TypeScript', 'React', 'Web UI', 'Netlify'],
    liveUrl: 'https://netlify.com',
    repoUrl: 'https://github.com/mariaceciliacereno/Queueing-System',
  },
  {
    id: 'to-do-list-app',
    title: 'To-do-list-app',
    subtitle: 'Minimalist daily task planner with priority levels, filtering, and progress tracking',
    category: 'Web Apps',
    course: 'GitHub Repository · Frontend Productivity App',
    year: '2025',
    host: 'Vercel',
    complexity: 82,
    image: '/src/assets/images/todo_list_preview_1795480073646.jpg',
    summary:
      'Clean task management web application featuring daily checklists, priority tagging, category filtering, and live completion progress indicators.',
    architecture:
      'Component-driven state management persisting tasks locally in the browser with instant filtering between active, work, personal, and completed views.',
    outcomes: [
      'Delivers fast keyboard-friendly task creation, editing, and completion toggles',
      'Visualizes remaining workload dynamically through a clean completion progress bar',
      'Hosted on GitHub under To-do-list-app with responsive mobile and desktop support',
    ],
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Web UI', 'Vercel'],
    liveUrl: 'https://vercel.com',
    repoUrl: 'https://github.com/mariaceciliacereno/To-do-list-app',
  },
];

export const TECHNICAL_SKILLS: TechnicalSkill[] = [
  {
    id: 'react-ts',
    name: 'React & TypeScript',
    category: 'Frontend & UI',
    proficiency: 90,
    experience: 'Academic & GitHub Builds',
    projectsUsed: 4,
    detail: 'Modular component design, state management, and accessible interfaces across Snap-to-Study and To-do-list-app.',
  },
  {
    id: 'tailwind-ui',
    name: 'Tailwind CSS & Web UI',
    category: 'Frontend & UI',
    proficiency: 92,
    experience: 'Mobile-First Design',
    projectsUsed: 5,
    detail: 'Responsive layouts, dark-mode contrast discipline, and interactive dashboards.',
  },
  {
    id: 'html-css-js',
    name: 'HTML5, Modern CSS & JavaScript',
    category: 'Frontend & UI',
    proficiency: 93,
    experience: 'Core Web Fundamentals',
    projectsUsed: 5,
    detail: 'Semantic markup, DOM workflows, Canvas particle rendering, and Web Audio synthesis.',
  },
  {
    id: 'sql-databases',
    name: 'Database Concepts & SQL',
    category: 'Backend & Cloud',
    proficiency: 86,
    experience: 'CS Database & Capstone',
    projectsUsed: 3,
    detail: 'Relational modeling, usage information logging, and circulation records for library_system and Fingerprint Lab.',
  },
  {
    id: 'vercel-netlify',
    name: 'Vercel, Netlify & Git CI/CD',
    category: 'Backend & Cloud',
    proficiency: 88,
    experience: 'Production Hosting',
    projectsUsed: 5,
    detail: 'GitHub repository management, automated preview builds, and clean static/edge hosting.',
  },
  {
    id: 'system-ops',
    name: 'Computer Operations & Troubleshooting',
    category: 'Backend & Cloud',
    proficiency: 89,
    experience: 'OJT & Lab Monitoring',
    projectsUsed: 2,
    detail: 'Office OJT training at ACLC College of Iriga, Inc., system diagnostics, and document organization.',
  },
  {
    id: 'dsa-algo',
    name: 'Data Structures & Queue Logic',
    category: 'CS Core & Algorithms',
    proficiency: 85,
    experience: 'BSCS Core Curriculum',
    projectsUsed: 3,
    detail: 'FIFO queueing logic, search/filter algorithms, and state transitions powering Queueing-System.',
  },
  {
    id: 'biometric-systems',
    name: 'System Development & Biometrics',
    category: 'CS Core & Algorithms',
    proficiency: 88,
    experience: 'BSCS Capstone Focus',
    projectsUsed: 2,
    detail: 'User authentication concepts, session monitoring, and structured records for laboratory management.',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'dark-mode-optical-contrast',
    title: 'Designing Dark-Mode Interfaces with Optical Contrast & Motion Discipline',
    category: 'Architecture',
    publishedAt: 'November 2026',
    readTime: '5 min read',
    coverImage: '/src/assets/images/blog_moonlight_code_1795417363575.jpg',
    excerpt:
      'Why obsidian backgrounds require intentional typography weights, measured accent budgets, and GPU-composited animations to stay effortless to read.',
    content: [
      'Building a dark-fantasy interface anchored in obsidian black and midnight purple is an exercise in restraint. Pure #000000 paired with glaring #FFFFFF text creates halation that fatigues readers within minutes.',
      'By softening the obsidian canvas (#05040a) and lifting card surfaces subtly into dark violet (#0e091b), visual hierarchy emerges naturally through antique-gold hairline borders and deliberate whitespace.',
      'When introducing atmospheric effects—such as rotating arcane sigils or drifting stars—restricting animations strictly to compositor properties (transform and opacity) guarantees 60fps fluidity across desktop and mobile devices.',
    ],
    keyTakeaways: [
      'Maintain at least 4.5:1 contrast for body copy while softening pure white to magical silver (#e8e4f3).',
      'Reserve antique gold accents for primary actions and focal indicators.',
      'Respect prefers-reduced-motion so decorative particles and rotating symbols pause gracefully.',
    ],
  },
  {
    id: 'fingerprint-lab-capstone-notes',
    title: 'Designing Computer Laboratory Monitoring with Fingerprint Authentication',
    category: 'Architecture',
    publishedAt: 'October 2026',
    readTime: '6 min read',
    coverImage: '/src/assets/images/fingerprint_lab_preview_1795480075422.jpg',
    excerpt:
      'How structured biometric verification and session logging streamline workstation monitoring and usage organization for ACLC College of Iriga, Inc.',
    content: [
      'Manual sign-in sheets in shared college computer laboratories often create illegible logs, missing timestamps, and inaccurate workstation tracking.',
      'In our Capstone Project—Computer Laboratory Monitoring and Management System Using Fingerprint Authentication for ACLC College of Iriga, Inc.—we explored how biometric authentication ties each session directly to a verified student or faculty user.',
      'Organizing login timestamps, workstation IDs, and active session durations in a unified database enables administrators to review laboratory utilization accurately and maintain accountability.',
    ],
    keyTakeaways: [
      'Replace error-prone paper logs with structured biometric user verification.',
      'Index laboratory sessions by workstation ID, user account, and timestamp for fast audits.',
      'Keep administrative dashboards focused on clear active, idle, and offline station states.',
    ],
  },
  {
    id: 'vercel-netlify-student-workflow',
    title: 'Zero-Downtime Vercel & Netlify Workflows for Computer Science Portfolios',
    category: 'Deployment',
    publishedAt: 'September 2026',
    readTime: '4 min read',
    coverImage: '/src/assets/images/snap_study_preview_1795480074466.jpg',
    excerpt:
      'How automated branch previews, strict TypeScript checks, and GitHub integration elevate student web projects into production-ready work.',
    content: [
      'Shipping a Computer Science project shouldn’t end at localhost:3000. Hosting GitHub builds like Snap-to-Study-AI-Flashcard-App, library_system, and Queueing-System on Vercel and Netlify turns every coursework milestone into a verifiable, shareable artifact.',
      'Configuring pre-build TypeScript checks (tsc --noEmit) alongside clean Vite production bundles catches broken imports and environment mismatches before a single user hits the deployment URL.',
      'Keeping environment variables cleanly isolated and separating static frontend assets from server endpoints ensures both platforms deploy predictably in under forty seconds.',
    ],
    keyTakeaways: [
      'Always verify production builds locally with vite build and tsc --noEmit before pushing.',
      'Use branch preview URLs on Vercel and Netlify to review mobile responsiveness on real phones.',
      'Document architecture, outcomes, and GitHub links clearly for prospective employers.',
    ],
  },
  {
    id: 'web-audio-pentatonic-mood',
    title: 'Synthesizing Japanese Pentatonic Atmospheres with the Web Audio API',
    category: 'Web Audio',
    publishedAt: 'August 2026',
    readTime: '5 min read',
    coverImage: '/src/assets/images/queueing_system_preview_1795480073605.jpg',
    excerpt:
      'Crafting zero-dependency ambient soundscapes and tactile button click feedback using oscillators, biquad filters, and anime chord progressions.',
    content: [
      'Relying on external MP3 files for UI sound effects often introduces network latency or broken playback in sandboxed previews. The native Web Audio API solves this completely by synthesizing crisp audio directly in the browser.',
      'For this portfolio, I modeled gentle button chimes using short triangle-wave envelopes and composed an orchestrated ambient loop with warm strings, koto leads, and shimmering celesta arpeggios.',
      'Because browsers enforce autoplay policies, pairing the soundscape with a glowing Play/Pause control respects user agency while offering an immersive mood when toggled on.',
    ],
    keyTakeaways: [
      'Trigger AudioContext creation and resumption strictly inside user interaction handlers.',
      'Shape oscillator waveforms with low-pass biquad filters, delay echoes, and exponential gain ramps.',
      'Offer independent toggles for background music and UI click sound effects.',
    ],
  },
];

export const CAREER_PROFILES: CareerProfile[] = [
  {
    id: 'upwork',
    platform: 'Upwork',
    verificationNote: 'Valid ID Verified',
    headline: 'Web Development & Office Operations Support',
    handle: 'Maria Cecilia Cereno',
    focus: 'Web Development Fundamentals, Database Concepts & Administrative Tech Support',
    url: 'https://www.upwork.com',
    highlights: [
      'Identity verified with valid government ID',
      'Focused on clean responsive web pages, Microsoft Office & data organization',
      'Available for milestone-based student & junior support tasks',
    ],
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    verificationNote: 'Valid ID Verified',
    headline: 'BS Computer Science Student · ACLC College of Iriga, Inc.',
    handle: 'in/maria-cecilia-cereno',
    focus: 'Capstone System Development, OJT Experience & Computer Science Network',
    url: 'https://www.linkedin.com',
    highlights: [
      'Identity verified LinkedIn member profile',
      'Showcases coursework, Capstone project & Office OJT training',
      'Open to internships, OJT opportunities & junior IT roles',
    ],
  },
  {
    id: 'jobstreet',
    platform: 'JobStreet',
    verificationNote: 'Active Candidate Profile',
    headline: 'BS Computer Science Graduate / Junior IT & Web Candidate',
    handle: 'Maria Cecilia Cereno',
    focus: 'Philippines · Office Administration, IT Support & Junior Web Roles',
    url: 'https://www.jobstreet.com',
    highlights: [
      'Complete educational background & Combination Resume attached',
      'Ready for junior web, computer operations & office support roles',
      'Immediate availability for interviews',
    ],
  },
  {
    id: 'indeed',
    platform: 'Indeed',
    verificationNote: 'Published Resume',
    headline: 'Computer Science Undergraduate · System & Office Support',
    handle: 'Maria Cecilia Cereno',
    focus: 'Programming Concepts, Web Fundamentals, Database & Troubleshooting',
    url: 'https://www.indeed.com',
    highlights: [
      'Combination resume uploaded covering Capstone and ACLC OJT training',
      'Competencies in Microsoft Office, documentation & web basics',
      'Targeting entry-level tech operations & junior developer tracks',
    ],
  },
  {
    id: 'glassdoor',
    platform: 'Glassdoor',
    verificationNote: 'Candidate Profile',
    headline: 'Software Engineering Applicant & Industry Researcher',
    handle: 'Maria Cecilia Cereno',
    focus: 'Engineering Culture Research & Role Applications',
    url: 'https://www.glassdoor.com',
    highlights: [
      'Curated shortlist of engineering-first tech companies',
      'Prepared for behavioral & algorithmic interview loops',
      'Aligned with transparent, growth-focused dev teams',
    ],
  },
  {
    id: 'github',
    platform: 'GitHub Profile',
    verificationNote: 'Public Repositories',
    headline: 'Open Source, Academic Labs & Production Deployments',
    handle: 'github.com/mariaceciliacereno',
    focus: 'Clean TypeScript Architecture, Algorithms & Vercel/Netlify CI',
    url: 'https://github.com',
    highlights: [
      'Well-documented READMEs and modular commit history',
      'Automated builds targeting Vercel and Netlify edge networks',
      'Includes CS coursework, UI experiments & utility libraries',
    ],
  },
];
