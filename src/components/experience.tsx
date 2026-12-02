import { motion } from "framer-motion";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

import { EXPERIENCES } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { textVariant } from "../utils/motion";

import "react-vertical-timeline-component/style.min.css";

type ExperienceCardProps = {
  experience: (typeof EXPERIENCES)[number];
  index: number;
};

// Experience Card
const ExperienceCard = ({ experience, index }: ExperienceCardProps) => {
  const isLightIconBg = experience.iconBg.toUpperCase() === "#E6DEDD";

  return (
    <VerticalTimelineElement
      contentStyle={{
        background:
          "linear-gradient(145deg, rgba(29, 24, 54, 0.96) 0%, rgba(16, 13, 37, 0.98) 100%)",
        color: "#fff",
        borderRadius: "16px",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        borderTop: "1px solid rgba(255, 255, 255, 0.18)",
        boxShadow:
          "0 16px 34px -12px rgba(4, 2, 18, 0.9), 0 4px 12px -2px rgba(145, 94, 255, 0.12)",
      }}
      contentArrowStyle={{ borderRight: "7px solid #1d1836" }}
      date={experience.date}
      iconStyle={{
        background: experience.iconBg,
        boxShadow: "0 0 0 4px #151030, inset 0 2px 0 rgba(0,0,0,.08)",
      }}
      icon={
        <div
          className={`flex justify-center items-center w-full h-full font-bold text-[15px] tracking-wider ${
            isLightIconBg ? "text-[#151030]" : "text-white"
          }`}
        >
          {experience.iconLabel}
        </div>
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 18, rotateX: 8, transformPerspective: 900 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0, transformPerspective: 900 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.55,
          delay: index * 0.12,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {/* Title */}
        <div>
          <h3 className="text-white text-[20px] sm:text-[22px] font-bold leading-snug">
            {experience.title}
          </h3>
          <p
            className="text-[#c4b5fd] text-[15px] font-semibold mt-1"
            style={{ margin: 0 }}
          >
            {experience.company_name}
          </p>
        </div>

        {/* Experience Points */}
        <ul className="mt-4 list-disc ml-5 space-y-2">
          {experience.points.map((point, i) => (
            <li
              key={`experience-point-${i}`}
              className="text-white-100 text-[13.5px] sm:text-[14px] pl-1 leading-relaxed"
            >
              {point}
            </li>
          ))}
        </ul>
      </motion.div>
    </VerticalTimelineElement>
  );
};

// Experience
export const Experience = () => {
  return (
    <SectionWrapper idName="work">
      <>
        {/* Title */}
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>Internships</p>
          <h2 className={styles.sectionHeadText}>Experience.</h2>
        </motion.div>

        {/* Experience Timeline */}
        <div className="mt-14 sm:mt-16 flex flex-col">
          <VerticalTimeline>
            {EXPERIENCES.map((experience, idx) => (
              <ExperienceCard
                key={experience.company_name}
                experience={experience}
                index={idx}
              />
            ))}
          </VerticalTimeline>
        </div>
      </>
    </SectionWrapper>
  );
};
