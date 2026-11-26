import Link from "next/link";
import Image from "next/image";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaArrowRight,
  FaCodeBranch,
  FaServer,
} from "react-icons/fa";
import { projects } from "@/data/projects";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { TechIcon } from "@/components/ui/TechIcon";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative bg-[var(--background)] px-5 py-14 text-[var(--foreground)] transition-colors duration-300 sm:px-10 md:py-24 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <ScrollReveal direction="down">
          <div className="mb-12 text-center md:mb-14">
            <p className="text-xs font-bold tracking-[0.25em] text-[var(--accent)] sm:text-sm">
              PORTFOLIO SHOWCASE
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              Featured <span className="text-[var(--accent)]">Projects</span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Selected full-stack, frontend, and academic software projects
              demonstrating practical problem-solving and clean architecture.
            </p>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[var(--accent)]" />
          </div>
        </ScrollReveal>

        {/* Project cards grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <ScrollReveal
              key={project.slug}
              direction="up"
              delay={index * 80}
            >
              <article className="card-hover-glow group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300">
                {/* Project preview */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="relative block aspect-[16/9] w-full overflow-hidden bg-[var(--subtle-bg)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                  aria-label={`View ${project.title} details`}
                >
                  {project.image ? (
                    <>
                      <Image
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </>
                  ) : (
                    <div className="bg-grid-pattern flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--accent)] shadow-sm">
                        <FaServer size={20} />
                      </span>
                      <span className="mt-3 text-sm font-bold text-[var(--foreground)]">
                        {project.title}
                      </span>
                    </div>
                  )}

                  {/* Floating number badge */}
                  <div className="absolute left-3 top-3 rounded-lg border border-[var(--border)] bg-[var(--nav-background)]/85 px-2.5 py-1 text-[11px] font-bold tracking-wider text-[var(--accent)] backdrop-blur-md">
                    #{project.number}
                  </div>

                  {project.badge && (
                    <div className="absolute right-3 top-3 rounded-lg border border-[var(--border)] bg-[var(--nav-background)]/85 px-2.5 py-1 text-[11px] font-semibold text-[var(--text-soft)] backdrop-blur-md">
                      {project.badge}
                    </div>
                  )}
                </Link>

                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-tertiary)]">
                      <FaCodeBranch size={11} className="text-[var(--accent)]" />
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-bold tracking-tight text-[var(--foreground)] transition-colors group-hover:text-[var(--accent)] sm:mt-3 sm:text-xl">
                    <Link href={`/projects/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>

                  {/* Key features */}
                  <ul className="mt-4 flex-1 space-y-1.5 border-t border-[var(--border)] pt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {project.keyFeatures.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technology badges with icons */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--subtle-bg)] px-2.5 py-1 text-xs font-medium text-[var(--text-soft)] transition-colors hover:border-[var(--accent)] hover:text-[var(--foreground)]"
                      >
                        <TechIcon name={tech} size={13} />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>

                  {/* Action links */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4 sm:mt-6">
                    <div className="flex flex-wrap items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open live demo for ${project.title}`}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold !text-white transition-all hover:-translate-y-0.5 hover:bg-red-600"
                        >
                          <FaExternalLinkAlt size={11} />
                          <span>Live Demo</span>
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View source code for ${project.title} on GitHub`}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--subtle-bg)] px-3.5 py-2 text-xs font-semibold text-[var(--text-soft)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          <FaGithub size={14} />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>

                    <Link
                      href={`/projects/${project.slug}`}
                      className="group/link inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                    >
                      <span>Details</span>
                      <FaArrowRight
                        size={11}
                        className="transition-transform duration-200 group-hover/link:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* GitHub profile CTA */}
        <ScrollReveal direction="up" delay={150}>
          <div className="mt-12 text-center md:mt-14">
            <a
              href="https://github.com/junayedhasan302"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-3.5 text-sm font-semibold text-[var(--foreground)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)] hover:shadow-lg hover:shadow-red-500/10 sm:px-7"
            >
              <FaGithub size={18} />
              <span>View More Repositories on GitHub</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
