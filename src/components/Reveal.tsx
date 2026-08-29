import React from 'react';
import { motion } from 'motion/react';
import { RevealProps } from '@/types';

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  duration = 0.8,
  yOffset = 30,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1], // exact easing specified in prompt
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
