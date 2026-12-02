import { motion } from "framer-motion";
import { Tilt } from "react-tilt";
import { FaAward, FaCertificate, FaCheckCircle } from "react-icons/fa";

import { HACKATHON_ACHIEVEMENTS, CERTIFICATIONS } from "../constants";
import { SectionWrapper } from "../hoc";
import { Scroll3DCard } from "./scroll-3d-card";
import { styles } from "../styles";
import { cn } from "../utils/lib";
import { card3DReveal, textVariant } from "../utils/motion";

type HackathonCardProps = {
  index: number;
  title: string;
  organization: string;
  achievement: string;
  badge: string;
};

const HackathonCard = ({
  index,
  title,
  organization,
  achievement,
  badge,
}: HackathonCardProps) => (
  <Scroll3DCard className="w-full flex">
    <Tilt
      options={{ max: 14, scale: 1.02, speed: 450 }}
      className="w-full flex"
    >
      <motion.div
        variants={card3DReveal(index)}
        className="card-3d p-6 sm:p-7 rounded-2xl w-full flex flex-col justify-between hover:-translate-y-1"
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-secondary text-[11px] uppercase tracking-[0.22em] font-semibold">
              {organization}
            </p>
            <FaAward className="text-[#915eff] text-base flex-shrink-0" />
          </div>
          <h3 className="text-white font-bold text-[18px] sm:text-[19px] mt-2.5 leading-snug">
            {title}
          </h3>
          <p className="mt-2.5 text-secondary text-[13.5px] sm:text-[14px] leading-relaxed">
            {achievement}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-white/10">
          <div className="bg-black-200/80 px-3.5 py-2 rounded-xl border border-white/10 w-full flex justify-center">
            <p className="text-white font-semibold text-[13.5px] sm:text-[14px] tracking-wide text-center">
              {badge}
            </p>
          </div>
        </div>
      </motion.div>
    </Tilt>
  </Scroll3DCard>
);

type CertificationCardProps = {
  index: number;
  title: string;
  issuer: string;
  url: string | null;
};

const CertificationCard = ({
  index,
  title,
  issuer,
  url,
}: CertificationCardProps) => {
  const cardClasses = cn(
    "card-3d p-6 rounded-2xl w-full flex flex-col justify-between text-left hover:-translate-y-1",
    url && "group cursor-pointer"
  );

  const content = (
    <>
      <div>
        <div className="flex items-center justify-between gap-2">
          <p className="text-secondary text-[11px] uppercase tracking-[0.2em] font-semibold">
            {issuer}
          </p>
          <FaCertificate className="text-[#00cea8] text-sm flex-shrink-0" />
        </div>
        <h3
          className={cn(
            "text-white font-bold text-[16px] sm:text-[17px] mt-2.5 leading-snug",
            url && "group-hover:text-[#915EFF] transition-colors"
          )}
        >
          {title}
        </h3>
      </div>

      <div className="mt-5 pt-3 border-t border-white/10 flex justify-between items-center">
        {url ? (
          <p className="text-[#915EFF] text-[13.5px] font-medium flex items-center gap-2">
            <span>View Certificate</span>
            <span className="text-[16px] group-hover:translate-x-1 transition-transform">
              &rarr;
            </span>
          </p>
        ) : (
          <p className="text-secondary text-[13px] font-medium flex items-center gap-1.5">
            <FaCheckCircle className="text-[#00cea8] text-xs" />
            <span>Verified Training</span>
          </p>
        )}
      </div>
    </>
  );

  return (
    <Scroll3DCard className="w-full flex">
      <Tilt
        options={{ max: 14, scale: 1.02, speed: 450 }}
        className="w-full flex"
      >
        <motion.div
          variants={card3DReveal(index)}
          className="flex w-full"
        >
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={cardClasses}
            >
              {content}
            </a>
          ) : (
            <div className={cardClasses}>{content}</div>
          )}
        </motion.div>
      </Tilt>
    </Scroll3DCard>
  );
};

export const Feedbacks = () => {
  return (
    <SectionWrapper idName="achievements">
      <div className="mt-8 bg-black-100 rounded-[20px] overflow-hidden border border-white/10 shadow-card">
        <div
          className={cn(
            styles.padding,
            "bg-tertiary rounded-2xl min-h-[240px] sm:min-h-[260px]"
          )}
        >
          <motion.div variants={textVariant()}>
            <p className={styles.sectionSubText}>Hackathons &amp; Competitions</p>
            <h2 className={styles.sectionHeadText}>Achievements.</h2>
          </motion.div>
        </div>

        {/* Hackathons Grid */}
        <div
          className={cn(
            styles.paddingX,
            "-mt-16 sm:-mt-20 pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
          )}
        >
          {HACKATHON_ACHIEVEMENTS.map((achievement, i) => (
            <HackathonCard
              key={achievement.title}
              index={i}
              {...achievement}
            />
          ))}
        </div>

        {/* Separator */}
        <div className="w-full h-[1px] bg-white/10 mx-auto max-w-7xl my-6" />

        {/* Certifications Header */}
        <div className={cn(styles.paddingX, "pt-4 pb-6")}>
          <motion.div variants={textVariant()}>
            <p className={styles.sectionSubText}>Licenses &amp; Training</p>
            <h2 className="text-white font-black md:text-[40px] sm:text-[34px] xs:text-[28px] text-[24px]">
              Certifications.
            </h2>
          </motion.div>
        </div>

        {/* Certifications Grid */}
        <div
          className={cn(
            styles.paddingX,
            "pb-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          )}
        >
          {CERTIFICATIONS.map((cert, i) => (
            <CertificationCard key={cert.title} index={i} {...cert} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
