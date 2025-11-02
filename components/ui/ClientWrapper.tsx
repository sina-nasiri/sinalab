'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ClientWrapperProps {
  children: ReactNode;
  delay?: number;
}

export function FadeIn({ children, delay = 0 }: ClientWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
    >
      {children}
    </motion.div>
  );
}

export function SlideIn({ children, delay = 0 }: ClientWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
    >
      {children}
    </motion.div>
  );
}
