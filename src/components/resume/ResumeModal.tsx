"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { FaDownload, FaExternalLinkAlt, FaEye, FaTimes, FaFilePdf } from "react-icons/fa";

const RESUME_PATH = "/Md_Junayed_Hasan_Resume.pdf";
const RESUME_FILENAME = "Md_Junayed_Hasan_Resume.pdf";

export default function ResumeActions() {
  const [isOpen, setIsOpen] = useState(false);

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const modal =
    isOpen && mounted
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Resume Preview"
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
          >
            <div
              onClick={(event) => event.stopPropagation()}
              className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3 sm:px-5 sm:py-3.5">
                <div className="min-w-0">
                  <h4 className="truncate text-sm font-bold text-[var(--foreground)] sm:text-base">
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
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-2 text-xs font-semibold !text-white transition-colors hover:bg-red-600 sm:px-3.5"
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

              <div className="relative flex-1 bg-zinc-900">
                <object
                  data={`${RESUME_PATH}#view=FitH`}
                  type="application/pdf"
                  className="h-full w-full"
                >
                  <div className="flex h-full flex-col items-center justify-center p-6 text-center text-zinc-200">
                    <FaFilePdf size={36} className="mb-3 text-[var(--accent)]" />
                    <p className="text-sm font-semibold">
                      Inline PDF preview is not supported on this browser.
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">
                      Open in a new tab or download the PDF directly.
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-3">
                      <a
                        href={RESUME_PATH}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold !text-white"
                      >
                        <FaExternalLinkAlt size={12} />
                        <span>Open in New Tab</span>
                      </a>
                      <a
                        href={RESUME_PATH}
                        download={RESUME_FILENAME}
                        className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800 px-5 py-2.5 text-xs font-semibold text-white"
                      >
                        <FaDownload size={12} />
                        <span>Download PDF</span>
                      </a>
                    </div>
                  </div>
                </object>
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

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

      {modal}
    </>
  );
}
