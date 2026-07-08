import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

const HealthContext = createContext();

// Helper to get date string in YYYY-MM-DD
const formatDate = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

// Generates seed dates relative to today
const getRelativeDateStr = (offsetDays) => {
  const d = new Date();
  d.setDate(d.getDate() - offsetDays);
  return formatDate(d);
};

const MOTIVATIONAL_QUOTES = [
  "Take care of your body. It's the only place you have to live. – Jim Rohn",
  "The only bad workout is the one that didn't happen.",
  "Water is life's matter and matrix, mother and medium. There is no life without water. – Albert Szent-Gyorgyi",
  "Sleep is the golden chain that ties health and our bodies together. – Thomas Dekker",
  "A healthy outside starts from the inside. – Robert Urich",
  "Your body can stand almost anything. It's your mind that you have to convince.",
  "Health is not about the weight you lose, but about the life you gain.",
  "Small daily improvements over time lead to stunning results. – Robin Sharma",
  "Energy and persistence conquer all things. – Benjamin Franklin"
];

const INITIAL_PROFILE = {
  name: "Alex Johnson",
  height: 175, // cm
  weight: 68,  // kg
  age: 21,
  gender: "Male"
};

const INITIAL_GOALS = {
  water: 3000,          // ml
  caloriesConsumed: 2200, // kcal
  exerciseDuration: 30, // mins
  sleepDuration: 8,     // hours
  steps: 10000          // steps
};

// Pre-seeded historical logs for 6 days prior to today, plus some today logs
const createSeedData = () => {
  const waterLogs = [];
  const mealLogs = [];
  const exerciseLogs = [];
  const sleepLogs = [];
  const stepsLogs = {}; // YYYY-MM-DD -> steps

  // Seed for past 6 days (Index 1 to 6)
  for (let i = 6; i >= 1; i--) {
    const dateStr = getRelativeDateStr(i);
    
    // Seed water logs
    const waterGoal = INITIAL_GOALS.water;
    // random water between 2400 and 3400 ml
    const totalWater = Math.floor(2400 + Math.random() * 1000);
    const chunk = Math.floor(totalWater / 4);
    for (let c = 0; c < 4; c++) {
      waterLogs.push({
        id: `water-${dateStr}-${c}`,
        amount: chunk,
        time: `${8 + c * 3}:30`,
        date: dateStr
      });
    }

    // Seed meals
    const mealSeed = [
      { type: "Breakfast", foodName: "Oatmeal with Blueberries & Honey", calories: 450, time: "08:15" },
      { type: "Lunch", foodName: "Grilled Chicken Rice Bowl", calories: 720, time: "13:00" },
      { type: "Dinner", foodName: "Baked Salmon & Sweet Potato", calories: 650, time: "19:45" },
      { type: "Snack", foodName: "Mixed Almonds & Banana", calories: 250, time: "16:30" }
    ];
    mealSeed.forEach((m, idx) => {
      mealLogs.push({
        id: `meal-${dateStr}-${idx}`,
        ...m,
        date: dateStr
      });
    });

    // Seed exercise
    // random exercise between 20 and 55 mins
    const duration = Math.floor(20 + Math.random() * 35);
    const burned = duration * 8; // approx 8 kcal per min
    exerciseLogs.push({
      id: `exercise-${dateStr}`,
      type: duration > 35 ? "Running" : "Cycling",
      duration,
      caloriesBurned: burned,
      time: "17:30",
      date: dateStr
    });

    // Seed sleep
    // random sleep between 6.5 and 8.5 hours
    const sleepHours = parseFloat((6.5 + Math.random() * 2).toFixed(1));
    const qualities = ["Fair", "Good", "Excellent"];
    const quality = sleepHours < 7 ? "Fair" : (sleepHours > 8 ? "Excellent" : "Good");
    sleepLogs.push({
      id: `sleep-${dateStr}`,
      startTime: "23:00",
      endTime: sleepHours >= 8 ? "07:00" : "06:30",
      duration: sleepHours,
      quality,
      date: dateStr
    });

    // Seed steps
    stepsLogs[dateStr] = Math.floor(7500 + Math.random() * 4500);
  }

  // Seed for today (Day 0)
  const todayStr = getRelativeDateStr(0);

  // Today water: 1500 ml
  waterLogs.push(
    { id: `water-today-1`, amount: 500, time: "08:30", date: todayStr },
    { id: `water-today-2`, amount: 500, time: "11:45", date: todayStr },
    { id: `water-today-3`, amount: 500, time: "14:15", date: todayStr }
  );

  // Today meals: Breakfast & Lunch
  mealLogs.push(
    { id: `meal-today-1`, type: "Breakfast", foodName: "Egg Whites Toast & Avocado", calories: 420, time: "08:15", date: todayStr },
    { id: `meal-today-2`, type: "Lunch", foodName: "Turkey & Cheese Sandwich", calories: 550, time: "13:10", date: todayStr }
  );

  // Today exercise: Walking
  exerciseLogs.push(
    { id: `exercise-today-1`, type: "brisk Walking", duration: 20, caloriesBurned: 120, time: "07:30", date: todayStr }
  );

  // Today sleep (from last night)
  sleepLogs.push(
    { id: `sleep-today-1`, startTime: "23:30", endTime: "07:15", duration: 7.75, quality: "Good", date: todayStr }
  );

  stepsLogs[todayStr] = 5240;

  return { waterLogs, mealLogs, exerciseLogs, sleepLogs, stepsLogs };
};

