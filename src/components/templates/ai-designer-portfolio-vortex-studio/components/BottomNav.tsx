// @ts-nocheck
'use client';

import React from 'react';
import { Button } from './Button';

export const BottomNav: React.FC = () => {
  return (
    <aside aria-label="Quick Actions" className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 select-none">
      <div
        className="bg-white/90 backdrop-blur-md border border-slate-200/80 rounded-full px-6 py-2 flex items-center gap-6"
        style={{
          boxShadow:
            '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.03)',
        }}
      >
        <span className="font-serif text-2xl font-semibold text-[#051A24] tracking-tight">
          V
        </span>
        <Button variant="primary" href="#contact" className="!py-2 !px-5 !text-sm">
          Start a chat
        </Button>
      </div>
    </aside>
  );
};
