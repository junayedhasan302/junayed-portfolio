import {
  FaBriefcase,
  FaChalkboardTeacher,
  FaCamera,
  FaFilePdf,
} from "react-icons/fa";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ResumeActions from "@/components/resume/ResumeModal";

const experiences = [
  {
    role: "Executive, Business Development",
    organization: "Betopia Group",
    period: "15 Nov 2025 – 25 May 2026",
    icon: FaBriefcase,
  },
  {
    role: "Teacher (ICT & Mathematics)",
    organization: "Edu Care Coaching Centre",
    period: "1 Year",
    icon: FaChalkboardTeacher,
  },
];

export default function Resume() {
  return (
    <section
      id="resume"
      className="relative bg-[var(--background)] px-6 py-16 text-[var(--foreground)] transition-colors duration-300 sm:px-10 md:py-24 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <ScrollReveal direction="down">
          <div className="mb-14 text-center">
            <p className="text-xs font-bold tracking-[0.25em] text-[var(--accent)] sm:text-sm">
              EXPERIENCE &amp; CREDENTIALS
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              Experience &amp; <span className="text-[var(--accent)]">Resume</span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              Work experience, co-curricular involvement, and downloadable resume.
            </p>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[var(--accent)]" />
          </div>
        </ScrollReveal>

        {/* Experience & Co-Curricular Snapshot */}
        <div className="grid gap-6 lg:grid-cols-3">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;

            return (
              <ScrollReveal key={exp.role} direction="up" delay={index * 80}>
                <article className="card-hover-glow flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--subtle-bg)] text-[var(--accent)]">
                        <Icon size={17} />
                      </span>
                      <span className="rounded-md bg-[var(--subtle-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--accent)]">
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-[var(--foreground)]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                      {exp.organization}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}

          {/* Co-Curricular & Photography */}
          <ScrollReveal direction="up" delay={160}>
            <article className="card-hover-glow flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--subtle-bg)] text-[var(--accent)]">
                    <FaCamera size={16} />
                  </span>
                  <span className="rounded-md bg-[var(--subtle-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--text-soft)]">
                    Co-Curricular
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-[var(--foreground)]">
                  Clubs &amp; Photography Exhibitions
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  <li>
                    Social Welfare Secretary at BUBT Photography Club &amp; General Member at BUBT IT Club
                  </li>
                  <li>
                    Selected Photographer at National Photography Exhibitions:{" "}
                    <em>Catch the Light: Season 3</em> (CUET),{" "}
                    <em>Bangla Darpan: Season 5</em> (NSTU), &amp;{" "}
                    <em>Art In Your Heart: Season 2</em> (PSTU)
                  </li>
                </ul>
              </div>
            </article>
          </ScrollReveal>
        </div>

        {/* Resume Download & Interactive Preview CTA */}
        <ScrollReveal direction="zoom" delay={160}>
          <div className="card-hover-glow relative mt-14 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[var(--accent)] opacity-[0.06] blur-2xl"
            />

            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-[var(--accent)]">
              <FaFilePdf size={22} />
            </div>

            <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
              Md. Junayed Hasan — Resume
            </h3>

            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
              Preview my resume directly in the browser or download the PDF copy
              covering my technical skills, projects, and education.
            </p>

            <ResumeActions />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
