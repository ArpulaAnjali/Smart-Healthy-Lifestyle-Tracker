import React from 'react';
import { useHealth } from '../context/HealthContext';
import WaterForm from '../components/WaterForm';
import { FaTrash, FaTint, FaInfoCircle, FaCalendarCheck } from 'react-icons/fa';

const WaterTracker = () => {
  const { waterLogs, removeWaterLog, selectedDate, goals } = useHealth();

  // Filter logs for selected date
  const dayLogs = waterLogs.filter(w => w.date === selectedDate);
  const totalWater = dayLogs.reduce((sum, item) => sum + item.amount, 0);
  const waterPct = Math.min(100, (totalWater / goals.water) * 100);
  const remaining = Math.max(0, goals.water - totalWater);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Visual Animation Card */}
      <div className="glass p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl flex flex-col items-center justify-center text-center relative overflow-hidden bg-gradient-to-br from-blue-500/5 via-transparent to-transparent">
        <div className="absolute top-4 left-4 flex items-center gap-1.5 text-xs font-semibold text-slate-400">
          <FaCalendarCheck />
          <span>Intake Viz</span>
        </div>
        
        {/* Animated Water Cup */}
        <div className="relative w-44 h-60 bg-slate-100 dark:bg-slate-950 border-4 border-slate-300 dark:border-slate-800 rounded-b-[40px] rounded-t-md overflow-hidden shadow-inner flex items-center justify-center mt-6">
          
          {/* Wave animations overlay */}
          <div 
            className="absolute bottom-0 left-1/2 w-[350px] h-[350px] bg-blue-500/80 rounded-[42%] water-wave -translate-x-1/2 transition-all duration-1000"
            style={{ bottom: `calc(${waterPct}% - 175px)` }}
          ></div>
          <div 
            className="absolute bottom-0 left-1/2 w-[360px] h-[360px] bg-indigo-500/40 rounded-[40%] water-wave -translate-x-1/2 [animation-delay:2s] transition-all duration-1000"
            style={{ bottom: `calc(${waterPct}% - 180px)` }}
          ></div>

          {/* Value Display */}
          <div className="z-10 bg-white/20 dark:bg-slate-900/40 backdrop-blur-sm px-4 py-2 rounded-2xl border border-white/10 text-center">
            <span className="text-3xl font-black text-slate-800 dark:text-white tracking-tight">{totalWater}</span>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 block mt-0.5">ml</span>
          </div>

        </div>

        {/* Status Indicators */}
        <div className="mt-6 w-full space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-500 dark:text-slate-400 px-2">
            <span>Goal: {goals.water} ml</span>
            <span className="text-blue-500">{Math.round(waterPct)}% met</span>
          </div>
          
          {remaining > 0 ? (
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-350">
              Drink <span className="font-extrabold text-blue-500">{remaining} ml</span> more to reach target!
            </p>
          ) : (
            <p className="text-sm font-extrabold text-emerald-500 text-glow">
              🎉 Daily Hydration Goal Completed!
            </p>
          )}
        </div>
      </div>

      {/* Log Form & Presets */}
      <div className="space-y-6">
        <WaterForm />

        <div className="glass p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/40 bg-gradient-to-br from-indigo-500/5 to-transparent">
          <h4 className="text-xs font-bold text-slate-700 dark:text-slate-250 flex items-center gap-1.5 mb-2">
            <FaInfoCircle className="text-indigo-500" />
            <span>Why Hydration Matters?</span>
          </h4>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
            Drinking enough water maintains blood volume, aids digestion, enhances brain focus, lubricates joints, and helps flush out toxins. A target of 3000 ml is recommended for active adults during standard day challenges.
          </p>
        </div>
      </div>

      {/* Water History Log */}
      <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl flex flex-col min-h-[300px]">
        <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
          <FaTint className="text-blue-500" />
          <span>Hydration Log ({dayLogs.length})</span>
        </h3>

        {dayLogs.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 py-10">
            <FaTint className="text-3xl text-slate-300 dark:text-slate-700 mb-2 animate-bounce" />
            <p className="text-xs font-bold">No water intake logged yet today</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto max-h-96 pr-1 space-y-2.5">
            {dayLogs.map((log) => (
              <div 
                key={log.id}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/80 hover:border-blue-500/20 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950/50 flex items-center justify-center text-blue-500">
                    <FaTint className="text-sm" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-700 dark:text-slate-250">+{log.amount} ml</h5>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold">{log.time}</span>
                  </div>
                </div>
                
                <button
                  onClick={() => removeWaterLog(log.id)}
                  className="p-2 rounded-lg bg-slate-100 hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 dark:bg-slate-800 dark:hover:bg-rose-500/20 transition-colors"
                  aria-label="Delete entry"
                >
                  <FaTrash className="text-xs" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default WaterTracker;
