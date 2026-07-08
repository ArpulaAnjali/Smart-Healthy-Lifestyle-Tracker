import React, { useState, useEffect } from 'react';
import { useHealth } from '../context/HealthContext';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaLock, FaHeartbeat } from 'react-icons/fa';
import { IoSparkles } from 'react-icons/io5';

const Login = () => {
  const { login, isAuthenticated } = useHealth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // If already authenticated, redirect to Dashboard
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(username, password);
    if (success) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center p-4 relative overflow-hidden bg-slate-50 dark:bg-slate-950">
      
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>

      {/* Login Card */}
      <div className="w-full max-w-md glass p-8 rounded-3xl border border-slate-200/60 dark:border-slate-800/40 shadow-2xl relative z-10">
        
        {/* Brand/Branding */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-400 to-emerald-600 shadow-xl shadow-emerald-500/30 text-white font-extrabold text-3xl mb-4 animate-pulse">
            S
          </div>
          <h2 className="text-2xl font-black text-slate-850 dark:text-white tracking-tight flex items-center justify-center gap-1.5">
            SmartHealth <IoSparkles className="text-emerald-500 text-sm" />
          </h2>
          <p className="text-xs text-slate-505 dark:text-slate-400 font-semibold mt-1.5">
            Join the 24-Hour Healthy Lifestyle Challenge
          </p>
        </div>

        {/* Credentials Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">Username</label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500">
                <FaUser className="text-xs" />
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your name"
                className="w-full bg-slate-100/50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs outline-none text-slate-800 dark:text-slate-200 focus:border-emerald-500 font-semibold transition-colors"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">Password</label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500">
                <FaLock className="text-xs" />
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-100/50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs outline-none text-slate-800 dark:text-slate-200 focus:border-emerald-500 font-semibold transition-colors"
                required
              />
            </div>
          </div>

          {/* Tips */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
            ℹ️ <strong>Demo Mode:</strong> You can sign in using any username and password (e.g. <code>Alex Johnson</code>). Your data will be saved to your browser session.
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
          >
            <FaHeartbeat />
            <span>Start Tracking Challenge</span>
          </button>
        </form>

      </div>
    </div>
  );
};

export default Login;
