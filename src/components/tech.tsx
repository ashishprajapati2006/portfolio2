import { motion } from "framer-motion";
import { Tilt } from "react-tilt";

import { SKILL_CATEGORIES, type SkillItem } from "../constants";
import { SectionWrapper } from "../hoc";
import { Scroll3DCard } from "./scroll-3d-card";
import { styles } from "../styles";
import { cn } from "../utils/lib";
import { card3DReveal, fadeIn, textVariant } from "../utils/motion";

// 3D-styled glossy skill tile with consistent icon dimensions & staggered scroll entrance
const SkillBadge3D = ({
  skill,
  index,
}: {
  skill: SkillItem;
  index: number;
}) => {
  const Icon = skill.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.88, rotateX: 14, rotateY: -8 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0, rotateY: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.035, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4, scale: 1.04 }}
      whileTap={{ scale: 0.94, rotateX: 10, rotateY: -8 }}
      style={{ transformPerspective: 800 }}
      className={cn(
        "group/skill flex flex-col items-center justify-center gap-2 p-3 rounded-xl border transition-colors duration-200 cursor-default",
        skill.highlighted
          ? "bg-black-200/90 border-[#915eff]/40 hover:border-[#915eff]"
          : "bg-black-200/60 border-white/10 hover:border-white/25"
      )}
    >
      {/* 3D Glossy Orb / Icon Container */}
      <div
        className="relative w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover/skill:scale-110"
        style={{
          background: `radial-gradient(circle at 30% 25%, rgba(255,255,255,0.22), rgba(21,16,48,0.95) 68%, rgba(9,3,37,1) 100%)`,
          boxShadow: `0 8px 18px -4px rgba(0,0,0,0.75), inset 0 1px 1px rgba(255,255,255,0.25), 0 0 14px -4px ${skill.color}55`,
          border: "1px solid rgba(255,255,255,0.14)",
        }}
      >
        <Icon
          className="w-6 h-6 transition-transform duration-300 group-hover/skill:rotate-[-4deg]"
          style={{
            color: skill.color,
            filter: `drop-shadow(0 2px 6px ${skill.color}66)`,
          }}
        />
      </div>

      <span className="text-[12px] sm:text-[12.5px] font-medium text-white-100 text-center leading-tight line-clamp-1">
        {skill.name}
      </span>
    </motion.div>
  );
};

// Technologies / Skills
export const Tech = () => {
  return (
    <SectionWrapper idName="tech">
      <>
        {/* Title */}
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>Technical Capabilities</p>
          <h2 className={styles.sectionHeadText}>Skills.</h2>
        </motion.div>

        <motion.p
          variants={fadeIn(undefined, undefined, 0.1, 0.7)}
          className="mt-3 text-secondary text-[14px] sm:text-[15.5px] max-w-3xl leading-relaxed"
        >
          Balanced technical foundation across{" "}
          <span className="text-white font-medium">Data Analytics</span> and{" "}
          <span className="text-white font-medium">AI / Machine Learning</span>,
          backed by core programming, SQL databases, and modern deployment
          tools.
        </motion.p>

        {/* 4 Balanced Categories Grid (2x2 on Desktop) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
          {SKILL_CATEGORIES.map((group, idx) => {
            const CategoryIcon = group.icon;
            return (
              <Scroll3DCard key={group.category} className="w-full" enableTap={false}>
                <Tilt
                  options={{
                    max: 12,
                    scale: 1.015,
                    speed: 450,
                  }}
                  className="w-full h-full"
                >
                  <motion.div
                    variants={card3DReveal(idx)}
                    className="h-full card-3d rounded-2xl p-5 sm:p-6 flex flex-col"
                  >
                    {/* Category Header */}
                    <div className="flex items-center gap-3.5 pb-4 border-b border-white/10">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/15 bg-black-200 shadow-inner"
                        style={{
                          color: group.accentColor,
                          boxShadow: `0 0 18px -6px ${group.accentColor}88`,
                        }}
                      >
                        <CategoryIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-[18px] sm:text-[19px] leading-tight">
                          {group.category}
                        </h3>
                        <p className="text-secondary text-[12.5px] sm:text-[13px] mt-0.5">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* 3D Icon Skill Grid */}
                    <div className="mt-5 grid grid-cols-3 sm:grid-cols-4 gap-3">
                      {group.skills.map((skill, skillIdx) => (
                        <SkillBadge3D
                          key={skill.name}
                          skill={skill}
                          index={skillIdx}
                        />
                      ))}
                    </div>
                  </motion.div>
                </Tilt>
              </Scroll3DCard>
            );
          })}
        </div>
      </>
    </SectionWrapper>
  );
};
