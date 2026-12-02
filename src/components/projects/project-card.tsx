import { motion } from "framer-motion";
import { Tilt } from "react-tilt";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { HiOutlineZoomIn } from "react-icons/hi";

import type { ProjectItem } from "../../constants";
import { cn } from "../../utils/lib";
import { Scroll3DCard } from "../scroll-3d-card";

type ProjectCardProps = {
  project: ProjectItem;
  index: number;
  onPreview: (project: ProjectItem) => void;
};

// Uniform 3D Project Card
export const ProjectCard = ({
  project,
  index,
  onPreview,
}: ProjectCardProps) => {
  const isAnalytics = project.category === "data-analytics";

  return (
    <Scroll3DCard className="w-full h-full flex">
      <Tilt
        options={{ max: 12, scale: 1.015, speed: 450 }}
        className="w-full h-full flex"
      >
        <motion.article
          initial={{ opacity: 0, y: 26, scale: 0.95, rotateX: 8 }}
          whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{
            duration: 0.5,
            delay: Math.min(index * 0.06, 0.3),
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ transformPerspective: 1000 }}
          className="group w-full h-full card-3d rounded-2xl p-4 sm:p-5 flex flex-col justify-between hover:-translate-y-1.5"
        >
          <div>
            {/* Consistent 16:9 Screenshot Container with ambient fill + object-contain */}
            <button
              type="button"
              onClick={() => onPreview(project)}
              aria-label={`Preview ${project.name} screenshot`}
              className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#09061a] border border-white/10 cursor-pointer block text-left focus:outline-none focus:ring-2 focus:ring-[#915eff]"
            >
              <img
                src={project.image}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-45 pointer-events-none select-none"
              />
              <img
                src={project.image}
                alt={`${project.name} screenshot`}
                loading="lazy"
                className="relative z-10 w-full h-full object-contain block transition-transform duration-300 group-hover:scale-[1.02]"
              />

              <div className="absolute inset-0 z-20 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary/90 border border-white/20 text-white text-xs font-medium shadow-lg">
                  <HiOutlineZoomIn className="text-sm text-[#00cea8]" />
                  <span>Click to preview</span>
                </span>
              </div>
            </button>

            {/* Category Pill, Project Name & Description */}
            <div className="mt-4">
              <span
                className={cn(
                  "inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold border mb-2",
                  isAnalytics
                    ? "bg-[#00cea8]/15 border-[#00cea8]/40 text-[#5eead4]"
                    : "bg-[#915eff]/20 border-[#915eff]/45 text-[#ddd6fe]"
                )}
              >
                {isAnalytics ? "Data Analytics" : "AI / ML"}
              </span>
              <h3 className="text-white font-bold text-[18px] sm:text-[19px] leading-snug line-clamp-2 min-h-[48px]">
                {project.name}
              </h3>
              <p className="mt-1.5 text-secondary text-[13px] sm:text-[13.5px] leading-relaxed line-clamp-3 min-h-[64px]">
                {project.description}
              </p>
            </div>

            {/* Concise Highlights (for Data Analytics) */}
            {project.highlights && project.highlights.length > 0 && (
              <ul className="mt-3 space-y-1 border-t border-white/10 pt-3">
                {project.highlights.slice(0, 3).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[12px] sm:text-[12.5px] text-white-100 leading-snug"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00cea8] mt-1.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Tags & Action Buttons */}
          <div className="mt-4 pt-3 border-t border-white/10 flex flex-col gap-3">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 5).map((tag) => (
                <span
                  key={tag.name}
                  className={cn(
                    tag.color,
                    "text-[11.5px] sm:text-[12px] font-medium px-2 py-0.5 rounded-md bg-black-200/80 border border-white/5"
                  )}
                >
                  #{tag.name}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={project.source_code_link}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-black-200 hover:bg-[#915eff]/20 border border-white/10 hover:border-[#915eff]/60 text-white text-[13px] font-medium transition-all touch-target"
              >
                <FaGithub className="text-sm" />
                <span>GitHub</span>
              </a>

              {project.live_site_link && (
                <a
                  href={project.live_site_link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#915eff]/15 hover:bg-[#915eff]/30 border border-[#915eff]/40 text-white text-[13px] font-medium transition-all touch-target"
                >
                  <FaExternalLinkAlt className="text-xs text-[#00cea8]" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </motion.article>
      </Tilt>
    </Scroll3DCard>
  );
};
