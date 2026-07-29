import {
  NavLink,
  SocialLink,
  SkillCategory,
  Project,
  ExperienceItem,
  Certification,
  Service,
  Testimonial,
  BlogPost,
  EducationItem,
  Achievement,
} from "@/types";

export const SITE_CONFIG = {
  name: "Kishan Vishwakarma",
  title: "Full Stack Developer",
  tagline:
    "Building scalable, high-performance web applications with modern technologies.",
  description:
    "Portfolio of Kishan Vishwakarma, a Full Stack Developer specializing in Next.js, React, TypeScript, and Node.js.",
  url: "https://kishanvishwakarma.dev",
  ogImage: "/og-image.png",
};

export const CONTACT_INFO = {
  email: "hello@kishanvishwakarma.dev",
  phone: "+91 00000 00000",
  location: "Indore, Madhya Pradesh, India",
  resumeUrl: "/resume.pdf",
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/yourusername", icon: "Github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/yourusername", icon: "Linkedin" },
  { label: "Twitter", href: "https://twitter.com/yourusername", icon: "Twitter" },
  { label: "Instagram", href: "https://instagram.com/yourusername", icon: "Instagram" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React", level: 92, icon: "Atom" },
      { name: "Next.js", level: 90, icon: "Triangle" },
      { name: "TypeScript", level: 88, icon: "FileCode" },
      { name: "JavaScript", level: 93, icon: "Braces" },
      { name: "HTML", level: 95, icon: "Code2" },
      { name: "CSS", level: 90, icon: "Palette" },
      { name: "Tailwind CSS", level: 92, icon: "Wind" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: 88, icon: "Server" },
      { name: "Express", level: 85, icon: "Route" },
      { name: "Next.js API Routes", level: 87, icon: "Network" },
      { name: "REST APIs", level: 90, icon: "Plug" },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "MongoDB", level: 85, icon: "Leaf" },
      { name: "PostgreSQL", level: 80, icon: "Database" },
      { name: "Drizzle ORM", level: 78, icon: "GitBranch" },
      { name: "Prisma", level: 82, icon: "Layers" },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", level: 90, icon: "GitBranch" },
      { name: "GitHub", level: 90, icon: "Github" },
      { name: "Docker", level: 75, icon: "Container" },
      { name: "VS Code", level: 95, icon: "Code" },
      { name: "Postman", level: 88, icon: "Send" },
      { name: "Figma", level: 70, icon: "Figma" },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Commerce Cloud — Headless E-commerce Platform",
    description:
      "A full-featured headless e-commerce platform with a custom storefront, admin dashboard, and real-time inventory sync.",
    images: [
      "https://placehold.co/1200x800/0B0E14/8B7CFF?text=Commerce+Cloud+01",
      "https://placehold.co/1200x800/0B0E14/F0A868?text=Commerce+Cloud+02",
      "https://placehold.co/1200x800/0B0E14/6C5CE7?text=Commerce+Cloud+03",
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Stripe", "Tailwind CSS"],
    features: [
      "Real-time inventory management",
      "Stripe checkout with webhooks",
      "Admin analytics dashboard",
      "Server-rendered product catalog with ISR",
    ],
    challenges:
      "Coordinating optimistic UI updates with server-side stock validation without race conditions under concurrent checkouts.",
    learnings:
      "Deepened understanding of database transactions, optimistic locking, and designing resilient checkout flows.",
    githubUrl: "https://github.com/yourusername/commerce-cloud",
    liveUrl: "https://commerce-cloud-demo.vercel.app",
    featured: true,
  },
  {
    id: "proj-2",
    title: "TaskFlow — Collaborative Project Management Tool",
    description:
      "A Trello-inspired kanban board with real-time collaboration, drag-and-drop task management, and team workspaces.",
    images: [
      "https://placehold.co/1200x800/0B0E14/8B7CFF?text=TaskFlow+01",
      "https://placehold.co/1200x800/0B0E14/F0A868?text=TaskFlow+02",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    features: [
      "Real-time board sync via WebSockets",
      "Drag-and-drop kanban columns",
      "Role-based team workspaces",
      "Activity log and notifications",
    ],
    challenges:
      "Keeping multiple clients' board state consistent in real time while minimizing WebSocket payload size.",
    learnings:
      "Learned to design efficient event-based sync protocols and conflict resolution strategies.",
    githubUrl: "https://github.com/yourusername/taskflow",
    liveUrl: "https://taskflow-demo.vercel.app",
    featured: true,
  },
  {
    id: "proj-3",
    title: "DevMetrics — Developer Analytics Dashboard",
    description:
      "An analytics dashboard that aggregates GitHub activity, deployment metrics, and code quality scores into a single view.",
    images: [
      "https://placehold.co/1200x800/0B0E14/8B7CFF?text=DevMetrics+01",
      "https://placehold.co/1200x800/0B0E14/F0A868?text=DevMetrics+02",
    ],
    tech: ["Next.js", "TypeScript", "REST APIs", "Drizzle ORM", "PostgreSQL"],
    features: [
      "GitHub API integration with caching",
      "Interactive charts and trend lines",
      "Custom date-range comparisons",
      "Exportable PDF reports",
    ],
    challenges:
      "Rate-limiting GitHub API calls gracefully while keeping dashboard data fresh for multiple tracked repositories.",
    learnings:
      "Gained experience with incremental caching strategies and background data revalidation.",
    githubUrl: "https://github.com/yourusername/devmetrics",
    liveUrl: "https://devmetrics-demo.vercel.app",
    featured: false,
  },
  {
    id: "proj-4",
    title: "SnapNotes — Markdown Knowledge Base",
    description:
      "A fast, offline-capable note-taking PWA with markdown support, full-text search, and end-to-end encryption.",
    images: [
      "https://placehold.co/1200x800/0B0E14/8B7CFF?text=SnapNotes+01",
      "https://placehold.co/1200x800/0B0E14/F0A868?text=SnapNotes+02",
    ],
    tech: ["React", "TypeScript", "MongoDB", "Express", "PWA"],
    features: [
      "Offline-first with service workers",
      "Full-text search indexing",
      "Client-side encryption",
      "Cross-device sync",
    ],
    challenges:
      "Implementing reliable offline sync with conflict resolution when the same note is edited on two devices.",
    learnings:
      "Learned CRDT-inspired merge strategies and the intricacies of service worker caching lifecycles.",
    githubUrl: "https://github.com/yourusername/snapnotes",
    liveUrl: "https://snapnotes-demo.vercel.app",
    featured: false,
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp-1",
    company: "TechNova Solutions",
    position: "Senior Full Stack Developer",
    duration: "Jan 2023 — Present",
    location: "Remote",
    responsibilities: [
      "Lead development of a multi-tenant SaaS platform serving 50,000+ users",
      "Architected and migrated legacy REST services to a modern Next.js + tRPC stack",
      "Mentored a team of 4 junior developers and conducted code reviews",
      "Improved application Lighthouse performance score from 68 to 97",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Docker", "AWS"],
  },
  {
    id: "exp-2",
    company: "PixelForge Studio",
    position: "Full Stack Developer",
    duration: "Jun 2021 — Dec 2022",
    location: "Indore, India",
    responsibilities: [
      "Built and shipped 12+ client web applications from design to deployment",
      "Designed REST APIs consumed by web and mobile clients",
      "Implemented CI/CD pipelines reducing deployment time by 60%",
      "Collaborated directly with designers to translate Figma mockups into pixel-perfect UI",
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "Figma"],
  },
  {
    id: "exp-3",
    company: "Freelance",
    position: "Web Developer",
    duration: "Aug 2020 — May 2021",
    location: "Remote",
    responsibilities: [
      "Delivered custom websites and web apps for small businesses and startups",
      "Handled full project lifecycle: requirements, development, deployment, support",
      "Built a reusable component library to speed up future project delivery",
    ],
    technologies: ["JavaScript", "React", "Firebase", "Tailwind CSS"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "edu-1",
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Your University Name",
    duration: "2017 — 2021",
    description:
      "Focused on data structures, algorithms, database systems, and web technologies. Graduated with distinction.",
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  { title: "Top 5% — Global Coding Hackathon", description: "Ranked among top 5% of 3,000+ participants building a real-time collaboration tool.", year: "2023" },
  { title: "Open Source Contributor", description: "Contributed performance improvements to a popular open-source UI library.", year: "2022" },
  { title: "Speaker — Regional Dev Meetup", description: "Presented a talk on scalable Next.js architecture patterns.", year: "2024" },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cert-1",
    title: "Meta Full Stack Developer Professional Certificate",
    issuer: "Meta (Coursera)",
    date: "2023",
    credentialUrl: "https://coursera.org/verify/your-credential-id",
    image: "https://placehold.co/600x400/10141D/8B7CFF?text=Meta+Certificate",
  },
  {
    id: "cert-2",
    title: "AWS Certified Developer — Associate",
    issuer: "Amazon Web Services",
    date: "2023",
    credentialUrl: "https://www.credly.com/badges/your-credential-id",
    image: "https://placehold.co/600x400/10141D/F0A868?text=AWS+Certificate",
  },
  {
    id: "cert-3",
    title: "MongoDB Certified Developer",
    issuer: "MongoDB University",
    date: "2022",
    credentialUrl: "https://university.mongodb.com/certification/verify",
    image: "https://placehold.co/600x400/10141D/6C5CE7?text=MongoDB+Certificate",
  },
];

export const SERVICES: Service[] = [
  {
    title: "Full Stack Development",
    description: "End-to-end web application development from database design to deployed frontend.",
    icon: "Layers",
    features: ["Architecture planning", "Frontend + backend delivery", "Testing & QA", "Deployment & handoff"],
  },
  {
    title: "Frontend Development",
    description: "Responsive, accessible, and performant interfaces built with React and Next.js.",
    icon: "MonitorSmartphone",
    features: ["Component libraries", "Animation & micro-interactions", "Accessibility audits", "Performance tuning"],
  },
  {
    title: "Backend Development",
    description: "Robust server-side systems, authentication, and business logic that scale.",
    icon: "Server",
    features: ["API design", "Authentication & authorization", "Queue & job processing", "Third-party integrations"],
  },
  {
    title: "API Development",
    description: "Well-documented REST and RPC APIs designed for reliability and developer experience.",
    icon: "Plug",
    features: ["REST & tRPC APIs", "OpenAPI documentation", "Rate limiting & caching", "Versioning strategy"],
  },
  {
    title: "Database Design",
    description: "Schema design and query optimization across SQL and NoSQL databases.",
    icon: "Database",
    features: ["Schema modeling", "Indexing strategy", "Migration planning", "Query optimization"],
  },
  {
    title: "Website Optimization",
    description: "Performance, SEO, and Core Web Vitals improvements for existing sites.",
    icon: "Gauge",
    features: ["Lighthouse audits", "Image & bundle optimization", "SEO metadata cleanup", "Core Web Vitals fixes"],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Ananya Sharma",
    role: "Product Manager",
    company: "TechNova Solutions",
    quote:
      "Kishan consistently delivered ahead of schedule and caught edge cases the rest of the team missed. Our platform's performance improved dramatically under his lead.",
    avatar: "https://placehold.co/200x200/10141D/8B7CFF?text=AS",
    rating: 5,
  },
  {
    id: "test-2",
    name: "Rahul Mehta",
    role: "Founder",
    company: "PixelForge Studio",
    quote:
      "Working with Kishan felt like having a senior engineer embedded in our team from day one. Clean code, clear communication, and great taste in UI.",
    avatar: "https://placehold.co/200x200/10141D/F0A868?text=RM",
    rating: 5,
  },
  {
    id: "test-3",
    name: "Sarah Collins",
    role: "CTO",
    company: "Startup Client",
    quote:
      "He rebuilt our checkout flow and cut load times by more than half. The kind of developer who thinks about the business impact, not just the code.",
    avatar: "https://placehold.co/200x200/10141D/6C5CE7?text=SC",
    rating: 5,
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "Designing a Scalable Next.js 15 App Router Architecture",
    excerpt:
      "A practical look at folder structure, data fetching patterns, and caching strategy for large Next.js applications.",
    date: "2026-06-12",
    readTime: "8 min read",
    category: "Next.js",
    image: "https://placehold.co/1000x600/0B0E14/8B7CFF?text=Next.js+Architecture",
    slug: "scalable-nextjs-app-router-architecture",
  },
  {
    id: "blog-2",
    title: "Optimistic UI Without the Headaches",
    excerpt:
      "How to build snappy optimistic updates that stay correct when the server disagrees.",
    date: "2026-04-02",
    readTime: "6 min read",
    category: "Frontend",
    image: "https://placehold.co/1000x600/0B0E14/F0A868?text=Optimistic+UI",
    slug: "optimistic-ui-without-headaches",
  },
  {
    id: "blog-3",
    title: "Postgres Indexing Patterns Every Backend Dev Should Know",
    excerpt:
      "A field guide to composite indexes, partial indexes, and when NOT to index.",
    date: "2026-02-18",
    readTime: "10 min read",
    category: "Database",
    image: "https://placehold.co/1000x600/0B0E14/6C5CE7?text=Postgres+Indexing",
    slug: "postgres-indexing-patterns",
  },
];
