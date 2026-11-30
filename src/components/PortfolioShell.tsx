'use client';

import React, { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { IntroSplash } from './IntroSplash';
import { useTheme } from './ThemeProvider';

export function PortfolioShell({ children }: { children: React.ReactNode }) {
  const [introDone, setIntroDone] = useState(false);
  const { reducedMotion } = useTheme();

  const handleComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <>
      {!introDone && <IntroSplash onComplete={handleComplete} />}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={
          introDone || reducedMotion
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 0.96 }
        }
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
