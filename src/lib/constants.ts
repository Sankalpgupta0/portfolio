export const GITHUB_USERNAME = "Sankalpgupta0";
export const GITHUB_URL = "https://github.com/Sankalpgupta0";
export const EMAIL = "guptasankalp2004@gmail.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/sankalp-gupta-0b8530270/";
export const SITE_URL = "https://sankalpgupta0.vercel.app";
export const RESUME_PATH = "/resume.pdf";

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const STATS = [
  { value: 80, suffix: "+", label: "REST APIs shipped to production" },
  { value: 1000, suffix: "+", label: "Concurrent users supported" },
  { value: 40, suffix: "%", label: "Faster video loads via Redis" },
  { value: 3, suffix: "", label: "Engineering roles" },
];

export const SKILLS = {
  Frontend: [
    { name: "React", level: 90 },
    { name: "Next.js", level: 85 },
    { name: "TypeScript", level: 88 },
    { name: "JavaScript", level: 92 },
    { name: "Tailwind CSS", level: 90 },
  ],
  Backend: [
    { name: "Node.js", level: 90 },
    { name: "NestJS", level: 85 },
    { name: "Express.js", level: 88 },
    { name: "REST APIs", level: 92 },
    { name: "JWT Auth", level: 85 },
    { name: "Python / FastAPI", level: 78 },
  ],
  Database: [
    { name: "PostgreSQL", level: 87 },
    { name: "MongoDB", level: 82 },
    { name: "Prisma ORM", level: 88 },
    { name: "Redis", level: 80 },
  ],
  DevOps: [
    { name: "Docker", level: 78 },
    { name: "PM2", level: 82 },
    { name: "Nginx", level: 75 },
    { name: "AWS", level: 70 },
    { name: "Azure", level: 72 },
    { name: "DigitalOcean", level: 80 },
    { name: "Vercel", level: 88 },
  ],
  "Data Engineering": [
    { name: "PySpark", level: 72 },
    { name: "Databricks", level: 70 },
    { name: "Azure Data Factory", level: 68 },
    { name: "Azure ADLS Gen2", level: 68 },
    { name: "Power BI", level: 75 },
  ],
};

export const PROJECTS = [
  {
    id: 1,
    title: "Koshpal",
    subtitle: "Financial Wellness SaaS Platform",
    description:
      "Financial wellness platform helping organizations improve employee financial awareness through transaction insights, coaching, and analytics.",
    longDescription:
      "A comprehensive multi-portal SaaS platform enabling companies to provide financial wellness benefits. Built with a microservices-inspired monolith architecture featuring queue-based processing and real-time analytics.",
    features: [
      "SMS transaction synchronization pipeline",
      "Financial analytics & insights dashboard",
      "Employee portal with spending analysis",
      "HR portal for organization management",
      "Coach portal for financial advisory",
      "Admin portal for platform oversight",
      "Consultation booking system",
    ],
    tech: ["NestJS", "Prisma", "PostgreSQL", "Redis", "BullMQ", "React", "TypeScript"],
    highlight: "Multi-portal SaaS with BullMQ queue processing",
    github: "https://github.com/Sankalpgupta0/Koshpal_backend",
    demo: null,
    color: "#3B82F6",
    featured: true,
  },
  {
    id: 2,
    title: "VideoTube",
    subtitle: "Video Hosting Web & Mobile App",
    description:
      "Full-stack video platform with uploads, streaming, authentication, subscriptions and comments across web and mobile clients.",
    longDescription:
      "Video hosting platform with Cloudinary uploads, JWT auth, real-time WebSocket notifications, and Redis caching with API rate limiting that cut video load time by 40%.",
    features: [
      "Video uploads via Cloudinary with streaming playback",
      "JWT-based authentication",
      "Redis caching and API rate limiting (40% faster video loads)",
      "Real-time WebSocket notifications",
      "Likes, comments and subscriptions modules",
    ],
    tech: ["React", "React Native", "Node.js", "Express", "MongoDB", "Redis"],
    highlight: "40% faster video loads with Redis caching",
    github: "https://github.com/Sankalpgupta0/Video-Tube",
    demo: "https://video-hosting-website.vercel.app/",
    color: "#10B981",
    featured: true,
  },
  {
    id: 3,
    title: "Real-Time Chat Application",
    subtitle: "WebSocket-based Messaging",
    description:
      "High-performance real-time communication platform with instant messaging, presence tracking, and authentication.",
    longDescription:
      "Socket.IO powered chat application with rooms, direct messaging, and real-time presence indicators.",
    features: [
      "Instant messaging with WebSockets",
      "Online/offline presence tracking",
      "JWT authentication & authorization",
      "Chat rooms and direct messages",
      "Message history persistence",
    ],
    tech: ["React", "Node.js", "Socket.IO", "MongoDB"],
    highlight: "Sub-100ms message delivery with Socket.IO",
    github: "https://github.com/Sankalpgupta0/ConvoHub-Server",
    demo: null,
    color: "#8B5CF6",
    featured: true,
  },
  {
    id: 4,
    title: "Placement Insights Portal",
    subtitle: "Analytics & Data Visualization Platform",
    description:
      "Full-featured placement analytics platform for colleges — with role-based portals for students, TPOs, and admins, interactive dashboards, and automated reports.",
    longDescription:
      "A comprehensive placement management system that transforms raw placement data into actionable insights. Built with role-based access for Students, Placement Officers, and Administrators, featuring interactive charts, advanced filtering, and eligibility matching.",
    features: [
      "Placement analytics dashboard with year, branch & company views",
      "Company-wise insights — roles, CTC ranges, hiring trends & eligibility",
      "Student placement records with search by batch, branch, package & status",
      "Advanced search & filters — company, role, package range, graduation year",
      "Interactive charts & graphs for statistics and hiring patterns",
    ],
    tech: ["React", "Node.js", "PostgreSQL", "Chart.js", "Tailwind CSS"],
    highlight: "Role-based portals with eligibility matching & automated reports",
    github: "https://github.com/orgs/TPC-Portal/repositories",
    demo: null,
    color: "#F59E0B",
    featured: true,
  },
];

export const ACHIEVEMENTS = [
  {
    title: "80+ Production APIs",
    description: "Built 80+ REST APIs in Node.js/TypeScript for Koshpal's multi-tenant SaaS platform.",
    icon: "building",
  },
  {
    title: "SaaS Architecture Design",
    description: "Designed multi-tenant RBAC serving Employee, HR, Coach and Admin portals from one modular backend.",
    icon: "layers",
  },
  {
    title: "Production Deployments",
    description: "Deployed and managed production applications on VPS infrastructure with 99%+ uptime.",
    icon: "server",
  },
  {
    title: "Full-Stack Engineering",
    description: "Built end-to-end solutions from database schema to pixel-perfect UIs.",
    icon: "code",
  },
  {
    title: "Backend Engineering",
    description: "Engineered scalable NestJS backends with queue processing, caching, and ORM layers.",
    icon: "zap",
  },
  {
    title: "Data Engineering",
    description: "Built ingestion, transformation and validation pipelines with Databricks and SQL at Nagarro.",
    icon: "database",
  },
];
