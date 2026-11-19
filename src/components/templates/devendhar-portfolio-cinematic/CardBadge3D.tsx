// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function CardBadge3D() {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotate({ x: -y * 0.08, y: x * 0.08 });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      className="relative w-full h-[540px] flex flex-col items-center justify-center select-none perspective-[1200px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Lanyard Strap */}
      <div className="w-6 h-28 bg-gradient-to-b from-orange-600 via-orange-500 to-zinc-900 border-x border-orange-400/40 shadow-xl flex items-center justify-center text-[8px] font-mono tracking-widest text-white/80 uppercase rotate-0">
        DEVENDER
      </div>
      <div className="w-10 h-4 bg-zinc-800 rounded-sm border border-zinc-600 shadow-md -mt-1 z-10 flex items-center justify-center">
        <div className="w-5 h-1.5 bg-zinc-950 rounded-full" />
      </div>

      {/* Holographic 3D Card */}
      <motion.div
        animate={{ rotateX: rotate.x, rotateY: rotate.y }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="relative w-[320px] h-[460px] rounded-3xl bg-gradient-to-br from-zinc-900/95 via-black/90 to-zinc-950/95 border border-white/20 p-6 shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl flex flex-col justify-between overflow-hidden -mt-2 group"
      >
        {/* Holographic light sheen */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-orange-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

        {/* Top Header */}
        <div className="flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500 animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">CREATIVE DEV</span>
          </div>
          <span className="font-mono text-[10px] text-zinc-500 border border-zinc-800 px-2 py-0.5 rounded-full">#2026-VIP</span>
        </div>

        {/* Portrait & Title */}
        <div className="flex flex-col items-center text-center my-auto z-10">
          <div className="relative w-32 h-32 rounded-2xl overflow-hidden border-2 border-orange-500/40 shadow-2xl mb-4 group-hover:scale-105 transition-transform duration-500">
            <img
              src="/portfolios/devendhar-portfolio-cinematic/assets/card_photo.jpg"
              alt="Devender"
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="text-2xl font-black text-white tracking-tight uppercase">Devender Gopagoni</h3>
          <p className="text-xs text-orange-400 font-mono tracking-wider mt-1 uppercase">Full-Stack & UI/UX Builder</p>
          <div className="flex gap-2 mt-4">
            <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-300">Next.js</span>
            <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-300">Three.js</span>
            <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-300">AI Agents</span>
          </div>
        </div>

        {/* Bottom Barcode */}
        <div className="border-t border-zinc-800/80 pt-4 flex items-center justify-between z-10">
          <div className="flex flex-col text-left">
            <span className="text-[9px] font-mono uppercase text-zinc-500">ACCESS LEVEL</span>
            <span className="text-xs font-bold text-white uppercase font-mono">ALL ACCESS</span>
          </div>
          <div className="flex gap-0.5 items-center opacity-70">
            {[4, 8, 2, 6, 12, 4, 8, 14, 6, 2, 10, 8, 4, 12].map((h, i) => (
              <div key={i} className="w-0.5 bg-white" style={{ height: `${h + 10}px` }} />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
