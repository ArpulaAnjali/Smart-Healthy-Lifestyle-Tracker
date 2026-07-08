import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaTint, FaUtensils, FaRunning, FaBed, FaCalculator, FaChartBar } from 'react-icons/fa';

const Sidebar = () => {
  const navItems = [
    { name: "Dashboard", path: "/", icon: <FaHome /> },
    { name: "Water", path: "/water", icon: <FaTint /> },
    { name: "Meals", path: "/meals", icon: <FaUtensils /> },
    { name: "Exercise", path: "/exercise", icon: <FaRunning /> },
    { name: "Sleep", path: "/sleep", icon: <FaBed /> },
    { name: "BMI Calc", path: "/bmi", icon: <FaCalculator /> },
    { name: "Analytics", path: "/analytics", icon: <FaChartBar /> },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 glass min-h-[calc(100vh-80px)] border-r border-slate-200/50 dark:border-slate-800/50 p-4 shrink-0">
        <div className="flex-1 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-md shadow-emerald-500/25 scale-[1.02]'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-800 dark:hover:text-slate-200'
                }`
              }
            >
              <span className="text-base">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </div>
        
        {/* Decorative Pro Banner */}
        <div className="mt-auto p-4 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-emerald-500/10 border border-slate-200/40 dark:border-slate-700/20 rounded-2xl relative overflow-hidden">
          <div className="absolute top-[-20px] right-[-20px] w-16 h-16 bg-emerald-500/10 rounded-full blur-xl"></div>
          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">Upgrade to Premium</h4>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mb-3 leading-relaxed">Access customized workout plans and expert medical support.</p>
          <button className="w-full text-center py-1.5 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold text-[10px] shadow-sm shadow-emerald-500/10 hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all">
            Upgrade Now
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/90 dark:bg-slate-950/90 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 flex justify-around items-center py-2 shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center flex-1 py-1 transition-all duration-300 ${
                isActive
                  ? 'text-emerald-500 dark:text-emerald-400 scale-105'
                  : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
              }`
            }
          >
            <span className="text-lg mb-0.5">{item.icon}</span>
            <span className="text-[9px] font-bold tracking-tight">{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
};

export default Sidebar;
