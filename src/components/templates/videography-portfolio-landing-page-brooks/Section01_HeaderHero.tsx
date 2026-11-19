// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_L() {
  let [e, i] = useState("");
  return useEffect(() => {
    let e = () => {
      let e = new Date(),
        t = e.getHours(),
        s = String(e.getMinutes()).padStart(2, "0"),
        a = String(e.getSeconds()).padStart(2, "0"),
        n = t >= 12 ? "PM" : "AM";
      t %= 12;
      let r = String(t = t || 12).padStart(2, "0");
      i(`${r}:${s}:${a} ${n}`);
    };
    e();
    let t = setInterval(e, 1e3);
    return () => clearInterval(t);
  }, []), <div className="relative inline-flex items-center justify-center px-3 py-1.5 text-white font-['Geist',sans-serif] text-[16px] font-medium tracking-[-0.48px] select-none">{<span className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#EB3F18]" />}{<span className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#EB3F18]" />}{<span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-[#EB3F18]" />}{<span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#EB3F18]" />}{<span>{e || "05:16:32 PM"}</span>}</div>;
}
function Comp_O() {
  let e = [{
      text: "AS A",
      isAccent: !0
    }, {
      text: "VIDEOGRAPHER",
      isAccent: !1
    }, {
      text: "AND",
      isAccent: !0
    }, {
      text: "PHOTOGRAPHER,",
      isAccent: !1
    }, {
      text: "I FOCUS ON",
      isAccent: !0
    }, {
      text: "CAPTURING MOMENTS THAT",
      isAccent: !1
    }, {
      text: "NARRATE",
      isAccent: !0
    }, {
      text: "ENGAGING STORIES.",
      isAccent: !1
    }],
    i = e.map(e => e.text).join(" "),
    [a, n] = useState(0);
  useEffect(() => {
    let e = setInterval(() => {
      n(t => t < i.length ? t + 1 : (clearInterval(e), t));
    }, 30);
    return () => clearInterval(e);
  }, [i]);
  let r = 0;
  return <div className="w-[350px] max-w-full text-[22px] font-medium leading-[140%] tracking-[-0.66px] uppercase font-['Geist',sans-serif]">{e.map((e, s) => {
      let i = r;
      if (e.text.length, r += e.text.length + 1, a < i) return null;
      let n = e.text.slice(0, Math.max(0, a - i));
      return e.isAccent ? <span className="text-[#EB3F18] inline-block mr-[0.3em]">{n}</span> : <span className="text-[rgba(255,255,255,0.50)] hover:text-[#FFF] transition-colors duration-200 cursor-default inline-block mr-[0.3em]">{n}</span>;
    })}</div>;
}
let x = ["CINEMATIC VIDEOS", "BRAND FILMS", "DOCUMENTARIES", "MUSIC VIDEOS", "EVENT COVERAGE", "WEDDING FILMS", "COMMERCIAL SPOTS", "AERIAL DRONE"];
export default function Section01_HeaderHero() {
  let [e, c] = useState(!1),
    [p, m] = useState(null),
    [d, h] = useState(!1),
    f = [...x, ...x, ...x];
  return <header className="relative w-full min-h-screen h-screen flex flex-col justify-between overflow-hidden bg-[#0D0D0D] px-4 md:px-[48px] xl:px-[64px] py-[20px] select-none font-['Geist',sans-serif]">{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap');
        @keyframes verticalScroll {
          0% { transform: translateY(0%); }
          100% { transform: translateY(-50%); }
        }
        @keyframes horizontalScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-vertical-scroll { animation: verticalScroll 28s linear infinite; }
        .animate-vertical-scroll:hover { animation-play-state: paused; }
        .animate-horizontal-scroll { animation: horizontalScroll 18s linear infinite; }
        .animate-horizontal-scroll:hover { animation-play-state: paused; }
      `}</img>}{<div className="absolute inset-0 w-full h-full z-0 overflow-hidden">{<video autoPlay={!0} loop={!0} muted={!0} playsInline={!0} className="w-full h-full object-cover scale-105 filter brightness-90 contrast-110" src="https://cdn.jiro.build/Nathaniel/All%20Images/header%20bg%20nathaniel.mp4" />}{<div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60 pointer-events-none" />}</div>}{<div initial={{
      y: -50,
      opacity: 0
    }} animate={{
      y: 0,
      opacity: 1
    }} transition={{
      duration: .8,
      ease: "easeOut"
    }} className="relative z-10 w-full flex justify-between items-center self-stretch">{<div className="hidden md:flex items-center gap-[48px] xl:gap-[96px]">{<a href="#about" className="text-white hover:text-[#EB3F18] transition-colors duration-200 text-[16px] font-medium tracking-[-0.48px] text-center">ABOUT</a>}{<a href="#work" className="text-white hover:text-[#EB3F18] transition-colors duration-200 text-[16px] font-medium tracking-[-0.48px] text-center">WORK</a>}</div>}{<div className="hidden md:block">{<Comp_L />}</div>}{<div className="hidden md:flex justify-end items-center gap-[48px] xl:gap-[96px]">{<a href="#blog" className="text-white hover:text-[#EB3F18] transition-colors duration-200 text-[16px] font-medium tracking-[-0.48px] text-center">BLOG</a>}{<a href="#contact" className="text-white hover:text-[#EB3F18] transition-colors duration-200 text-[16px] font-medium tracking-[-0.48px] text-center">CONTACT</a>}</div>}{<div className="flex md:hidden items-center justify-between w-full">{<span className="text-white font-semibold text-lg tracking-wider">NATHANIEL</span>}{<div className="flex items-center gap-4">{<Comp_L />}{<button onClick={() => c(!e)} className="p-2 text-white hover:text-[#EB3F18] bg-black/40 border border-white/20 rounded-md backdrop-blur-md" aria-label="Toggle menu">{e ? <X size={20} /> : <Menu size={20} />}</button>}</div>}</div>}</div>}{<AnimatePresence>{e && <div initial={{
        opacity: 0,
        y: -20
      }} animate={{
        opacity: 1,
        y: 0
      }} exit={{
        opacity: 0,
        y: -20
      }} className="absolute top-[70px] left-4 right-4 z-50 bg-[#121212]/95 backdrop-blur-xl border border-white/10 p-6 rounded-xl flex flex-col gap-6 shadow-2xl md:hidden">{<a href="#about" onClick={() => c(!1)} className="text-white hover:text-[#EB3F18] text-xl font-medium tracking-wide py-2 border-b border-white/10">ABOUT</a>}{<a href="#work" onClick={() => c(!1)} className="text-white hover:text-[#EB3F18] text-xl font-medium tracking-wide py-2 border-b border-white/10">WORK</a>}{<a href="#blog" onClick={() => c(!1)} className="text-white hover:text-[#EB3F18] text-xl font-medium tracking-wide py-2 border-b border-white/10">BLOG</a>}{<a href="#contact" onClick={() => c(!1)} className="text-white hover:text-[#EB3F18] text-xl font-medium tracking-wide py-2">CONTACT</a>}</div>}</AnimatePresence>}{<div className="relative z-10 w-full flex flex-col items-start gap-8 md:gap-[64px] self-stretch my-auto">{<div initial={{
        opacity: 0,
        x: -30
      }} animate={{
        opacity: 1,
        x: 0
      }} transition={{
        duration: .8,
        delay: .2
      }}>{<Comp_O />}</div>}{<div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-[32px] lg:gap-[46px] self-stretch w-full overflow-hidden">{<div initial={{
          x: -200,
          opacity: 0
        }} whileInView={{
          x: 0,
          opacity: 1
        }} viewport={{
          once: !1
        }} transition={{
          duration: 1,
          ease: [.16, 1, .3, 1]
        }} className="flex-[1.4] md:flex-[1.4] w-full min-w-0 flex items-center justify-start">{<img src="https://cdn.jiro.build/Nathaniel/All%20SVG/name%20left.svg" alt="NATHANIEL" className="h-[10vw] sm:h-[10.5vw] md:h-[11vw] max-h-[170px] min-h-[36px] w-auto max-w-full object-contain" />}</div>}{<div initial={{
          x: 200,
          opacity: 0
        }} whileInView={{
          x: 0,
          opacity: 1
        }} viewport={{
          once: !1
        }} transition={{
          duration: 1,
          ease: [.16, 1, .3, 1]
        }} className="flex-1 md:flex-1 w-full min-w-0 flex items-center justify-start md:justify-end">{<img src="https://cdn.jiro.build/Nathaniel/All%20SVG/name%20right.svg" alt="BROOKS" className="h-[10vw] sm:h-[10.5vw] md:h-[11vw] max-h-[170px] min-h-[36px] w-auto max-w-full object-contain" />}</div>}</div>}</div>}{<div initial={{
      y: 60,
      opacity: 0
    }} animate={{
      y: 0,
      opacity: 1
    }} transition={{
      duration: .9,
      ease: "easeOut",
      delay: .3
    }} className="relative z-10 w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-6 self-stretch">{<div initial={{
        scale: .88,
        opacity: 0
      }} animate={{
        scale: 1,
        opacity: 1
      }} transition={{
        duration: .8,
        delay: .4
      }} className="relative flex flex-col justify-center items-center w-[220px] sm:w-[260px] h-[230px] sm:h-[272px] shrink-0">{<span className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-[#EB3F18]" />}{<span className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-[#EB3F18]" />}{<span className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-white" />}{<span className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-white" />}{<div className="w-[212px] sm:w-[252px] h-[222px] sm:h-[264px] overflow-hidden rounded-[2px] shadow-2xl relative group">{<img src="https://cdn.jiro.build/Nathaniel/All%20Images/header%20left%20img.png" alt="Nathaniel Brooks Videographer" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />}</div>}</div>}{<div className="hidden md:flex flex-col items-center gap-[2px] mb-2">{<div className="flex items-center gap-[12px] text-[rgba(255,255,255,0.60)] font-['Geist'] text-[18px] font-medium leading-[130%] tracking-[-0.54px] uppercase">{<span>DRAG TO</span>}{<img src="https://cdn.jiro.build/Nathaniel/All%20SVG/video%20frame%20icon.svg" alt="Video Frame Icon" className="w-[18px] h-[18px] shrink-0" />}{<span>EXPLORE. DARE</span>}</div>}{<div className="flex items-center gap-[12px] text-[rgba(255,255,255,0.60)] font-['Geist'] text-[18px] font-medium leading-[130%] tracking-[-0.54px] uppercase">{<span>TO</span>}{<img src="https://cdn.jiro.build/Nathaniel/All%20SVG/play%20icon.svg" alt="Play Icon" className="w-[18px] h-[18px] shrink-0" />}{<span>EXPERIENCE MOTION.</span>}</div>}</div>}{<div className="w-full md:w-auto flex flex-col md:flex-row justify-start md:justify-end items-start md:items-end gap-[16px] md:gap-[32px]">{<div className="text-[#EB3F18] font-['Geist'] text-[20px] md:text-[22px] font-medium leading-[140%] tracking-[-0.66px] uppercase md:mb-[40px] shrink-0">EXPERTISE</div>}{<div className="hidden md:flex flex-col items-start w-[230px] h-[210px] pl-[16px] border-l border-[rgba(253,93,12,0.40)] overflow-hidden relative group" style={{
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.5) 35%, rgba(0,0,0,1) 80%, rgba(0,0,0,1) 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.5) 35%, rgba(0,0,0,1) 80%, rgba(0,0,0,1) 100%)"
        }} onMouseEnter={() => h(!0)} onMouseLeave={() => {
          h(!1), m(null);
        }}>{<div className={`flex flex-col gap-[14px] ${d ? "" : "animate-vertical-scroll"}`} style={{
            animationPlayState: d ? "paused" : "running"
          }}>{f.map((e, s) => {
              let i = p === s || null === p && s % 8 == 4;
              return <div onMouseEnter={() => m(s)} className={`font-['Geist'] text-[20px] font-medium leading-[140%] tracking-[-0.6px] uppercase transition-colors duration-200 cursor-pointer whitespace-nowrap ${i ? "text-white font-semibold" : "text-[rgba(255,255,255,0.60)] hover:text-white"}`}>{e}</div>;
            })}</div>}</div>}{<div className="flex md:hidden w-full overflow-hidden relative border-t border-[rgba(253,93,12,0.30)] pt-3 mt-2">{<div className="flex gap-6 animate-horizontal-scroll whitespace-nowrap">{f.map((e, s) => <span className="text-[rgba(255,255,255,0.70)] text-[16px] font-medium uppercase tracking-tight hover:text-white">{e} •</span>)}</div>}</div>}</div>}</div>}</header>;
}