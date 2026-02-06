// Mock data for Fullstack Mobile Developer Portfolio

export const personalInfo = {
  name: "Alex Chen",
  role: "Fullstack Mobile Developer",
  tagline: "Building high-performance mobile experiences with clean architecture.",
  email: "alex@devportfolio.io",
  location: "San Francisco, CA",
  availability: "Open to opportunities",
  yearsExperience: 6,
  resumeUrl: "#",
  socialLinks: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
};

export const bio = `I'm a fullstack mobile developer specializing in React Native, Flutter, and native iOS/Android development. With 6+ years of experience shipping production apps used by millions, I focus on performance optimization, clean architecture, and seamless user experiences.

I've led mobile teams at startups and enterprise companies, delivering apps that have processed over $50M in transactions and maintained 4.8+ star ratings. My approach combines technical excellence with a deep understanding of mobile UX patterns.`;

export const quickFacts = [
  { label: "Location", value: "San Francisco, CA", icon: "MapPin" },
  { label: "Experience", value: "6+ Years", icon: "Briefcase" },
  { label: "Availability", value: "Open to Work", icon: "CheckCircle" },
  { label: "Apps Shipped", value: "15+ Production", icon: "Smartphone" },
];

export const skills = {
  "Mobile Development": [
    "React Native",
    "Flutter",
    "Swift",
    "Kotlin",
    "iOS",
    "Android",
    "Expo",
  ],
  Frontend: [
    "React",
    "TypeScript",
    "Next.js",
    "TailwindCSS",
    "Redux",
    "Zustand",
  ],
  Backend: [
    "Node.js",
    "Python",
    "FastAPI",
    "GraphQL",
    "REST APIs",
    "PostgreSQL",
    "MongoDB",
  ],
  DevOps: [
    "Firebase",
    "AWS",
    "CI/CD",
    "GitHub Actions",
    "Fastlane",
    "App Store Connect",
  ],
  Tools: [
    "Git",
    "Figma",
    "Jira",
    "Xcode",
    "Android Studio",
    "VS Code",
  ],
};

export const projects = [
  {
    id: 1,
    title: "FinanceFlow",
    description:
      "Mobile banking app with biometric auth, real-time transactions, and investment tracking.",
    value: "Processed $50M+ in transactions with 99.9% uptime",
    stack: ["React Native", "Node.js", "PostgreSQL", "Plaid API"],
    role: "Lead Mobile Developer",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    image: "/api/placeholder/600/400",
    metrics: ["2M+ downloads", "4.8★ rating", "<100ms response"],
  },
  {
    id: 2,
    title: "HealthPulse",
    description:
      "Telemedicine platform with video consultations, prescription management, and health tracking.",
    value: "Reduced patient wait times by 73%",
    stack: ["Flutter", "Firebase", "WebRTC", "HL7 FHIR"],
    role: "Fullstack Developer",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    image: "/api/placeholder/600/400",
    metrics: ["500K users", "HIPAA compliant", "24/7 availability"],
  },
  {
    id: 3,
    title: "DeliverEase",
    description:
      "Last-mile delivery app with real-time tracking, route optimization, and driver management.",
    value: "Increased delivery efficiency by 42%",
    stack: ["React Native", "GraphQL", "Redis", "Google Maps"],
    role: "Mobile Architect",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    image: "/api/placeholder/600/400",
    metrics: ["1M+ deliveries", "Real-time GPS", "Offline support"],
  },
  {
    id: 4,
    title: "FitTrack Pro",
    description:
      "AI-powered fitness app with workout plans, progress tracking, and social challenges.",
    value: "85% user retention after 30 days",
    stack: ["Swift", "CoreML", "HealthKit", "CloudKit"],
    role: "iOS Developer",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    image: "/api/placeholder/600/400",
    metrics: ["Featured by Apple", "4.9★ rating", "50K+ MAU"],
  },
  {
    id: 5,
    title: "TaskBoard",
    description:
      "Collaborative project management app with offline sync, real-time updates, and integrations.",
    value: "Adopted by 200+ teams within 3 months",
    stack: ["Kotlin", "Jetpack Compose", "Room", "WebSocket"],
    role: "Android Lead",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    image: "/api/placeholder/600/400",
    metrics: ["Offline-first", "<2s sync", "Zero data loss"],
  },
];

