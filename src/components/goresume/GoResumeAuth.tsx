import React, { useState } from 'react';
import { 
  Sparkles, Star, CheckCircle2, ArrowRight, Lock, Mail, User, 
  Eye, EyeOff, ShieldCheck, ArrowLeft, Check
} from 'lucide-react';

interface GoResumeAuthProps {
  onSuccess: (user: { name: string; email: string }) => void;
  onCancel?: () => void;
  initialMode?: 'login' | 'register';
}

export default function GoResumeAuth({ onSuccess, onCancel, initialMode = 'login' }: GoResumeAuthProps) {
  const [isRegister, setIsRegister] = useState(initialMode === 'register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // Testimonial rotation
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const testimonials = [
    {
      name: 'Naina Singh',
      role: 'BTech Student',
      company: 'Amity University',
      rating: 5,
      feedback: 'GoResume helped me land my first software engineering internship within 2 weeks! The ATS scoring showed me exactly what was missing.'
    },
    {
      name: 'Mohit Surana',
      role: 'Senior Financial Analyst',
      company: 'KPMG',
      rating: 5,
      feedback: 'The Auckland template is flawless for executive roles. Clean typography, perfect margins, and exports directly to crisp vector PDF.'
    },
    {
      name: 'Abel Thomas',
      role: 'Staff Software Engineer',
      company: 'TCS',
      rating: 5,
      feedback: 'Switching templates with all my data synced in real-time saved me hours of reformatting. The 100% ATS-friendly layout got me interviews at 4 tier-1 firms.'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onSuccess({
        name: name.trim() || (email.split('@')[0] || 'Alexander Wright'),
        email: email.trim() || 'candidate@goresume.io'
      });
    }, 600);
  };

  const handleDemoLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onSuccess({
        name: 'Alexander Wright',
        email: 'alexander.wright@example.com'
      });
    }, 400);
  };

  return (
    <div className="min-h-screen w-full flex bg-[#f8fafc] text-slate-800 font-sans">
      
      {/* LEFT COLUMN: Testimonials & Branding Banner (hidden on mobile, flex on lg) */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#4b438b] via-[#635ba9] to-[#7c3aed] text-white p-12 flex-col justify-between relative overflow-hidden select-none">
        
        {/* Subtle decorative background circles */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-purple-900/40 blur-3xl pointer-events-none" />

        {/* Top Header */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-md">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight">GoResume</span>
              <span className="ml-2 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-white/20 text-white">
                PRO
              </span>
            </div>
          </div>

          {onCancel && (
            <button
              onClick={onCancel}
              className="flex items-center gap-1.5 text-xs font-semibold text-white/80 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-xl transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Studio
            </button>
          )}
        </div>

        {/* Center: Hero Pitch */}
        <div className="relative z-10 space-y-6 my-auto max-w-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-xs font-bold text-white border border-white/20">
            <ShieldCheck className="w-4 h-4 text-emerald-300" />
            <span>Trusted by 700,000+ Professionals & Students</span>
          </div>

          <h1 className="text-4xl xl:text-5xl font-black tracking-tight leading-tight">
            Land Your Dream Job with a Standout Resume
          </h1>

          <p className="text-sm text-white/85 leading-relaxed font-normal">
            Build recruiter-approved resumes using 99+ battle-tested templates. Verified 100% ATS parsability, instant formatting, and professional multi-format export in seconds.
          </p>

          <div className="space-y-3 pt-2 text-xs font-medium text-white/90">
            <div className="flex items-center gap-2.5">
              <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-white shrink-0">
                <Check className="w-3 h-3 stroke-[3]" />
              </div>
              <span>99+ Recruiter-engineered ATS & Executive templates</span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-white shrink-0">
                <Check className="w-3 h-3 stroke-[3]" />
              </div>
              <span>Real-time ATS parsing algorithm score & recommendations</span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-white shrink-0">
                <Check className="w-3 h-3 stroke-[3]" />
              </div>
              <span>Pixel-perfect high resolution PDF & Microsoft Word DOCX downloads</span>
            </div>
          </div>
        </div>

        {/* Bottom: Testimonial Card */}
        <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-300 text-amber-300" />
              ))}
            </div>
            <div className="flex gap-1.5">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    activeTestimonial === idx ? 'bg-white w-5' : 'bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>

          <p className="text-xs text-white/95 italic leading-relaxed">
            "{testimonials[activeTestimonial].feedback}"
          </p>

          <div className="flex items-center justify-between pt-1">
            <div>
              <p className="text-xs font-bold text-white">{testimonials[activeTestimonial].name}</p>
              <p className="text-[10px] text-white/75">{testimonials[activeTestimonial].role}, {testimonials[activeTestimonial].company}</p>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/80 text-white">
              Verified User
            </span>
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: Auth Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between p-6 sm:p-12 xl:p-16 overflow-y-auto">
        
        {/* Mobile Brand Bar */}
        <div className="flex lg:hidden items-center justify-between pb-6 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#635ba9] flex items-center justify-center text-white font-black">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-base font-black text-slate-900">GoResume</span>
          </div>

          {onCancel && (
            <button
              onClick={onCancel}
              className="text-xs font-bold text-slate-600 hover:text-slate-900"
            >
              Back to Studio
            </button>
          )}
        </div>

        {/* Center Container */}
        <div className="w-full max-w-md mx-auto my-auto space-y-6 pt-4">
          
          <div className="space-y-1.5 text-center sm:text-left">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {isRegister ? 'Create your GoResume Account' : 'Welcome back to GoResume'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              {isRegister 
                ? 'Join 700K+ job seekers and build your dream resume in minutes.' 
                : 'Log in to access your saved resumes, templates, and ATS analytics.'}
            </p>
          </div>

          {/* Social Sign In Button */}
          <button
            type="button"
            onClick={handleDemoLogin}
            className="w-full py-2.5 px-4 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-700 flex items-center justify-center gap-2.5 shadow-2xs transition-all active:scale-[0.99]"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
            </svg>
            <span>Continue with Google</span>
          </button>

          {/* Separator */}
          <div className="relative flex items-center justify-center">
            <div className="border-t border-slate-200 w-full" />
            <span className="bg-[#f8fafc] px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider shrink-0">
              OR EMAIL
            </span>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {isRegister && (
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alexander Wright"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#635ba9] transition-all"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#635ba9] transition-all"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700">Password</label>
                {!isRegister && (
                  <button type="button" className="text-[11px] font-bold text-[#635ba9] hover:underline">
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#635ba9] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-[#635ba9] focus:ring-[#635ba9] border-slate-300"
                />
                <span className="text-xs font-medium text-slate-600">Remember this device</span>
              </label>
            </div>

            {/* Primary Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-[#635ba9] hover:bg-[#524a91] text-white font-bold text-xs rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <span>Signing in...</span>
              ) : (
                <>
                  <span>{isRegister ? 'Create Free Account' : 'Login to Your Account'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Instant Demo Login shortcut */}
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full py-2 bg-purple-50 hover:bg-purple-100 text-[#635ba9] font-bold text-xs rounded-xl border border-purple-200 transition-all flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Instant Guest Login (1-Click)</span>
            </button>

          </form>

          {/* Toggle between Login and Register */}
          <div className="text-center pt-2 text-xs text-slate-500 font-medium">
            {isRegister ? (
              <span>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setIsRegister(false)}
                  className="font-bold text-[#635ba9] hover:underline"
                >
                  Log in here
                </button>
              </span>
            ) : (
              <span>
                Don't have an account yet?{' '}
                <button
                  type="button"
                  onClick={() => setIsRegister(true)}
                  className="font-bold text-[#635ba9] hover:underline"
                >
                  Sign up for free
                </button>
              </span>
            )}
          </div>

        </div>

        {/* Footer */}
        <div className="pt-8 text-center text-[11px] text-slate-400">
          <span>By signing in, you agree to GoResume's </span>
          <span className="underline hover:text-slate-600 cursor-pointer">Terms of Service</span>
          <span> and </span>
          <span className="underline hover:text-slate-600 cursor-pointer">Privacy Policy</span>.
        </div>

      </div>

    </div>
  );
}
