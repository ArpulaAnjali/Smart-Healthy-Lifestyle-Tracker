import React, { useState } from 'react';
import { useHealth } from '../context/HealthContext';
import { FaPlus, FaUtensils } from 'react-icons/fa';

const MealForm = () => {
  const { addMealLog } = useHealth();
  const [mealType, setMealType] = useState('Breakfast');
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!foodName.trim() || !calories || isNaN(calories) || parseInt(calories) <= 0) return;
    addMealLog(mealType, foodName.trim(), calories);
    setFoodName('');
    setCalories('');
  };

  return (
    <div className="glass p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/40">
      <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
        <FaUtensils className="text-emerald-500" />
        <span>Log Meal</span>
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Meal Type Dropdown */}
        <div>
          <label className="block text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">Meal Type</label>
          <select
            value={mealType}
            onChange={(e) => setMealType(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none text-slate-800 dark:text-slate-200 focus:border-emerald-500 dark:focus:border-emerald-500 font-semibold transition-colors"
          >
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Dinner">Dinner</option>
            <option value="Snack">Snack</option>
          </select>
        </div>

        {/* Food Name */}
        <div>
          <label className="block text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">Food Item Name</label>
          <input
            type="text"
            value={foodName}
            onChange={(e) => setFoodName(e.target.value)}
            placeholder="e.g. Avocado Toast with Eggs"
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none text-slate-800 dark:text-slate-200 focus:border-emerald-500 dark:focus:border-emerald-500 font-semibold transition-colors"
            required
          />
        </div>

        {/* Calories */}
        <div>
          <label className="block text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">Calorie Estimate</label>
          <div className="relative">
            <input
              type="number"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              placeholder="e.g. 450"
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none text-slate-800 dark:text-slate-200 focus:border-emerald-500 dark:focus:border-emerald-500 font-semibold transition-colors"
              required
              min="1"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 dark:text-slate-500 font-bold">kcal</span>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-md shadow-emerald-500/25 transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-1.5 active:scale-95"
        >
          <FaPlus />
          <span>Add Meal to Log</span>
        </button>
      </form>
    </div>
  );
};

export default MealForm;
