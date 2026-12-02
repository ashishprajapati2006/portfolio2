import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import { FaCalendarAlt, FaGraduationCap, FaMapMarkerAlt } from "react-icons/fa";

import { SERVICES } from "../constants";
import { SectionWrapper } from "../hoc";
import { Scroll3DCard } from "./scroll-3d-card";
import { styles } from "../styles";
import { card3DReveal, fadeIn, textVariant } from "../utils/motion";

type ServiceCardProps = {
  index: number;
  title: string;
  icon: string;
};

// Compact Focus Card
const ServiceCard = ({ index, title, icon }: ServiceCardProps) => {
  return (
    <Scroll3DCard className="w-full">
      <Tilt
        options={{
          max: 24,
          scale: 1.03,
          speed: 450,
        }}
        className="w-full"
      >
        <motion.div
          variants={card3DReveal(index, 0.08)}
          className="w-full green-pink-gradient p-[1px] rounded-2xl shadow-card"
        >
          <div className="card-3d rounded-2xl py-4 px-5 min-h-[125px] sm:min-h-[140px] flex justify-center items-center flex-col gap-3">
            <img
              src={icon}
              alt={title}
              loading="lazy"
              className="w-10 h-10 sm:w-11 sm:h-11 object-contain"
            />
            <h3 className="text-white text-[15px] sm:text-[16px] font-bold text-center leading-snug">
              {title}
            </h3>
          </div>
        </motion.div>
      </Tilt>
    </Scroll3DCard>
  );
};

// Compact, Balanced About Section
export const About = () => {
  return (
    <SectionWrapper idName="about">
      <>
        {/* Title */}
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>Profile</p>
          <h2 className={styles.sectionHeadText}>About Me.</h2>
        </motion.div>

        {/* Compact Narrative + Inline Education Strip */}
        <motion.div
          variants={fadeIn(undefined, undefined, 0.1, 0.7)}
          className="mt-4 max-w-4xl space-y-3 text-secondary text-[14px] sm:text-[15.5px] leading-[1.7]"
        >
          <p>
            I&apos;m{" "}
            <span className="text-white font-semibold">Ashish Prajapati</span>,
            a final-year B.Tech Information Technology student at{" "}
            <span className="text-white font-medium">
              Rajasthan Technical University, Kota
            </span>{" "}
            focused equally on{" "}
            <span className="text-white font-medium">Data Analytics</span> and{" "}
            <span className="text-white font-medium">
              AI / Machine Learning
            </span>
            .
          </p>
          <p>
            I transform raw datasets into clear business insights using Python,
            SQL, Microsoft Excel, and Power BI, while also building and
            deploying practical ML, deep learning, and NLP applications with
            Scikit-learn, TensorFlow, Flask, and Streamlit.
          </p>

          {/* Compact Education Metadata Strip */}
          <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] sm:text-[14px] text-white-100">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-tertiary/90 border border-white/10">
              <FaGraduationCap className="text-[#915eff]" />
              <span className="font-medium">B.Tech Information Technology</span>
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-tertiary/90 border border-white/10">
              <FaMapMarkerAlt className="text-[#00cea8]" />
              <span>Rajasthan Technical University, Kota</span>
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-tertiary/90 border border-white/10">
              <FaCalendarAlt className="text-[#c4b5fd]" />
              <span>2023–2027</span>
            </span>
          </div>
        </motion.div>

        {/* Compact 4-Card 50/50 Focus Row */}
        <div className="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} index={i} {...service} />
          ))}
        </div>
      </>
    </SectionWrapper>
  );
};
