export type ProjectCategory = 'all' | 'systems' | 'web' | 'clients';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  summary: string;
  problem: string;
  solution: string;
  decisions: string[];
  stack: string[];
  primaryLanguage: string;
  year: string;
  role?: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
  visualAccent: string;
  repoUrl?: string;
  liveUrl?: string;
  paperUrl?: string;
  stars?: number;
  forks?: number;
  award?: string;
}

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  size: number;
}

export interface SkillGroupItem {
  label: string;
  group: 'Frontend' | 'Backend & Data' | 'Systems & CV' | 'Offline & Tooling';
  relatedCategories: Exclude<ProjectCategory, 'all'>[];
}

export const PROFILE = {
  username: 'marcreantaso',
  fullName: 'Marc Gian R. Reantaso',
  displayFirst: 'MARC GIAN',
  displayLast: 'REANTASO',
  tagline: 'Computer Science & Systems Developer',
  heroKickerLeft: 'SYSTEMS DEVELOPER',
  heroKickerSub: 'CS RESEARCHER, PWA BUILDER',
  heroKickerRight: 'OPEN FOR INTERNSHIPS & PROJECTS',
  pullNote: 'Turning ideas into practical software systems.',
  bio: 'I build practical software systems that solve real problems, work in challenging environments, and turn ideas into working products.',
  location: 'Cabuyao, Laguna, Philippines',
  availability: 'Available Worldwide',
  email: 'reantasomarcgian@gmail.com',
  website: 'https://www.marcgianreantaso.dev/',
  websiteLabel: 'marcgianreantaso.dev',
  github: 'https://github.com/marcreantaso',
  githubLabel: 'github.com/marcreantaso',
  linkedin: 'https://linkedin.com/in/marc-gian-reantaso',
  linkedinLabel: 'linkedin.com/in/marc-gian-reantaso',
  facebook: 'https://www.facebook.com/share/19gqNAE1qS/?mibextid=wwXIfr',
  tiktok: 'https://www.tiktok.com/@spidrmrcz',
  certificatesDrive: 'https://drive.google.com/drive/folders/1AT3UlRhI-XjQyQSPWYO1AzwpqOTYdCtJ',
  portraitPath: '/src/assets/images/marc_github_avatar.png',
  footerDeskImage: '/src/assets/images/footer_laptop_desk_1798387311384.jpg',
  thesisTitle:
    'Translating Pseudocode to Python: An Algorithmic Approach to Automated Code Generation',
  thesisAuthors: 'Mark Andrew S. Bautista, Mikaella C. Daet, and Marc Gian R. Reantaso',
  thesisCitation:
    'Bautista, M. A. S., Daet, M. C., & Reantaso, M. G. R. (2026). Translating Pseudocode to Python: An Algorithmic Approach to Automated Code Generation. Zenodo. https://doi.org/10.5281/zenodo.24006170',
  thesisUrl: 'https://doi.org/10.5281/zenodo.24006170',
  contributionsLastYear: 827,
};

