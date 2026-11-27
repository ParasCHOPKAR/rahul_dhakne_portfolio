"use client";

import type { ReactNode } from "react";
import { motion, useScroll, useSpring, type Variants } from "framer-motion";

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_CONFIG = {
  once: true,
  amount: "some",
  margin: "0px 0px -24px 0px",
} as const;

const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: LUXURY_EASE,
    },
  },
};

/**
 * Hairline scroll-reading progress indicator pinned at the top of the viewport.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] origin-left bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 pointer-events-none no-print"
    />
  );
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
}

/**
 * Smooth GPU-composited scroll-reveal block with executive easing.
 */
export function Reveal({
  children,
  delay = 0,
  duration = 0.65,
  yOffset = 22,
  className,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps {
  children: ReactNode;
  className?: string;
}

/**
 * Coordinates sequential reveal of card grids as they enter the viewport.
 */
export function StaggerGrid({ children, className }: StaggerGridProps) {
  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

/**
 * Individual animated grid item controlled by a parent StaggerGrid.
 */
export function StaggerItem({ children, className }: StaggerItemProps) {
  return (
    <motion.div variants={staggerItemVariants} className={className}>
      {children}
    </motion.div>
  );
}

/**
 * Subtle architectural gradient hairline divider between major sections.
 */
export function SectionDivider() {
  return (
    <div aria-hidden="true" className="relative w-full">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />
    </div>
  );
}
