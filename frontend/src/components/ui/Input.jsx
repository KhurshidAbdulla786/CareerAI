import React from 'react';
import { cn } from '../../utils/cn';

export const Input = React.forwardRef(
  ({ label, error, leftIcon: LeftIcon, rightIcon: RightIcon, className, wrapperClassName, ...props }, ref) => {
    return (
      <div className={cn('w-full space-y-1.5', wrapperClassName)}>
        {label && (
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 ml-1">
            {label}
          </label>
        )}
        <div className="relative group">
          {LeftIcon && (
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-purple-400 transition-colors">
              <LeftIcon className="w-4 h-4" />
            </div>
          )}
          <input
            ref={ref}
            className={cn(
              'w-full rounded-xl bg-slate-900/80 border border-slate-800 px-4 py-3 text-slate-100 placeholder:text-slate-500 shadow-inner backdrop-blur-md transition-all duration-300',
              'focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 focus:bg-slate-900',
              'disabled:cursor-not-allowed disabled:opacity-50',
              LeftIcon && 'pl-10',
              RightIcon && 'pr-10',
              error && 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20',
              className
            )}
            {...props}
          />
          {RightIcon && (
            <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
              <RightIcon className="w-4 h-4" />
            </div>
          )}
        </div>
        {error && <p className="text-xs text-rose-400 ml-1 font-medium">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
