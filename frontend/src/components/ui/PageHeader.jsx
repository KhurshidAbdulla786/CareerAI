import React from 'react';
import { cn } from '../../utils/cn';

export const PageHeader = ({ title, description, icon: Icon, badge, action }) => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 via-purple-950/40 to-slate-900/90 border border-slate-800/80 p-8 mb-8 backdrop-blur-2xl shadow-[0_15px_40px_rgb(0,0,0,0.3)]">
      {/* Absolute ambient background glow */}
      <div className="absolute -right-20 -top-20 w-60 h-60 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-60 h-60 bg-cyan-600/15 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          {Icon && (
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 via-indigo-500 to-cyan-500 p-[1px] shadow-[0_0_20px_rgba(168,85,247,0.3)] flex-shrink-0">
              <div className="w-full h-full bg-slate-900 rounded-[15px] flex items-center justify-center text-purple-400">
                <Icon className="w-7 h-7" />
              </div>
            </div>
          )}
          <div className="space-y-1">
            {badge && <div className="mb-2">{badge}</div>}
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {title}
            </h1>
            {description && (
              <p className="text-base text-slate-400 max-w-2xl font-normal leading-relaxed">
                {description}
              </p>
            )}
          </div>
        </div>
        {action && <div className="flex-shrink-0">{action}</div>}
      </div>
    </div>
  );
};
