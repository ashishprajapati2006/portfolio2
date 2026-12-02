import type { Variants } from "framer-motion";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

// Text Variant 3D reveal motion
export const textVariant = (delay = 0): Variants => {
  return {
    hidden: {
      y: 26,
      opacity: 0,
      rotateX: 14,
      transformPerspective: 900,
    },
    show: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transformPerspective: 900,
      transition: {
        duration: 0.75,
        delay,
        ease: EASE_OUT_EXPO,
      },
    },
  };
};

// FadeIn motion with subtle 3D depth
export const fadeIn = (
  direction: "left" | "right" | "up" | "down" | undefined,
  type: "decay" | "spring" | "keyframes" | "tween" | "inertia" | undefined,
  delay: number,
  duration: number
): Variants => {
  return {
    hidden: {
      x: direction === "left" ? 60 : direction === "right" ? -60 : 0,
      y: direction === "up" ? 40 : direction === "down" ? -40 : 0,
      opacity: 0,
      scale: 0.97,
      rotateX: direction === "up" ? 6 : 0,
      transformPerspective: 1000,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
      scale: 1,
      rotateX: 0,
      transformPerspective: 1000,
      transition: {
        type: type || "tween",
        delay,
        duration: duration || 0.65,
        ease: EASE_OUT_EXPO,
      },
    },
  };
};

// Staggered 3D card reveal
export const card3DReveal = (index: number, baseDelay = 0): Variants => {
  const delay = baseDelay + Math.min(index * 0.07, 0.35);
  return {
    hidden: {
      y: 32,
      opacity: 0,
      scale: 0.95,
      rotateX: 10,
      transformPerspective: 1000,
    },
    show: {
      y: 0,
      opacity: 1,
      scale: 1,
      rotateX: 0,
      transformPerspective: 1000,
      transition: {
        duration: 0.65,
        delay,
        ease: EASE_OUT_EXPO,
      },
    },
  };
};

// zoom in motion
export const zoomIn = (delay: number, duration: number): Variants => {
  return {
    hidden: {
      scale: 0.85,
      opacity: 0,
    },
    show: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "tween",
        delay,
        duration,
        ease: EASE_OUT_EXPO,
      },
    },
  };
};

// slide in motion with subtle depth
export const slideIn = (
  direction: "left" | "right" | "up" | "down" | undefined,
  type: "decay" | "spring" | "keyframes" | "tween" | "inertia" | undefined,
  delay: number,
  duration: number
): Variants => {
  return {
    hidden: {
      x: direction === "left" ? -60 : direction === "right" ? 60 : 0,
      y: direction === "up" ? 50 : direction === "down" ? -50 : 0,
      opacity: 0,
      scale: 0.97,
      transformPerspective: 1000,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
      scale: 1,
      transformPerspective: 1000,
      transition: {
        type: type || "tween",
        delay,
        duration: duration || 0.75,
        ease: EASE_OUT_EXPO,
      },
    },
  };
};

// staggered container motion
export const staggerContainer = (
  staggerChildren = 0.08,
  delayChildren = 0
): Variants => {
  return {
    hidden: {},
    show: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
};
