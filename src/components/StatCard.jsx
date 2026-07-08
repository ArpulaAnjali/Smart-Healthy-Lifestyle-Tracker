import React from 'react';

const StatCard = ({ title, value, target, unit, icon, percentage, color, desc }) => {
  // Determine color themes
  const colorThemes = {
    blue: {
      bg: 'from-blue-500/10 to-indigo-500/10 hover:from-blue-500/15 hover:to-indigo-500/15',
      border: 'border-blue-500/20 dark:border-blue-500/15',
      icon: 'bg-blue-500/10 text-blue-500 dark:bg-blue-950/50 dark:text-blue-400',
      bar: 'bg-blue-500'
    },
    emerald: {
      bg: 'from-emerald-500/10 to-teal-500/10 hover:from-emerald-500/15 hover:to-teal-500/15',
      border: 'border-emerald-500/20 dark:border-emerald-500/15',
      icon: 'bg-emerald-500/10 text-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-400',
      bar: 'bg-emerald-500'
    },
    amber: {
      bg: 'from-amber-500/10 to-orange-500/10 hover:from-amber-500/15 hover:to-orange-500/15',
      border: 'border-amber-500/20 dark:border-amber-500/15',
      icon: 'bg-amber-500/10 text-amber-500 dark:bg-amber-950/50 dark:text-amber-400',
      bar: 'bg-amber-500'
    },
    rose: {
      bg: 'from-rose-500/10 to-pink-500/10 hover:from-rose-500/15 hover:to-pink-500/15',
      border: 'border-rose-500/20 dark:border-rose-500/15',
      icon: 'bg-rose-500/10 text-rose-500 dark:bg-rose-950/50 dark:text-rose-400',
      bar: 'bg-rose-500'
    },
    purple: {
      bg: 'from-purple-500/10 to-fuchsia-500/10 hover:from-purple-500/15 hover:to-fuchsia-500/15',
      border: 'border-purple-500/20 dark:border-purple-500/15',
      icon: 'bg-purple-500/10 text-purple-500 dark:bg-purple-950/50 dark:text-purple-400',
      bar: 'bg-purple-500'
    }
  };

  const theme = colorThemes[color] || colorThemes.blue;

  return (
    <div className={`glass-card p-5 rounded-2xl border bg-gradient-to-br ${theme.bg} ${theme.border} relative overflow-hidden flex flex-col justify-between h-44`}>
      {/* Background radial highlight */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 dark:bg-white/2 rounded-full translate-x-8 -translate-y-8 blur-2xl"></div>

      {/* Header: Title and Icon */}
      <div className="flex items-start justify-between">
        <div>
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 tracking-wider uppercase">{title}</span>
          <h3 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 mt-1 flex items-baseline gap-1">
            {value}
            {unit && <span className="text-xs font-medium text-slate-500 dark:text-slate-400">/{target} {unit}</span>}
          </h3>
        </div>
        <div className={`p-3 rounded-xl ${theme.icon} text-lg shadow-sm`}>
          {icon}
        </div>
      </div>

      {/* Footer: Progress and Description */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
          <span>Progress</span>
          <span className="text-slate-800 dark:text-slate-200">{Math.round(percentage)}%</span>
        </div>
        <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div 
            className={`h-full ${theme.bar} rounded-full transition-all duration-500`}
            style={{ width: `${Math.min(100, Math.max(0, percentage))}%` }}
          ></div>
        </div>
        <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium mt-2 truncate">
          {desc}
        </p>
      </div>
    </div>
  );
};

export default StatCard;
