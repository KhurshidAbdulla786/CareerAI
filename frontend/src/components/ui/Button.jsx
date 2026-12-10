import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className,
  isLoading = false,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  disabled,
  ...props
}) => {
  const variants = {
    primary:
      'bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white font-semibold shadow-[0_0_25px_rgba(147,51,234,0.35)] hover:shadow-[0_0_35px_rgba(147,51,234,0.55)] hover:scale-[1.02] active:scale-[0.98] border border-purple-400/20',
    secondary:
      'bg-slate-800/80 text-slate-200 border border-slate-700/80 hover:bg-slate-700/80 hover:text-white hover:border-slate-600 backdrop-blur-md shadow-sm',
    outline:
      'bg-transparent text-purple-300 border border-purple-500/30 hover:bg-purple-500/10 hover:border-purple-500/60 backdrop-blur-md shadow-sm',
    ghost:
      'bg-transparent text-slate-300 hover:text-white hover:bg-slate-800/60 border border-transparent',
    danger:
      'bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-[0_0_20px_rgba(225,29,72,0.35)] hover:shadow-[0_0_30px_rgba(225,29,72,0.55)] border border-rose-400/20',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-xs rounded-xl gap-1.5',
    md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
    lg: 'px-7 py-3.5 text-base rounded-2xl gap-2.5',
  };

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      disabled={disabled || isLoading}
      className={cn(
        'relative inline-flex items-center justify-center font-medium transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 overflow-hidden group',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {/* Absolute shine highlight on hover */}
      <span className="absolute inset-0 w-full h-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      {isLoading ? (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      ) : LeftIcon ? (
        <LeftIcon className="w-4 h-4 flex-shrink-0 transition-transform group-hover:scale-110" />
      ) : null}

      <span className="relative z-10">{children}</span>

      {!isLoading && RightIcon && (
        <RightIcon className="w-4 h-4 flex-shrink-0 transition-transform group-hover:translate-x-0.5" />
      )}
    </motion.button>
  );
};
