import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaChartBar, FaLayerGroup, FaRobot } from "react-icons/fa";

import {
  AI_ML_PROJECTS,
  DATA_ANALYTICS_PROJECTS,
  type ProjectItem,
} from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { cn } from "../utils/lib";
import { fadeIn, textVariant } from "../utils/motion";
import { ProjectCard } from "./projects/project-card";
import { ProjectPreviewModal } from "./projects/project-preview-modal";

type ProjectTab = "all" | "data-analytics" | "ai-ml";

// Works / Projects Section
export const Works = () => {
  const [activeTab, setActiveTab] = useState<ProjectTab>("all");
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(
    null
  );

  const tabs = [
    {
      id: "all" as const,
      label: "All",
      count: DATA_ANALYTICS_PROJECTS.length + AI_ML_PROJECTS.length,
      icon: FaLayerGroup,
    },
    {
      id: "data-analytics" as const,
      label: "Data Analytics",
      count: DATA_ANALYTICS_PROJECTS.length,
      icon: FaChartBar,
    },
    {
      id: "ai-ml" as const,
      label: "AI / Machine Learning",
      count: AI_ML_PROJECTS.length,
      icon: FaRobot,
    },
  ];

  return (
    <SectionWrapper idName="projects">
      <>
        {/* Title */}
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>My Work</p>
          <h2 className={styles.sectionHeadText}>Projects.</h2>
        </motion.div>

        {/* Balanced Intro & Segmented Category Tabs */}
        <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.p
            variants={fadeIn(undefined, undefined, 0.1, 0.7)}
            className="text-secondary text-[14px] sm:text-[15.5px] max-w-2xl leading-[1.7]"
          >
            A balanced showcase of{" "}
            <span className="text-white font-medium">
              Data Analytics &amp; Business Intelligence
            </span>{" "}
            dashboards alongside{" "}
            <span className="text-white font-medium">
              AI &amp; Machine Learning
            </span>{" "}
            applications. Click any project visual to inspect it in full size.
          </motion.p>

          <div
            role="tablist"
            aria-label="Project categories"
            className="inline-flex flex-wrap p-1.5 rounded-2xl bg-black-100 border border-white/10 self-start lg:self-auto gap-1"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-[13px] sm:text-[14px] font-semibold transition-all duration-200 cursor-pointer touch-target",
                    isSelected
                      ? "bg-[#915eff] text-white shadow-lg shadow-[#915eff]/25"
                      : "text-secondary hover:text-white"
                  )}
                >
                  <Icon className="text-xs sm:text-sm" />
                  <span>{tab.label}</span>
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded-full text-[11px] font-bold",
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-tertiary text-secondary"
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-10 space-y-12"
          >
            {(activeTab === "all" || activeTab === "data-analytics") && (
              <div>
                {activeTab === "all" && (
                  <div className="flex items-center gap-3 mb-6">
                    <span className="inline-flex items-center gap-2 text-white font-bold text-lg sm:text-xl">
                      <FaChartBar className="text-[#00cea8]" />
                      Data Analytics &amp; BI Dashboards
                    </span>
                    <span className="h-[1px] flex-1 bg-white/10" />
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                  {DATA_ANALYTICS_PROJECTS.map((project, i) => (
                    <ProjectCard
                      key={project.name}
                      project={project}
                      index={i}
                      onPreview={setPreviewProject}
                    />
                  ))}
                </div>
              </div>
            )}

            {(activeTab === "all" || activeTab === "ai-ml") && (
              <div>
                {activeTab === "all" && (
                  <div className="flex items-center gap-3 mb-6">
                    <span className="inline-flex items-center gap-2 text-white font-bold text-lg sm:text-xl">
                      <FaRobot className="text-[#915eff]" />
                      AI &amp; Machine Learning Systems
                    </span>
                    <span className="h-[1px] flex-1 bg-white/10" />
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                  {AI_ML_PROJECTS.map((project, i) => (
                    <ProjectCard
                      key={project.name}
                      project={project}
                      index={i}
                      onPreview={setPreviewProject}
                    />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Screenshot Lightbox Preview Modal */}
        <ProjectPreviewModal
          project={previewProject}
          onClose={() => setPreviewProject(null)}
        />
      </>
    </SectionWrapper>
  );
};
