import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub, FaTimes } from "react-icons/fa";

import type { ProjectItem } from "../../constants";
import { cn } from "../../utils/lib";

type ProjectPreviewModalProps = {
  project: ProjectItem | null;
  onClose: () => void;
};

// Fullscreen Lightbox Preview Modal for Project Screenshots
export const ProjectPreviewModal = ({
  project,
  onClose,
}: ProjectPreviewModalProps) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (project) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} preview`}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl card-3d rounded-2xl overflow-hidden shadow-2xl my-auto"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10 bg-black-100">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#00cea8] font-semibold">
                  {project.category === "data-analytics"
                    ? "Data Analytics Dashboard"
                    : "AI / Machine Learning Project"}
                </span>
                <h3 className="text-white font-bold text-lg sm:text-xl">
                  {project.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="w-9 h-9 rounded-lg bg-black-200 border border-white/10 text-secondary hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <FaTimes />
              </button>
            </div>

            {/* Full Screenshot */}
            <div className="bg-[#070514] p-3 sm:p-5 flex items-center justify-center max-h-[65vh]">
              <img
                src={project.image}
                alt={`${project.name} full preview`}
                className="max-h-[58vh] w-auto object-contain rounded-lg"
              />
            </div>

            {/* Modal Details & Links */}
            <div className="px-5 py-4 sm:px-6 sm:py-5 border-t border-white/10 bg-black-100/90 flex flex-col gap-4">
              <p className="text-secondary text-sm leading-relaxed">
                {project.description}
              </p>

              {project.highlights && project.highlights.length > 0 && (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-white-100"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00cea8] mt-1.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag.name}
                      className={cn(
                        tag.color,
                        "text-xs font-medium px-2.5 py-0.5 rounded-md bg-black-200 border border-white/5"
                      )}
                    >
                      #{tag.name}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={project.source_code_link}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-black-200 hover:bg-[#915eff]/20 border border-white/10 hover:border-[#915eff]/60 text-white text-sm font-medium transition-all"
                  >
                    <FaGithub />
                    <span>View on GitHub</span>
                  </a>

                  {project.live_site_link && (
                    <a
                      href={project.live_site_link}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#915eff] hover:bg-[#7e47ff] text-white text-sm font-medium transition-all"
                    >
                      <FaExternalLinkAlt className="text-xs" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
