'use client';

import React from 'react';
import { Sparkles, CheckCircle2, Clock, Download, ArrowRight, ShieldCheck, Terminal } from 'lucide-react';
import { WaterButton } from '../ui/WaterButton';

interface AutoApplyEarlyAccessBannerProps {
  status: 'none' | 'pending' | 'approved' | 'rejected';
  onOpenModal: () => void;
}

export default function AutoApplyEarlyAccessBanner({
  status,
  onOpenModal
}: AutoApplyEarlyAccessBannerProps) {
  if (status === 'approved') {
    return (
      <div className="p-3.5 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-indigo-500/10 border border-emerald-500/20 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-xs">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-slate-900">
                Auto-Apply Cohort Member
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-300">
                Access Granted
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Your account has full developer access. Download the extension ZIP or view install instructions anytime.
            </p>
          </div>
        </div>

        <WaterButton
          onClick={onOpenModal}
          className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-emerald-700 border border-emerald-200 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs shrink-0 whitespace-nowrap active:scale-98"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Extension &amp; Setup Guide</span>
        </WaterButton>
      </div>
    );
  }

  if (status === 'pending') {
    return (
      <div className="p-3.5 sm:p-5 rounded-2xl bg-amber-50/90 border border-amber-200/90 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-xs">
            <Clock className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-amber-950">
                Early Access Request in Admin Review
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-300">
                Pending
              </span>
            </div>
            <p className="text-[11px] text-amber-800 mt-0.5">
              Your application has been received. Once approved by an admin, you'll receive the Chrome extension ZIP and developer setup instructions.
            </p>
          </div>
        </div>

        <WaterButton
          onClick={onOpenModal}
          className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-xl bg-white hover:bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs shrink-0 whitespace-nowrap active:scale-98"
        >
          <span>View Request Status</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </WaterButton>
      </div>
    );
  }

  return (
    <div className="p-3.5 sm:p-5 rounded-2xl bg-gradient-to-r from-indigo-50/80 via-white to-purple-50/60 border border-indigo-100/90 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-indigo-500/20">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-slate-900">
              Autonomous Applying • Limited Early Access Program
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200">
              Private Beta
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Auto-apply runs through our dedicated desktop Chrome Extension. Request early access below to receive the extension ZIP and developer instructions.
          </p>
        </div>
      </div>

      <WaterButton
        onClick={onOpenModal}
        className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs shrink-0 whitespace-nowrap active:scale-98"
      >
        <span>Request Early Access</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </WaterButton>
    </div>
  );
}