export const HERO_STATS = [
  { value: '827+', label: 'CONTRIBUTIONS', sublabel: 'THIS YEAR' },
  { value: '7', label: 'PUBLIC', sublabel: 'REPOSITORIES' },
  { value: '10+', label: 'DEPLOYED', sublabel: 'APPS & SITES' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pseudopy',
    index: '1',
    title: 'PSEUDOPY',
    subtitle: 'THESIS & COMPILER PWA',
    category: 'systems',
    featured: true,
    image: '/assets/aistudio/image_0b8bf2ef.png',
    imageAlt: 'PseudoPy developer pipeline translating pseudocode into executable Python in the browser',
    imageFit: 'cover',
    visualAccent: '#c81e24',
    summary:
      'A deterministic pseudocode-to-Python translator and offline-first Progressive Web App built for programming education and backed by published Zenodo thesis research.',
    problem:
      'Programming beginners struggle with translating algorithmic logic into valid Python syntax, especially in classrooms with unreliable internet connectivity.',
    solution:
      'Engineered a rule-based translator using Context-Free Grammar and Syntax-Directed Translation covering IF/ELSE, FOR, WHILE, FUNCTION, SET, and DISPLAY, paired with in-browser Python execution via Skulpt.',
    decisions: [
      'Service Worker and IndexedDB persistence allow full offline authoring and execution.',
      'Explains structural and syntax errors clearly instead of silently miscompiling invalid pseudocode.',
      'Role-based dashboards serve Student, Instructor, and Admin workflows inside one responsive PWA.',
    ],
    stack: ['JavaScript', 'Python', 'Skulpt', 'Service Worker', 'IndexedDB', 'CSS'],
    primaryLanguage: 'JavaScript',
    year: '2026',
    role: 'Co-author & Lead Developer',
    award: 'Published Zenodo Thesis (Nov 2026)',
    repoUrl: 'https://github.com/marcreantaso/PseudoPy',
    liveUrl: 'https://pseudopy.me',
    paperUrl: 'https://doi.org/10.5281/zenodo.24006170',
    stars: 1,
    forks: 4,
  },
  {
    id: 'pnc-gate-monitoring',
    index: '2',
    title: 'PNC GATE MONITORING',
    subtitle: 'CAMPUS ACCESS & COMPUTER VISION',
    category: 'systems',
    featured: true,
    image: '/assets/aistudio/image_b8898dc2.png',
    imageAlt: 'PnC Gate Access live face recognition monitoring dashboard running at campus gate console',
    imageFit: 'cover',
    visualAccent: '#dc2626',
    summary:
      'Full-stack campus gate entry/exit monitoring combining Laravel 11 + RFID/QR credential verification, Vue 3 operator consoles, and a loopback Python OpenCV YuNet + SFace vision service.',
    problem:
      'Campus gates need fast, auditable access logs alongside supplementary real-time visual monitoring without allowing unverified facial matches to bypass physical security rules.',
    solution:
      'Architected a three-service system: Laravel 11 + MySQL 8 as the sole access authority, Vue 3 + Pinia for live operator UI, and a stateless Python 3.12 vision pipeline (YuNet → quality gates → SFace → IoU/Kalman → 3-of-5 voting).',
    decisions: [
      'Recognition outputs informational labels only. Laravel with RFID and QR remain the sole authority for gate access.',
      'Loopback-only vision service (127.0.0.1) protected by shared secrets keeps biometric embeddings isolated.',
      'Single-process production mode compiles the Vue frontend directly into Laravel public assets.',
    ],
    stack: ['PHP', 'Laravel 11', 'Vue 3', 'TypeScript', 'Python', 'OpenCV', 'MySQL 8'],
    primaryLanguage: 'PHP',
    year: '2026',
    role: 'Systems Developer',
    repoUrl: 'https://github.com/marcreantaso/pnc-gate-monitoring',
    stars: 1,
    forks: 0,
  },
  {
    id: 'agriguard',
    index: '3',
    title: 'AGRIGUARD',
    subtitle: 'PRECISION AG IOT PLATFORM',
    category: 'web',
    featured: true,
    image: '/assets/aistudio/image_fc1fbf70.png',
    imageAlt: 'AgriGuard PH mobile app interface showing crop health gauges, daily scores, and leaf scan camera',
    imageFit: 'contain',
    imageBg: '#e8ecea',
    visualAccent: '#16a34a',
    summary:
      'Champion-winning mobile-first precision agriculture IoT dashboard for real-time crop analysis, soil sensor monitoring, field alerts, and analytics.',
    problem:
      'Farm teams need clear, mobile-ready visibility into changing sensor readings and actionable alerts without wrestling with fragmented infrastructure.',
    solution:
      'Rebuilt persistence and authentication into a unified Vercel full-stack deployment combining React + TypeScript PWA views, serverless API routes, Neon PostgreSQL, and Drizzle ORM.',
    decisions: [
      'Four normalized relational tables govern users, IoT devices, sensor readings, and field alerts.',
      'Password hashing with bcrypt and HTTP-only Secure JWT session cookies protect every authenticated action.',
      'Relative /api routes eliminate separate backend hosting and simplify preview deployments.',
    ],
    stack: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Neon PostgreSQL', 'Drizzle ORM'],
    primaryLanguage: 'TypeScript',
    year: '2026',
    role: 'Lead Developer',
    award: 'Champion, ACCS × Lucky Me Idea Noodling',
    repoUrl: 'https://github.com/marcreantaso/AgriGuard',
    liveUrl: 'https://agriguardph.vercel.app/login',
    stars: 1,
    forks: 0,
  },
  {
    id: 'gian-ai',
    index: '4',
    title: 'GIAN AI',
    subtitle: 'LET REVIEWER AND COMPANION',
    category: 'web',
    featured: true,
    image: '/assets/aistudio/image_286d7b13.png',
    imageAlt: 'Gian AI mobile screens showing check-in companion, passcode entry, LET Review coverage, and quiz explanations',
    imageFit: 'contain',
    imageBg: '#f3e9e7',
    visualAccent: '#a94858',
    summary:
      'A personal mobile web companion and Licensure Examination for Teachers (LET) reviewer featuring mood check-ins, mock exams, spaced review, flashcards, and clear Taglish explanations.',
    problem:
      'Preparing for the LET exam can feel overwhelming and isolating when reviewers only provide static answer keys with little guidance or motivation.',
    solution:
      'Built a warm, mobile-first companion app pairing passcode-protected check-in chats with structured LET Review tracks across General Education, Professional Education, Social Studies Major, and Teacher Interview practice.',
    decisions: [
      'Includes Mock Exam, Spaced Review, and Flashcards modes with daily goals and streak tracking.',
      'Instant answer feedback explains the concept behind each question in plain, encouraging language.',
      'Clean mobile-first interface designed specifically for quick phone study sessions.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    primaryLanguage: 'TypeScript',
    year: '2026',
    role: 'Creator & Developer',
    liveUrl: 'https://gian-ai-companion.vercel.app/',
  },
  {
    id: 'sakaylaguna',
    index: '5',
    title: 'SAKAYLAGUNA',
    subtitle: 'COMMUTER ROUTE AND FARE FINDER',
    category: 'web',
    featured: true,
    image: '/assets/aistudio/image_17f3e3a5.png',
    imageAlt: 'SakayLaguna route and fare finder preview displaying Laguna map corridors and regulated student fare breakdown',
    imageFit: 'contain',
    imageBg: '#0c0c0c',
    visualAccent: '#f59e0b',
    summary:
      'Transportation route and fare finder built for Laguna commuters covering jeepneys, modern PUJs, provincial buses, and TODA transfers with LTFRB-calibrated rates.',
    problem:
      'Local commuters often lack a centralized, trustworthy guide to Laguna transit corridors, transfers, and discounted fares.',
    solution:
      'Designed and deployed a map-enabled commuter platform highlighting cheapest, fastest, and direct routes alongside official student, senior, and PWD fare breakdowns.',
    decisions: [
      'Calibrates jeepney, modern PUJ, and provincial bus corridors with municipal TODA estimates clearly marked.',
      'Mobile-first interface supports quick route lookup, saved rides, and community fare reporting.',
    ],
    stack: ['React', 'TypeScript', 'Maps', 'Vercel'],
    primaryLanguage: 'TypeScript',
    year: '2026',
    role: 'Creator & Developer',
    liveUrl: 'https://sakaylaguna.vercel.app/',
  },
  {
    id: 'cadet',
    index: '6',
    title: 'CADET',
    subtitle: 'CAREER DIGITAL TWIN',
    category: 'web',
    image: '/src/assets/images/project_cadet_1798387313673.jpg',
    imageAlt: 'Angled laptop on dark basalt showing geometric career readiness alignment diagram',
    visualAccent: '#e4e4e7',
    summary:
      'A local-first career digital twin featuring an explainable five-signal alignment score, What-If simulator, and 14-day ACTOR experiment tracker.',
    problem:
      'Opaque career recommendation tools ask users to trust black-box scores without showing what evidence or skill gaps actually drive the result.',
    solution:
      'Modeled explicit alignment weights (skill match 40%, project evidence 25%, experience 15%, ACTOR progress 10%, and declared intent 10%), persisted locally via Dexie and IndexedDB with zero account requirement.',
    decisions: [
      'What-If simulations execute on an isolated copy of user data and never mutate saved records.',
      'Validated JSON backup/restore (up to 5 MB) runs inside one atomic IndexedDB transaction with rollback.',
      'Comprehensive Vitest test suite validates create flows, evidence linking, scoring math, and snapshots.',
    ],
    stack: ['TypeScript', 'React', 'Vite', 'Dexie', 'IndexedDB', 'Vitest'],
    primaryLanguage: 'TypeScript',
    year: '2026',
    role: 'Creator & Engineer',
    repoUrl: 'https://github.com/marcreantaso/CaDeT',
    liveUrl: 'https://cadetorg.vercel.app',
    stars: 1,
    forks: 0,
  },
  {
    id: 'opencv-yunet-sface',
    index: '7',
    title: 'OPENCV YUNET + SFACE',
    subtitle: 'CPU-FRIENDLY REAL-TIME CV',
    category: 'systems',
    visualAccent: '#b91c1c',
    summary:
      'Lightweight, CPU-friendly real-time face detection and recognition pipeline powered by OpenCV ONNX models (YuNet + SFace), engineered for low-resource laptops without a GPU.',
    problem:
      'Many face recognition demos require CUDA GPUs and heavy dependencies, making them impractical on student laptops and modest edge hardware.',
    solution:
      'Assembled compact ONNX inference scripts (detect_faces.py, recognize_faces.py) benchmarked to run smoothly on a Lenovo B590 with 8 GB RAM and zram on Linux Mint.',
    decisions: [
      'Pre-packaged YuNet (2023mar) and SFace (2021dec) ONNX weights avoid heavy deep learning framework installs.',
      'Simple CSV-backed enrollment directory makes local testing and prototyping repeatable.',
    ],
    stack: ['Python', 'OpenCV', 'ONNX', 'YuNet', 'SFace', 'Linux'],
    primaryLanguage: 'Python',
    year: '2026',
    role: 'Author',
    repoUrl: 'https://github.com/marcreantaso/OpenCV-YuNET-SFACE',
    stars: 0,
    forks: 0,
  },
  {
    id: 'swynex-review',
    index: '8',
    title: 'SWYNEX REVIEW LITERATURE',
    subtitle: 'BIOPROCESS VALIDATION PIPELINE',
    category: 'systems',
    visualAccent: '#a1a1aa',
    summary:
      'Reproducible Python data validation and summary workflow paired with a cited Quality by Design (QbD) bioprocess fermentation literature review.',
    problem:
      'Synthetic fermentation practice datasets require rigorous schema validation, missing-value auditing, and constraint verification before analysis.',
    solution:
      'Structured an immutable original to working to output pipeline with five executed validation test cases (T1 to T5), console logs, rejected row isolation, and summary CSV outputs.',
    decisions: [
      'Strict separation keeps raw inputs untouched while logging all assumptions and change notes.',
      'Automated test fixtures verify header-only, missing values, constraint violations, wrong columns, and duplicates.',
    ],
    stack: ['Python', 'CSV Pipeline', 'Data Validation', 'Testing', 'QbD'],
    primaryLanguage: 'Python',
    year: '2026',
    role: 'Intern / Researcher',
    repoUrl: 'https://github.com/marcreantaso/SWYNEX-Review-literature',
    stars: 1,
    forks: 0,
  },
  {
    id: 'wastelink-ph',
    index: '9',
    title: 'WASTELINK PH',
    subtitle: 'OFFLINE-FIRST FIELD PWA',
    category: 'web',
    visualAccent: '#71717a',
    summary:
      'An offline-first Progressive Web App tailored for informal waste pickers operating on low-end Android and iOS devices in low-connectivity environments.',
    problem:
      'Field collection records are easily lost when mobile signal drops, and bloated frontend bundles perform poorly on budget smartphones.',
    solution:
      'Built a thumb-first, safe-area-aware interface in lean CSS backed by a custom Service Worker and IndexedDB storage for reliable offline capture.',
    decisions: [
      'Minimal dependency footprint keeps initial download and install sizes compact.',
      'Safe-area-aware layouts respect mobile notches and one-handed operation.',
    ],
    stack: ['React 18', 'Vite', 'IndexedDB', 'Service Worker', 'CSS'],
    primaryLanguage: 'JavaScript',
    year: '2026',
    role: 'Developer',
    liveUrl: 'https://wastelinkph.vercel.app/dashboard',
  },
  {
    id: 'fruit-tuu-bites',
    index: '10',
    title: 'FRUIT-TUU BITES',
    subtitle: 'CO-FOUNDED FOOD STOREFRONT',
    category: 'clients',
    visualAccent: '#c81e24',
    summary:
      'Online storefront and streamlined box-ordering flow for Fruit-Tuu Bites, a handmade puto business co-founded by Marc.',
    problem:
      'Customers needed a frictionless way to pick ube, pandan, and mango puto boxes and calculate totals before sending an order message.',
    solution:
      'Crafted a zero-dependency HTML/CSS/JS storefront with live box counts, peso totals, pickup/delivery form inputs, and one-click ready-to-send order summaries.',
    decisions: [
      'Removes checkout account friction by generating a clean structured message owners can fulfill immediately.',
      'Zero framework overhead guarantees instant mobile loading on local data plans.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    primaryLanguage: 'JavaScript',
    year: '2026',
    role: 'Co-founder & Developer',
    liveUrl: 'https://www.fruituubites.tech/',
  },
  {
    id: 'gian-wealth',
    index: '11',
    title: 'GIAN WEALTH',
    subtitle: 'PERSONAL FINANCE TRACKER',
    category: 'web',
    visualAccent: '#52525b',
    summary:
      'A focused personal finance and net-worth tracker built to keep everyday accounts and overall balances clear at a glance.',
    problem:
      'Generic budgeting tools bury essential net-worth clarity under complex configuration screens.',
    solution:
      'Shipped a lightweight, fast web tracker live on Vercel focused on quick tracking and straightforward net-worth visibility.',
    decisions: ['Streamlined dashboard keeps primary balance and entry workflows one tap away.'],
    stack: ['React', 'TypeScript', 'Vercel'],
    primaryLanguage: 'TypeScript',
    year: '2026',
    role: 'Creator',
    liveUrl: 'https://gianwealth.vercel.app',
  },
  {
    id: 'tipsy-bean',
    index: '12',
    title: 'TIPSY BEAN',
    subtitle: 'COFFEE SHOP WEBSITE',
    category: 'clients',
    visualAccent: '#a1a1aa',
    summary:
      'Brand-forward business website developed for Tipsy Bean in Cabuyao to establish its digital presence and showcase its menu.',
    problem:
      'Local cafes rely on approachable, mobile-ready online storefronts to turn social media visitors into walk-in customers.',
    solution:
      'Delivered a clean responsive site highlighting the coffee shop’s identity, drinks, and visit details.',
    decisions: ['Lightweight static delivery ensures fast mobile load times from social links.'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    primaryLanguage: 'HTML',
    year: '2026',
    role: 'Web Developer',
    liveUrl: 'https://tipsybeancabuyao.vercel.app',
  },
  {
    id: 'cafe-41',
    index: '13',
    title: 'CAFE 41 BY CT',
    subtitle: 'COFFEE SHOP WEBSITE',
    category: 'clients',
    visualAccent: '#71717a',
    summary:
      'Dedicated digital experience developed for Cafe 41 by CT to showcase its coffee offerings and strengthen local discovery.',
    problem:
      'Independent coffee shops need a polished web presence beyond social media feeds.',
    solution:
      'Designed and launched a tailored responsive storefront focused on atmosphere, offerings, and mobile browsing.',
    decisions: ['Clear visual hierarchy tailored for quick mobile scanning.'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    primaryLanguage: 'HTML',
    year: '2026',
    role: 'Web Developer',
    liveUrl: 'https://cafe41-xi.vercel.app',
  },
  {
    id: 'army-milktea',
    index: '14',
    title: 'ARMY MILKTEA',
    subtitle: 'MILK TEA SHOP WEBSITE',
    category: 'clients',
    visualAccent: '#b91c1c',
    summary:
      'Product-focused website created for Army Milktea to strengthen its online identity and highlight signature beverages.',
    problem:
      'Growing drink brands benefit from an organized catalog website to showcase flavors clearly.',
    solution:
      'Built a fast, mobile-first business website deployed on Vercel.',
    decisions: ['Optimized media framing for quick menu browsing on phones.'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    primaryLanguage: 'HTML',
    year: '2026',
    role: 'Web Developer',
    liveUrl: 'https://armymilkteaph.vercel.app',
  },
];

export const FALLBACK_GITHUB_REPOS: GitHubRepoSummary[] = [
  {
    name: 'marcreantaso',
    description: 'Personal portfolio website and automated animated SVG GitHub profile README.',
    html_url: 'https://github.com/marcreantaso/marcreantaso',
    homepage: 'https://marcreantaso.vercel.app',
    language: 'HTML',
    stargazers_count: 1,
    forks_count: 0,
    pushed_at: '2026-12-27T10:14:09Z',
    size: 3990,
  },
  {
    name: 'pnc-gate-monitoring',
    description: 'Real-time campus gate access and monitoring with Laravel 11, Vue 3, and OpenCV face recognition.',
    html_url: 'https://github.com/marcreantaso/pnc-gate-monitoring',
    homepage: null,
    language: 'PHP',
    stargazers_count: 1,
    forks_count: 0,
    pushed_at: '2026-12-23T07:37:08Z',
    size: 16911,
  },
  {
    name: 'OpenCV-YuNET-SFACE',
    description: 'Lightweight, CPU-friendly real-time face detection and recognition built with OpenCV (YuNet + SFace).',
    html_url: 'https://github.com/marcreantaso/OpenCV-YuNET-SFACE',
    homepage: null,
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-12-22T14:47:27Z',
    size: 35417,
  },
  {
    name: 'SWYNEX-Review-literature',
    description: 'Bioprocess fermentation literature review and reproducible Python data validation pipeline.',
    html_url: 'https://github.com/marcreantaso/SWYNEX-Review-literature',
    homepage: null,
    language: 'Python',
    stargazers_count: 1,
    forks_count: 0,
    pushed_at: '2026-12-06T18:10:28Z',
    size: 21,
  },
  {
    name: 'PseudoPy',
    description: 'Rule-based pseudocode-to-Python translator and offline-first PWA powered by Skulpt.',
    html_url: 'https://github.com/marcreantaso/PseudoPy',
    homepage: 'https://pseudopy.me',
    language: 'JavaScript',
    stargazers_count: 1,
    forks_count: 4,
    pushed_at: '2026-11-06T11:05:09Z',
    size: 37017,
  },
  {
    name: 'CaDeT',
    description: 'Local-first Career Digital Twin with explainable 5-signal alignment scoring and What-If simulator.',
    html_url: 'https://github.com/marcreantaso/CaDeT',
    homepage: 'https://cadetorg.vercel.app',
    language: 'TypeScript',
    stargazers_count: 1,
    forks_count: 0,
    pushed_at: '2026-09-18T09:13:42Z',
    size: 654,
  },
  {
    name: 'AgriGuard',
    description: 'Mobile-first agricultural IoT dashboard with Neon PostgreSQL, Drizzle ORM, and JWT auth.',
    html_url: 'https://github.com/marcreantaso/AgriGuard',
    homepage: 'https://agriguard-three.vercel.app',
    language: 'TypeScript',
    stargazers_count: 1,
    forks_count: 0,
    pushed_at: '2026-09-09T14:40:58Z',
    size: 519,
  },
];

export const EDUCATION_ITEMS = [
  {
    title: 'B.S. in Computer Science',
    org: 'Pamantasan ng Cabuyao, College of Computing Studies',
    period: 'ONGOING',
    detail: 'Algorithms, data structures, compiler design, and software engineering.',
  },
  {
    title: 'Champion, Idea Noodling Competition',
    org: 'The Great Flavor Byte (ACCS × Lucky Me), AgriGuard',
    period: '2026',
    detail: 'Also presented PseudoPy and AgriGuard at regional tech showcases.',
  },
  {
    title: 'Published Bachelor’s Thesis',
    org: 'Zenodo, PseudoPy Automated Code Generation',
    period: 'NOV 2026',
    detail: 'DOI: 10.5281/zenodo.24006170',
  },
];

export const CERTIFICATIONS = [
  {
    name: 'Cisco Networking Academy (5 Tracks)',
    detail: 'Hardware, Data Analytics, Cybersecurity, Data Science, IoT',
    date: 'FEB 2026',
  },
  {
    name: 'AWS Training & Certification',
    detail: 'Introduction to Amazon EC2',
    date: 'SEP 2026',
  },
  {
    name: 'Wadhwani Foundation',
    detail: 'Ignite Philippines (42 Hours)',
    date: 'MAR 2026',
  },
  {
    name: 'Udemy Learnify IT',
    detail: 'Build 11 JavaScript Apps & Web JS BootCamp',
    date: 'FEB 2026',
  },
];

export const SKILLS: SkillGroupItem[] = [
  { label: 'TYPESCRIPT', group: 'Frontend', relatedCategories: ['web', 'systems'] },
  { label: 'JAVASCRIPT', group: 'Frontend', relatedCategories: ['web', 'systems', 'clients'] },
  { label: 'REACT 18/19', group: 'Frontend', relatedCategories: ['web'] },
  { label: 'VUE 3', group: 'Frontend', relatedCategories: ['systems'] },
  { label: 'PYTHON', group: 'Systems & CV', relatedCategories: ['systems'] },
  { label: 'OPENCV', group: 'Systems & CV', relatedCategories: ['systems'] },
  { label: 'PHP / LARAVEL', group: 'Backend & Data', relatedCategories: ['systems'] },
  { label: 'NODE.JS', group: 'Backend & Data', relatedCategories: ['web'] },
  { label: 'POSTGRESQL', group: 'Backend & Data', relatedCategories: ['web'] },
  { label: 'MYSQL', group: 'Backend & Data', relatedCategories: ['systems'] },
  { label: 'DRIZZLE ORM', group: 'Backend & Data', relatedCategories: ['web'] },
  { label: 'INDEXEDDB / PWA', group: 'Offline & Tooling', relatedCategories: ['web', 'systems'] },
  { label: 'TAILWIND CSS', group: 'Frontend', relatedCategories: ['web', 'clients'] },
  { label: 'VITE / VITEST', group: 'Offline & Tooling', relatedCategories: ['web', 'systems'] },
  { label: 'DOCKER / LINUX', group: 'Systems & CV', relatedCategories: ['systems'] },
  { label: 'GIT / ACTIONS', group: 'Offline & Tooling', relatedCategories: ['systems', 'web', 'clients'] },
];

export const WORK_PROCESS = [
  {
    step: '1',
    title: 'DISCOVER',
    description: 'Understanding goals, real-world constraints, connectivity limits, and user requirements.',
    icon: 'search' as const,
  },
  {
    step: '2',
    title: 'ARCHITECT',
    description: 'Designing relational schemas, offline-first storage, API contracts, and clean UI flows.',
    icon: 'lightbulb' as const,
  },
  {
    step: '3',
    title: 'BUILD',
    description: 'Shipping maintainable code across React, TypeScript, Vue, Laravel, and Python/OpenCV.',
    icon: 'code' as const,
  },
  {
    step: '4',
    title: 'VERIFY',
    description: 'Validating behavior with Vitest, strict type checking, and edge-case test datasets.',
    icon: 'shield' as const,
  },
  {
    step: '5',
    title: 'DEPLOY',
    description: 'Launching resilient PWAs and cloud apps built for everyday users and modest hardware.',
    icon: 'send' as const,
  },
];

export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3b82f6',
  JavaScript: '#eab308',
  Python: '#22c55e',
  PHP: '#8b5cf6',
  Vue: '#10b981',
  HTML: '#c81e24',
  CSS: '#ec4899',
};
