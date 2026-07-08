import React, { useState, useEffect } from 'react';
import { useHealth } from '../context/HealthContext';
import { FaPlus, FaRunning } from 'react-icons/fa';

const MET_VALUES = {
  Running: 10,
  Cycling: 7.5,
  Gym: 5.5,
  Yoga: 3,
  Swimming: 8.5,
  Walking: 4,
  Other: 6
};

const ExerciseForm = () => {
  const { addExerciseLog } = useHealth();
  const [workoutType, setWorkoutType] = useState('Gym');
  const [duration, setDuration] = useState('');
  const [caloriesBurned, setCaloriesBurned] = useState('');
  const [autoCalculate, setAutoCalculate] = useState(true);

  // Automatically estimate calories burned when type or duration changes
  useEffect(() => {
    if (autoCalculate && duration && !isNaN(duration) && parseInt(duration) > 0) {
      const MET = MET_VALUES[workoutType] || 6;
      const estimatedBurn = Math.round(parseInt(duration) * MET);
      setCaloriesBurned(String(estimatedBurn));
    }
  }, [workoutType, duration, autoCalculate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!duration || isNaN(duration) || parseInt(duration) <= 0 || !caloriesBurned || isNaN(caloriesBurned) || parseInt(caloriesBurned) <= 0) return;
    addExerciseLog(workoutType, duration, caloriesBurned);
    setDuration('');
    setCaloriesBurned('');
  };

  return (
    <div className="glass p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/40">
      <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
        <FaRunning className="text-amber-500" />
        <span>Log Workout Session</span>
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Workout Type */}
        <div>
          <label className="block text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">Workout Type</label>
          <select
            value={workoutType}
            onChange={(e) => setWorkoutType(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none text-slate-800 dark:text-slate-200 focus:border-amber-500 dark:focus:border-amber-500 font-semibold transition-colors"
          >
            <option value="Gym">Gym / Weightlifting</option>
            <option value="Running">Running</option>
            <option value="Cycling">Cycling</option>
            <option value="Swimming">Swimming</option>
            <option value="Yoga">Yoga / Pilates</option>
            <option value="Walking">Walking</option>
            <option value="Other">Other Active Workout</option>
          </select>
        </div>

        {/* Duration */}
        <div>
          <label className="block text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">Duration</label>
          <div className="relative">
            <input
              type="number"
              value={duration}
              onChange={(e) => {
                setDuration(e.target.value);
              }}
              placeholder="e.g. 45"
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none text-slate-800 dark:text-slate-200 focus:border-amber-500 dark:focus:border-amber-500 font-semibold transition-colors"
              required
              min="1"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 dark:text-slate-500 font-bold">mins</span>
          </div>
        </div>

        {/* Calories Burned */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Calories Burned</label>
            <label className="flex items-center gap-1 text-[10px] text-slate-400 font-semibold select-none cursor-pointer">
              <input
                type="checkbox"
                checked={autoCalculate}
                onChange={(e) => setAutoCalculate(e.target.checked)}
                className="rounded border-slate-300 dark:border-slate-700 text-amber-500 focus:ring-amber-400/30"
              />
              <span>Auto-Estimate</span>
            </label>
          </div>
          <div className="relative">
            <input
              type="number"
              value={caloriesBurned}
              onChange={(e) => {
                setAutoCalculate(false);
                setCaloriesBurned(e.target.value);
              }}
              placeholder="e.g. 300"
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none text-slate-800 dark:text-slate-200 focus:border-amber-500 dark:focus:border-amber-500 font-semibold transition-colors"
              required
              min="1"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 dark:text-slate-500 font-bold">kcal</span>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md shadow-amber-500/25 transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-1.5 active:scale-95"
        >
          <FaPlus />
          <span>Add Workout Log</span>
        </button>
      </form>
    </div>
  );
};

export default ExerciseForm;
