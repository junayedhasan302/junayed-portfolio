import {
  FaGithub,
  FaLinkedinIn,
  FaArrowUp,
  FaCamera,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience & Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/junayedhasan302",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/junayet-hasan-jh/",
    icon: FaLinkedinIn,
  },
  {
    label: "Photography Portfolio",
    href: "https://jhp-sand.vercel.app/",
    icon: FaCamera,
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
      <div className="relative mx-auto max-w-7xl px-6 pb-8 pt-14 sm:px-8 md:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand section */}
          <div className="sm:col-span-2">
            <a
              href="#home"
              aria-label="Md. Junayed Hasan - Back to home"
              className="group inline-flex items-center text-2xl font-extrabold tracking-tight"
            >
              <span>Md. Junayed Hasan</span>
              <span className="text-[var(--accent)] transition-transform duration-300 group-hover:scale-125">
                .
              </span>
            </a>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              Junior Full-Stack Web Developer &amp; CSE undergraduate at BUBT,
              building responsive web applications with TypeScript, React.js,
              Next.js, Node.js, and MongoDB.
            </p>
          </div>

          {/* Quick navigation links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--text-tertiary)]">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--text-tertiary)]">
              Connect
            </h4>

            <div className="mt-4 flex flex-wrap gap-2.5">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:!text-white"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>

            <div className="mt-5 space-y-2 text-xs text-[var(--text-secondary)]">
              <a
                href="mailto:junayedhasan302@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[var(--accent)]"
              >
                <FaEnvelope size={12} className="shrink-0 text-[var(--accent)]" />
                <span className="truncate">junayedhasan302@gmail.com</span>
              </a>

              <a
                href="tel:+8801789042515"
                className="flex items-center gap-2 hover:text-[var(--accent)]"
              >
                <FaPhone size={11} className="shrink-0 text-[var(--accent)]" />
                <span>+8801789-042515</span>
              </a>
            </div>
          </div>
        </div>

        <div className="my-8 border-t border-[var(--border)]" />

        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[var(--text-secondary)]">
            © 2026{" "}
            <span className="font-semibold text-[var(--foreground)]">
              Md. Junayed Hasan
            </span>
            . ECB, Dhaka, Bangladesh.
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--text-soft)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:!text-white"
          >
            <span>Back to top</span>
            <FaArrowUp
              size={11}
              className="transition-transform duration-200 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
