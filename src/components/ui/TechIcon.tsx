import type { IconType } from "react-icons";
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiC,
  SiCplusplus,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiDjango,
  SiMongodb,
  SiMongoose,
  SiSqlite,
  SiGit,
  SiGithub,
  SiGnubash,
  SiPostman,
  SiCloudinary,
  SiVercel,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { FaShieldAlt, FaUserLock, FaCode } from "react-icons/fa";

interface TechMeta {
  icon: IconType;
  color: string;
}

const TECH_MAP: Record<string, TechMeta> = {
  "JavaScript": { icon: SiJavascript, color: "#F7DF1E" },
  "JavaScript (ES6+)": { icon: SiJavascript, color: "#F7DF1E" },
  "TypeScript": { icon: SiTypescript, color: "#3178C6" },
  "Python": { icon: SiPython, color: "#3776AB" },
  "C": { icon: SiC, color: "#A8B9CC" },
  "C++": { icon: SiCplusplus, color: "#00599C" },
  "HTML5": { icon: SiHtml5, color: "#E34F26" },
  "CSS3": { icon: SiCss, color: "#1572B6" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  "React.js": { icon: SiReact, color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs, color: "currentColor" },
  "Next.js (App Router)": { icon: SiNextdotjs, color: "currentColor" },
  "Node.js": { icon: SiNodedotjs, color: "#339933" },
  "Django": { icon: SiDjango, color: "#44B78B" },
  "MongoDB": { icon: SiMongodb, color: "#47A248" },
  "Mongoose": { icon: SiMongoose, color: "#E04F5F" },
  "SQLite": { icon: SiSqlite, color: "#38BDF8" },
  "Better Auth": { icon: FaShieldAlt, color: "#ef4444" },
  "Role-Based Access Control (RBAC)": { icon: FaUserLock, color: "#ef4444" },
  "Git": { icon: SiGit, color: "#F05032" },
  "GitHub": { icon: SiGithub, color: "currentColor" },
  "Bash": { icon: SiGnubash, color: "#4EAA25" },
  "VS Code": { icon: VscVscode, color: "#007ACC" },
  "Postman": { icon: SiPostman, color: "#FF6C37" },
  "Cloudinary": { icon: SiCloudinary, color: "#60A5FA" },
  "Vercel": { icon: SiVercel, color: "currentColor" },
};

export function TechIcon({
  name,
  size = 14,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const entry = TECH_MAP[name];
  const Icon = entry?.icon ?? FaCode;
  const color = entry?.color ?? "currentColor";

  return (
    <Icon
      size={size}
      style={{ color }}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
}
