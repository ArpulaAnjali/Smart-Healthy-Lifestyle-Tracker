import React, { useState, useEffect } from 'react';
import { useHealth } from '../context/HealthContext';
import { FaCalculator, FaInfoCircle, FaHeart, FaChevronRight } from 'react-icons/fa';

const BMICalculator = () => {
  const { profile, updateProfile } = useHealth();
  const [height, setHeight] = useState(profile.height);
  const [weight, setWeight] = useState(profile.weight);
  const [bmi, setBmi] = useState(0);
  const [category, setCategory] = useState('Normal');

  // Recalculate BMI and determine classification category
  useEffect(() => {
    if (height > 0 && weight > 0) {
      const heightInMeters = height / 100;
      const calculatedBmi = parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(1));
      setBmi(calculatedBmi);

      if (calculatedBmi < 18.5) {
        setCategory('Underweight');
      } else if (calculatedBmi >= 18.5 && calculatedBmi <= 24.9) {
        setCategory('Normal');
      } else if (calculatedBmi >= 25 && calculatedBmi <= 29.9) {
        setCategory('Overweight');
      } else {
        setCategory('Obese');
      }
    }
  }, [height, weight]);

  const handleSaveToProfile = () => {
    updateProfile({
      ...profile,
      height: parseInt(height),
      weight: parseInt(weight)
    });
  };

  // Recommendations mapping
  const getSuggestions = () => {
    switch (category) {
      case 'Underweight':
        return [
          "Focus on nutrient-dense foods (nuts, avocados, seeds, lean protein).",
          "Try eating smaller, more frequent meals throughout the day.",
          "Incorporate resistance training to build muscle mass safely.",
          "Consult with a nutritionist to design a structured calorie-surplus diet plan."
        ];
      case 'Normal':
        return [
          "Keep doing what you are doing! Your weight is in a healthy range.",
          "Maintain a balanced diet rich in fiber, vitamins, and minerals.",
          "Aim for at least 150 minutes of moderate aerobic activity weekly.",
          "Ensure consistent hydration (approx 3000 ml daily) and 7-8 hours sleep."
        ];
      case 'Overweight':
        return [
          "Create a mindful, sustainable caloric deficit (approx 300-500 kcal below target).",
          "Prioritize lean proteins and high-fiber vegetables to support fullness.",
          "Incorporate a mix of cardiovascular and strength training exercises.",
          "Limit liquid calories (sodas, sugary juices, alcohol) and sweetened snacks."
        ];
      default: // Obese
        return [
          "Consult a medical professional or personal dietitian to define healthy objectives.",
          "Start with low-impact exercises (walking, water aerobics, swimming) to protect joints.",
          "Track all food intake carefully to identify high-calorie habit triggers.",
          "Emphasize whole grains, fiber, and raw vegetables while avoiding processed food."
        ];
    }
  };

  // Calculate pointer percentage on visual slider gauge
  // BMI ranges roughly from 15 to 35
  const getPointerLeftPercent = () => {
    if (bmi <= 15) return 0;
    if (bmi >= 35) return 100;
    return ((bmi - 15) / (35 - 15)) * 100;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* BMI Calculator Inputs Panel */}
      <div className="glass p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-850 dark:text-white flex items-center gap-2 mb-2">
            <FaCalculator className="text-emerald-500" />
            <span>Body Mass Index (BMI)</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6 font-semibold">
            Calculate your BMI value to evaluate if you lie within normal clinical weight distributions. Adjust sliders to see variations.
          </p>

          <div className="space-y-6">
            {/* Height Slider */}
            <div>
              <div className="flex justify-between text-xs font-bold text-slate-650 dark:text-slate-350 mb-2">
                <span>Height</span>
                <span className="text-emerald-500">{height} cm</span>
              </div>
              <input
                type="range"
                min="100"
                max="220"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1.5">
                <span>100 cm</span>
                <span>220 cm</span>
              </div>
            </div>

            {/* Weight Slider */}
            <div>
              <div className="flex justify-between text-xs font-bold text-slate-650 dark:text-slate-350 mb-2">
                <span>Weight</span>
                <span className="text-emerald-500">{weight} kg</span>
              </div>
              <input
                type="range"
                min="30"
                max="150"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1.5">
                <span>30 kg</span>
                <span>150 kg</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button to update profile */}
        <div className="mt-8 pt-4 border-t border-slate-200/50 dark:border-slate-800/40">
          <button
            onClick={handleSaveToProfile}
            className="w-full py-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/5 hover:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-sm transition-all duration-300 active:scale-[0.98] shadow-sm flex items-center justify-center gap-1.5"
          >
            <FaHeart />
            <span>Update Profile Height & Weight</span>
          </button>
        </div>
      </div>

      {/* Visual Indicator & Suggestions */}
      <div className="space-y-6">
        
        {/* Results Panel */}
        <div className="glass p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl relative overflow-hidden bg-gradient-to-br from-emerald-500/5 to-transparent">
          
          <div className="flex items-baseline justify-between mb-4">
            <span className="text-xs font-bold text-slate-450 dark:text-slate-500 uppercase tracking-widest">Calculated Results</span>
            <span className="text-[10px] bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 px-2 py-0.5 rounded-full font-bold text-slate-500 dark:text-slate-400">Metric Standard</span>
          </div>

          <div className="text-center py-4 relative z-10">
            <span className="text-5xl font-black text-slate-850 dark:text-white tracking-tight">{bmi}</span>
            <h4 className="text-base font-extrabold text-emerald-500 text-glow mt-1.5">{category} Category</h4>
          </div>

          {/* Styled Gauge Bar */}
          <div className="my-6 relative px-2">
            
            {/* Pointer cursor indicator */}
            <div 
              className="absolute top-[-10px] transition-all duration-500 -translate-x-1/2 flex flex-col items-center"
              style={{ left: `${getPointerLeftPercent()}%` }}
            >
              <div className="w-2.5 h-2.5 rounded-full bg-slate-800 dark:bg-white border-2 border-emerald-500 shadow-sm animate-bounce"></div>
              <div className="w-1 h-3.5 bg-emerald-500"></div>
            </div>

            {/* Segmented Color Bar */}
            <div className="w-full h-4 rounded-full overflow-hidden flex font-semibold text-[8px] text-white select-none shadow-sm">
              <div className="bg-sky-400 flex-grow-[35] h-full flex items-center justify-center border-r border-white/10" title="Underweight (< 18.5)"></div>
              <div className="bg-emerald-500 flex-grow-[65] h-full flex items-center justify-center border-r border-white/10" title="Normal (18.5 - 24.9)"></div>
              <div className="bg-amber-400 flex-grow-[50] h-full flex items-center justify-center border-r border-white/10" title="Overweight (25 - 29.9)"></div>
              <div className="bg-rose-500 flex-grow-[50] h-full flex items-center justify-center" title="Obese (>= 30)"></div>
            </div>
            
            {/* Scale numbers */}
            <div className="flex justify-between text-[9px] text-slate-400 font-bold mt-1 px-1">
              <span>15.0</span>
              <span>18.5</span>
              <span>25.0</span>
              <span>30.0</span>
              <span>35.0</span>
            </div>
          </div>
        </div>

        {/* Suggestions Card */}
        <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5 mb-4">
            <FaInfoCircle className="text-emerald-500" />
            <span>Health Guidelines For You</span>
          </h3>

          <div className="space-y-3">
            {getSuggestions().map((suggestion, index) => (
              <div key={index} className="flex items-start gap-2 text-xs font-semibold text-slate-600 dark:text-slate-350">
                <FaChevronRight className="text-emerald-500 text-[10px] mt-1 shrink-0" />
                <p className="leading-relaxed">{suggestion}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

export default BMICalculator;
