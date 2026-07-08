import React from 'react';
import { useHealth } from '../context/HealthContext';
import { FaFire, FaSun, FaMoon, FaUser, FaCalendarAlt } from 'react-icons/fa';
import { IoSparkles } from 'react-icons/io5';

const Navbar = () => {
  const { theme, toggleTheme, selectedDate, setSelectedDate, calculateStreak, profile, logout } = useHealth();
  const streak = calculateStreak();

  return (
    <nav className="glass sticky top-0 z-30 flex flex-wrap items-center justify-between px-6 py-4 border-b border-slate-200/50 dark:border-slate-800/50">
      {/* Brand Logo */}
      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-400 to-emerald-600 shadow-lg shadow-emerald-500/30 text-white font-extrabold text-xl">
          S
        </div>
        <div>
          <span className="text-xl font-bold tracking-tight text-slate-800 dark:text-white flex items-center gap-1.5">
            SmartHealth <span className="text-emerald-500 text-xs px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/50 font-semibold border border-emerald-300/30">PRO</span>
          </span>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium tracking-wide uppercase">Lifestyle Tracker</p>
        </div>
      </div>

      {/* Interactive Actions */}
      <div className="flex items-center gap-4 flex-wrap mt-2 sm:mt-0">
        
        {/* Date Selector */}
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700/50 text-sm">
          <FaCalendarAlt className="text-slate-500 dark:text-slate-400" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-transparent border-none outline-none font-medium text-slate-700 dark:text-slate-200"
          />
        </div>

        {/* Streak Counter */}
        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold tracking-wide border shadow-sm transition-all duration-300 ${
          streak > 0 
            ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' 
            : 'bg-slate-100 dark:bg-slate-800/50 text-slate-500 border-slate-200 dark:border-slate-700/30'
        }`}>
          <FaFire className={`text-base ${streak > 0 ? 'text-amber-500 animate-pulse' : 'text-slate-400'}`} />
          <span>{streak} Day Streak</span>
        </div>

        {/* Theme Switcher */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700/30"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <FaSun className="text-amber-400" /> : <FaMoon className="text-slate-700" />}
        </button>

        {/* User Card */}
        <div className="flex items-center gap-2.5 pl-3 border-l border-slate-200 dark:border-slate-800">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-extrabold shadow-md shadow-indigo-500/20">
            {profile.name ? profile.name.split(' ').map(n => n[0]).join('') : 'U'}
          </div>
          <div className="hidden md:block">
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-250 truncate max-w-[100px]">{profile.name}</h4>
            <button 
              onClick={logout}
              className="text-[9px] text-rose-500 dark:text-rose-400 font-extrabold tracking-wider hover:underline uppercase block text-left mt-0.5 cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
