import React, { useState } from 'react';
import { ShieldCheck, Mail, Lock, Eye, EyeOff, ArrowRight, Home } from 'lucide-react';
import { ActiveScreen } from '../types';
import { sanitizeInput, checkRateLimit } from '../utils/security';
import { WaterButton } from './ui/WaterButton';

interface AdminSignInProps {
  onNavigate: (screen: ActiveScreen) => void;
  onLoginSuccess: (email: string, name: string) => void;
}

export default function AdminSignIn({ onNavigate, onLoginSuccess }: AdminSignInProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanEmail = sanitizeInput(email);

    if (!cleanEmail || !password) {
      setError('Please provide both administrator email and password.');
      return;
    }

    const rateCheck = checkRateLimit('admin_login_attempts', 5, 60000);
    if (!rateCheck.allowed) {
      setError(`Security Alert: Too many failed login attempts. Gateway locked for ${rateCheck.remainingSeconds}s.`);
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, password })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(data.error || 'Access Denied: Invalid administrator credentials.');
        setIsLoading(false);
        return;
      }

      if (data.token) {
        try {
          sessionStorage.setItem('jobmerge_admin_token', data.token);
        } catch (_) {}
      }

      onLoginSuccess(data.admin.email, data.admin.name || 'Super Admin');
    } catch (err: any) {
      console.error('Admin authentication error:', err);
      setError('Connection failure. Unable to contact administrative authentication service.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans animate-fade-in relative overflow-hidden">
      {/* Decorative background visual ambient elements */}
      <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-[#4f46e5]/10 rounded-full blur-[140px] -mr-40 -mt-40 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-indigo-500/10 rounded-full blur-[120px] -ml-20 -mb-20 pointer-events-none" />

      {/* Main Container */}
      <div className="w-full flex flex-col justify-between items-center p-8 md:p-16 min-h-screen relative z-10">
        
        {/* Header navigation bar */}
        <div className="w-full flex justify-between items-center mb-8 max-w-4xl">
          <WaterButton 
            onClick={() => onNavigate('Landing')}
            className="flex items-center gap-2 cursor-pointer text-slate-400 hover:text-white bg-slate-900/60 border border-slate-800 px-3.5 py-2 rounded-xl text-xs font-bold shadow-sm transition-all focus:outline-none"
          >
            <Home className="w-4 h-4" />
            <span>JobMerge Home</span>
          </WaterButton>
          
          <WaterButton 
            onClick={() => onNavigate('SignIn')}
            className="text-xs font-black text-indigo-400 hover:text-indigo-300 hover:underline cursor-pointer uppercase tracking-wider bg-indigo-950/30 border border-indigo-900/40 px-3.5 py-2 rounded-xl transition-all"
          >
            Candidate Sign In →
          </WaterButton>
        </div>

        {/* Main Content Area */}
        <div className="w-full max-w-md my-auto space-y-7 bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-8 rounded-3xl shadow-2xl">
          <div className="space-y-2 text-center">
            <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-indigo-600/30 border border-indigo-500/30 mb-2">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-black font-display tracking-tight text-white">
              Super Admin Gateway
            </h1>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">
              Enter administrative credentials to access platform controls.
            </p>
          </div>

          {error && (
            <div className="p-3.5 bg-red-950/50 text-red-300 border border-red-900/50 rounded-xl text-xs font-bold text-center animate-shake">
              ⚠️ {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Admin Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <Mail className="w-4 h-4" />
                </div>
                <input 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-850 rounded-xl text-xs font-bold text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:bg-slate-950 transition-all shadow-inner"
                  placeholder="admin@jobmerge.ai"
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Secure Password</label>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <Lock className="w-4 h-4" />
                </div>
                <input 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 bg-slate-950 border border-slate-850 rounded-xl text-xs font-bold text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:bg-slate-950 transition-all shadow-inner"
                  placeholder="••••••••••••"
                  autoComplete="current-password"
                  required
                />
                <WaterButton 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300 focus:outline-none cursor-pointer"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </WaterButton>
              </div>
            </div>

            <WaterButton 
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-xs hover:shadow-lg hover:shadow-indigo-500/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 active:scale-98 border border-indigo-500/30 mt-3"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Verify & Enter Portal
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </>
              )}
            </WaterButton>
          </form>
        </div>

        {/* Small terms link */}
        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-8 text-center">
          Super Admin Panel · Encrypted Administrative Gateway
        </p>
      </div>
    </div>
  );
}
