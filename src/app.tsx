import { lazy, Suspense, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MotionConfig, motion, useScroll, useSpring, useTransform } from "framer-motion";

import { CustomCursor } from "./components/cursor";
import { Hero } from "./components/hero";
import { Navbar } from "./components/navbar";
import { NotFound } from "./components/not-found";
import Banner from "./components/banner";
import Footer from "./components/footer";

// Lazy load below-the-fold components and background starfield
const About = lazy(() => import("./components/about").then((m) => ({ default: m.About })));
const Experience = lazy(() => import("./components/experience").then((m) => ({ default: m.Experience })));
const Tech = lazy(() => import("./components/tech").then((m) => ({ default: m.Tech })));
const Works = lazy(() => import("./components/works").then((m) => ({ default: m.Works })));
const Feedbacks = lazy(() => import("./components/feedbacks").then((m) => ({ default: m.Feedbacks })));
const Contact = lazy(() => import("./components/contact").then((m) => ({ default: m.Contact })));
const StarsCanvas = lazy(() => import("./components/canvas/stars"));

// Fallback placeholder while loading lazy-loaded sections
const SectionFallback = () => (
  <div className="w-full min-h-[300px] flex items-center justify-center bg-primary">
    <div className="w-8 h-8 border-2 border-purple-500/20 border-t-purple-500 rounded-full animate-spin" />
  </div>
);

// Subtle background parallax glows + top scroll progress indicator
const ScrollDepthBackdrop = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const orbOneY = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const orbTwoY = useTransform(scrollYProgress, [0, 1], [0, 220]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 h-[2.5px] origin-left z-50 bg-gradient-to-r from-[#915eff] via-[#00cea8] to-[#915eff] pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none overflow-hidden z-[-1]"
      >
        <motion.div
          style={{ y: orbOneY }}
          className="absolute top-[22%] -left-32 w-[420px] h-[420px] rounded-full bg-[#915eff]/[0.07] blur-[120px]"
        />
        <motion.div
          style={{ y: orbTwoY }}
          className="absolute top-[55%] -right-32 w-[440px] h-[440px] rounded-full bg-[#00cea8]/[0.05] blur-[130px]"
        />
      </div>
    </>
  );
};

const PortfolioHome = () => {
  const [hide, setHide] = useState(true);

  return (
    <>
      <ScrollDepthBackdrop />
      <Banner hide={hide} setHide={setHide} />
      <div className="relative z-0 bg-primary">
        <Suspense fallback={null}>
          <StarsCanvas />
        </Suspense>
        <header className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
          <Navbar hide={hide} />
          <Hero />
        </header>
        <main>
          <Suspense fallback={<SectionFallback />}>
            <About />
            <Experience />
            <Tech />
            <Works />
            <Feedbacks />

            <div className="relative z-0">
              <Contact />
            </div>
          </Suspense>
        </main>
        <Footer />
      </div>
    </>
  );
};

// App
const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <CustomCursor />
        <Routes>
          <Route path="/" element={<PortfolioHome />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
};

export default App;
