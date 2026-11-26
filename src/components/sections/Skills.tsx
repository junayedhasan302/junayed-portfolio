import {
  FaCode,
  FaLaptopCode,
  FaDatabase,
  FaShieldAlt,
  FaTools,
} from "react-icons/fa";
import ScrollReveal from "@/components/ui/ScrollReveal";

const skillGroups = [
  {
    category: "Programming Languages",
    icon: FaCode,
    skills: ["JavaScript (ES6+)", "TypeScript", "Python", "C", "C++"],
  },
  {
    category: "Frontend Development",
    icon: FaLaptopCode,
    skills: ["HTML5", "CSS3", "Tailwind CSS", "React.js", "Next.js (App Router)"],
  },
  {
    category: "Backend & Database",
    icon: FaDatabase,
    skills: ["Node.js", "Django", "MongoDB", "Mongoose", "SQLite"],
  },
  {
    category: "Authentication & Access Control",
    icon: FaShieldAlt,
    skills: ["Better Auth", "Role-Based Access Control (RBAC)"],
  },
  {
    category: "Tools & Cloud Platforms",
    icon: FaTools,
    skills: [
      "Git",
      "GitHub",
      "Bash",
      "VS Code",
      "Postman",
      "Cloudinary",
      "Vercel",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative bg-[var(--background)] px-6 py-16 text-[var(--foreground)] transition-colors duration-300 sm:px-10 md:py-24 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal direction="down">
          <div className="mb-14 text-center">
            <p className="text-xs font-bold tracking-[0.25em] text-[var(--accent)] sm:text-sm">
              VERIFIED STACK
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              Technical <span className="text-[var(--accent)]">Skills</span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              Languages, frameworks, databases, and developer tools used across
              personal, production, and academic software projects.
            </p>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[var(--accent)]" />
          </div>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <ScrollReveal
                key={group.category}
                direction="up"
                delay={index * 70}
              >
                <article className="card-hover-glow flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300">
                  <div className="flex items-center gap-3 border-b border-[var(--border)] pb-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--subtle-bg)] text-[var(--accent)]">
                      <Icon size={17} />
                    </span>
                    <h3 className="text-base font-bold text-[var(--foreground)]">
                      {group.category}
                    </h3>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[var(--border)] bg-[var(--subtle-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--text-soft)] transition-colors hover:border-[var(--accent)] hover:text-[var(--foreground)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
