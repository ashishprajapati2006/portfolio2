import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { HiArrowRight, HiDownload, HiMail } from "react-icons/hi";

import { RESUMES } from "../constants";
import { ComputersCanvas } from "./canvas";
import { styles } from "../styles";
import { cn } from "../utils/lib";

// Hero
export const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : -36]);
  const textOpacity = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    [1, 1, shouldReduceMotion ? 1 : 0.4]
  );
  const canvasY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 28]);
  const canvasScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, shouldReduceMotion ? 1 : 0.96]
  );

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-screen mx-auto flex flex-col justify-between overflow-hidden"
    >
      <div
        className={cn(
          styles.paddingX,
          "relative z-10 max-w-7xl w-full mx-auto pt-[92px] sm:pt-[110px] lg:pt-[120px] pb-6 flex-1 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10"
        )}
      >
        {/* Left Content Column with Scroll Depth */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="flex items-start gap-4 sm:gap-5 w-full lg:w-[54%]"
        >
          {/* Accent Line */}
          <div className="flex flex-col justify-center items-center mt-2 sm:mt-3 flex-shrink-0">
            <div className="w-4 sm:w-5 h-4 sm:h-5 rounded-full bg-[#915eff]" />
            <div className="w-1 sm:h-80 h-44 violet-gradient" />
          </div>

          {/* Introduction & CTAs */}
          <div className="flex-1 min-w-0">
            {/* Balanced 50/50 Focus Pill */}
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-tertiary/90 border border-[#915eff]/35 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#00cea8]" />
              <span className="text-[#c4b5fd] font-medium text-xs sm:text-sm tracking-wide">
                Data Analytics &amp; AI/ML Developer
              </span>
            </div>

            {/* Hero Introduction */}
            <h1 className="font-black text-white text-[36px] xs:text-[42px] sm:text-[54px] lg:text-[60px] xl:text-[66px] leading-[1.1] tracking-tight">
              Hi, I&apos;m <br />
              <span className="text-[#915eff]">Ashish Prajapati</span>
            </h1>

            {/* Tagline */}
            <p className="mt-3 sm:mt-4 text-white-100 font-semibold text-[16px] sm:text-[19px] lg:text-[21px] leading-snug">
              Turning Data Into Insights &amp; Building Intelligent Solutions
            </p>

            {/* Balanced 50/50 Description */}
            <p className="mt-3 text-secondary text-[14px] sm:text-[15.5px] leading-[1.7] max-w-xl">
              Final-year B.Tech IT student passionate equally about{" "}
              <span className="text-white font-medium">Data Analytics</span>{" "}
              (Python, SQL, Excel, Power BI) and{" "}
              <span className="text-white font-medium">
                AI / Machine Learning
              </span>{" "}
              (Scikit-learn, TensorFlow, NLP, deployed ML systems).
            </p>

            {/* Primary Navigation CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#915eff] hover:bg-[#7e47ff] text-white rounded-xl text-[14px] sm:text-[15px] font-semibold shadow-lg shadow-[#915eff]/25 transition-all hover:-translate-y-0.5 active:scale-95 touch-target"
              >
                <span>View My Projects</span>
                <HiArrowRight className="text-base" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-transparent hover:bg-white/5 text-white-100 hover:text-white border border-white/15 hover:border-white/30 rounded-xl text-[14px] sm:text-[15px] font-medium transition-all hover:-translate-y-0.5 active:scale-95 touch-target"
              >
                <HiMail className="text-base" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Dual Resume Download Buttons */}
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-[11px] uppercase tracking-[0.2em] text-secondary font-semibold mb-2.5">
                Resumes
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {RESUMES.map((resume, idx) => (
                  <a
                    key={resume.id}
                    href={resume.href}
                    download={resume.downloadName}
                    className={cn(
                      "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-[13.5px] sm:text-[14px] font-semibold transition-all hover:-translate-y-0.5 active:scale-95 touch-target card-3d",
                      idx === 0
                        ? "hover:border-[#00cea8]/70 text-white"
                        : "hover:border-[#915eff]/80 text-white"
                    )}
                  >
                    <HiDownload
                      className={cn(
                        "text-base flex-shrink-0",
                        idx === 0 ? "text-[#00cea8]" : "text-[#915eff]"
                      )}
                    />
                    <span>{resume.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right 3D Computer Model with Counter-Depth Scroll */}
        <motion.div
          style={{ y: canvasY, scale: canvasScale }}
          className="w-full lg:w-[46%] h-[270px] xs:h-[310px] sm:h-[360px] lg:h-[500px] xl:h-[540px] flex-shrink-0"
        >
          <ComputersCanvas />
        </motion.div>
      </div>

      {/* Scroll to about section */}
      <div className="relative z-10 pb-5 sm:pb-6 w-full flex justify-center items-center">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="focus:outline-none focus:ring-2 focus:ring-[#915eff] rounded-full"
        >
          <div className="w-[28px] sm:w-[32px] h-[46px] sm:h-[54px] rounded-3xl border-[3px] border-secondary flex justify-center items-start p-1.5">
            <motion.div
              animate={{
                y: [0, 14, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-secondary"
            />
          </div>
        </a>
      </div>
    </section>
  );
};
