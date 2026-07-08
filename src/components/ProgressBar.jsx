import React from 'react';

const ProgressBar = ({ type = "horizontal", value, max = 100, color = "emerald", size = 120, strokeWidth = 10 }) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const colors = {
    emerald: 'text-emerald-500 stroke-emerald-500 bg-emerald-500',
    blue: 'text-blue-500 stroke-blue-500 bg-blue-500',
    amber: 'text-amber-500 stroke-amber-500 bg-amber-500',
    rose: 'text-rose-500 stroke-rose-500 bg-rose-500',
    purple: 'text-purple-500 stroke-purple-500 bg-purple-500',
    indigo: 'text-indigo-500 stroke-indigo-500 bg-indigo-500'
  };

  const selectedColor = colors[color] || colors.emerald;

  if (type === "circular") {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (percentage / 100) * circumference;

    return (
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg className="w-full h-full transform -rotate-90" viewBox={`0 0 ${size} ${size}`}>
          {/* Background circle */}
          <circle
            className="text-slate-100 dark:text-slate-800 stroke-current"
            strokeWidth={strokeWidth}
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
          {/* Progress circle */}
          <circle
            className={`stroke-current transition-all duration-500 ${selectedColor}`}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
        </svg>
        {/* Inner text content */}
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-xl font-extrabold text-slate-800 dark:text-white">{Math.round(percentage)}%</span>
        </div>
      </div>
    );
  }

  // Horizontal bar
  return (
    <div className="w-full">
      <div className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full ${selectedColor.split(' ').pop()} rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;
