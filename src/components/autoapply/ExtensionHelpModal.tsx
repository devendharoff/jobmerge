import React from 'react';
import { X, AlertTriangle, RefreshCw, ExternalLink, CheckCircle2, Laptop } from 'lucide-react';
import { WaterButton } from '../ui/WaterButton';

interface ExtensionHelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRetry: () => void;
  version?: string;
}

export default function ExtensionHelpModal({
  isOpen,
  onClose,
  onRetry,
  version,
}: ExtensionHelpModalProps) {
  if (!isOpen) return null;

  const isMobile = typeof window !== 'undefined' && (
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
    window.innerWidth < 768
  );

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fade-in text-left">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200 animate-slide-in">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2 text-amber-700 font-extrabold text-sm">
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
            <span>Chrome Extension Required (Desktop Only)</span>
          </div>
          <WaterButton onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1 cursor-pointer">
            <X className="w-4 h-4" />
          </WaterButton>
        </div>

        {/* Content */}
        <div className="space-y-3 text-xs text-slate-600">
          {/* Desktop Only Banner */}
          <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200/90 flex items-start gap-2.5">
            <Laptop className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-extrabold text-amber-900 block text-[11px]">Available Strictly on Desktop Chrome</span>
              <p className="text-[11px] text-amber-800 leading-relaxed">
                Chrome extensions are not supported on mobile devices (iOS Safari / Android Chrome). You can configure your answers here on mobile, then run auto-apply from your desktop computer.
              </p>
            </div>
          </div>

          <p className="font-medium leading-relaxed">
            To submit applications autonomously on job boards (LinkedIn Easy Apply, Indeed, etc.), the JobMerge Chrome Extension must be installed and active in your desktop Chrome browser.
          </p>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2.5">
            <p className="font-black text-slate-900 text-xs">How to connect on desktop in 4 quick steps:</p>
            <ol className="list-decimal pl-4 space-y-1.5 text-slate-600 font-medium">
              <li>Open Google Chrome on your computer and navigate to <code className="bg-slate-200/80 px-1.5 py-0.5 rounded text-[11px] font-mono text-slate-800">chrome://extensions</code></li>
              <li>Toggle on <strong>Developer mode</strong> in the top-right corner.</li>
              <li>Click <strong>Load unpacked</strong> and select the <code className="bg-slate-200/80 px-1.5 py-0.5 rounded text-[11px] font-mono text-slate-800">jobmerge-extension</code> folder.</li>
              <li>Click the retry button below or refresh this page. The indicator will switch to <strong>Extension Active</strong>.</li>
            </ol>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-2">
          <WaterButton
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Close
          </WaterButton>

          {!isMobile && (
            <WaterButton
              onClick={onRetry}
              className="px-5 py-2.5 bg-slate-900 hover:bg-black text-white rounded-xl text-xs font-black shadow-sm transition-colors flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry Connection</span>
            </WaterButton>
          )}
        </div>

      </div>
    </div>
  );
}
