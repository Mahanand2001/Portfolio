export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const HERO_DATA = {
  name: "MAHANAND SHARMA",
  role: "Software Engineer",
  stack: "React.js | Next.js | MERN Stack",
  headline: "Engineering Digital Experiences That Feel Extraordinary.",
  supportingText:
    "I build scalable, high-performance web applications with modern frontend technologies, immersive interfaces, and a focus on exceptional user experiences.",
  availability: "Available for opportunities",
  resumePath: "/Mahanand_Sharma_Resume.pdf",
};

export const ABOUT_DATA = {
  title: "Beyond The Code.",
  paragraphs: [
    "I'm Mahanand Sharma, a Software Engineer and MERN Stack Developer with professional experience at Tata Consultancy Services. I specialize in creating scalable, responsive, and high-performance web applications using React.js, Next.js, Node.js, and modern JavaScript technologies.",
    "My experience includes developing enterprise-grade frontend applications, integrating REST APIs, optimizing application performance, implementing state management, and building tools that streamline production support workflows.",
    "I enjoy transforming complex requirements into elegant, intuitive, and efficient digital experiences. My approach combines engineering precision with a strong appreciation for modern UI/UX design.",
  ],
  floatingTech: [
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "TanStack Query",
    "MongoDB",
    "Three.js",
    "Tailwind CSS",
  ],
};

export interface ExperienceMetric {
  value: number;
  suffix: string;
  label: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  duration: string;
  description: string;
  metrics: ExperienceMetric[];
  achievements: string[];
}

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    company: "Tata Consultancy Services (TCS)",
    role: "Software Engineer – Frontend (React.js / Next.js)",
    location: "Belapur, Navi Mumbai",
    duration: "August 2024 – October 2025",
    description:
      "Worked on enterprise production support automation applications, developing and maintaining React.js and Next.js applications to improve operational efficiency for production support engineers.",
    metrics: [
      { value: 3, suffix: "+", label: "Production Apps" },
      { value: 30, suffix: "%", label: "Performance Boost" },
      { value: 50, suffix: "+", label: "Engineers Supported" },
      { value: 20, suffix: "%", label: "Backlog Reduction" },
    ],
    achievements: [
      "Developed and maintained 3+ production-grade React.js/Next.js applications.",
      "Improved application performance by 30%.",
      "Supported workflows for 50+ production support engineers.",
      "Implemented REST API integrations and TanStack Query state management.",
      "Improved data consistency by 15% across enterprise dashboards.",
      "Built responsive and cross-browser-compatible UI components.",
      "Optimized frontend performance using code splitting, lazy loading, and caching.",
      "Reduced issue identification time by 12%.",
      "Collaborated in Agile/Scrum teams, code reviews, and sprint planning.",
      "Contributed to reducing the sprint backlog by 20%.",
    ],
  },
];

