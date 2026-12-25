
"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
};

const revealVariants = {
  hidden: {
    opacity: 0,
    y: 100,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
};

export default function ScrollReveal({
  children,
  className,
  delay = 0,
  hover = false,
}: ScrollRevealProps) {
  return (
    <motion.div
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: false,
        amount: 0.2,
      }}
      transition={{
        duration: 1.1,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        hover
          ? {
              y: -10,
              scale: 1.02,
              transition: { duration: 0.25 },
            }
          : undefined
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
