import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { cn } from "../utils/lib";

type Scroll3DCardProps = {
  children: ReactNode;
  className?: string;
  enableTap?: boolean;
};

/**
 * Wraps cards with continuous scroll-linked 3D perspective depth (rotateX + scale)
 * and mobile touch feedback, while respecting prefers-reduced-motion.
 */
export const Scroll3DCard = ({
  children,
  className,
  enableTap = true,
}: Scroll3DCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const rotateX = useTransform(
    scrollYProgress,
    [0, 1],
    [shouldReduceMotion ? 0 : 12, 0]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [shouldReduceMotion ? 1 : 0.94, 1]
  );

  return (
    <motion.div
      ref={ref}
      style={{
        rotateX,
        scale,
        transformPerspective: 1000,
      }}
      whileTap={
        enableTap && !shouldReduceMotion
          ? { scale: 0.985, rotateX: 2 }
          : undefined
      }
      className={cn("relative will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
};
