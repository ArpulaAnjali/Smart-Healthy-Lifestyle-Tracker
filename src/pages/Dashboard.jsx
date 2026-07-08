import React, { useState } from 'react';
import { useHealth } from '../context/HealthContext';
import StatCard from '../components/StatCard';
import HealthScore from '../components/HealthScore';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { 
  FaTint, FaUtensils, FaRunning, FaBed, FaWalking, 
  FaCog, FaFilePdf, FaStar, FaAward, FaEdit 
} from 'react-icons/fa';

const Dashboard = () => {
  const { 
    selectedDate, 
    goals, 
    waterLogs, 
    mealLogs, 
    exerciseLogs, 
    sleepLogs, 
    stepsLogs,
    profile, 
    updateGoals,
    getDailyQuote, 
    calculateScoreForDate,
    achievements,
    showToast
  } = useHealth();

  // Settings State Toggle
  const [showSettings, setShowSettings] = useState(false);
  const [editedGoals, setEditedGoals] = useState({ ...goals });

  // Calculation variables for TODAY/SELECTED_DATE
  const dayWater = waterLogs
    .filter(w => w.date === selectedDate)
    .reduce((sum, item) => sum + item.amount, 0);

  const dayCalories = mealLogs
    .filter(m => m.date === selectedDate)
    .reduce((sum, item) => sum + item.calories, 0);

  const dayExercise = exerciseLogs
    .filter(e => e.date === selectedDate)
    .reduce((sum, item) => sum + item.duration, 0);

  const dayCaloriesBurned = exerciseLogs
    .filter(e => e.date === selectedDate)
    .reduce((sum, item) => sum + item.caloriesBurned, 0);

  const daySleep = sleepLogs
    .filter(s => s.date === selectedDate)
    .reduce((sum, item) => sum + item.duration, 0);

  const daySteps = stepsLogs[selectedDate] || 0;

  // Percentages relative to goals
  const waterPct = Math.min(100, (dayWater / goals.water) * 100);
  const caloriePct = Math.min(100, (dayCalories / goals.caloriesConsumed) * 100);
  const exercisePct = Math.min(100, (dayExercise / goals.exerciseDuration) * 100);
  const stepsPct = Math.min(100, (daySteps / goals.steps) * 100);
  const sleepPct = Math.min(100, (daySleep / goals.sleepDuration) * 100);

  // Goal Form Submission
  const handleGoalsSubmit = (e) => {
    e.preventDefault();
    updateGoals(editedGoals);
    setShowSettings(false);
  };

  // PDF Generator function
  const downloadReport = () => {
    try {
      const doc = new jsPDF();
      const score = calculateScoreForDate(selectedDate);
      
      // Page styling
      doc.setFillColor(248, 250, 252); // slate-50
      doc.rect(0, 0, 210, 297, 'F');

      // Title Card
      doc.setFillColor(16, 185, 129); // emerald-500
      doc.rect(14, 15, 182, 25, 'F');
      
      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      doc.setTextColor(255, 255, 255);
      doc.text("SMART HEALTHY LIFESTYLE REPORT", 20, 28);
      
      doc.setFontSize(9);
      doc.setFont("helvetica", "oblique");
      doc.text(`Generated on: ${new Date().toLocaleString()}  |  Tracking Date: ${selectedDate}`, 20, 35);

      // Profile details
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42); // slate-900
      doc.text("MEMBER PROFILE", 14, 53);
      
      doc.setDrawColor(226, 232, 240); // slate-200
      doc.line(14, 56, 196, 56);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(71, 85, 105); // slate-600
      doc.text(`Name: ${profile.name}`, 14, 63);
      doc.text(`Age: ${profile.age} Years`, 14, 68);
      doc.text(`Gender: ${profile.gender}`, 14, 73);
      doc.text(`Height: ${profile.height} cm`, 80, 63);
      doc.text(`Weight: ${profile.weight} kg`, 80, 68);
      doc.text(`BMI: ${(profile.weight / ((profile.height/100)**2)).toFixed(1)}`, 80, 73);

      // Score Analysis
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text(`HEALTH DASHBOARD SUMMARY  (DAILY SCORE: ${score}/100)`, 14, 88);
      doc.line(14, 91, 196, 91);

      // Metrics Table
      const headers = [["Lifestyle Metric", "Logged Amount", "Daily Goal", "Completion Rate"]];
      const data = [
        ["Water Intake", `${dayWater} ml`, `${goals.water} ml`, `${Math.round(waterPct)}%`],
        ["Caloric Consumed", `${dayCalories} kcal`, `${goals.caloriesConsumed} kcal`, `${Math.round(caloriePct)}%`],
        ["Calories Burned", `${dayCaloriesBurned} kcal`, "-", "-"],
        ["Steps Walked", `${daySteps} steps`, `${goals.steps} steps`, `${Math.round(stepsPct)}%`],
        ["Exercise Duration", `${dayExercise} mins`, `${goals.exerciseDuration} mins`, `${Math.round(exercisePct)}%`],
        ["Sleep Hours", `${daySleep} hrs`, `${goals.sleepDuration} hrs`, `${Math.round(sleepPct)}%`],
      ];

      doc.autoTable({
        startY: 95,
        head: headers,
        body: data,
        theme: 'grid',
        headStyles: { fillColor: [16, 185, 129], fontStyle: 'bold' },
        styles: { font: 'helvetica', fontSize: 9 },
        alternateRowStyles: { fillColor: [241, 245, 249] }
      });

      // Achievements list
      let finalY = doc.previousAutoTable.finalY + 15;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text("UNLOCKED ACHIEVEMENT BADGES", 14, finalY);
      doc.line(14, finalY + 3, 196, finalY + 3);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(71, 85, 105);
      
      const badgeList = achievements.length > 0 ? achievements.join(", ") : "No badges earned today. Keep completing goals!";
      doc.text(badgeList, 14, finalY + 10, { maxWidth: 180 });

      // Motivational footer
      doc.setFillColor(241, 245, 249);
      doc.rect(14, 250, 182, 20, 'F');
      doc.setFont("helvetica", "oblique");
      doc.setFontSize(9);
      doc.setTextColor(15, 23, 42);
      doc.text(`"${getDailyQuote()}"`, 20, 261, { maxWidth: 170 });

      doc.save(`SmartHealth_Report_${selectedDate}.pdf`);
      showToast("Report PDF downloaded successfully!", "success");
    } catch (e) {
      console.error(e);
      showToast("Error generating PDF", "error");
    }
  };

  // Badge list with styling mapping
  const badgeDetails = [
    { name: "Hydration Hero", desc: "Met 100% of daily water target", icon: <FaTint className="text-blue-500" />, color: 'border-blue-500/30 bg-blue-500/5' },
    { name: "Workout Warrior", desc: "Completed daily exercise target", icon: <FaRunning className="text-amber-500" />, color: 'border-amber-500/30 bg-amber-500/5' },
    { name: "Sleep King", desc: "Slept a solid 8+ hours restful sleep", icon: <FaBed className="text-purple-500" />, color: 'border-purple-500/30 bg-purple-500/5' },
    { name: "Calorie Master", desc: "Tracked Breakfast, Lunch & Dinner", icon: <FaUtensils className="text-emerald-500" />, color: 'border-emerald-500/30 bg-emerald-500/5' },
    { name: "Walking Champion", desc: "Reached 10k+ walked steps", icon: <FaWalking className="text-indigo-500" />, color: 'border-indigo-500/30 bg-indigo-500/5' },
    { name: "Perfect Day", desc: "Achieved a full 100 health score", icon: <FaStar className="text-rose-500" />, color: 'border-rose-500/30 bg-rose-500/5' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Welcome & Motivational Quote */}
      <div className="glass p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 relative overflow-hidden bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-transparent">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-800 dark:text-white">
              Hello, {profile.name}!
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
              Here is your wellness summary for <span className="font-bold text-slate-700 dark:text-slate-200">{selectedDate}</span>.
            </p>
          </div>
          
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={() => {
                setEditedGoals({ ...goals });
                setShowSettings(!showSettings);
              }}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700/60 text-slate-700 dark:text-slate-300 font-semibold text-xs transition hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <FaCog />
              <span>Adjust Targets</span>
            </button>
            
            <button
              onClick={downloadReport}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold text-xs shadow-md shadow-emerald-500/25 hover:shadow-lg hover:scale-[1.02] transition-all"
            >
              <FaFilePdf />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-200/60 dark:border-slate-800/40">
          <p className="text-xs text-slate-500 dark:text-slate-400 italic">
            💡 <span className="font-bold not-italic">Daily Quote:</span> "{getDailyQuote()}"
          </p>
        </div>
      </div>

      {/* Goal Settings Form Card */}
      {showSettings && (
        <div className="glass p-6 rounded-3xl border border-emerald-500/30 bg-emerald-500/5 dark:border-emerald-500/20 dark:bg-emerald-950/10">
          <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
            <FaEdit className="text-emerald-500" />
            <span>Update Daily Wellness Goals</span>
          </h3>
          <form onSubmit={handleGoalsSubmit} className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase mb-1">Water Goal (ml)</label>
              <input
                type="number"
                value={editedGoals.water}
                onChange={(e) => setEditedGoals({ ...editedGoals, water: parseInt(e.target.value) })}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs outline-none text-slate-800 dark:text-slate-200"
                min="500"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase mb-1">Calorie Target (kcal)</label>
              <input
                type="number"
                value={editedGoals.caloriesConsumed}
                onChange={(e) => setEditedGoals({ ...editedGoals, caloriesConsumed: parseInt(e.target.value) })}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs outline-none text-slate-800 dark:text-slate-200"
                min="1000"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase mb-1">Exercise (mins)</label>
              <input
                type="number"
                value={editedGoals.exerciseDuration}
                onChange={(e) => setEditedGoals({ ...editedGoals, exerciseDuration: parseInt(e.target.value) })}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs outline-none text-slate-800 dark:text-slate-200"
                min="10"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase mb-1">Sleep Goal (hrs)</label>
              <input
                type="number"
                value={editedGoals.sleepDuration}
                onChange={(e) => setEditedGoals({ ...editedGoals, sleepDuration: parseFloat(e.target.value) })}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs outline-none text-slate-800 dark:text-slate-200"
                min="4"
                step="0.5"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase mb-1">Steps Goal</label>
              <input
                type="number"
                value={editedGoals.steps}
                onChange={(e) => setEditedGoals({ ...editedGoals, steps: parseInt(e.target.value) })}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs outline-none text-slate-800 dark:text-slate-200"
                min="1000"
              />
            </div>
            <div className="col-span-2 md:col-span-5 flex justify-end gap-2 mt-2">
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow"
              >
                Save Goals
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Health Score Banner */}
      <HealthScore />

      {/* Daily Metrics Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Water Intake"
          value={`${dayWater} ml`}
          target={goals.water}
          unit="ml"
          icon={<FaTint />}
          percentage={waterPct}
          color="blue"
          desc={dayWater >= goals.water ? "🎯 Target Completed!" : `${goals.water - dayWater} ml remaining`}
        />

        <StatCard
          title="Calories Consumed"
          value={`${dayCalories} kcal`}
          target={goals.caloriesConsumed}
          unit="kcal"
          icon={<FaUtensils />}
          percentage={caloriePct}
          color="emerald"
          desc={dayCalories >= goals.caloriesConsumed ? "Target reached!" : `${goals.caloriesConsumed - dayCalories} kcal budget left`}
        />

        <StatCard
          title="Exercise Duration"
          value={`${dayExercise} mins`}
          target={goals.exerciseDuration}
          unit="mins"
          icon={<FaRunning />}
          percentage={exercisePct}
          color="amber"
          desc={dayExercise >= goals.exerciseDuration ? "🎯 Workout Done!" : `${goals.exerciseDuration - dayExercise} mins to complete`}
        />

        <StatCard
          title="Steps Walked"
          value={`${daySteps}`}
          target={goals.steps}
          unit="steps"
          icon={<FaWalking />}
          percentage={stepsPct}
          color="purple"
          desc={daySteps >= goals.steps ? "🎯 Goal Completed!" : `${goals.steps - daySteps} steps left`}
        />

        <StatCard
          title="Sleep Logged"
          value={`${daySleep} hrs`}
          target={goals.sleepDuration}
          unit="hrs"
          icon={<FaBed />}
          percentage={sleepPct}
          color="rose"
          desc={daySleep >= goals.sleepDuration ? "🎯 Rest Completed!" : `${(goals.sleepDuration - daySleep).toFixed(1)} hrs target left`}
        />
      </div>

      {/* Achievement Badges Section */}
      <div className="glass p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-1">
          <FaAward className="text-amber-500" />
          <span>Unlocked Achievements</span>
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">
          Complete daily challenges and targets to unlock special lifestyle credentials.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-4">
          {badgeDetails.map((badge) => {
            const isUnlocked = achievements.includes(badge.name);
            return (
              <div
                key={badge.name}
                className={`p-4 rounded-2xl border text-center transition-all duration-300 flex flex-col items-center justify-center min-h-[140px] relative overflow-hidden ${
                  isUnlocked 
                    ? `${badge.color} border-slate-200 dark:border-slate-850 shadow-sm scale-100 hover:scale-[1.03]` 
                    : 'bg-slate-50/50 dark:bg-slate-900/10 border-dashed border-slate-200 dark:border-slate-800 opacity-40'
                }`}
              >
                <div className={`p-3 rounded-full mb-3 text-2xl ${isUnlocked ? 'bg-white dark:bg-slate-900 shadow-sm' : 'bg-slate-100 dark:bg-slate-800'}`}>
                  {badge.icon}
                </div>
                <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200">{badge.name}</h4>
                <p className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold mt-1 leading-relaxed">{badge.desc}</p>
                {isUnlocked && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/40"></span>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
