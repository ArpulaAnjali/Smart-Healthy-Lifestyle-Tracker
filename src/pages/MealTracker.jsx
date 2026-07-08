import React from 'react';
import { useHealth } from '../context/HealthContext';
import MealForm from '../components/MealForm';
import { FaTrash, FaUtensils, FaAppleAlt, FaBreadSlice, FaHamburger, FaCookie } from 'react-icons/fa';

const MealTracker = () => {
  const { mealLogs, removeMealLog, selectedDate, goals, exerciseLogs } = useHealth();

  // Filter logs for selected date
  const dayMeals = mealLogs.filter(m => m.date === selectedDate);
  const totalCalories = dayMeals.reduce((sum, item) => sum + item.calories, 0);

  const dayExerciseBurned = exerciseLogs
    .filter(e => e.date === selectedDate)
    .reduce((sum, item) => sum + item.caloriesBurned, 0);

  const netCalories = totalCalories - dayExerciseBurned;
  const calPct = Math.min(100, (totalCalories / goals.caloriesConsumed) * 100);
  const budgetLeft = Math.max(0, goals.caloriesConsumed - totalCalories);

  // Map meal types to descriptive icons
  const getMealIcon = (type) => {
    switch (type) {
      case 'Breakfast': return <FaBreadSlice className="text-amber-500" />;
      case 'Lunch': return <FaAppleAlt className="text-emerald-500" />;
      case 'Dinner': return <FaHamburger className="text-indigo-500" />;
      default: return <FaCookie className="text-amber-400" />;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Stats Summary Panel */}
      <div className="glass p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl flex flex-col justify-between bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent">
        <div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Caloric Balance</span>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white mt-1">Dietary Overview</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
            Manage your daily calorie intake. Balance calories consumed with calories burned through exercise to maintain active metabolic targets.
          </p>
        </div>

        {/* Dynamic Card Dashboard */}
        <div className="space-y-4 my-6">
          {/* Progress Indicators */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
            <div className="flex justify-between text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
              <span>Calorie Budget Tracker</span>
              <span>{totalCalories} / {goals.caloriesConsumed} kcal</span>
            </div>
            <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${calPct}%` }}
              ></div>
            </div>
            <div className="flex justify-between items-center text-[10px] text-slate-400 dark:text-slate-500 font-bold mt-2">
              <span>{Math.round(calPct)}% consumed</span>
              <span>{budgetLeft} kcal remaining</span>
            </div>
          </div>

          {/* Calorie Calculations */}
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase block">Food</span>
              <span className="text-base font-extrabold text-emerald-500 block mt-1">+{totalCalories}</span>
              <span className="text-[9px] text-slate-400 font-medium">kcal</span>
            </div>
            <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/10">
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase block">Exercise</span>
              <span className="text-base font-extrabold text-amber-500 block mt-1">-{dayExerciseBurned}</span>
              <span className="text-[9px] text-slate-400 font-medium">kcal</span>
            </div>
            <div className="p-3 rounded-xl bg-indigo-500/5 border border-indigo-500/10">
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase block">Net</span>
              <span className={`text-base font-extrabold block mt-1 ${netCalories > goals.caloriesConsumed ? 'text-rose-500' : 'text-indigo-500 dark:text-indigo-400'}`}>{netCalories}</span>
              <span className="text-[9px] text-slate-400 font-medium">kcal</span>
            </div>
          </div>
        </div>

        {/* Pro Tip */}
        <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-[10px] text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
          💡 Try spacing meals by 4-5 hours to support digestive flow and maintain stable blood sugar levels.
        </div>
      </div>

      {/* Meal Logger Form */}
      <div>
        <MealForm />
      </div>

      {/* History Journal */}
      <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl flex flex-col min-h-[300px]">
        <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
          <FaUtensils className="text-emerald-500" />
          <span>Nutrition Journal ({dayMeals.length})</span>
        </h3>

        {dayMeals.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 py-10">
            <FaUtensils className="text-3xl text-slate-300 dark:text-slate-700 mb-2 animate-pulse" />
            <p className="text-xs font-bold">No meals logged yet today</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto max-h-96 pr-1 space-y-2.5">
            {dayMeals.map((log) => (
              <div 
                key={log.id}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/80 hover:border-emerald-500/20 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-850 flex items-center justify-center text-base shadow-sm">
                    {getMealIcon(log.type)}
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-700 dark:text-slate-200 capitalize">{log.foodName}</h5>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 dark:text-slate-505 mt-0.5 font-semibold">
                      <span className="text-emerald-500 font-bold">{log.type}</span>
                      <span>•</span>
                      <span>{log.time}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-xs font-extrabold text-slate-700 dark:text-slate-200">{log.calories} kcal</span>
                  <button
                    onClick={() => removeMealLog(log.id)}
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

export default MealTracker;
