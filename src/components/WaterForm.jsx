import React, { useState } from 'react';
import { useHealth } from '../context/HealthContext';
import { FaPlus, FaTint } from 'react-icons/fa';

const WaterForm = () => {
  const { addWaterLog } = useHealth();
  const [customAmount, setCustomAmount] = useState('');

  const presets = [250, 500, 750, 1000];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customAmount || isNaN(customAmount) || parseInt(customAmount) <= 0) return;
    addWaterLog(customAmount);
    setCustomAmount('');
  };

  return (
    <div className="glass p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/40">
      <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
        <FaTint className="text-blue-500" />
        <span>Log Water Intake</span>
      </h3>

      {/* Quick Add Presets */}
      <div className="grid grid-cols-2 gap-3.5 mb-5">
        {presets.map((preset) => (
          <button
            key={preset}
            onClick={() => addWaterLog(preset)}
            className="py-2.5 px-3 rounded-xl border border-blue-500/20 bg-blue-500/5 hover:bg-blue-500/10 text-blue-600 dark:text-blue-400 dark:bg-blue-950/20 hover:border-blue-500/30 text-xs font-bold transition-all duration-300 flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
          >
            <FaPlus className="text-[10px]" />
            <span>{preset >= 1000 ? `${preset/1000}L` : `${preset} ml`}</span>
          </button>
        ))}
      </div>

      <div className="relative flex items-center my-3.5 text-slate-400">
        <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
        <span className="flex-shrink mx-3 text-[10px] font-bold tracking-wider uppercase">Or Add Custom</span>
        <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
      </div>

      {/* Custom Log Form */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <input
            type="number"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            placeholder="e.g. 350"
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none text-slate-800 dark:text-slate-200 focus:border-blue-500 dark:focus:border-blue-500 font-semibold transition-colors"
            required
            min="1"
          />
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 dark:text-slate-500 font-bold">ml</span>
        </div>
        <button
          type="submit"
          className="px-4 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-bold text-sm shadow-md shadow-blue-500/25 transition-all duration-300 hover:scale-[1.02] flex items-center gap-1 active:scale-95"
        >
          <FaPlus />
          <span>Add</span>
        </button>
      </form>
    </div>
  );
};

export default WaterForm;
