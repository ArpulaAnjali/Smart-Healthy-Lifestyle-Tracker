import React from 'react';
import { useHealth } from '../context/HealthContext';
import { FaCheckCircle, FaRegCircle, FaInfoCircle } from 'react-icons/fa';

const HealthScore = () => {
  const { 
    selectedDate, 
    calculateScoreForDate, 
    goals, 
    waterLogs, 
    mealLogs, 
    exerciseLogs, 
    sleepLogs 
  } = useHealth();

  const score = calculateScoreForDate(selectedDate);

  // Calculate actual daily metrics for progress breakdown
  const dayWater = waterLogs
    .filter(w => w.date === selectedDate)
    .reduce((sum, item) => sum + item.amount, 0);

  const dayExercise = exerciseLogs
    .filter(e => e.date === selectedDate)
    .reduce((sum, item) => sum + item.duration, 0);

  const daySleep = sleepLogs
    .filter(s => s.date === selectedDate)
    .reduce((sum, item) => sum + item.duration, 0);

  const dayMeals = mealLogs
    .filter(m => m.date === selectedDate);

  const uniqueMealTypes = new Set(dayMeals.map(m => m.type));
  let validMealCount = 0;
  if (uniqueMealTypes.has("Breakfast")) validMealCount++;
  if (uniqueMealTypes.has("Lunch")) validMealCount++;
  if (uniqueMealTypes.has("Dinner")) validMealCount++;
  if (uniqueMealTypes.has("Snack") && validMealCount < 3) validMealCount += 0.5;

  // Percentage metrics
  const waterPct = Math.min(100, (dayWater / goals.water) * 100);
  const exercisePct = Math.min(100, (dayExercise / goals.exerciseDuration) * 100);
  const sleepPct = Math.min(100, (daySleep / goals.sleepDuration) * 100);
  const mealPct = Math.min(100, (validMealCount / 3) * 100);

  // Health feedback messages
  let feedback = "Get Started!";
  let feedbackColor = "text-slate-400";
  let grade = "C";
  let borderGrad = "from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-700";
  let ringColor = "stroke-slate-400";

  if (score >= 90) {
    feedback = "Exceptional Wellness!";
    feedbackColor = "text-emerald-500 text-glow";
    grade = "A+";
    borderGrad = "from-emerald-400 to-teal-500 shadow-emerald-500/25";
    ringColor = "stroke-emerald-500";
  } else if (score >= 75) {
    feedback = "Healthy Lifestyle!";
    feedbackColor = "text-blue-500 text-glow-blue";
    grade = "A";
    borderGrad = "from-blue-400 to-indigo-500 shadow-blue-500/25";
    ringColor = "stroke-blue-500";
  } else if (score >= 50) {
    feedback = "Progressing Nicely!";
    feedbackColor = "text-amber-500";
    grade = "B";
    borderGrad = "from-amber-400 to-orange-500 shadow-amber-500/25";
    ringColor = "stroke-amber-500";
  } else if (score > 0) {
    feedback = "Keep Working On It!";
    feedbackColor = "text-rose-500";
    grade = "C";
    borderGrad = "from-rose-400 to-pink-500 shadow-rose-500/25";
    ringColor = "stroke-rose-500";
  }

  // SVG Calculations
  const size = 150;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="glass p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl flex flex-col lg:flex-row items-center gap-8 relative overflow-hidden bg-gradient-to-br from-white/80 via-white/40 to-transparent dark:from-slate-900/80 dark:via-slate-900/40 dark:to-transparent">
      {/* Background decoration */}
      <div className="absolute -top-12 -left-12 w-32 h-32 bg-emerald-500/5 dark:bg-emerald-500/2 rounded-full blur-3xl pointer-events-none"></div>

      {/* Circle Gauge */}
      <div className="relative flex items-center justify-center shrink-0">
        <svg className="w-[150px] h-[150px] transform -rotate-90" viewBox={`0 0 ${size} ${size}`}>
          <circle
            className="text-slate-100 dark:text-slate-800/60 stroke-current"
            strokeWidth={strokeWidth}
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
          <circle
            className={`transition-all duration-700 ease-out ${ringColor}`}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-4xl font-extrabold text-slate-800 dark:text-white tracking-tight">{score}</span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">Health Score</span>
        </div>
      </div>

      {/* Info and Progress Pillars */}
      <div className="flex-1 w-full">
        <div>
          <span className="text-xs font-bold text-slate-400 dark:text-slate-500 tracking-widest uppercase">Score Analysis</span>
          <h2 className={`text-2xl font-black mt-0.5 tracking-tight ${feedbackColor}`}>{feedback}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
            Your score evaluates key wellness metrics. Hit all target guidelines to score a perfect 100 points!
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
          
          {/* Water Pillar */}
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50/50 dark:bg-slate-900/30 border border-slate-150 dark:border-slate-800/40 text-xs">
            <div className="flex items-center gap-2">
              {waterPct >= 100 ? (
                <FaCheckCircle className="text-emerald-500 text-sm" />
              ) : (
                <FaRegCircle className="text-slate-400 text-sm" />
              )}
              <span className="font-semibold text-slate-700 dark:text-slate-300">Hydration Goal</span>
            </div>
            <span className="font-bold text-slate-500 dark:text-slate-400">{Math.round(waterPct)}% (+{Math.min(25, Math.round(waterPct * 0.25))} pts)</span>
          </div>

          {/* Exercise Pillar */}
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50/50 dark:bg-slate-900/30 border border-slate-150 dark:border-slate-800/40 text-xs">
            <div className="flex items-center gap-2">
              {exercisePct >= 100 ? (
                <FaCheckCircle className="text-emerald-500 text-sm" />
              ) : (
                <FaRegCircle className="text-slate-400 text-sm" />
              )}
              <span className="font-semibold text-slate-700 dark:text-slate-300">Exercise Goal</span>
            </div>
            <span className="font-bold text-slate-500 dark:text-slate-400">{Math.round(exercisePct)}% (+{Math.min(25, Math.round(exercisePct * 0.25))} pts)</span>
          </div>

          {/* Sleep Pillar */}
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50/50 dark:bg-slate-900/30 border border-slate-150 dark:border-slate-800/40 text-xs">
            <div className="flex items-center gap-2">
              {sleepPct >= 100 ? (
                <FaCheckCircle className="text-emerald-500 text-sm" />
              ) : (
                <FaRegCircle className="text-slate-400 text-sm" />
              )}
              <span className="font-semibold text-slate-700 dark:text-slate-300">Sleep Goal</span>
            </div>
            <span className="font-bold text-slate-500 dark:text-slate-400">{Math.round(sleepPct)}% (+{Math.min(25, Math.round(sleepPct * 0.25))} pts)</span>
          </div>

          {/* Meal Pillar */}
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50/50 dark:bg-slate-900/30 border border-slate-150 dark:border-slate-800/40 text-xs">
            <div className="flex items-center gap-2">
              {mealPct >= 100 ? (
                <FaCheckCircle className="text-emerald-500 text-sm" />
              ) : (
                <FaRegCircle className="text-slate-400 text-sm" />
              )}
              <span className="font-semibold text-slate-700 dark:text-slate-300">Meal Logging</span>
            </div>
            <span className="font-bold text-slate-500 dark:text-slate-400">{Math.round(mealPct)}% (+{Math.min(25, Math.round(mealPct * 0.25))} pts)</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HealthScore;