export interface SkillCategory {
  id: string;
  title: string;
  accent: string;
  description: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    accent: "#22d3ee",
    description: "Modern component architectures, rendering strategies, and responsive UI engineering.",
    items: [
      "React.js",
      "Next.js",
      "JavaScript ES6+",
      "TypeScript",
      "HTML5",
      "CSS3",
      "React Hooks",
      "SSR",
      "SSG",
      "ISR",
      "Angular Basics",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    accent: "#3b82f6",
    description: "Scalable RESTful services, authentication flows, and resilient server logic.",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "Cookies",
      "Sessions",
      "Async/Await",
      "Error Handling",
    ],
  },
  {
    id: "database",
    title: "Database",
    accent: "#8b5cf6",
    description: "Relational and document data modeling with performant query patterns.",
    items: ["MongoDB", "MySQL", "Supabase", "PostgreSQL", "Redis Basics"],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    accent: "#06b6d4",
    description: "Cloud deployment, version control workflows, and containerization fundamentals.",
    items: [
      "AWS EC2",
      "AWS S3",
      "Vercel",
      "Git",
      "GitHub",
      "CI/CD Basics",
      "Docker Basics",
    ],
  },
  {
    id: "tools",
    title: "Tools & Libraries",
    accent: "#60a5fa",
    description: "State management, testing, API inspection, and design collaboration.",
    items: [
      "TanStack Query",
      "Redux",
      "Zustand",
      "Jest",
      "Postman",
      "VS Code",
      "Figma",
    ],
  },
  {
    id: "concepts",
    title: "Core Concepts",
    accent: "#a78bfa",
    description: "Engineering fundamentals for maintainable, high-throughput web systems.",
    items: [
      "Frontend Architecture",
      "Performance Optimization",
      "Data Fetching",
      "Caching",
      "Agile/Scrum",
      "Data Structures",
      "Algorithms",
      "System Design Basics",
    ],
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  features: string[];
  impact?: string;
  liveDemoUrl?: string;
  backendUrl?: string;
  githubUrl?: string;
  accentFrom: string;
  accentTo: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "plume-post",
    title: "Plume Post",
    subtitle: "Social Media Web Application",
    description:
      "A full-stack MERN social media platform featuring JWT authentication, post creation, image uploads, and interactive feeds. Designed with reusable components, optimized database schemas, and responsive UI workflows.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "REST APIs",
    ],
    features: [
      "JWT authentication",
      "Post creation",
      "Image uploads",
      "Interactive feeds",
      "REST API integration",
      "Responsive UI",
    ],
    liveDemoUrl: "https://plumepost.netlify.app/",
    backendUrl: "https://plume-post-mern.onrender.com/",
    accentFrom: "#22d3ee",
    accentTo: "#3b82f6",
  },
  {
    id: "project-sync-up",
    title: "Project Sync Up",
    subtitle: "College Project Management System",
    description:
      "A college project management platform designed to digitalize manual academic project coordination and simplify collaboration between students, project guides, and faculty.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    features: [
      "Student group management",
      "Project guide assignment",
      "Task management",
      "Progress tracking",
      "Role-based access control",
      "Student and faculty dashboards",
    ],
    impact:
      "Designed to support 200+ students and reduce administrative coordination time by 40%.",
    accentFrom: "#3b82f6",
    accentTo: "#8b5cf6",
  },
];

export const EDUCATION_DATA = {
  degree: "Bachelor of Engineering in Computer Science",
  institution: "Terna Engineering College, Navi Mumbai",
  graduation: "2024",
  coursework: [
    "Data Structures & Algorithms",
    "Database Management Systems",
    "Software Engineering",
    "Web Development",
    "Operating Systems",
    "Computer Networks",
    "Object-Oriented Programming",
  ],
};

export interface CertificationItem {
  title: string;
  issuer: string;
  status: string;
}

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    status: "Or Pursuing",
  },
  {
    title: "Meta Front-End Developer Professional Certificate",
    issuer: "Meta",
    status: "Verified Certificate",
  },
  {
    title: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    status: "Verified Certificate",
  },
  {
    title: "Responsive Web Design Certification",
    issuer: "freeCodeCamp",
    status: "Verified Certificate",
  },
];

export const CONTACT_DATA = {
  title: "Let's Build Something Exceptional.",
  supportingText:
    "I'm open to exciting opportunities, innovative projects, and collaborations where technology meets creativity.",
  email: "Sharmamahanand387@gmail.com",
  linkedin: "https://www.linkedin.com/in/mahanandsharma/",
  github: "https://github.com/mahanandsharma",
  location: "Thane, Maharashtra, India",
  footerText: "Designed & Developed by Mahanand Sharma.",
};

export type ExperienceId =
  | "aesthetic"
  | "futuristic"
  | "pixel"
  | "swiss"
  | "creative"
  | "terminal"
  | "dimension";

export interface ExperienceConfigItem {
  id: ExperienceId;
  name: string;
  tagline: string;
  description: string;
  enabled: boolean;
  order: number;
  accentColor: string;
  previewBg: string;
  customHeroHeadline?: string;
}

export interface ExperienceManagerConfig {
  defaultExperienceId: ExperienceId;
  items: ExperienceConfigItem[];
}

