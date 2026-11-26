import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    number: "01",
    slug: "bazardor",
    title: "BazarDor — Daily Market Price Tracker",
    category: "Full-Stack Web Application",
    description:
      "Bengali-first market price tracking web application for exploring and comparing daily essential commodity prices across local markets.",
    keyFeatures: [
      "Responsive commodity listings with dynamic category and product detail routes",
      "Custom price sorting supporting Bengali numeric characters and price trend indicators",
      "Multi-provider authentication (Email/Password, Google, GitHub) via Better Auth with MongoDB integration",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Mongoose",
      "Better Auth",
    ],
    image: "/images/projects/bazar-dor.png",
    liveUrl: "https://damkoto-sable.vercel.app/",
    githubUrl: "https://github.com/junayedhasan302/Assignment-07",
  },
  {
    number: "02",
    slug: "sobsomoy-updated",
    title: "All Time Updated (SobSomoy Updated) — News Portal",
    category: "Frontend Web Application",
    description:
      "Bengali-language online news portal delivering categorized articles through a clean, responsive reading interface.",
    keyFeatures: [
      "Multi-category news navigation (Politics, World, Economy, Health, Sports, Technology)",
      "Dedicated latest and selected news sections with localized Bengali date formatting",
      "Custom error handling routes and structured reading layout across viewports",
    ],
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "/images/projects/sobsomoy.png",
    liveUrl: "https://sobsomoy-updated.vercel.app/",
    githubUrl: "https://github.com/junayedhasan302/sobsomoy-updated",
  },
  {
    number: "03",
    slug: "votedin",
    title: "VoteDin — Online Custom Voting System",
    category: "Academic / LAN Project",
    badge: "Academic / LAN Project",
    description:
      "Role-based election management system built for desktop and local network (LAN) environments to administer customizable elections and result workflows.",
    keyFeatures: [
      "Multi-tier Role-Based Access Control (Super Admin, Admin, Manager, Judge, Voter)",
      "Configurable election and candidate workflows with voter eligibility checks and ballot submission",
      "Result reconciliation, activity audit logs, and SQLite database backup/restoration",
    ],
    technologies: ["Python", "Django", "SQLite", "JavaScript", "HTML5", "CSS3"],
    image: "/images/projects/votedin.png",
  },
  {
    number: "04",
    slug: "jh-book-vibe",
    title: "JH Book Vibe — Book Discovery & Reading Tracker",
    category: "Frontend Web Application",
    description:
      "Interactive book exploration web application for browsing curated titles, viewing book details, and organizing reading lists.",
    keyFeatures: [
      "Structured book catalog with ratings, page counts, publisher metadata, and tag filtering",
      "Interactive Read List and Wishlist state management with sorting controls",
      "Responsive layout and reading analytics chart view across mobile and desktop",
    ],
    technologies: ["Next.js", "React.js", "JavaScript", "Tailwind CSS", "Vercel"],
    image: "/images/projects/book-vibe.png",
    liveUrl: "https://jh-book-vibe.vercel.app/",
    githubUrl: "https://github.com/junayedhasan302/book-vibe",
  },
  {
    number: "05",
    slug: "photography-portfolio",
    title: "Personal Photography Portfolio",
    category: "Frontend Web Application",
    description:
      "Responsive frontend photography portfolio showcasing visual storytelling, curated albums, and categorized photographic collections.",
    keyFeatures: [
      "Modular React component architecture for album browsing and photographer profile",
      "Responsive image galleries organized into Street, Nature, and Documentary collections",
      "Theme-aware section highlighting and contact workflows across desktop and mobile viewports",
    ],
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "/images/projects/photography.png",
    liveUrl: "https://jhp-sand.vercel.app/",
    githubUrl: "https://github.com/junayedhasan302/photography-portfolio",
  },
];
