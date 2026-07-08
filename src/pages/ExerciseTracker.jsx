import React, { useState } from 'react';
import { useHealth } from '../context/HealthContext';
import ExerciseForm from '../components/ExerciseForm';
import { FaTrash, FaRunning, FaWalking, FaFire, FaStopwatch } from 'react-icons/fa';

const ExerciseTracker = () => {
  const { exerciseLogs, removeExerciseLog, selectedDate, goals, stepsLogs, updateSteps } = useHealth();
  const [stepsInput, setStepsInput] = useState('');

  // Filter logs for selected date
  const dayLogs = exerciseLogs.filter(e => e.date === selectedDate);
  const totalDuration = dayLogs.reduce((sum, item) => sum + item.duration, 0);
  const totalBurned = dayLogs.reduce((sum, item) => sum + item.caloriesBurned, 0);

  const daySteps = stepsLogs[selectedDate] || 0;
  const stepsPct = Math.min(100, (daySteps / goals.steps) * 100);
  const exercisePct = Math.min(100, (totalDuration / goals.exerciseDuration) * 100);

  const handleStepsSubmit = (e) => {
    e.preventDefault();
    if (!stepsInput || isNaN(stepsInput) || parseInt(stepsInput) < 0) return;
    updateSteps(stepsInput);
    setStepsInput('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Exercise & Steps Panel */}
      <div className="space-y-6">
        
        {/* Workouts Summary Card */}
        <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl bg-gradient-to-br from-amber-500/5 to-transparent">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Statistics</span>
          <h2 className="text-xl font-black text-slate-800 dark:text-white mt-1">Exercise Targets</h2>
          
          <div className="space-y-4 my-5">
            {/* Active Minutes Progress */}
            <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850">
              <div className="flex justify-between text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                <span className="flex items-center gap-1"><FaStopwatch className="text-amber-500" /> Active Minutes</span>
                <span>{totalDuration} / {goals.exerciseDuration} mins</span>
              </div>
              <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-amber-500 rounded-full transition-all duration-500"
                  style={{ width: `${exercisePct}%` }}
                ></div>
              </div>
            </div>

            {/* Calories Burned Indicator */}
            <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <FaFire />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 dark:text-slate-500">Est. Burned</span>
                  <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">{totalBurned} kcal</h4>
                </div>
              </div>
              
              {totalDuration >= goals.exerciseDuration ? (
                <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-300/25 px-2 py-0.5 rounded-full font-bold">Target Met</span>
              ) : (
                <span className="text-[10px] bg-slate-100 dark:bg-slate-850 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-full font-bold">In Progress</span>
              )}
            </div>
          </div>
        </div>

        {/* Steps Tracker Card */}
        <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl bg-gradient-to-br from-purple-500/5 to-transparent">
          <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-3">
            <FaWalking className="text-purple-500 animate-bounce" />
            <span>Steps Counter</span>
          </h3>

          <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 text-center mb-4">
            <span className="text-2xl font-black text-slate-850 dark:text-white tracking-tight">{daySteps.toLocaleString()}</span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold block mt-0.5">/ {goals.steps.toLocaleString()} steps</span>

            <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden my-3">
              <div 
                className="h-full bg-purple-500 rounded-full transition-all duration-500"
                style={{ width: `${stepsPct}%` }}
              ></div>
            </div>
            <span className="text-[10px] font-bold text-purple-500 block">{Math.round(stepsPct)}% Goal Met</span>
          </div>

          <form onSubmit={handleStepsSubmit} className="flex gap-2">
            <input
              type="number"
              value={stepsInput}
              onChange={(e) => setStepsInput(e.target.value)}
              placeholder="Update steps (e.g. 6200)"
              className="flex-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2 text-xs outline-none text-slate-800 dark:text-slate-200 focus:border-purple-500 font-semibold"
              required
              min="0"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-bold text-xs shadow-md shadow-purple-500/25 transition-all active:scale-95"
            >
              Update
            </button>
          </form>
        </div>

      </div>

      {/* Workout Logger Form */}
      <div>
        <ExerciseForm />
      </div>

      {/* Workouts History Journal */}
      <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl flex flex-col min-h-[300px]">
        <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
          <FaRunning className="text-amber-500" />
          <span>Workouts Journal ({dayLogs.length})</span>
        </h3>

        {dayLogs.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 py-10">
            <FaRunning className="text-3xl text-slate-300 dark:text-slate-700 mb-2 animate-pulse" />
            <p className="text-xs font-bold">No workouts logged yet today</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto max-h-[420px] pr-1 space-y-2.5">
            {dayLogs.map((log) => (
              <div 
                key={log.id}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/80 hover:border-amber-500/20 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
                    <FaRunning className="text-sm" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-750 dark:text-slate-250 capitalize">{log.type}</h5>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 font-bold">
                      <span>{log.duration} mins</span>
                      <span>•</span>
                      <span>{log.time}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-xs font-extrabold text-amber-500 text-glow">{log.caloriesBurned} kcal</span>
                  <button
                    onClick={() => removeExerciseLog(log.id)}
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

export default ExerciseTracker;
