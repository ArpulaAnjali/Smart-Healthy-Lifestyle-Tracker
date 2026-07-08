import React, { useState } from 'react';
import { useHealth } from '../context/HealthContext';
import { FaTrash, FaBed, FaMoon, FaStar, FaInfoCircle, FaCalendarCheck } from 'react-icons/fa';

const SleepTracker = () => {
  const { sleepLogs, addSleepLog, removeSleepLog, selectedDate, goals } = useHealth();

  const [startTime, setStartTime] = useState('22:30');
  const [endTime, setEndTime] = useState('06:30');
  const [quality, setQuality] = useState('Good');

  // Filter logs for selected date
  const dayLogs = sleepLogs.filter(s => s.date === selectedDate);
  const totalSleep = dayLogs.reduce((sum, item) => sum + item.duration, 0);
  const sleepPct = Math.min(100, (totalSleep / goals.sleepDuration) * 100);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!startTime || !endTime) return;
    addSleepLog(startTime, endTime, quality);
  };

  // Get quality text color classes
  const getQualityColor = (q) => {
    switch (q) {
      case 'Excellent': return 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 border-emerald-300/25';
      case 'Good': return 'bg-blue-100 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400 border-blue-300/25';
      case 'Fair': return 'bg-amber-100 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400 border-amber-300/25';
      default: return 'bg-rose-100 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400 border-rose-300/25';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Rest overview card */}
      <div className="glass p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl flex flex-col justify-between bg-gradient-to-br from-rose-500/5 via-transparent to-transparent">
        <div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Rest Overview</span>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white mt-1">Sleep Monitor</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
            Record sleeping hours and track rest levels. Consistent sleep profiles assist muscle recovery, memory consolidation, and standard stress reduction.
          </p>
        </div>

        {/* Dynamic Card Dashboard */}
        <div className="space-y-4 my-6">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 text-center">
            <div className="flex justify-between text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
              <span>Sleep Goal Completed</span>
              <span>{totalSleep} / {goals.sleepDuration} hrs</span>
            </div>
            
            {/* Progress Gauge */}
            <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-rose-500 rounded-full transition-all duration-500"
                style={{ width: `${sleepPct}%` }}
              ></div>
            </div>
            
            <div className="flex justify-between items-center text-[10px] text-slate-400 dark:text-slate-500 font-bold mt-2">
              <span>{Math.round(sleepPct)}% met</span>
              {totalSleep >= goals.sleepDuration ? (
                <span className="text-emerald-500">🎯 Sleep goal achieved!</span>
              ) : (
                <span>{(goals.sleepDuration - totalSleep).toFixed(1)} hrs left</span>
              )}
            </div>
          </div>

          {/* Sleep Quality average indicator */}
          {dayLogs.length > 0 && (
            <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-500">Day Quality Rating</span>
              <span className={`px-2 py-0.5 rounded-full font-bold border ${getQualityColor(dayLogs[0].quality)}`}>
                {dayLogs[0].quality}
              </span>
            </div>
          )}
        </div>

        {/* Informative advice */}
        <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-[10px] text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
          💡 Try avoiding blue screens (phones, computers) at least 30 minutes before sleep for better melatonin secretion.
        </div>
      </div>

      {/* Bedtime Logger Form */}
      <div className="glass p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/40">
        <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
          <FaMoon className="text-rose-500" />
          <span>Log Sleep Session</span>
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Bedtime Start */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">Sleep Start Time (Bedtime)</label>
            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none text-slate-800 dark:text-slate-200 focus:border-rose-500 dark:focus:border-rose-500 font-semibold"
              required
            />
          </div>

          {/* Wakeup End */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">Sleep End Time (Wakeup)</label>
            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none text-slate-800 dark:text-slate-200 focus:border-rose-500 dark:focus:border-rose-500 font-semibold"
              required
            />
          </div>

          {/* Quality Select */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">Rest Quality</label>
            <select
              value={quality}
              onChange={(e) => setQuality(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none text-slate-800 dark:text-slate-200 focus:border-rose-500 dark:focus:border-rose-500 font-semibold"
            >
              <option value="Excellent">Excellent (Deep, uninterrupted rest)</option>
              <option value="Good">Good (Minor awakenings, rested)</option>
              <option value="Fair">Fair (Slightly restless, waking tired)</option>
              <option value="Poor">Poor (Highly restless, sleep-deprived)</option>
            </select>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-sm shadow-md shadow-rose-500/25 transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-1.5 active:scale-95"
          >
            <FaStar />
            <span>Add Sleep Record</span>
          </button>

        </form>
      </div>

      {/* Sleep History Log */}
      <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl flex flex-col min-h-[300px]">
        <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
          <FaBed className="text-rose-500" />
          <span>Sleep Journal ({dayLogs.length})</span>
        </h3>

        {dayLogs.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 py-10">
            <FaBed className="text-3xl text-slate-300 dark:text-slate-700 mb-2 animate-pulse" />
            <p className="text-xs font-bold">No sleep logs recorded yet today</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto max-h-96 pr-1 space-y-2.5">
            {dayLogs.map((log) => (
              <div 
                key={log.id}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/80 hover:border-rose-500/20 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-500">
                    <FaMoon className="text-sm" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-700 dark:text-slate-250">{log.duration} hours</h5>
                    <span className="text-[10px] text-slate-450 dark:text-slate-500 font-bold block mt-0.5">{log.startTime} to {log.endTime}</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold border ${getQualityColor(log.quality)}`}>{log.quality}</span>
                  <button
                    onClick={() => removeSleepLog(log.id)}
                    className="p-2 rounded-lg bg-slate-100 hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 dark:bg-slate-800 dark:hover:bg-rose-500/20 transition-colors"
                    aria-label="Delete entry"
                  >
                    <FaTrash className="text-xs" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default SleepTracker;
