// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
export default function Section04_About() {
  let e = useRef(null),
    r = useRef(null),
    [l, o] = useState(!1),
    {
      scrollYProgress: x
    } = framerMotion.useScroll({
      target: e,
      offset: ["start end", "end start"]
    }),
    c = framerMotion.useTransform(x, [0, .15, .3, .6, 1], ["100vh", "40vh", "0px", "0px", "0px"]),
    p = framerMotion.useTransform(x, [0, .3, .6, 1], ["min(640px, 100%)", "min(640px, 100%)", "100%", "100%"]),
    m = framerMotion.useTransform(x, [0, .3, .6, 1], ["min(360px, 100%)", "min(360px, 100%)", "100%", "100%"]),
    d = framerMotion.useTransform(x, [.45, .65], [0, 1]),
    h = framerMotion.useTransform(x, [.5, .7], [0, 1]),
    f = framerMotion.useTransform(x, [.5, .7], ["30px", "0px"]),
    u = framerMotion.useTransform(x, [.65, .85], [0, 1]),
    g = framerMotion.useTransform(x, [.65, .85], [.4, 1]),
    N = framerMotion.useTransform(x, [.65, .85], ["20px", "0px"]),
    E = () => {
      r.current && (l ? (r.current.pause(), o(!1)) : (r.current.play(), o(!0)));
    };
  return <section ref={e} className="relative w-full h-screen bg-[#FFFFFF] overflow-hidden">{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap');
      `}</img>}{<div className="relative w-full h-screen bg-[#FFFFFF] overflow-hidden flex items-center justify-center p-[24px] sm:p-[32px] md:p-[48px] xl:p-[64px]">{<div className="relative w-full h-full flex items-center justify-center overflow-hidden">{<div style={{
          y: c,
          width: p,
          height: m,
          borderRadius: "0px"
        }} className="relative overflow-hidden shadow-2xl flex items-center justify-center bg-[#0D0D0D] rounded-none shrink-0">{<video ref={r} src="https://cdn.jiro.build/Nathaniel/All%20Images/about%20video.mp4" className="w-full h-full object-cover select-none pointer-events-none" loop={!0} playsInline={!0} muted={!l} />}{<div style={{
            opacity: d
          }} className="absolute inset-0 bg-black/50 pointer-events-none" />}{<div style={{
            opacity: h,
            y: f
          }} className="absolute inset-0 flex items-center justify-center z-10 px-4">{<div className="flex items-center justify-center select-none cursor-pointer group max-w-full" onClick={E}>{<span className="text-white text-[32px] sm:text-[48px] md:text-[64px] lg:text-[80px] xl:text-[96px] 2xl:text-[112px] font-extrabold tracking-tight uppercase leading-none opacity-100">PLAY</span>}{<div style={{
                opacity: u,
                scale: g,
                y: N
              }} className="shrink-0 flex items-center justify-center mx-2 sm:mx-4">{<button type="button" onClick={e => {
                  e.stopPropagation(), E();
                }} aria-label={l ? "Pause video" : "Play video"} className="w-[48px] h-[48px] sm:w-[64px] sm:h-[64px] md:w-[80px] md:h-[80px] xl:w-[96px] xl:h-[96px] rounded-full bg-white/20 backdrop-blur-md border border-white/50 flex items-center justify-center shadow-2xl transition-transform duration-300 transform group-hover:scale-110 active:scale-95 shrink-0">{l ? <div className="flex items-center gap-1.5 sm:gap-2">{<span className="w-1.5 sm:w-2 h-4 sm:h-6 bg-white rounded-xs" />}{<span className="w-1.5 sm:w-2 h-4 sm:h-6 bg-white rounded-xs" />}</div> : <svg className="w-5 h-5 sm:w-7 sm:h-7 md:w-9 md:h-9 text-[#EB3F18] translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">{<path d="M8 5v14l11-7z" />}</svg>}</button>}</div>}{<span className="text-white text-[32px] sm:text-[48px] md:text-[64px] lg:text-[80px] xl:text-[96px] 2xl:text-[112px] font-extrabold tracking-tight uppercase leading-none opacity-100">REEL</span>}</div>}</div>}</div>}</div>}</div>}</section>;
}