import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaArrowLeft,
  FaCheckCircle,
  FaServer,
} from "react-icons/fa";
import { projects } from "@/data/projects";
import { TechIcon } from "@/components/ui/TechIcon";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found | Md. Junayed Hasan",
    };
  }

  return {
    title: `${project.title} | Md. Junayed Hasan`,
    description: project.description,
  };
}

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[var(--background)] px-6 py-16 text-[var(--foreground)]">
          <p className="text-sm text-[var(--text-secondary)]">
            Loading project details...
          </p>
        </main>
      }
    >
      <ProjectDetailsContent slug={slug} />
    </Suspense>
  );
}

function ProjectDetailsContent({ slug }: { slug: string }) {
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[var(--background)] px-6 py-12 text-[var(--foreground)] transition-colors duration-300 sm:px-10 md:py-20 lg:px-16">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/#projects"
          className="group inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <FaArrowLeft
            size={12}
            className="transition-transform duration-200 group-hover:-translate-x-1"
          />
          <span>Back to Projects</span>
        </Link>

        {/* Header */}
        <div className="mt-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold tracking-[0.25em] text-[var(--accent)]">
              PROJECT {project.number}
            </span>
            <span className="text-xs text-[var(--text-tertiary)]">•</span>
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              {project.category}
            </span>
            {project.badge && (
              <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-semibold text-[var(--text-soft)]">
                {project.badge}
              </span>
            )}
          </div>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {project.description}
          </p>
        </div>

        {/* Project screenshot or architectural banner */}
        {project.image ? (
          <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xl">
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover object-top"
            />
          </div>
        ) : (
          <div className="bg-grid-pattern mt-10 flex aspect-[16/7] w-full flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--subtle-bg)] text-[var(--accent)]">
              <FaServer size={24} />
            </span>
            <p className="mt-4 text-base font-bold text-[var(--foreground)]">
              {project.title}
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Built for desktop and local network (LAN) deployment
            </p>
          </div>
        )}

        {/* Technologies used */}
        <section className="mt-12">
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
            Tech Stack
          </h2>

          <div className="mt-4 flex flex-wrap gap-2.5">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text-soft)] shadow-sm"
              >
                <TechIcon name={technology} size={16} />
                <span>{technology}</span>
              </span>
            ))}
          </div>
        </section>

        {/* Key Features */}
        <section className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <div className="flex items-center gap-2.5 text-[var(--accent)]">
            <FaCheckCircle size={18} />
            <h2 className="text-lg font-bold text-[var(--foreground)]">
              Key Technical Highlights
            </h2>
          </div>

          <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {project.keyFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Project links CTA */}
        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-[var(--border)] pt-8">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold !text-white shadow-lg shadow-red-500/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-600 hover:shadow-xl hover:shadow-red-500/20"
              >
                <span>Live Demo</span>
                <FaExternalLinkAlt size={13} />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-3.5 text-sm font-semibold text-[var(--foreground)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <FaGithub size={16} />
                <span>GitHub Repository</span>
              </a>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