export const HealthProvider = ({ children }) => {
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [goals, setGoals] = useState(INITIAL_GOALS);
  const [waterLogs, setWaterLogs] = useState([]);
  const [mealLogs, setMealLogs] = useState([]);
  const [exerciseLogs, setExerciseLogs] = useState([]);
  const [sleepLogs, setSleepLogs] = useState([]);
  const [stepsLogs, setStepsLogs] = useState({}); // Date-based steps tracker
  const [theme, setTheme] = useState('light');
  const [toasts, setToasts] = useState([]);
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [achievements, setAchievements] = useState([]);
  const [selectedDate, setSelectedDate] = useState(formatDate(new Date()));

  // Active user notification system
  const showToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Check achievements & trigger celebration
  const checkAchievements = (updatedState) => {
    const currentToday = selectedDate;
    const dayWater = updatedState.waterLogs
      .filter(w => w.date === currentToday)
      .reduce((sum, item) => sum + item.amount, 0);
    const dayExercise = updatedState.exerciseLogs
      .filter(e => e.date === currentToday)
      .reduce((sum, item) => sum + item.duration, 0);
    const daySleep = updatedState.sleepLogs
      .filter(s => s.date === currentToday)
      .reduce((sum, item) => sum + item.duration, 0);
    const dayMeals = updatedState.mealLogs
      .filter(m => m.date === currentToday);
    const daySteps = updatedState.stepsLogs[currentToday] || 0;

    const newBadges = [...achievements];
    let earnedNew = false;

    // 1. Hydration Hero (Water >= Goal)
    if (dayWater >= goals.water && !newBadges.includes("Hydration Hero")) {
      newBadges.push("Hydration Hero");
      showToast("🏆 Earned Badge: Hydration Hero! Met your daily water intake.", "success");
      earnedNew = true;
    }

    // 2. Workout Warrior (Exercise >= Goal)
    if (dayExercise >= goals.exerciseDuration && !newBadges.includes("Workout Warrior")) {
      newBadges.push("Workout Warrior");
      showToast("🏆 Earned Badge: Workout Warrior! Completed daily workout target.", "success");
      earnedNew = true;
    }

    // 3. Sleep King (Sleep >= Goal)
    if (daySleep >= goals.sleepDuration && !newBadges.includes("Sleep King")) {
      newBadges.push("Sleep King");
      showToast("🏆 Earned Badge: Sleep King! Had a full, restful sleep.", "success");
      earnedNew = true;
    }

    // 4. Calorie Master (3 Meals logged)
    const mealTypesLogged = new Set(dayMeals.map(m => m.type));
    if (mealTypesLogged.size >= 3 && !newBadges.includes("Calorie Master")) {
      newBadges.push("Calorie Master");
      showToast("🏆 Earned Badge: Calorie Master! Logged at least 3 distinct meal types.", "success");
      earnedNew = true;
    }

    // 5. Walking Champion (Steps >= Goal)
    if (daySteps >= goals.steps && !newBadges.includes("Walking Champion")) {
      newBadges.push("Walking Champion");
      showToast("🏆 Earned Badge: Walking Champion! Met steps target.", "success");
      earnedNew = true;
    }

    // 6. Perfect Score (All 4 metrics complete = 100 Score)
    const score = calculateScoreForDate(currentToday, updatedState);
    if (score === 100 && !newBadges.includes("Perfect Day")) {
      newBadges.push("Perfect Day");
      showToast("🎉 AMAZING! You achieved a Perfect Health Score of 100!", "success");
      earnedNew = true;
    }

    if (earnedNew) {
      setAchievements(newBadges);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('smartHealthTrackerData');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.profile) setProfile(parsed.profile);
        if (parsed.goals) setGoals(parsed.goals);
        if (parsed.waterLogs) setWaterLogs(parsed.waterLogs);
        if (parsed.mealLogs) setMealLogs(parsed.mealLogs);
        if (parsed.exerciseLogs) setExerciseLogs(parsed.exerciseLogs);
        if (parsed.sleepLogs) setSleepLogs(parsed.sleepLogs);
        if (parsed.stepsLogs) setStepsLogs(parsed.stepsLogs);
        if (parsed.theme) setTheme(parsed.theme);
        if (parsed.achievements) setAchievements(parsed.achievements);
        if (parsed.user) {
          setUser(parsed.user);
          setIsAuthenticated(true);
        }
      } catch (err) {
        console.error("Error loading LocalStorage data", err);
      }
    } else {
      // Setup seed data
      const seed = createSeedData();
      setWaterLogs(seed.waterLogs);
      setMealLogs(seed.mealLogs);
      setExerciseLogs(seed.exerciseLogs);
      setSleepLogs(seed.sleepLogs);
      setStepsLogs(seed.stepsLogs);
      // Save it immediately
      const initialData = {
        profile: INITIAL_PROFILE,
        goals: INITIAL_GOALS,
        ...seed,
        theme: 'light',
        achievements: [],
        user: null
      };
      localStorage.setItem('smartHealthTrackerData', JSON.stringify(initialData));
    }
  }, []);

  // Save to LocalStorage helper
  const syncStorage = (updates) => {
    const currentData = {
      profile,
      goals,
      waterLogs,
      mealLogs,
      exerciseLogs,
      sleepLogs,
      stepsLogs,
      theme,
      achievements,
      user,
      ...updates
    };
    localStorage.setItem('smartHealthTrackerData', JSON.stringify(currentData));
  };

  const login = (username, password) => {
    if (!username.trim()) {
      showToast("Please enter a username", "error");
      return false;
    }
    const loggedInUser = { username: username.trim(), email: `${username.trim().toLowerCase()}@example.com` };
    setUser(loggedInUser);
    setIsAuthenticated(true);
    
    // Update user profile name to the logged in user name
    const updatedProfile = { ...profile, name: username.trim() };
    setProfile(updatedProfile);
    
    syncStorage({ user: loggedInUser, profile: updatedProfile });
    showToast(`Welcome back, ${username}!`, "success");
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    syncStorage({ user: null });
    showToast("Logged out successfully", "info");
  };

  // Apply Theme class
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    syncStorage({ theme: newTheme });
    showToast(`Switched to ${newTheme} mode!`, 'info');
  };

  // Update profile
  const updateProfile = (updatedProfile) => {
    setProfile(updatedProfile);
    syncStorage({ profile: updatedProfile });
    showToast("Profile updated successfully!");
  };

  // Update goals
  const updateGoals = (updatedGoals) => {
    setGoals(updatedGoals);
    syncStorage({ goals: updatedGoals });
    showToast("Goals updated successfully!");
  };

  // Add water log
  const addWaterLog = (amount) => {
    const timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    const newLog = {
      id: `water-${Date.now()}`,
      amount: parseInt(amount),
      time: timeStr,
      date: selectedDate
    };
    const updated = [newLog, ...waterLogs];
    setWaterLogs(updated);
    syncStorage({ waterLogs: updated });
    showToast(`Added ${amount} ml water intake!`);
    
    // Check achievements
    checkAchievements({ waterLogs: updated, mealLogs, exerciseLogs, sleepLogs, stepsLogs });
  };

  // Remove water log
  const removeWaterLog = (id) => {
    const updated = waterLogs.filter(item => item.id !== id);
    setWaterLogs(updated);
    syncStorage({ waterLogs: updated });
    showToast("Water entry removed", "info");
  };

  // Add meal log
  const addMealLog = (type, foodName, calories) => {
    const timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    const newLog = {
      id: `meal-${Date.now()}`,
      type,
      foodName,
      calories: parseInt(calories),
      time: timeStr,
      date: selectedDate
    };
    const updated = [newLog, ...mealLogs];
    setMealLogs(updated);
    syncStorage({ mealLogs: updated });
    showToast(`Logged ${type}: ${foodName} (${calories} kcal)`);

    checkAchievements({ waterLogs, mealLogs: updated, exerciseLogs, sleepLogs, stepsLogs });
  };

  // Remove meal log
  const removeMealLog = (id) => {
    const updated = mealLogs.filter(item => item.id !== id);
    setMealLogs(updated);
    syncStorage({ mealLogs: updated });
    showToast("Meal entry removed", "info");
  };

  // Add exercise log
  const addExerciseLog = (type, duration, caloriesBurned) => {
    const timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    const newLog = {
      id: `exercise-${Date.now()}`,
      type,
      duration: parseInt(duration),
      caloriesBurned: parseInt(caloriesBurned),
      time: timeStr,
      date: selectedDate
    };
    const updated = [newLog, ...exerciseLogs];
    setExerciseLogs(updated);
    syncStorage({ exerciseLogs: updated });
    showToast(`Logged workout: ${type} for ${duration} mins`);

    checkAchievements({ waterLogs, mealLogs, exerciseLogs: updated, sleepLogs, stepsLogs });
  };

  // Remove exercise log
  const removeExerciseLog = (id) => {
    const updated = exerciseLogs.filter(item => item.id !== id);
    setExerciseLogs(updated);
    syncStorage({ exerciseLogs: updated });
    showToast("Workout entry removed", "info");
  };

  // Add sleep log
  const addSleepLog = (startTime, endTime, quality) => {
    // Calculate duration
    const [sH, sM] = startTime.split(':').map(Number);
    const [eH, eM] = endTime.split(':').map(Number);
    
    let durationMins = (eH * 60 + eM) - (sH * 60 + sM);
    if (durationMins < 0) {
      // slept overnight (e.g. from 23:00 to 07:00 next day)
      durationMins += 24 * 60;
    }
    const durationHours = parseFloat((durationMins / 60).toFixed(2));

    const newLog = {
      id: `sleep-${Date.now()}`,
      startTime,
      endTime,
      duration: durationHours,
      quality,
      date: selectedDate
    };

    // Remove any sleep log already on that specific date to keep one sleep record per day
    const updated = [newLog, ...sleepLogs.filter(item => item.date !== selectedDate)];
    setSleepLogs(updated);
    syncStorage({ sleepLogs: updated });
    showToast(`Logged sleep duration: ${durationHours} hrs (${quality})`);

    checkAchievements({ waterLogs, mealLogs, exerciseLogs, sleepLogs: updated, stepsLogs });
  };

  // Remove sleep log
  const removeSleepLog = (id) => {
    const updated = sleepLogs.filter(item => item.id !== id);
    setSleepLogs(updated);
    syncStorage({ sleepLogs: updated });
    showToast("Sleep entry removed", "info");
  };

  // Update steps count for selected date
  const updateSteps = (count) => {
    const updatedSteps = {
      ...stepsLogs,
      [selectedDate]: parseInt(count)
    };
    setStepsLogs(updatedSteps);
    syncStorage({ stepsLogs: updatedSteps });
    
    // Toast notification only if user sets steps count
    showToast(`Walked steps updated to ${count}!`);

    checkAchievements({ waterLogs, mealLogs, exerciseLogs, sleepLogs, stepsLogs: updatedSteps });
  };

  // Calculate Health Score for any date
  const calculateScoreForDate = (dateStr, stateOverride) => {
    const currentWater = (stateOverride ? stateOverride.waterLogs : waterLogs)
      .filter(w => w.date === dateStr)
      .reduce((sum, item) => sum + item.amount, 0);

    const currentExercise = (stateOverride ? stateOverride.exerciseLogs : exerciseLogs)
      .filter(e => e.date === dateStr)
      .reduce((sum, item) => sum + item.duration, 0);

    const currentSleep = (stateOverride ? stateOverride.sleepLogs : sleepLogs)
      .filter(s => s.date === dateStr)
      .reduce((sum, item) => sum + item.duration, 0);

    const currentMeals = (stateOverride ? stateOverride.mealLogs : mealLogs)
      .filter(m => m.date === dateStr);

    // 1. Water Score: max 25 pts
    const waterScore = Math.min(25, (currentWater / goals.water) * 25);

    // 2. Exercise Score: max 25 pts
    const exerciseScore = Math.min(25, (currentExercise / goals.exerciseDuration) * 25);

    // 3. Sleep Score: max 25 pts
    const sleepScore = Math.min(25, (currentSleep / goals.sleepDuration) * 25);

    // 4. Meal Tracking Score: max 25 pts
    // Distinct meal types logged: Breakfast, Lunch, Dinner (up to 3)
    const mealTypes = new Set(currentMeals.map(m => m.type));
    // Let's count unique types of Breakfast, Lunch, Dinner logged (max 3)
    let validMealCount = 0;
    if (mealTypes.has("Breakfast")) validMealCount++;
    if (mealTypes.has("Lunch")) validMealCount++;
    if (mealTypes.has("Dinner")) validMealCount++;
    // If they logged Snack but missed one of the core meals, let's give partial credit
    if (mealTypes.has("Snack") && validMealCount < 3) validMealCount += 0.5;

    const mealScore = Math.min(25, (validMealCount / 3) * 25);

    const total = Math.round(waterScore + exerciseScore + sleepScore + mealScore);
    return isNaN(total) ? 0 : total;
  };

  // Daily quote selector (depends on day)
  const getDailyQuote = () => {
    const day = new Date(selectedDate).getDate() || 0;
    return MOTIVATIONAL_QUOTES[day % MOTIVATIONAL_QUOTES.length];
  };

  // Calculate user streak (consecutive days with health score >= 70)
  const calculateStreak = () => {
    let currentStreak = 0;
    let checkDate = new Date();
    
    // We check backwards starting from today (or yesterday if today isn't completed yet but yesterday was)
    // To make streaks robust, let's check consecutive days where score >= 70.
    for (let i = 0; i < 30; i++) {
      const dateStr = formatDate(checkDate);
      const score = calculateScoreForDate(dateStr);
      
      if (score >= 70) {
        currentStreak++;
      } else {
        // If it's today and they haven't reached 70 yet, let's keep checking from yesterday to not break the streak.
        if (i === 0) {
          // Check yesterday. If yesterday is also < 70, streak is broken.
          checkDate.setDate(checkDate.getDate() - 1);
          continue;
        }
        break;
      }
      checkDate.setDate(checkDate.getDate() - 1);
    }
    return currentStreak;
  };

  return (
    <HealthContext.Provider value={{
      profile,
      goals,
      waterLogs,
      mealLogs,
      exerciseLogs,
      sleepLogs,
      stepsLogs,
      theme,
      toasts,
      achievements,
      selectedDate,
      setSelectedDate,
      addWaterLog,
      removeWaterLog,
      addMealLog,
      removeMealLog,
      addExerciseLog,
      removeExerciseLog,
      addSleepLog,
      removeSleepLog,
      updateSteps,
      updateGoals,
      updateProfile,
      toggleTheme,
      calculateScoreForDate,
      getDailyQuote,
      calculateStreak,
      showToast,
      user,
      isAuthenticated,
      login,
      logout
    }}>
      {children}
      
      {/* Global Toast Notification UI */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`px-4 py-3 rounded-lg shadow-xl border flex items-center gap-2 transform transition-all duration-300 translate-y-0 scale-100 pointer-events-auto ${
              toast.type === 'success' 
                ? 'bg-emerald-500/90 dark:bg-emerald-950/90 text-white border-emerald-400/30' 
                : toast.type === 'error'
                ? 'bg-rose-500/90 dark:bg-rose-950/90 text-white border-rose-400/30'
                : 'bg-indigo-500/90 dark:bg-indigo-950/90 text-white border-indigo-400/30'
            }`}
          >
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </HealthContext.Provider>
  );
};

export const useHealth = () => useContext(HealthContext);
