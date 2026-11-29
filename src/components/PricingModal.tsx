import React from 'react';
import { X, Check, Sparkles } from 'lucide-react';
import { WaterButton } from './ui/WaterButton';
import { loadRazorpay } from '../utils/razorpay';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlan?: (planTier: 'Free' | 'Pro' | 'Accelerator' | 'VIP') => void;
  currentPlan?: 'Free' | 'Pro' | 'Accelerator' | 'VIP';
  isOnboarding?: boolean;
}

export default function PricingModal({ isOpen, onClose, onSelectPlan, currentPlan = 'Free', isOnboarding = false }: PricingModalProps) {
  if (!isOpen) return null;

  const handleCheckout = async (planTier: 'Free' | 'Pro' | 'Accelerator' | 'VIP') => {
    if (planTier !== 'Free') {
      await loadRazorpay();
    }
    onSelectPlan?.(planTier);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 border border-gray-200/80 shadow-2xl space-y-6 relative overflow-hidden my-8">
        
        {/* Background design glow */}
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-gradient-to-br from-[#4f46e5]/20 via-purple-500/15 to-pink-500/10 rounded-full blur-3xl pointer-events-none" />
        
        {/* Close Button (Hidden during onboarding) */}
        {!isOnboarding && (
          <WaterButton 
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors cursor-pointer z-20"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </WaterButton>
        )}

        {/* Modal Header */}
        <div className="text-center space-y-2 max-w-lg mx-auto pt-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-indigo-50 text-[#4f46e5] text-xs font-black uppercase tracking-wider border border-indigo-100">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Early Access Phase • Plans Reveal Soon</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight font-display">
            Plans Will Be Revealed Soon
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-gray-500 leading-relaxed">
            We are currently in early launch! Core features, resume reviews, and application tools are open for early adopters. Official pricing and subscription plans will be unveiled soon.
          </p>

          {/* Launch Status Pill */}
          <div className="pt-2 flex items-center justify-center">
            <div className="px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Full feature access currently unlocked for early users</span>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch pt-2">

          {/* 1. Free Starter Plan */}
          <div className="bg-gray-50/90 border border-gray-200 rounded-3xl p-6 flex flex-col justify-between space-y-6 relative hover:shadow-md transition-all">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-black text-gray-900 font-display">Free Starter</h3>
                  <p className="text-[11px] font-bold text-gray-400 mt-0.5">Core job search & tracking</p>
                </div>
                <span className="px-2.5 py-0.5 bg-gray-200 text-gray-700 text-[9px] font-black uppercase rounded-full">
                  Active
                </span>
              </div>

              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-black text-gray-900 font-display">Free</span>
                <span className="text-xs font-bold text-emerald-600 font-black">/ Early Access</span>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-gray-200/80 text-xs font-bold text-gray-700">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" />
                  <span>📄 <strong>Unlimited Resumes</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" />
                  <span>🚀 <strong>Auto Applications</strong> (LinkedIn + Indeed)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" />
                  <span>⚡ Job Search & Salary Trends</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" />
                  <span>🤖 AI ATS Resume Score Checker</span>
                </div>
              </div>
            </div>

            <WaterButton
              type="button"
              onClick={() => handleCheckout('Free')}
              className={`w-full py-3 border rounded-xl text-xs font-black transition-all cursor-pointer text-center ${
                currentPlan === 'Free'
                  ? 'bg-gray-200 text-gray-800 border-gray-300'
                  : 'bg-white border-gray-300 hover:bg-gray-100 text-gray-700'
              }`}
            >
              {currentPlan === 'Free' ? '✓ Selected Free Starter' : 'Continue with Starter'}
            </WaterButton>
          </div>

          {/* 2. Job Hunter Pro (Highlighted) */}
          <div className="bg-white border-2 border-[#4f46e5] rounded-3xl p-6 flex flex-col justify-between space-y-6 relative shadow-xl shadow-indigo-500/10 scale-102 z-10">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-gradient-to-r from-[#4f46e5] to-indigo-600 text-white text-[9px] font-black uppercase tracking-wider rounded-full shadow-sm">
              🔥 Most Anticipated
            </div>

            <div className="space-y-4 pt-1">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-black text-gray-900 font-display">Job Hunter Pro</h3>
                  <p className="text-[11px] font-bold text-[#4f46e5] mt-0.5">Accelerate your search 10x</p>
                </div>
                <span className="px-2.5 py-0.5 bg-amber-50 text-amber-700 border border-amber-200 text-[9px] font-black uppercase rounded-full">
                  Revealing Soon
                </span>
              </div>

              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-black text-gray-900 font-display">
                  Revealing Soon
                </span>
                <span className="text-xs font-bold text-indigo-600 font-black">• Launch Perks</span>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-gray-100 text-xs font-bold text-gray-800">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#4f46e5] shrink-0 stroke-[3]" />
                  <span>📄 <strong>Unlimited Resumes with all templates</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#4f46e5] shrink-0 stroke-[3]" />
                  <span>🤖 <strong>Full ATS Score Checkers</strong> & Optimizer</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#4f46e5] shrink-0 stroke-[3]" />
                  <span>🚀 <strong>Multi-Portal Auto-Applying</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#4f46e5] shrink-0 stroke-[3]" />
                  <span>⚡ Priority Recruiter & Salary Insights</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#4f46e5] shrink-0 stroke-[3]" />
                  <span>🎯 Direct Referral Alerts</span>
                </div>
              </div>
            </div>

            <WaterButton
              type="button"
              onClick={() => handleCheckout('Pro')}
              className={`w-full py-3 rounded-xl text-xs font-black transition-all cursor-pointer text-center active:scale-98 ${
                currentPlan === 'Pro'
                  ? 'bg-indigo-700 text-white shadow-md'
                  : 'bg-[#4f46e5] hover:bg-[#3f37c9] text-white shadow-md shadow-[#4f46e5]/20'
              }`}
            >
              {currentPlan === 'Pro' ? '✓ Selected Job Hunter Pro' : 'Enjoy Pro Early Access'}
            </WaterButton>
          </div>

          {/* 3. Career Accelerator */}
          <div className="bg-gray-50/90 border border-gray-200 rounded-3xl p-6 flex flex-col justify-between space-y-6 relative hover:shadow-md transition-all">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-black text-gray-900 font-display">Career Accelerator</h3>
                  <p className="text-[11px] font-bold text-gray-400 mt-0.5">Full-suite VIP career support</p>
                </div>
                <span className="px-2.5 py-0.5 bg-purple-50 text-purple-700 border border-purple-200 text-[9px] font-black uppercase rounded-full font-extrabold">
                  VIP Suite
                </span>
              </div>

              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-black text-gray-900 font-display">
                  Revealing Soon
                </span>
                <span className="text-xs font-bold text-purple-600 font-black">• VIP Perks</span>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-gray-200/80 text-xs font-bold text-gray-700">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-purple-600 shrink-0 stroke-[3]" />
                  <span>♾️ <strong>Unlimited Auto-Apply & Scans</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-purple-600 shrink-0 stroke-[3]" />
                  <span>📊 <strong>AI-Enabled Custom Reports</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-purple-600 shrink-0 stroke-[3]" />
                  <span>🎙️ <strong>1-on-1 AI Mock Interview Practice</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-purple-600 shrink-0 stroke-[3]" />
                  <span>👨‍💼 <strong>Senior Recruiter Human Resume Review</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-purple-600 shrink-0 stroke-[3]" />
                  <span>💬 24/7 Priority Support & Setup Guidance</span>
                </div>
              </div>
            </div>

            <WaterButton
              type="button"
              onClick={() => handleCheckout('Accelerator')}
              className={`w-full py-3 rounded-xl text-xs font-black transition-all cursor-pointer text-center ${
                currentPlan === 'Accelerator'
                  ? 'bg-purple-800 text-white shadow-md'
                  : 'bg-gray-900 hover:bg-black text-white'
              }`}
            >
              {currentPlan === 'Accelerator' ? '✓ Selected VIP Accelerator' : 'Claim Early VIP Access'}
            </WaterButton>
          </div>

        </div>

        {/* Footer Guarantee */}
        <p className="text-[11px] text-center text-gray-400 font-semibold pt-2">
          ✨ Early adopters will receive grandfathered launch discounts and exclusive perks when official subscription plans are announced.
        </p>
      </div>
    </div>
  );
}