export interface PortfolioContent {
  hero: {
    name: string;
    role: string;
    stack: string;
    headline: string;
    supportingText: string;
    availability: string;
    resumePath: string;
  };
  about: {
    title: string;
    paragraphs: string[];
    floatingTech: string[];
  };
  experience: ExperienceItem[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  education: {
    degree: string;
    institution: string;
    graduation: string;
    coursework: string[];
  };
  certifications: CertificationItem[];
  contact: {
    title: string;
    supportingText: string;
    email: string;
    linkedin: string;
    github: string;
    location: string;
    footerText: string;
  };
  experiences: ExperienceManagerConfig;
}

export const DEFAULT_EXPERIENCE_CONFIG: ExperienceManagerConfig = {
  defaultExperienceId: "futuristic",
  items: [
    {
      id: "aesthetic",
      name: "THE AESTHETE",
      tagline: "Aesthetic / Editorial",
      description:
        "Warm off-white canvas, luxury serif typography, and magazine-inspired case studies.",
      enabled: true,
      order: 1,
      accentColor: "#7c6855",
      previewBg: "#f6f2eb",
      customHeroHeadline:
        "Crafting digital experiences through code and creativity.",
    },
    {
      id: "futuristic",
      name: "NEO DIGITAL",
      tagline: "Futuristic / Ultra Modern",
      description:
        "Deep obsidian 3D WebGL universe with electric cyan, violet lighting, and glassmorphism.",
      enabled: true,
      order: 2,
      accentColor: "#22d3ee",
      previewBg: "#04060b",
      customHeroHeadline: "ENGINEERING THE DIGITAL FUTURE.",
    },
    {
      id: "pixel",
      name: "PIXELVERSE",
      tagline: "Pixel Art / Retro Gaming",
      description:
        "Playable 8-bit retro RPG HUD with pixel sprites, sound effects, and mission logs.",
      enabled: true,
      order: 3,
      accentColor: "#39ff14",
      previewBg: "#0c0e1d",
      customHeroHeadline:
        "FULL-STACK DEVELOPER | LEVEL UP YOUR DIGITAL EXPERIENCE",
    },
    {
      id: "swiss",
      name: "GRID SYSTEM",
      tagline: "Swiss / Minimalist Tech",
      description:
        "Architectural 12-column white grid, stark black grotesque type, and Swiss red accents.",
      enabled: true,
      order: 4,
      accentColor: "#dc2626",
      previewBg: "#ffffff",
      customHeroHeadline: "MAHANAND SHARMA / SOFTWARE ENGINEER",
    },
    {
      id: "creative",
      name: "CREATIVE CHAOS",
      tagline: "Creative / Experimental",
      description:
        "Kinetic oversized typography, asymmetric collage layouts, and bold neon-coral contrast.",
      enabled: true,
      order: 5,
      accentColor: "#d9ff00",
      previewBg: "#111111",
      customHeroHeadline: "THINK. BUILD. BREAK. CREATE.",
    },
    {
      id: "terminal",
      name: "DEV TERMINAL",
      tagline: "Terminal / Developer OS",
      description:
        "Interactive CLI operating system with live commands, boot sequence, and code aesthetics.",
      enabled: true,
      order: 6,
      accentColor: "#4ade80",
      previewBg: "#0a0e12",
      customHeroHeadline: "$ whoami -> Mahanand Sharma",
    },
    {
      id: "dimension",
      name: "DIMENSION",
      tagline: "Premium 3D / Immersive",
      description:
        "Deep graphite spatial storytelling with metallic silver 3D scenes and blue rim lighting.",
      enabled: true,
      order: 7,
      accentColor: "#38bdf8",
      previewBg: "#0a0c10",
      customHeroHeadline: "BEYOND THE INTERFACE.",
    },
  ],
};

export const DEFAULT_PORTFOLIO_CONTENT: PortfolioContent = {
  hero: HERO_DATA,
  about: ABOUT_DATA,
  experience: EXPERIENCE_DATA,
  skills: SKILL_CATEGORIES,
  projects: PROJECTS_DATA,
  education: EDUCATION_DATA,
  certifications: CERTIFICATIONS_DATA,
  contact: CONTACT_DATA,
  experiences: DEFAULT_EXPERIENCE_CONFIG,
};