export const experience = [
  {
    id: 1,
    role: "Senior Mobile Engineer",
    company: "TechCorp Inc.",
    period: "2022 - Present",
    description:
      "Leading mobile development for flagship fintech products serving 2M+ users.",
    achievements: [
      "Architected React Native app reducing crash rate by 94%",
      "Implemented CI/CD pipeline cutting release time from 2 days to 2 hours",
      "Mentored team of 5 junior developers",
      "Drove adoption of TypeScript across mobile codebase",
    ],
  },
  {
    id: 2,
    role: "Mobile Developer",
    company: "HealthTech Startup",
    period: "2020 - 2022",
    description:
      "Built HIPAA-compliant telemedicine platform from ground up.",
    achievements: [
      "Developed Flutter app achieving 4.8★ rating on both stores",
      "Integrated WebRTC for real-time video consultations",
      "Reduced app size by 60% through code splitting",
      "Implemented offline-first architecture for rural areas",
    ],
  },
  {
    id: 3,
    role: "Junior Developer",
    company: "Digital Agency",
    period: "2019 - 2020",
    description:
      "Developed mobile solutions for diverse client portfolio.",
    achievements: [
      "Shipped 8 production apps across iOS and Android",
      "Introduced automated testing reducing QA time by 40%",
      "Built reusable component library used across projects",
    ],
  },
];

export const caseStudies = [
  {
    id: 1,
    title: "Scaling FinanceFlow to 2M Users",
    problem:
      "The existing app struggled with performance issues during peak hours, with crash rates exceeding 5% and user complaints about slow transaction processing.",
    constraints:
      "Limited timeline of 8 weeks, no downtime allowed during migration, must maintain backward compatibility with existing user data.",
    approach:
      "Implemented lazy loading and code splitting, migrated to a more efficient state management solution, optimized database queries, and introduced a caching layer.",
    result:
      "Reduced crash rate to 0.3%, improved transaction speed by 340%, achieved 99.9% uptime, and increased user retention by 28%.",
  },
  {
    id: 2,
    title: "Building Offline-First Healthcare App",
    problem:
      "Rural healthcare workers needed access to patient data in areas with unreliable connectivity, existing web-based solution was unusable.",
    constraints:
      "HIPAA compliance required, must work with legacy backend systems, support for devices 5+ years old, minimal training for non-technical staff.",
    approach:
      "Designed offline-first architecture with conflict resolution, implemented end-to-end encryption, built progressive sync system that prioritizes critical data.",
    result:
      "Enabled healthcare delivery to 50K+ patients in remote areas, reduced data entry errors by 67%, achieved 100% HIPAA audit compliance.",
  },
];

export const testimonials = [
  {
    id: 1,
    quote:
      "Alex transformed our mobile strategy. The app performance improvements alone saved us $200K in support costs.",
    author: "Sarah Mitchell",
    role: "CTO",
    company: "TechCorp Inc.",
  },
  {
    id: 2,
    quote:
      "Exceptional technical skills combined with great communication. Alex explains complex mobile architecture in ways everyone understands.",
    author: "David Park",
    role: "Product Manager",
    company: "HealthTech Startup",
  },
  {
    id: 3,
    quote:
      "The best mobile developer I've worked with. Delivered ahead of schedule with fewer bugs than any project I've managed.",
    author: "Jennifer Wu",
    role: "Engineering Director",
    company: "Digital Agency",
  },
];

export const terminalLines = [
  "$ deploying to production...",
  "[SUCCESS] Build completed in 2.3s",
  "$ running test suite...",
  "[PASS] 847 tests passed, 0 failed",
  "$ checking app performance...",
  "[INFO] Latency: 42ms | Uptime: 99.9%",
  "$ scanning for vulnerabilities...",
  "[SECURE] No critical issues found",
  "$ syncing with backend...",
  "[OK] API response time: 89ms",
];

export const commandPaletteItems = [
  { id: "hero", label: "Go to Hero", section: "hero", shortcut: "H" },
  { id: "about", label: "Go to About", section: "about", shortcut: "A" },
  { id: "skills", label: "Go to Skills", section: "skills", shortcut: "S" },
  { id: "projects", label: "Go to Projects", section: "projects", shortcut: "P" },
  { id: "experience", label: "Go to Experience", section: "experience", shortcut: "E" },
  { id: "case-studies", label: "Go to Case Studies", section: "case-studies", shortcut: "C" },
  { id: "testimonials", label: "Go to Testimonials", section: "testimonials", shortcut: "T" },
  { id: "contact", label: "Go to Contact", section: "contact", shortcut: "K" },
];
