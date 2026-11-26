"use client";

import { useEffect, useState } from "react";
import { FaDownload, FaExternalLinkAlt, FaEye, FaTimes } from "react-icons/fa";

const RESUME_PATH = "/Md_Junayed_Hasan_Resume.pdf";
const RESUME_FILENAME = "Md_Junayed_Hasan_Resume.pdf";

export default function ResumeActions() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--subtle-bg)] px-6 py-3.5 text-sm font-semibold text-[var(--foreground)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <FaEye size={14} />
          <span>Preview Resume</span>
        </button>

        <a
          href={RESUME_PATH}
          download={RESUME_FILENAME}
          className="inline-flex items-center gap-2.5 rounded-xl bg-[var(--accent)] px-7 py-3.5 text-sm font-semibold !text-white shadow-lg shadow-red-500/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-600 hover:shadow-xl hover:shadow-red-500/25"
        >
          <FaDownload size={14} />
          <span>Download Resume (PDF)</span>
        </a>

        <a
          href={RESUME_PATH}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3.5 text-sm font-semibold text-[var(--text-secondary)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <FaExternalLinkAlt size={12} />
          <span>Open in New Tab</span>
        </a>
      </div>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-3.5">
              <div>
                <h4 className="text-sm font-bold text-[var(--foreground)] sm:text-base">
                  Md. Junayed Hasan — Resume
                </h4>
                <p className="text-xs text-[var(--text-tertiary)]">
                  Junior Full-Stack Web Developer
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={RESUME_PATH}
                  download={RESUME_FILENAME}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold !text-white transition-colors hover:bg-red-600"
                >
                  <FaDownload size={12} />
                  <span>Download</span>
                </a>

                <a
                  href={RESUME_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--subtle-bg)] px-3 py-2 text-xs font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <FaExternalLinkAlt size={11} />
                  <span className="hidden sm:inline">New Tab</span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close resume preview"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--subtle-bg)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <FaTimes size={14} />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-zinc-900">
              <iframe
                src={RESUME_PATH}
                title="Md. Junayed Hasan Resume PDF"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
