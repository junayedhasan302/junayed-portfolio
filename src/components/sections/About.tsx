import {
  FaGraduationCap,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaExternalLinkAlt,
  FaCamera,
} from "react-icons/fa";
import ScrollReveal from "@/components/ui/ScrollReveal";

const educationHistory = [
  {
    degree: "B.Sc. in Computer Science and Engineering (CSE)",
    institution: "Bangladesh University of Business and Technology (BUBT)",
    period: "2025 – Present",
    detail: "Currently Pursuing • 48th Intake, 5th Semester",
    active: true,
  },
  {
    degree: "Diploma in Engineering — Computer Science & Technology (CST)",
    institution: "Tangail Polytechnic Institute",
    period: "2019 – 2024",
    detail: "CGPA: 3.61 / 4.00",
    active: false,
  },
  {
    degree: "Secondary School Certificate (SSC) — Science",
    institution: "Natun Bajar Janata Adarsha Bidya Niketan",
    period: "2019",
    detail: "GPA: 4.50 / 5.00",
    active: false,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-[var(--background)] px-6 py-16 text-[var(--foreground)] transition-colors duration-300 sm:px-10 md:py-24 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <ScrollReveal direction="down">
          <div className="mb-14 text-center">
            <p className="text-xs font-bold tracking-[0.25em] text-[var(--accent)] sm:text-sm">
              BACKGROUND &amp; EDUCATION
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              About <span className="text-[var(--accent)]">Me</span>
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[var(--accent)]" />
          </div>
        </ScrollReveal>

        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Biography & Quick Details */}
          <div className="lg:col-span-6">
            <ScrollReveal direction="left" delay={100}>
              <h3 className="text-2xl font-bold leading-snug sm:text-3xl">
                Full-stack web development grounded in computer science fundamentals.
              </h3>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
                <p>
                  I am Md. Junayed Hasan, a Junior Full-Stack Web Developer and
                  Computer Science &amp; Engineering undergraduate at Bangladesh
                  University of Business and Technology (BUBT). I build
                  responsive, maintainable web applications using TypeScript,
                  React.js, Next.js, Node.js, and MongoDB, with experience in
                  authentication workflows using Better Auth and role-based
                  access control.
                </p>

                <p>
                  Alongside modern web engineering, my foundation in C and C++
                  supports structured problem-solving, data structures, and
                  algorithmic thinking. I also hold a Diploma in Computer Science
                  &amp; Technology from Tangail Polytechnic Institute and have
                  built both web applications and academic Django systems.
                </p>
              </div>

              {/* Contact & Verified Links Card */}
              <div className="card-hover-glow mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <div className="grid gap-4 text-sm sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <FaMapMarkerAlt size={14} className="mt-1 shrink-0 text-[var(--accent)]" />
                    <div>
                      <span className="block text-xs text-[var(--text-tertiary)]">Location</span>
                      <span className="font-semibold text-[var(--text-soft)]">
                        ECB, Dhaka, Bangladesh
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <FaPhone size={13} className="mt-1 shrink-0 text-[var(--accent)]" />
                    <div>
                      <span className="block text-xs text-[var(--text-tertiary)]">Phone</span>
                      <a
                        href="tel:+8801789042515"
                        className="font-semibold text-[var(--text-soft)] hover:text-[var(--accent)]"
                      >
                        +8801789-042515
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 sm:col-span-2">
                    <FaEnvelope size={13} className="mt-1 shrink-0 text-[var(--accent)]" />
                    <div className="min-w-0">
                      <span className="block text-xs text-[var(--text-tertiary)]">Email</span>
                      <a
                        href="mailto:junayedhasan302@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="truncate font-semibold text-[var(--text-soft)] hover:text-[var(--accent)]"
                      >
                        junayedhasan302@gmail.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3 border-t border-[var(--border)] pt-4 text-xs font-semibold">
                  <a
                    href="https://github.com/junayedhasan302"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)]"
                  >
                    <FaGithub size={14} />
                    <span>GitHub</span>
                    <FaExternalLinkAlt size={10} />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/junayet-hasan-jh/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)]"
                  >
                    <FaLinkedin size={14} />
                    <span>LinkedIn</span>
                    <FaExternalLinkAlt size={10} />
                  </a>

                  <a
                    href="https://jhp-sand.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)]"
                  >
                    <FaCamera size={13} />
                    <span>Photography Portfolio</span>
                    <FaExternalLinkAlt size={10} />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Education Timeline */}
          <div className="lg:col-span-6">
            <ScrollReveal direction="right" delay={140}>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
                <div className="flex items-center gap-3 border-b border-[var(--border)] pb-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--subtle-bg)] text-[var(--accent)]">
                    <FaGraduationCap size={20} />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--foreground)]">
                      Education
                    </h3>
                    <p className="text-xs text-[var(--text-tertiary)]">
                      Academic qualifications &amp; timeline
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-6">
                  {educationHistory.map((item, idx) => (
                    <div
                      key={item.degree}
                      className={`relative pl-6 ${
                        idx !== educationHistory.length - 1
                          ? "border-l border-[var(--border-strong)] pb-2"
                          : "border-l border-transparent"
                      }`}
                    >
                      <span
                        className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full ${
                          item.active
                            ? "bg-[var(--accent)] ring-4 ring-red-500/20"
                            : "bg-[var(--text-tertiary)]"
                        }`}
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md bg-[var(--subtle-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent)]">
                          {item.period}
                        </span>
                      </div>

                      <h4 className="mt-2 text-base font-bold text-[var(--foreground)]">
                        {item.degree}
                      </h4>

                      <p className="mt-1 text-sm font-medium text-[var(--text-soft)]">
                        {item.institution}
                      </p>

                      <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
