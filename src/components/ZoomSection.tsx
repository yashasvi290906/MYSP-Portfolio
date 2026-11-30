'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useTheme } from './ThemeProvider';

interface ZoomSectionProps {
  children: React.ReactNode;
  isFirst?: boolean;
  className?: string;
}

export function ZoomSection({
  children,
  isFirst = false,
  className = '',
}: ZoomSectionProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useTheme();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Zoom-in as section enters from bottom, zoom-out as it exits toward top
  const rawScale = useTransform(
    scrollYProgress,
    isFirst ? [0, 0.72, 1] : [0, 0.18, 0.82, 1],
    isFirst ? [1, 1, 0.91] : [0.88, 1, 1, 0.91]
  );

  const rawOpacity = useTransform(
    scrollYProgress,
    isFirst ? [0, 0.75, 1] : [0, 0.16, 0.84, 1],
    isFirst ? [1, 1, 0.3] : [0.25, 1, 1, 0.3]
  );

  const scale = useSpring(rawScale, { stiffness: 200, damping: 26, mass: 0.5 });
  const opacity = useSpring(rawOpacity, { stiffness: 200, damping: 26, mass: 0.5 });

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
