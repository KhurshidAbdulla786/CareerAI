import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export const Card = ({
  children,
  className,
  gradientBorder = false,
  hoverEffect = true,
  glowOnHover = false,
  ...props
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        'relative rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 p-6 text-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.24)] transition-all duration-300',
        hoverEffect && 'hover:-translate-y-1 hover:border-slate-700/80 hover:shadow-[0_12px_40px_rgb(0,0,0,0.35)]',
        glowOnHover && 'hover:shadow-[0_0_30px_rgba(139,92,246,0.2)] hover:border-purple-500/50',
        gradientBorder && 'before:absolute before:-inset-[1px] before:-z-10 before:rounded-2xl before:bg-gradient-to-r before:from-purple-500 before:via-indigo-500 before:to-cyan-500 before:opacity-30 hover:before:opacity-80 before:transition-opacity',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};
