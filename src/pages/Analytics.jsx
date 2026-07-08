import React from 'react';
import { useHealth } from '../context/HealthContext';
import { 
  WaterTrendChart, 
  CalorieComparisonChart, 
  SleepDurationChart, 
  HealthScoreTrendChart 
} from '../components/Charts';
import { FaChartLine, FaTint, FaFire, FaBed, FaHeart } from 'react-icons/fa';

// Helper to get date string in YYYY-MM-DD
const formatDate = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

// Generates last 7 days strings
const getLast7Days = () => {
  const dates = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    dates.push(formatDate(d));
  }
  return dates;
};

// Generates short display labels (e.g. "Jul 08", "Mon", etc.)
const formatShortLabel = (dateStr) => {
  const dateObj = new Date(dateStr);
  return dateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: '2-digit' });
};

const Analytics = () => {
  const { waterLogs, mealLogs, exerciseLogs, sleepLogs, calculateScoreForDate } = useHealth();

  const dates = getLast7Days();
  const shortLabels = dates.map(formatShortLabel);

  // Compute daily metrics for each of the 7 days
  const waterValues = dates.map(date => 
    waterLogs.filter(w => w.date === date).reduce((sum, item) => sum + item.amount, 0)
  );

  const caloriesConsumed = dates.map(date => 
    mealLogs.filter(m => m.date === date).reduce((sum, item) => sum + item.calories, 0)
  );

  const caloriesBurned = dates.map(date => 
    exerciseLogs.filter(e => e.date === date).reduce((sum, item) => sum + item.caloriesBurned, 0)
  );

  const sleepHours = dates.map(date => {
    const logs = sleepLogs.filter(s => s.date === date);
    return logs.length > 0 ? logs[0].duration : 0;
  });

  const healthScores = dates.map(date => calculateScoreForDate(date));

  // Compute Weekly Averages
  const avgHealth = Math.round(healthScores.reduce((sum, v) => sum + v, 0) / 7);
  const avgWater = Math.round(waterValues.reduce((sum, v) => sum + v, 0) / 7);
  const totalBurned = caloriesBurned.reduce((sum, v) => sum + v, 0);
  const avgSleep = (sleepHours.reduce((sum, v) => sum + v, 0) / 7).toFixed(1);

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="glass p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent">
        <h1 className="text-2xl font-black text-slate-850 dark:text-white flex items-center gap-2">
          <FaChartLine className="text-indigo-500" />
          <span>Interactive Health Analytics</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-1">
          Review your wellness achievements, water logs, calorie balances, and sleeping schedules compiled over the past 7 days.
        </p>
      </div>

      {/* Weekly Averages Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        {/* Avg Health Score */}
        <div className="glass p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 text-lg">
            <FaHeart />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Avg Health Score</span>
            <span className="text-base font-extrabold text-slate-800 dark:text-slate-200">{avgHealth} / 100</span>
          </div>
        </div>

        {/* Avg Water */}
        <div className="glass p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 text-lg">
            <FaTint />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Avg Hydration</span>
            <span className="text-base font-extrabold text-slate-800 dark:text-slate-200">{avgWater} ml/day</span>
          </div>
        </div>

        {/* Total Calories Burned */}
        <div className="glass p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 text-lg">
            <FaFire />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Burned</span>
            <span className="text-base font-extrabold text-slate-800 dark:text-slate-200">{totalBurned} kcal</span>
          </div>
        </div>

        {/* Avg Sleep */}
        <div className="glass p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500 text-lg">
            <FaBed />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Avg Sleep Hours</span>
            <span className="text-base font-extrabold text-slate-800 dark:text-slate-200">{avgSleep} hrs/day</span>
          </div>
        </div>

      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Health Score Trend Chart */}
        <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-4">Weekly Health Score Progress</h3>
          <HealthScoreTrendChart dataLabels={shortLabels} scores={healthScores} />
        </div>

        {/* Calories Consumed vs Burned Chart */}
        <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-4">Calorie Balance (Consumed vs Burned)</h3>
          <CalorieComparisonChart dataLabels={shortLabels} consumed={caloriesConsumed} burned={caloriesBurned} />
        </div>

        {/* Water Intake Chart */}
        <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-4">Weekly Water Intake Trend</h3>
          <WaterTrendChart dataLabels={shortLabels} values={waterValues} />
        </div>

        {/* Sleep Analysis Chart */}
        <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-4">Weekly Sleep Hours Monitor</h3>
          <SleepDurationChart dataLabels={shortLabels} hours={sleepHours} />
        </div>

      </div>

    </div>
  );
};

export default Analytics;
