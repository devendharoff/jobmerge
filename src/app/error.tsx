'use client';

import React, { useEffect } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('JobMerge Next.js App Error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-6 font-sans">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-gray-200/80 shadow-xl text-center space-y-5">
        <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto border border-red-150">
          <AlertTriangle className="w-7 h-7" />
        </div>
        
        <div>
          <h1 className="text-xl font-black text-gray-900 tracking-tight font-display">
            Something went wrong
          </h1>
          <p className="text-xs text-gray-500 font-medium mt-1">
            {error?.message || 'An unexpected error occurred while rendering this page.'}
          </p>
        </div>

        {error?.digest && (
          <div className="bg-gray-50 text-gray-400 text-[10px] font-mono py-1 px-2 rounded-lg inline-block border border-gray-200">
            Error ID: {error.digest}
          </div>
        )}

        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="flex-1 py-3 px-4 bg-[#4f46e5] hover:bg-[#3f37c9] text-white text-xs font-black rounded-xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          
          <button
            type="button"
            onClick={() => { window.location.href = '/'; }}
            className="py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-black rounded-xl transition-all cursor-pointer flex items-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </button>
        </div>
      </div>
    </div>
  );
}
