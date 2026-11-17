## Add Template: Personal Yoga Trainer Portfolio Patrick

### File 1 of 11: /components/templates/personal-yoga-trainer-portfolio-patrick/Section01_HeaderHero.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

let i = "https://cdn.jiro.build/Patrick/All%20SVG/brand%20logo%20with%20name.svg";
  function n({
    children: e,
    className: a = ""
  }) {
    return <span className={`relative inline-block overflow-hidden leading-tight ${a}`}>{<span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[120%]">{e}</span>}{<span aria-hidden="true" className="absolute inset-0 inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -translate-y-[120%] group-hover:translate-y-0">{e}</span>}</span>;
  }
  export default (function () {
    let [e, r] = useState(!1),
      [o, c] = useState(!1),
      [x, d] = useState(!1),
      [m, p] = useState(!1),
      [h, u] = useState(!1);
    return <header id="header-hero" className="relative w-full min-h-screen lg:h-screen lg:min-h-[640px] lg:max-h-[1440px] bg-[#10120E] text-[#ECF4F3] flex flex-col justify-between overflow-hidden select-none font-['Almarai']">{<div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">{<motion.div initial={{
          scale: 1.05,
          opacity: 0
        }} animate={{
          scale: 1,
          opacity: 1
        }} transition={{
          duration: 1.8,
          ease: [.16, 1, .3, 1]
        }} className="relative w-full h-full">{<video src="https://cdn.jiro.build/Patrick/All%20Images/person%20yoga%20header.mp4" autoPlay={!0} loop={!0} muted={!0} playsInline={!0} preload="auto" className="w-full h-full object-cover object-center filter brightness-[0.75] contrast-[1.06] saturate-[1.15]" />}{<div className="absolute inset-0 bg-gradient-to-t from-[#10120E]/95 via-[#10120E]/30 to-[#10120E]/75" />}{<div className="absolute inset-0 bg-gradient-to-r from-[#10120E]/60 via-transparent to-[#10120E]/60" />}{<div className="absolute top-[8%] left-[28%] w-[550px] h-[550px] bg-[#E1E5A5]/10 rounded-full blur-[140px] pointer-events-none" />}</motion.div>}</div>}{<div className="relative z-10 w-full h-full mx-auto px-5 sm:px-8 md:px-12 lg:px-[5.625vw] pt-4 sm:pt-6 lg:pt-[2.2vh] pb-5 sm:pb-8 lg:pb-[3.2vh] flex flex-col justify-between flex-1">{<motion.nav id="header-nav" initial={{
          opacity: 0,
          y: -24
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 1,
          ease: [.16, 1, .3, 1],
          delay: .1
        }} className="w-full h-[36px] sm:h-[40px] lg:h-[clamp(36px,4vh,48px)] flex items-center justify-between relative">{<div className="flex lg:hidden items-center">{<a href="#home" className="flex items-center gap-2 group">{x ? <div className="flex items-center gap-2">{<div className="w-[30px] h-[30px] border-2 border-[#ECF4F3] flex items-center justify-center p-1">{<div className="w-2.5 h-2.5 bg-[#E1E5A5] rounded-full" />}</div>}{<span className="font-['Inter_Tight'] font-semibold text-xs tracking-wider text-[#ECF4F3]">PATRICK DEAR</span>}</div> : <img src={i} alt="Patrick Dear Logo" onError={() => d(!0)} className="h-[30px] sm:h-[36px] w-auto object-contain" />}</a>}</div>}{<div className="hidden lg:flex items-center">{<motion.button id="desktop-menu-button" onClick={() => r(!0)} whileHover={{
              scale: 1.02
            }} whileTap={{
              scale: .98
            }} className="flex items-center gap-[clamp(6px,0.5vw,10px)] text-[#ECF4F3] hover:text-[#E1E5A5] transition-colors duration-200 cursor-pointer group py-1">{<div className="w-[clamp(20px,1.5vw,26px)] h-[clamp(20px,1.5vw,26px)] flex flex-col justify-center gap-[clamp(3px,0.25vw,5px)] relative">{<span className="w-[85%] h-[2px] bg-[#E1E5A5] rounded-full transition-all duration-300 group-hover:w-full" />}{<span className="w-[85%] h-[2px] bg-[#E1E5A5] rounded-full transition-all duration-300" />}{<span className="w-[60%] h-[2px] bg-[#E1E5A5] rounded-full transition-all duration-300 group-hover:w-full" />}</div>}{<span className="font-['Inter_Tight'] font-semibold text-[clamp(16px,1.25vw,22px)] leading-[130%] tracking-[-0.02em] uppercase text-[#ECF4F3] group-hover:text-[#E1E5A5] transition-colors">MENU</span>}</motion.button>}</div>}{<div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center">{<a href="#home" className="flex items-center group transition-transform duration-300 hover:scale-105">{x ? <div className="flex items-end gap-[4px]">{<div className="w-[clamp(32px,3.8vh,42px)] h-[clamp(32px,3.8vh,42px)] border-2 border-[#ECF4F3] relative flex items-center justify-center box-border transition-colors duration-300 group-hover:border-[#E1E5A5]">{<svg className="w-[75%] h-[75%]" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">{<circle cx="15" cy="6" r="2.4" stroke="#E1E5A5" strokeWidth="1.875" />}{<path d="M15 8.5V16" stroke="#E1E5A5" strokeWidth="1.875" strokeLinecap="round" />}{<path d="M6 13.5C8.5 11 12 11.5 15 13.5C18 11.5 21.5 11 24 13.5" stroke="#E1E5A5" strokeWidth="1.875" strokeLinecap="round" />}{<path d="M5 22.5C7.5 18.5 11.5 18 15 20C18.5 18 22.5 18.5 25 22.5" stroke="#E1E5A5" strokeWidth="1.875" strokeLinecap="round" />}{<path d="M10 23.5H20" stroke="#E1E5A5" strokeWidth="1.875" strokeLinecap="round" />}</svg>}</div>}{<div className="flex flex-col items-start pb-[2px] leading-none">{<span className="font-['Inter_Tight'] font-bold text-[clamp(10px,0.7vw,13px)] tracking-[0.16em] text-[#ECF4F3]">PATRICK</span>}{<span className="font-['Inter_Tight'] text-[clamp(8px,0.55vw,11px)] tracking-[0.22em] text-[#ECF4F3]/80">DEAR</span>}</div>}</div> : <img src={i} alt="Patrick Dear Logo" onError={() => d(!0)} className="h-[clamp(32px,3.8vh,46px)] w-auto object-contain" />}</a>}</div>}{<div className="flex items-center gap-2 sm:gap-3">{<motion.button id="join-class-btn" onClick={() => c(!0)} whileHover={{
              backgroundColor: "rgba(225, 229, 165, 0.12)",
              borderColor: "#E1E5A5",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.18)"
            }} whileTap={{
              scale: .98
            }} className="group box-border flex flex-row justify-center items-center px-[clamp(10px,0.85vw,18px)] py-[clamp(4px,0.6vh,8px)] h-[36px] sm:h-[40px] lg:h-[clamp(36px,4vh,46px)] border border-[#ECF4F3]/15 rounded-[clamp(8px,0.75vw,14px)] bg-[#10120E]/20 backdrop-blur-sm transition-all duration-300 cursor-pointer shadow-sm">{<n className="font-['Inter_Tight'] font-medium text-[14px] sm:text-[16px] lg:text-[clamp(15px,1.25vw,21px)] tracking-[-0.02em] text-[#E1E5A5] whitespace-nowrap">Join Class Now</n>}</motion.button>}{<motion.button id="mobile-menu-btn" onClick={() => r(!0)} whileTap={{
              scale: .92
            }} className="flex lg:hidden items-center justify-center h-[36px] sm:h-[40px] px-2.5 rounded-[12px] border border-[#ECF4F3]/15 bg-[#10120E]/30 text-[#ECF4F3] gap-1.5 cursor-pointer" aria-label="Open menu">{<div className="w-4 h-4 flex flex-col justify-center gap-1">{<span className="w-4 h-[2px] bg-[#E1E5A5] rounded-full" />}{<span className="w-3 h-[2px] bg-[#E1E5A5] rounded-full" />}{<span className="w-4 h-[2px] bg-[#E1E5A5] rounded-full" />}</div>}{<span className="font-['Inter_Tight'] font-semibold text-xs uppercase tracking-wider text-[#ECF4F3]">Menu</span>}</motion.button>}</div>}</motion.nav>}{<div className="w-full flex justify-end my-auto py-1 sm:py-2">{<motion.div initial={{
            opacity: 0,
            x: 40
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 1.1,
            ease: [.16, 1, .3, 1],
            delay: .25
          }} className="flex flex-col items-end gap-[clamp(6px,1.1vh,14px)] text-right">{["Hatha Yoga", "Vinyasa Flow", "Mindfulness & Meditation", "Personal Training"].map((e, a) => <motion.div initial={{
              opacity: 0,
              x: 25
            }} animate={{
              opacity: 1,
              x: 0
            }} transition={{
              duration: .8,
              delay: .3 + .08 * a
            }} whileHover={{
              x: -8
            }} className="group cursor-pointer relative">{<span className="font-['Almarai'] font-normal text-[15px] sm:text-[18px] lg:text-[clamp(16px,1.5vw,26px)] leading-[120%] tracking-[-0.03em] text-[#ECF4F3]/80 group-hover:text-[#E1E5A5] transition-colors duration-200 block">{e}</span>}{<div className="h-[1.5px] w-0 bg-[#E1E5A5] group-hover:w-full transition-all duration-300 ml-auto mt-0.5" />}</motion.div>)}</motion.div>}</div>}{<div className="w-full relative flex flex-col justify-end pt-2 lg:pt-0">{<div className="relative w-full flex flex-col">{<motion.div id="relax-svg-container" initial={{
              opacity: 0,
              y: 50
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 1.2,
              ease: [.16, 1, .3, 1],
              delay: .4
            }} className="w-full max-w-[clamp(400px,56vw,960px)] relative z-20 mb-3 sm:mb-6 lg:mb-[clamp(24px,5vh,72px)] self-start -translate-y-2 sm:-translate-y-3 lg:-translate-y-[clamp(10px,2.2vh,32px)]">{m ? <svg id="relax-svg-fallback" viewBox="0 0 764 240" className="w-full h-auto max-h-[110px] sm:max-h-[160px] lg:max-h-[clamp(150px,26vh,320px)] cursor-pointer" fill="none" xmlns="http://www.w3.org/2000/svg">{<text x="0" y="190" fill="#FFFFFF" fontFamily="'Almarai', sans-serif" fontWeight="400" fontSize="220" letterSpacing="-0.04em">Relax</text>}</svg> : <img id="relax-svg-img" src="https://cdn.jiro.build/Patrick/All%20SVG/left%20svg.svg" alt="Relax" onError={() => p(!0)} className="w-full h-auto max-h-[110px] sm:max-h-[160px] lg:max-h-[clamp(150px,26vh,320px)] object-contain object-left drop-shadow-sm cursor-pointer -translate-y-3 sm:-translate-y-5 lg:-translate-y-7 transition-transform duration-300" />}</motion.div>}{<div className="w-full flex flex-col lg:flex-row lg:items-end justify-between relative">{<motion.div initial={{
                opacity: 0,
                y: 25
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                duration: 1,
                delay: .6
              }} className="w-full max-w-[clamp(260px,23.5vw,400px)] z-20 order-2 lg:order-1 mt-2 lg:mt-0">{<p className="font-['Almarai'] font-normal text-[13px] sm:text-[15px] lg:text-[clamp(13px,1.1vw,18px)] leading-[140%] tracking-[-0.02em] text-[#ECF4F3]/90 indent-[clamp(20px,1.8vw,32px)]">I help people build a healthier, calmer, and happier life through yoga. Move better. Feel lighter. Live brighter. Your wellness journey starts here.</p>}</motion.div>}{<motion.div initial={{
                opacity: 0,
                x: 50,
                y: 25
              }} animate={{
                opacity: 1,
                x: 0,
                y: 0
              }} transition={{
                duration: 1.3,
                ease: [.16, 1, .3, 1],
                delay: .5
              }} className="w-full lg:w-[clamp(420px,66vw,1200px)] lg:max-w-[1200px] z-10 order-1 lg:order-2 lg:absolute lg:right-0 lg:bottom-0 pointer-events-none">{h ? <svg viewBox="0 0 1000 176" className="w-full h-auto max-h-[80px] sm:max-h-[120px] lg:max-h-[clamp(100px,17vh,210px)] select-none ml-auto" fill="none" xmlns="http://www.w3.org/2000/svg">{<text x="0" y="145" fill="#E1E5A5" fontFamily="'Almarai', sans-serif" fontWeight="400" fontSize="160" letterSpacing="-0.04em">Your Mind</text>}</svg> : <img src="https://cdn.jiro.build/Patrick/All%20SVG/right%20svg.svg" alt="Your Mind" onError={() => u(!0)} className="w-full h-auto max-h-[80px] sm:max-h-[120px] lg:max-h-[clamp(100px,17vh,210px)] object-contain object-right ml-auto drop-shadow-sm select-none" />}</motion.div>}</div>}</div>}</div>}</div>}{<AnimatePresence>{e && <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} transition={{
          duration: .35
        }} className="fixed inset-0 z-50 bg-[#10120E]/95 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10 lg:p-16 overflow-y-auto">{<div className="w-full flex items-center justify-between max-w-[1600px] mx-auto">{<div className="flex items-center gap-3">{<div className="w-[36px] h-[36px] border-2 border-[#ECF4F3] flex items-center justify-center">{<svg className="w-5 h-5 text-[#E1E5A5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">{<circle cx="12" cy="5" r="2" />}{<path d="M12 7v4" />}{<path d="M6 13c3-2 9-2 12 0" />}{<path d="M8 21c2-2 6-2 8 0" />}</svg>}</div>}{<span className="font-['Inter_Tight'] font-semibold text-sm tracking-wider text-[#ECF4F3]">PATRICK DEAR</span>}</div>}{<motion.button whileHover={{
              scale: 1.1,
              rotate: 90
            }} whileTap={{
              scale: .9
            }} onClick={() => r(!1)} className="w-11 h-11 rounded-full border border-[#ECF4F3]/20 flex items-center justify-center text-[#ECF4F3] hover:text-[#E1E5A5] hover:border-[#E1E5A5] transition-colors cursor-pointer" aria-label="Close menu">{<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">{<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />}</svg>}</motion.button>}</div>}{<div className="max-w-[1600px] mx-auto w-full my-auto py-8">{<div className="flex flex-col gap-5 sm:gap-7">{[{
                title: "Home",
                num: "01",
                link: "#home"
              }, {
                title: "About Patrick",
                num: "02",
                link: "#about"
              }, {
                title: "Benefits on Mat",
                num: "03",
                link: "#benefits"
              }, {
                title: "Programs & Classes",
                num: "04",
                link: "#programs"
              }, {
                title: "Hatha Yoga",
                num: "05",
                link: "#hatha"
              }, {
                title: "Vinyasa Flow",
                num: "06",
                link: "#vinyasa"
              }, {
                title: "Mindfulness & Meditation",
                num: "07",
                link: "#meditation"
              }, {
                title: "Personal Training",
                num: "08",
                link: "#training"
              }, {
                title: "Contact & Bookings",
                num: "09",
                link: "#contact"
              }].map((e, a) => <motion.a href={e.link} onClick={() => r(!1)} initial={{
                opacity: 0,
                x: -35
              }} animate={{
                opacity: 1,
                x: 0
              }} transition={{
                delay: .08 + .05 * a,
                duration: .4
              }} className="flex items-baseline gap-4 sm:gap-6 group text-left w-fit">{<span className="text-xs sm:text-sm text-[#E1E5A5] font-mono opacity-60 group-hover:opacity-100">{e.num}</span>}{<span className="font-['Almarai'] font-normal text-2xl sm:text-4xl lg:text-5xl text-[#ECF4F3]/80 group-hover:text-[#E1E5A5] group-hover:translate-x-2 transition-all duration-200">{e.title}</span>}</motion.a>)}</div>}</div>}{<div className="max-w-[1600px] mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#ECF4F3]/10 text-xs sm:text-sm text-[#ECF4F3]/60">{<p>© Patrick Dear • Certified Yoga Instructor</p>}{<div className="flex gap-6 text-[#E1E5A5]">{<a href="#instagram" className="hover:underline">Instagram</a>}{<a href="#youtube" className="hover:underline">YouTube</a>}{<a href="#podcast" className="hover:underline">Guided Audio</a>}</div>}</div>}</motion.div>}</AnimatePresence>}{<AnimatePresence>{o && <div className="fixed inset-0 z-50 flex items-center justify-center p-4">{<motion.div initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} exit={{
            opacity: 0
          }} onClick={() => c(!1)} className="absolute inset-0 bg-black/85 backdrop-blur-md" />}{<motion.div initial={{
            opacity: 0,
            scale: .94,
            y: 20
          }} animate={{
            opacity: 1,
            scale: 1,
            y: 0
          }} exit={{
            opacity: 0,
            scale: .94,
            y: 20
          }} transition={{
            duration: .35,
            ease: [.16, 1, .3, 1]
          }} className="relative z-10 w-full max-w-md bg-[#10120E] border border-[#ECF4F3]/15 p-6 sm:p-8 rounded-2xl shadow-2xl">{<div className="flex justify-between items-start mb-6">{<div>{<span className="text-xs uppercase tracking-widest text-[#E1E5A5] font-mono">Book Your Mat</span>}{<h3 className="font-['Almarai'] font-normal text-2xl text-[#ECF4F3] mt-1">Join A Yoga Class</h3>}</div>}{<button onClick={() => c(!1)} className="text-[#ECF4F3]/60 hover:text-[#ECF4F3] p-1 transition-colors cursor-pointer">{<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">{<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />}</svg>}</button>}</div>}{<form onSubmit={e => {
              e.preventDefault(), c(!1);
            }} className="flex flex-col gap-4">{<div>{<label className="block text-xs text-[#ECF4F3]/70 mb-1.5 font-['Almarai']">Your Name</label>}{<input type="text" required={!0} placeholder="Enter your full name" className="w-full px-4 py-2.5 bg-[#10120E] border border-[#ECF4F3]/20 rounded-xl text-[#ECF4F3] text-sm focus:border-[#E1E5A5] focus:outline-none transition-colors" />}</div>}{<div>{<label className="block text-xs text-[#ECF4F3]/70 mb-1.5 font-['Almarai']">Email Address</label>}{<input type="email" required={!0} placeholder="name@example.com" className="w-full px-4 py-2.5 bg-[#10120E] border border-[#ECF4F3]/20 rounded-xl text-[#ECF4F3] text-sm focus:border-[#E1E5A5] focus:outline-none transition-colors" />}</div>}{<div>{<label className="block text-xs text-[#ECF4F3]/70 mb-1.5 font-['Almarai']">Select Discipline</label>}{<select className="w-full px-4 py-2.5 bg-[#10120E] border border-[#ECF4F3]/20 rounded-xl text-[#ECF4F3] text-sm focus:border-[#E1E5A5] focus:outline-none transition-colors">{<option value="hatha">Hatha Yoga (Alignment & Balance)</option>}{<option value="vinyasa">Vinyasa Flow (Fluid Movement)</option>}{<option value="meditation">Mindfulness & Meditation</option>}{<option value="personal">Personal Training (1-on-1)</option>}</select>}</div>}{<motion.button type="submit" whileHover={{
                scale: 1.02
              }} whileTap={{
                scale: .98
              }} className="w-full mt-2 py-3 bg-[#E1E5A5] text-[#10120E] font-['Inter_Tight'] font-medium text-base rounded-xl hover:bg-[#d8dc96] transition-colors cursor-pointer">Reserve Spot Now</motion.button>}</form>}</motion.div>}</div>}</AnimatePresence>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
      `}</style>}</header>;
  });
```

### File 2 of 11: /components/templates/personal-yoga-trainer-portfolio-patrick/Section02_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://cdn.jiro.build/Patrick/All%20SVG/yoga%20svg.svg";
function Comp_O({
  children: e,
  className: i = ""
}) {
  return <span className={`relative inline-block overflow-hidden leading-tight ${i}`}>{<span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[120%]">{e}</span>}{<span aria-hidden="true" className="absolute inset-0 inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -translate-y-[120%] group-hover:translate-y-0">{e}</span>}</span>;
}
function Comp_C({
  children: e,
  className: i = ""
}) {
  return <div className={`relative overflow-hidden flex items-center justify-center shrink-0 ${i}`}>{<div className="flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[120%]">{e}</div>}{<div aria-hidden="true" className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-[120%] group-hover:translate-y-0">{e}</div>}</div>;
}
function Comp_D({
  title: e
}) {
  return <div className="flex flex-col items-center justify-center text-center group">{<div className="relative flex items-center justify-center w-16 h-12">{<svg viewBox="0 0 70 50" className="w-full h-full text-[#10120E] opacity-90 fill-none stroke-current stroke-[2]">{<path d="M20 40 C12 35, 8 25, 12 12 C14 18, 18 24, 24 28" strokeLinecap="round" />}{<path d="M11 20 C6 18, 5 12, 10 10 C12 14, 15 17, 18 19" />}{<path d="M12 30 C7 30, 6 24, 11 22 C13 25, 16 28, 20 29" />}{<path d="M17 38 C12 40, 10 35, 15 32 C17 34, 20 37, 23 37" />}{<path d="M50 40 C58 35, 62 25, 58 12 C56 18, 52 24, 46 28" strokeLinecap="round" />}{<path d="M59 20 C64 18, 65 12, 60 10 C58 14, 55 17, 52 19" />}{<path d="M58 30 C63 30, 64 24, 59 22 C57 25, 54 28, 50 29" />}{<path d="M53 38 C58 40, 60 35, 55 32 C53 34, 50 37, 47 37" />}</svg>}{<span className="absolute inset-0 flex items-center justify-center text-[7.5px] font-extrabold tracking-tighter leading-[1.05] text-[#10120E] uppercase px-2 font-['Inter_Tight']">{e}</span>}</div>}</div>;
}
function Comp_X() {
  return <div className="w-5 h-5 rounded-full border-[1.8px] border-[#10120E] flex items-center justify-center shrink-0 mt-0.5">{<svg className="w-3 h-3 text-[#10120E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{<polyline points="20 6 9 17 4 12" />}</svg>}</div>;
}
function Comp_M() {
  let e = (0, i.useRef)(null),
    {
      scrollYProgress: s
    } = (0, a.useScroll)({
      target: e,
      offset: ["start 85%", "center 48%"]
    }),
    n = "We combine expertise, mindful practices, and a student-first approach to ensure every journey leads to a healthier, happier you. Our teaching values consistency, compassion,".split(""),
    l = n.length;
  return <h2 ref={e} style={{
    fontWeight: 400,
    fontSize: "48px"
  }} className="font-['Almarai'] font-normal text-[48px] leading-[140%] tracking-[-0.02em] text-[#10120E]">{n.map((e, i) => {
      let a = Math.min(.94, i / l * .9),
        n = Math.min(1, a + .06);
      return <Comp_P char={e} progress={s} range={[a, n]} />;
    })}</h2>;
}
function Comp_P({
  char: e,
  progress: i,
  range: a
}) {
  let l = (0, n.useTransform)(i, a, [.1, 1]);
  return <span style={{
    opacity: l
  }} className="inline transition-colors">{e}</span>;
}
function Comp_H() {
  let e = (0, i.useRef)(null),
    s = (0, l.useInView)(e, {
      once: !0,
      margin: "-50px"
    }),
    [a, n] = (0, i.useState)(0);
  return (0, i.useEffect)(() => {
    if (s) {
      let e = 0,
        t = setInterval(() => {
          n(e += 1), e >= 10 && clearInterval(t);
        }, 160);
      return () => clearInterval(t);
    }
  }, [s]), <span ref={e} className="font-['Inter_Tight'] font-bold text-5xl sm:text-6xl lg:text-[68px] tracking-tight text-[#10120E]">{a}K+</span>;
}
export default function Section02_About() {
  return <section id="about" className="relative w-full bg-[#FDFDFE] text-[#10120E] overflow-hidden pt-[clamp(24px,4vh,56px)] pb-[clamp(12px,2vh,28px)] font-['Almarai']">{<div className="w-full px-5 sm:px-8 md:px-12 lg:px-[5.625vw] flex flex-col gap-8 sm:gap-12 lg:gap-[64px]">{<div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-[clamp(16px,2vw,36px)] items-center">{<div initial={{
          opacity: 0,
          scale: .9,
          y: 20
        }} whileInView={{
          opacity: 1,
          scale: 1,
          y: 0
        }} viewport={{
          once: !0,
          margin: "-80px"
        }} transition={{
          duration: .9,
          ease: [.16, 1, .3, 1]
        }} className="lg:col-span-4 xl:col-span-3 flex justify-center lg:justify-start">{<div className="relative w-[clamp(180px,15vw,260px)] h-[clamp(180px,15vw,260px)] flex items-center justify-center">{<div className="w-full h-full relative overflow-hidden" style={{
              maskImage: `url("${r}")`,
              WebkitMaskImage: `url("${r}")`,
              maskSize: "contain",
              WebkitMaskSize: "contain",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
              maskPosition: "center",
              WebkitMaskPosition: "center",
              backgroundColor: "#E1E9E7"
            }}>{<video src="https://cdn.jiro.build/Patrick/All%20Images/icon%20must%20video.mp4" autoPlay={!0} loop={!0} muted={!0} playsInline={!0} preload="auto" className="w-full h-full object-cover object-center filter contrast-105 brightness-95" />}</div>}{<div className="absolute inset-0 bg-[#E1E5A5]/20 rounded-full blur-2xl -z-10 pointer-events-none" />}</div>}</div>}{<div className="lg:col-span-8 xl:col-span-9 flex flex-col justify-center">{<Comp_M />}</div>}</div>}{<div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-[clamp(24px,1.8vw,36px)] items-stretch">{<div initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !0,
          margin: "-60px"
        }} transition={{
          duration: .7,
          ease: [.16, 1, .3, 1]
        }} className="bg-[#E1E5A5] rounded-[clamp(16px,1.2vw,22px)] p-[clamp(16px,1.4vw,26px)] flex flex-col justify-between shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">{<div className="flex flex-col gap-1">{<Comp_H />}{<p className="font-['Almarai'] font-normal text-[15px] sm:text-[16px] lg:text-[18px] leading-[145%] text-[#10120E]/90 mt-1">People have found more balance, better health, and a calmer mind through our yoga sessions.</p>}</div>}{<div className="w-full pt-[clamp(10px,1.2vh,18px)] mt-[clamp(8px,1vh,14px)] border-t border-[#10120E]/10 grid grid-cols-3 gap-[clamp(4px,0.4vw,8px)] items-center">{<Comp_D title="CERTIFIED TRAINER" />}{<Comp_D title="HOLISTIC APPROACH" />}{<Comp_D title="POSITIVE RESULTS" />}</div>}</div>}{<div initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !0,
          margin: "-60px"
        }} transition={{
          duration: .7,
          delay: .1,
          ease: [.16, 1, .3, 1]
        }} className="flex flex-col justify-between gap-[clamp(8px,1.1vh,16px)] py-0.5">{<p className="font-['Almarai'] font-normal text-[15px] sm:text-[16px] lg:text-[18px] leading-[150%] text-[#10120E]/85">We offer personalized yoga coaching tailored to your goals. Our experienced trainer is committed to helping you build a stronger body, a calmer mind, and a more balanced life — with genuine care, attention, and ongoing support at every step.</p>}{<div className="flex flex-col gap-[clamp(6px,0.8vh,10px)] my-0.5">{["Certified Yoga Trainer", "Personalized Guidance", "Ongoing Support & Progress Tracking"].map(e => <div className="flex items-center gap-[clamp(8px,0.6vw,12px)]">{<Comp_X />}{<span className="font-['Almarai'] font-normal text-[15px] sm:text-[16px] lg:text-[18px] text-[#10120E]">{e}</span>}</div>)}</div>}{<div className="pt-0.5">{<a href="#disciplines" whileHover={{
              boxShadow: "0 4px 14px rgba(13, 32, 26, 0.2)"
            }} whileTap={{
              scale: .98
            }} className="inline-flex items-center gap-[clamp(10px,0.8vw,16px)] bg-[#0D201A] text-[#ECF4F3] pl-[clamp(14px,1vw,20px)] pr-[clamp(4px,0.4vw,8px)] py-[clamp(4px,0.4vh,7px)] rounded-full font-['Almarai'] font-normal text-[15px] sm:text-[15px] lg:text-[18px] group transition-all duration-300 shadow-sm cursor-pointer">{<Comp_O>Discover More</Comp_O>}{<Comp_C className="w-[clamp(30px,2vw,36px)] h-[clamp(30px,2vw,36px)] rounded-full bg-[#E1E5A5] text-[#10120E]">{<svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">{<path d="M5 12h14" />}{<path d="m12 5 7 7-7 7" />}</svg>}</Comp_C>}</a>}</div>}</div>}{<div initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !0,
          margin: "-60px"
        }} transition={{
          duration: .7,
          delay: .2,
          ease: [.16, 1, .3, 1]
        }} className="md:col-span-2 lg:col-span-1 rounded-[clamp(16px,1.2vw,22px)] overflow-hidden shadow-sm relative group h-[240px] sm:h-[280px] lg:h-full max-h-[clamp(240px,36vh,360px)]">{<video src="https://cdn.jiro.build/Patrick/All%20Images/one%20person%20yoga.mp4" autoPlay={!0} loop={!0} muted={!0} playsInline={!0} preload="auto" className="w-full h-full object-cover object-center scale-[1.14] filter brightness-[0.97] contrast-[1.04] transition-transform duration-700 group-hover:scale-[1.2]" />}{<div className="absolute inset-0 bg-gradient-to-t from-[#10120E]/20 via-transparent to-transparent pointer-events-none" />}</div>}</div>}</div>}{<div id="about-bottom-marquee" className="w-full overflow-hidden mt-8 sm:mt-12 lg:mt-[84px] border-t border-[#10120E]/5 pt-[clamp(8px,1vh,16px)] cursor-pointer group">{<div className="flex whitespace-nowrap opacity-15 group-hover:opacity-35 transition-opacity duration-300">{<div className="animate-about-marquee flex items-center gap-8 font-['Inter_Tight'] font-normal text-[42px] sm:text-[64px] md:text-[84px] lg:text-[110px] text-[#10120E] tracking-tight">{<span style={{
            fontWeight: "normal"
          }}>MINDFUL YOGA LIVING</span>}{<span className="text-[#E1E5A5]">—</span>}{<span style={{
            fontWeight: "normal"
          }}>MINDFUL YOGA</span>}{<span className="text-[#E1E5A5]">—</span>}{<span style={{
            fontWeight: "normal"
          }}>MINDFUL YOGA LIVING</span>}{<span className="text-[#E1E5A5]">—</span>}{<span style={{
            fontWeight: "normal"
          }}>MINDFUL YOGA</span>}{<span className="text-[#E1E5A5]">—</span>}{<span style={{
            fontWeight: "normal"
          }}>MINDFUL YOGA LIVING</span>}{<span className="text-[#E1E5A5]">—</span>}{<span style={{
            fontWeight: "normal"
          }}>MINDFUL YOGA</span>}{<span className="text-[#E1E5A5]">—</span>}</div>}</div>}</div>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
        @keyframes about-marquee-left {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-about-marquee {
          display: flex;
          width: max-content;
          animation: about-marquee-left 42s linear infinite;
          will-change: transform;
        }
        .animate-about-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>}</section>;
}
```

### File 3 of 11: /components/templates/personal-yoga-trainer-portfolio-patrick/Section03_Content.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = {
    hidden: {
      transition: {
        staggerChildren: .04,
        staggerDirection: -1
      }
    },
    visible: (e = 0) => ({
      transition: {
        delayChildren: e,
        staggerChildren: .045
      }
    })
  },
  a = {
    hidden: {
      opacity: 0,
      x: -26,
      filter: "blur(10px)",
      transition: {
        duration: .5,
        ease: [.16, 1, .3, 1]
      }
    },
    visible: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: {
        duration: .65,
        ease: [.16, 1, .3, 1]
      }
    }
  };
function Comp_N({
  text: e,
  className: Comp_L = "",
  as: r = "span",
  delay: o = 0,
  style: c
}) {
  let d = e.split(" "),
    x = i.motion[r];
  return <Comp_X initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .25
  }} variants={s} custom={o} style={c} className={`inline-block ${Comp_L}`}>{d.map((e, s) => <span className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">{<span variants={a} className="inline-block will-change-[transform,opacity,filter]">{e}</span>}</span>)}</Comp_X>;
}
function Comp_L() {
  return <img src="https://cdn.jiro.build/Patrick/All%20SVG/title%20left%20icon.svg" alt="Title Left Icon" className="w-[22px] h-[18px] object-contain shrink-0" loading="eager" />;
}
let r = {
    id: "inner-balance",
    title: "Inner Balance",
    description: "Learn to quiet the mind and find calm in everyday life.",
    icon: function () {
      return <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] lg:w-20 lg:h-20 flex items-center justify-center">{<div className="absolute inset-1 rounded-full bg-[#C2D6D1] transition-transform duration-500 group-hover:scale-110" />}{<svg className="relative z-10 w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 text-[#0D201A]" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">{<ellipse cx="32" cy="18" rx="8" ry="5" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" />}{<ellipse cx="32" cy="27" rx="12" ry="6" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" />}{<ellipse cx="32" cy="38" rx="16" ry="7.5" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" />}{<ellipse cx="32" cy="50" rx="20" ry="8.5" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" />}{<path d="M26 17c2-1 6-1 8 0" stroke="#0D201A" strokeWidth="1.5" strokeLinecap="round" />}{<path d="M24 26c4-1.5 10-1.5 14 0" stroke="#0D201A" strokeWidth="1.5" strokeLinecap="round" />}{<path d="M22 37c5-2 13-2 18 0" stroke="#0D201A" strokeWidth="1.5" strokeLinecap="round" />}</svg>}</div>;
    },
    position: "left-top",
    delay: .45
  },
  o = {
    id: "traditional-yoga",
    title: "Traditional Yoga",
    description: "Explore time-tested practices for a stronger and calmer you.",
    icon: function () {
      return <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] lg:w-20 lg:h-20 flex items-center justify-center">{<div className="absolute inset-1 rounded-full bg-[#C2D6D1] transition-transform duration-500 group-hover:scale-110" />}{<svg className="relative z-10 w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 text-[#0D201A]" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">{<circle cx="32" cy="18" r="5" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" />}{<path d="M32 23v4" stroke="#0D201A" strokeWidth="2.2" strokeLinecap="round" />}{<path d="M26 27c2 0 10 0 12 0l-1 15h-10l-1-15z" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" strokeLinejoin="round" />}{<path d="M16 48c2-5 7-6 16-6s14 1 16 6c-2 4-7 5-16 5s-14-1-16-5z" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" strokeLinejoin="round" />}{<path d="M25 28l-8 9c-1 1 0 3 2 3h4" stroke="#0D201A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}{<path d="M39 28l8 9c1 1 0 3-2 3h-4" stroke="#0D201A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>}</div>;
    },
    position: "right-top",
    delay: .58
  },
  c = {
    id: "sound-therapy",
    title: "Sound Therapy",
    description: "Use sound and breath to release tension and restore focus.",
    icon: function () {
      return <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] lg:w-20 lg:h-20 flex items-center justify-center">{<div className="absolute inset-1 rounded-full bg-[#C2D6D1] transition-transform duration-500 group-hover:scale-110" />}{<svg className="relative z-10 w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 text-[#0D201A]" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M12 28c-2 3-2 8 0 11" stroke="#0D201A" strokeWidth="2" strokeLinecap="round" />}{<path d="M8 24c-4 5-4 13 0 18" stroke="#0D201A" strokeWidth="2" strokeLinecap="round" />}{<path d="M52 28c2 3 2 8 0 11" stroke="#0D201A" strokeWidth="2" strokeLinecap="round" />}{<path d="M56 24c4 5 4 13 0 18" stroke="#0D201A" strokeWidth="2" strokeLinecap="round" />}{<ellipse cx="32" cy="31" rx="18" ry="4.5" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" />}{<path d="M14 31c0 14 8 22 18 22s18-8 18-22" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" />}{<path d="M23 16l-3 14c-.3 1.5 1 2.8 2.5 2.5l2-.5c1.3-.3 2-1.6 1.8-2.8L28 17c-.3-1.4-1.8-2.2-3-1.8l-2 .8z" fill="#0D201A" />}{<circle cx="24.5" cy="18" r="1.2" fill="#E1E9E7" />}{<line x1="22" y1="24" x2="26" y2="23" stroke="#E1E9E7" strokeWidth="1.2" />}</svg>}</div>;
    },
    position: "left-mid",
    delay: .71
  },
  d = {
    id: "mental-benefits",
    title: "Mental Benefits",
    description: "Build mindfulness, reduce stress and create a happier mind.",
    icon: function () {
      return <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] lg:w-20 lg:h-20 flex items-center justify-center">{<div className="absolute inset-1 rounded-full bg-[#C2D6D1] transition-transform duration-500 group-hover:scale-110" />}{<svg className="relative z-10 w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 text-[#0D201A]" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M22 49c0-4 1-8 4-11 2-2 3-5 3-9 0-7 6-13 13-13 3 0 6 1 8 3 3 3 4 7 4 11 0 5-3 8-3 10 1 3 2 6 2 9" stroke="#0D201A" strokeWidth="2.2" strokeLinecap="round" />}{<path d="M28 29c-3 0-6 1-8 4-2 3-2 8 0 11 2 3 5 4 8 4" stroke="#0D201A" strokeWidth="2" strokeLinecap="round" />}{<g transform="translate(35, 20) scale(0.65)">{<path d="M0 -8 C-3 -3, -3 4, 0 8 C3 4, 3 -3, 0 -8 Z" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.5" />}{<path d="M-2 4 C-8 2, -10 -3, -6 -6 C-3 -4, -1 1, -2 4 Z" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.5" />}{<path d="M2 4 C8 2, 10 -3, 6 -6 C3 -4, 1 1, 2 4 Z" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.5" />}</g>}</svg>}</div>;
    },
    position: "right-mid",
    delay: .84
  },
  x = {
    id: "improves-postures",
    title: "Improves Postures",
    description: "Build strength and alignment for a healthier body.",
    icon: function () {
      return <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] lg:w-20 lg:h-20 flex items-center justify-center">{<div className="absolute inset-1 rounded-full bg-[#C2D6D1] transition-transform duration-500 group-hover:scale-110" />}{<svg className="relative z-10 w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 text-[#0D201A]" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M20 16c4 6 3 13 1 18-3 6-3 12 1 18" stroke="#0D201A" strokeWidth="2.2" strokeLinecap="round" />}{<path d="M44 16c-4 6-3 13-1 18 3 6 3 12-1 18" stroke="#0D201A" strokeWidth="2.2" strokeLinecap="round" />}{<path d="M32 14c1 7-1 14 1 21-1 7 1 13 0 17" stroke="#0D201A" strokeWidth="2.2" strokeLinecap="round" />}{<circle cx="32" cy="17" r="1.8" fill="#0D201A" />}{<circle cx="32.5" cy="23" r="1.8" fill="#0D201A" />}{<circle cx="31.5" cy="29" r="1.8" fill="#0D201A" />}{<circle cx="32.5" cy="35" r="1.8" fill="#0D201A" />}{<circle cx="31.8" cy="41" r="1.8" fill="#0D201A" />}{<circle cx="32" cy="47" r="1.8" fill="#0D201A" />}</svg>}</div>;
    },
    position: "left-bot",
    delay: .97
  },
  m = {
    id: "yoga-requirements",
    title: "Yoga Requirements",
    description: "Get the right tools and habits to start and stay consistent.",
    icon: function () {
      return <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] lg:w-20 lg:h-20 flex items-center justify-center">{<div className="absolute inset-1 rounded-full bg-[#C2D6D1] transition-transform duration-500 group-hover:scale-110" />}{<svg className="relative z-10 w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 text-[#0D201A]" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">{<ellipse cx="24" cy="26" rx="7.5" ry="10" transform="rotate(-25 24 26)" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" />}{<path d="M25 22c2 1 3 4 2 6-1 2-4 3-6 2s-3-4-2-6c1-2 3-3 5-2" stroke="#0D201A" strokeWidth="1.8" strokeLinecap="round" />}{<path d="M21 34l22 10c2 1 4 0 5-1l7-10c1-1 0-3-1-4L31 19" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" strokeLinejoin="round" />}{<path d="M21 34l-2 3c-1 1 0 3 2 4l22 10c2 1 4 0 5-1l3-4" stroke="#0D201A" strokeWidth="2.2" />}</svg>}</div>;
    },
    position: "right-bot",
    delay: 1.1
  };
function Comp_P({
  item: e
}) {
  let s = e.icon;
  return <div id={`benefit-${e.id}`} initial={{
    opacity: 0,
    y: 28,
    scale: .96
  }} whileInView={{
    opacity: 1,
    y: 0,
    scale: 1
  }} viewport={{
    once: !0,
    margin: "-40px"
  }} transition={{
    duration: .85,
    delay: e.delay,
    ease: [.16, 1, .3, 1]
  }} whileHover={{
    y: -4
  }} className="group flex flex-col items-center text-center p-2 sm:p-3 w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[360px] xl:max-w-[400px] mx-auto transition-transform duration-300 cursor-default">{<div className="mb-3 sm:mb-3.5">{<Comp_S />}</div>}{<h3 style={{
      fontFamily: "Almarai",
      fontWeight: "bold"
    }} className="font-['Almarai'] font-bold text-[20px] sm:text-[22px] lg:text-[23px] xl:text-[25px] leading-[120%] tracking-[-0.02em] text-[#0D201A]">{e.title}</h3>}{<p className="font-['Almarai'] font-normal text-[15px] sm:text-[16px] lg:text-[17px] xl:text-[18px] leading-[145%] text-[#0D201A]/75 mt-2 max-w-[320px]">{e.description}</p>}</div>;
}
export default function Section03_Content() {
  return <section id="benefits" className="relative w-full bg-[#10120E] text-[#0D201A] overflow-hidden pt-14 sm:pt-18 lg:pt-20 pb-12 sm:pb-16 lg:pb-20 font-['Almarai']">{<div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">{<video src="https://cdn.jiro.build/Patrick/All%20Images/two%20person%20yoga.mp4" autoPlay={!0} loop={!0} muted={!0} playsInline={!0} preload="auto" className="w-full h-full object-cover object-bottom" />}</div>}{<div className="relative z-10 w-full px-5 sm:px-8 md:px-12 lg:px-[5.625vw] flex flex-col items-center">{<div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-4 sm:mb-6 lg:mb-2">{<div initial={{
          opacity: 0,
          y: -25
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !0,
          margin: "-40px"
        }} transition={{
          duration: .8,
          ease: [.16, 1, .3, 1],
          delay: .1
        }} className="flex items-center gap-2.5 mb-4 sm:mb-5">{<Comp_L />}{<span className="font-['Almarai'] font-normal text-[14px] sm:text-[15px] lg:text-[16px] leading-[140%] tracking-[-0.02em] uppercase text-[#0D201A]/80">PRACTICE & PROGRESS</span>}</div>}{<h2 style={{
          fontFamily: "Almarai",
          fontWeight: "normal",
          fontSize: "64px",
          width: "min(760px, 100%)",
          minHeight: "148px"
        }} className="font-normal font-['Almarai'] text-[40px] sm:text-[54px] md:text-[64px] max-w-[760px] leading-[115%] tracking-[-0.03em] text-[#0D201A] flex flex-col items-center justify-center text-center">{<Comp_N text="Lessons Learned" delay={.15} className="block text-center" />}{<Comp_N text="On The Mat" delay={.25} className="block text-center" />}</h2>}</div>}{<div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-2 xl:gap-6 items-stretch justify-center mt-0 pt-0">{<div className="lg:col-span-4 flex flex-col justify-between items-center gap-10 sm:gap-12 lg:gap-0 lg:py-4 xl:py-6 h-full">{<div className="w-full flex justify-center items-center lg:pt-2">{<Comp_P item={r} />}</div>}{<div className="w-full flex justify-center items-center lg:py-4">{<Comp_P item={c} />}</div>}{<div className="w-full flex justify-center items-center lg:pb-6">{<Comp_P item={x} />}</div>}</div>}{<div className="lg:col-span-4 hidden lg:flex flex-col items-center justify-end self-end order-first lg:order-none relative h-full min-h-[440px] xl:min-h-[520px] pointer-events-none" aria-hidden="true" />}{<div className="lg:col-span-4 flex flex-col justify-between items-center gap-10 sm:gap-12 lg:gap-0 lg:py-4 xl:py-6 h-full">{<div className="w-full flex justify-center items-center lg:pt-2">{<Comp_P item={o} />}</div>}{<div className="w-full flex justify-center items-center lg:py-4">{<Comp_P item={d} />}</div>}{<div className="w-full flex justify-center items-center lg:pb-6">{<Comp_P item={m} />}</div>}</div>}</div>}</div>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
      `}</style>}</section>;
}
```

### File 4 of 11: /components/templates/personal-yoga-trainer-portfolio-patrick/Section04_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_L({
  children: e,
  className: i = ""
}) {
  return <span className={`relative inline-block overflow-hidden leading-tight ${i}`}>{<span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[120%]">{e}</span>}{<span aria-hidden="true" className="absolute inset-0 inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -translate-y-[120%] group-hover:translate-y-0">{e}</span>}</span>;
}
function Comp_R({
  children: e,
  className: i = ""
}) {
  return <div className={`relative overflow-hidden flex items-center justify-center shrink-0 ${i}`}>{<div className="flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[120%]">{e}</div>}{<div aria-hidden="true" className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-[120%] group-hover:translate-y-0">{e}</div>}</div>;
}
let o = {
    hidden: {
      transition: {
        staggerChildren: .04,
        staggerDirection: -1
      }
    },
    visible: (e = 0) => ({
      transition: {
        delayChildren: e,
        staggerChildren: .045
      }
    })
  },
  c = {
    hidden: {
      opacity: 0,
      Comp_X: -26,
      filter: "blur(10px)",
      transition: {
        duration: .5,
        ease: [.16, 1, .3, 1]
      }
    },
    visible: {
      opacity: 1,
      Comp_X: 0,
      filter: "blur(0px)",
      transition: {
        duration: .65,
        ease: [.16, 1, .3, 1]
      }
    }
  };
function Comp_D({
  text: e,
  className: i = "",
  as: a = "span",
  delay: n = 0,
  style: Comp_L
}) {
  let Comp_R = e.split(" "),
    Comp_X = s.motion[a];
  return <Comp_X initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .25
  }} variants={o} custom={n} style={Comp_L} className={`inline-block ${i}`}>{Comp_R.map((e, i) => <span className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">{<span variants={c} className="inline-block will-change-[transform,opacity,filter]">{e}</span>}</span>)}</Comp_X>;
}
function Comp_X() {
  return <img src="https://cdn.jiro.build/Patrick/All%20SVG/title%20left%20icon.svg" alt="Title Left Icon" className="w-[22px] h-[18px] object-contain shrink-0" loading="eager" />;
}
function Comp_M({
  size: e = 18
}) {
  return <svg width={e} height={e} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M7 17L17 7M17 7H9M17 7V15" stroke="#10120E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_P() {
  return <svg className="w-[18px] h-[18px] text-[#10120E]/80" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">{<circle cx="9" cy="9" Comp_R="7.5" stroke="currentColor" strokeWidth="1.25" />}{<path d="M9 4.5V9L12 10.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />}</svg>;
}
function Comp_H() {
  return <svg className="w-[18px] h-[18px] text-[#10120E]/80" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">{<rect Comp_X="2.5" y="3.5" width="13" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.25" />}{<line x1="2.5" y1="7" x2="15.5" y2="7" stroke="currentColor" strokeWidth="1.25" />}{<line x1="6" y1="2" x2="6" y2="4.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />}{<line x1="12" y1="2" x2="12" y2="4.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />}</svg>;
}
function Comp_U() {
  return <svg className="w-[18px] h-[18px] text-[#10120E]/80" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">{<circle cx="9" cy="9" Comp_R="7" stroke="currentColor" strokeWidth="1.25" />}{<path d="M6 9.5L8 11.5L12 6.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_F() {
  return <svg className="w-[18px] h-[18px] text-[#D9665A] fill-[#D9665A]" viewBox="0 0 24 24">{<path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />}</svg>;
}
let g = [{
  id: "program-card-morning-flow",
  title: "Morning Flow",
  subtitle: "A warm, breath-led vinyasa to wake the body without shocking it. The class everyone starts with.",
  duration: "60 min",
  days: "120 days",
  level: "All Levels",
  features: ["Flexible scheduling", "Individual booking", "Beginner friendly"],
  image: "/images/male_yogi_morning.jpg",
  rating: "4.9",
  members: "890+ Members",
  avatarCount: "9k+",
  rotation: 2,
  bg: "#E1E9E7",
  avatars: ["https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2002.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2003.png"]
}, {
  id: "program-card-vinyasa-core",
  title: "Vinyasa Core & Strength",
  subtitle: "Dynamic sequences combining power breath and stabilizing core asanas to build enduring stamina.",
  duration: "75 min",
  days: "90 days",
  level: "Intermediate",
  features: ["Dynamic breathwork", "Core alignment", "Strength progression"],
  image: "/images/male_yogi_vinyasa.jpg",
  rating: "4.95",
  members: "1.2k+ Members",
  avatarCount: "12k+",
  rotation: -3,
  bg: "#E6ECE8",
  avatars: ["https://cdn.jiro.build/Jahid/Extra/Img/avater%2004.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2005.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2006.png"]
}, {
  id: "program-card-yin-sound",
  title: "Deep Yin & Sound Bath",
  subtitle: "Slow, grounding floor postures held with therapeutic singing bowls to release deep fascia tension.",
  duration: "90 min",
  days: "60 days",
  level: "All Levels",
  features: ["Acoustic sound immersion", "Fascia release", "Calming tea ritual"],
  image: "/images/male_yogi_yin.jpg",
  rating: "5.0",
  members: "650+ Members",
  avatarCount: "8k+",
  rotation: 3.5,
  bg: "#DFEAE6",
  avatars: ["https://cdn.jiro.build/Jahid/Extra/Img/avater%2007.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2008.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2009.png"]
}, {
  id: "program-card-pranayama",
  title: "Pranayama & Breathwork",
  subtitle: "Ancient breath control systems that regulate the nervous system, oxygenate tissue, and quiet mental turbulence.",
  duration: "45 min",
  days: "30 days",
  level: "Beginner Friendly",
  features: ["Diaphragm mastery", "Vagus nerve activation", "Guided audio logs"],
  image: "/images/male_yogi_pranayama.jpg",
  rating: "4.9",
  members: "940+ Members",
  avatarCount: "15k+",
  rotation: -2.5,
  bg: "#E7EEEB",
  avatars: ["https://cdn.jiro.build/Jahid/Extra/Img/avater%2010.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2011.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2012.png"]
}, {
  id: "program-card-restorative-nidra",
  title: "Restorative Meditation & Nidra",
  subtitle: "Effortless body relaxation and yogic sleep inducing delta brain waves for complete neural reset.",
  duration: "60 min",
  days: "180 days",
  level: "All Levels",
  features: ["Prop-supported poses", "Guided visual journey", "Neural reset routines"],
  image: "/images/male_yogi_restorative.jpg",
  rating: "4.98",
  members: "2.1k+ Members",
  avatarCount: "18k+",
  rotation: 2,
  bg: "#E2ECE9",
  avatars: ["https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2002.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2003.png"]
}];
function Comp_V({
  card: e,
  index: i,
  progress: a
}) {
  let o = `0 ${10 + 8 * i}px ${30 + 12 * i}px rgba(16, 18, 14, ${.08 + .035 * i})`,
    c = .04 + (i - 1) * .24,
    Comp_X = (0, n.useTransform)(a, [c, c + .22], ["135%", "0%"]);
  return <div id={e.id} style={{
    y: 0 === i ? "0%" : Comp_X,
    rotate: `${e.rotation}deg`,
    boxShadow: o,
    zIndex: 10 + 10 * i,
    backgroundColor: e.bg
  }} className="absolute inset-0 w-full max-w-[1228px] mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[40px] p-4 sm:p-5 lg:p-[20px] grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-[60px] xl:gap-[96px] items-center origin-center transition-shadow duration-300 pointer-events-auto">{<div className="lg:col-span-6 flex flex-col justify-between items-start gap-6 sm:gap-8 lg:gap-[40px] xl:gap-[48px] p-3 sm:p-5 lg:py-[24px] xl:py-[32px] lg:pl-[36px] xl:pl-[40px] lg:pr-0">{<div className="flex flex-col items-start gap-4 sm:gap-5 w-full">{<div className="flex flex-col items-start gap-1 sm:gap-1.5 w-full">{<h3 className="font-['Almarai'] font-normal text-[28px] sm:text-[36px] lg:text-[42px] xl:text-[46px] leading-[120%] tracking-[-0.03em] text-[#10120E]">{<Comp_D text={e.title} delay={.1} />}</h3>}{<p className="font-['Almarai'] font-normal text-[15px] sm:text-[16px] lg:text-[17px] xl:text-[18px] leading-[140%] tracking-[-0.03em] text-[#10120E]/80 max-w-[420px]">{e.subtitle}</p>}</div>}{<div className="flex flex-wrap items-center gap-2 sm:gap-3">{<div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[10px] bg-[#10120E]/[0.06] text-[#10120E]/80 font-['Almarai'] font-normal text-[14px] sm:text-[16px] lg:text-[17px] leading-[140%] tracking-[-0.03em]">{<Comp_P />}{<span>{e.duration}</span>}</div>}{<div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[10px] bg-[#10120E]/[0.06] text-[#10120E]/80 font-['Almarai'] font-normal text-[14px] sm:text-[16px] lg:text-[17px] leading-[140%] tracking-[-0.03em]">{<Comp_H />}{<span>{e.days}</span>}</div>}{<div className="inline-flex items-center px-2.5 py-1 rounded-[10px] bg-[#10120E]/[0.06] text-[#10120E]/80 font-['Almarai'] font-normal text-[14px] sm:text-[16px] lg:text-[17px] leading-[140%] tracking-[-0.03em]">{<span>{e.level}</span>}</div>}</div>}{<div className="flex flex-col items-start gap-2.5 sm:gap-3 w-full pt-1">{e.features.map((e, i) => <div className="flex items-center gap-2.5">{<Comp_U />}{<span className="font-['Almarai'] font-normal text-[15px] sm:text-[16px] lg:text-[17px] leading-[140%] tracking-[-0.03em] text-[#10120E]/80">{e}</span>}</div>)}</div>}</div>}{<a href={`#${e.id}-detail`} whileHover={{
        boxShadow: "0 4px 14px rgba(16, 18, 14, 0.22)"
      }} whileTap={{
        scale: .98
      }} className="inline-flex items-center justify-center gap-3 bg-[#10120E] text-white pl-4 pr-1 py-1 rounded-full font-['Almarai'] font-normal text-[15px] sm:text-[17px] leading-[140%] tracking-[-0.03em] shadow-sm transition-all duration-300 group cursor-pointer">{<Comp_L>View Detail</Comp_L>}{<Comp_R className="w-[30px] h-[30px] rounded-full bg-[#E1E5A5] text-[#10120E]">{<Comp_M size={16} />}</Comp_R>}</a>}</div>}{<div className="lg:col-span-6 relative w-full h-[260px] sm:h-[340px] md:h-[380px] lg:h-[420px] xl:h-[457px] rounded-[22px] sm:rounded-[30px] overflow-hidden group">{<img src={e.image} alt={e.title} referrerPolicy="no-referrer" className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/25 pointer-events-none" />}{<div className="absolute top-4 left-4 sm:top-5 sm:left-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-[10px] bg-[#10120E]/45 backdrop-blur-md border border-white/20 text-white shadow-xs">{<Comp_F />}{<span className="font-['Almarai'] font-bold text-[14px] sm:text-[16px] lg:text-[17px] leading-[140%] tracking-[-0.03em] text-white">{e.rating} {<span className="font-normal text-white/90">({e.members})</span>}</span>}</div>}{<div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-6 flex items-center">{e.avatars.map((e, i) => <div style={{
          zIndex: 10 + i
        }} className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border-2 border-white overflow-hidden -mr-2.5 shadow-sm">{<img src={e} alt="Member" className="w-full h-full object-cover" />}</div>)}{<div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-[#E1E5A5] border-2 border-white flex items-center justify-center z-40 shadow-sm">{<span className="font-['Almarai'] font-extrabold text-[12px] sm:text-[14px] leading-[140%] tracking-[-0.03em] text-[#10120E]">{e.avatarCount}</span>}</div>}</div>}</div>}</div>;
}
export default function Section04_Works() {
  let e = (0, i.useRef)(null),
    {
      scrollYProgress: n
    } = (0, a.useScroll)({
      target: e,
      offset: ["start start", "end end"]
    });
  return <div id="programs" ref={e} className="relative w-full bg-[#FDFDFE] h-[350vh]">{<section style={{
      height: "100vh",
      minHeight: "100vh"
    }} className="sticky top-0 w-full bg-[#FDFDFE] text-[#10120E] font-['Almarai'] h-[100vh] min-h-[100vh] max-h-[100vh] flex flex-col justify-between py-6 sm:py-8 lg:py-10 px-5 sm:px-8 md:px-12 lg:px-[5.625vw] overflow-hidden">{<div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-4 sm:gap-6 shrink-0 z-20">{<div initial={{
          opacity: 0,
          Comp_X: -80
        }} whileInView={{
          opacity: 1,
          Comp_X: 0
        }} viewport={{
          once: !1,
          amount: .2
        }} transition={{
          duration: .7,
          ease: [.16, 1, .3, 1]
        }} className="flex flex-col items-start gap-2.5 sm:gap-3 max-w-[698px] lg:max-w-[760px]">{<div className="flex items-center gap-2.5">{<Comp_X />}{<span className="font-['Almarai'] font-normal text-[14px] sm:text-[15px] lg:text-[16px] leading-[140%] tracking-[-0.02em] uppercase text-[#10120E]/80">JOIN OUR PROGRAMS</span>}</div>}{<h2 className="font-['Almarai'] font-normal text-[28px] sm:text-[38px] md:text-[46px] lg:text-[58px] xl:text-[64px] leading-[115%] tracking-[-0.03em] text-[#10120E]">{<Comp_D text="Find the right yoga and wellness program" delay={.15} />}</h2>}</div>}{<a href="#classes" initial={{
          opacity: 0,
          Comp_X: 80
        }} whileInView={{
          opacity: 1,
          Comp_X: 0
        }} viewport={{
          once: !1,
          amount: .2
        }} transition={{
          duration: .7,
          ease: [.16, 1, .3, 1]
        }} whileHover={{
          boxShadow: "0 4px 14px rgba(16, 18, 14, 0.25)"
        }} whileTap={{
          scale: .98
        }} className="inline-flex items-center justify-center gap-[14px] bg-[#10120E] text-white pl-5 pr-1.5 py-1.5 rounded-full font-['Almarai'] font-normal text-[16px] lg:text-[19px] leading-[140%] tracking-[-0.03em] shadow-sm transition-all duration-300 group cursor-pointer shrink-0 mb-1">{<Comp_L>View All Classes</Comp_L>}{<Comp_R className="w-[36px] h-[36px] rounded-full bg-[#E1E5A5] text-[#10120E]">{<Comp_M size={18} />}</Comp_R>}</a>}</div>}{<div className="relative w-full max-w-[1228px] h-[480px] sm:h-[490px] lg:h-[500px] xl:h-[510px] mx-auto my-auto flex items-center justify-center z-10">{g.map((e, i) => <Comp_V card={e} index={i} progress={n} />)}</div>}</section>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
      `}</style>}</div>;
}
```

### File 5 of 11: /components/templates/personal-yoga-trainer-portfolio-patrick/Section05_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useContext } from "react";
let n = {
    hidden: {
      transition: {
        staggerChildren: .04,
        staggerDirection: -1
      }
    },
    visible: (e = 0) => ({
      transition: {
        delayChildren: e,
        staggerChildren: .045
      }
    })
  },
  l = {
    hidden: {
      opacity: 0,
      x: -26,
      filter: "blur(10px)",
      transition: {
        duration: .5,
        ease: [.16, 1, .3, 1]
      }
    },
    visible: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: {
        duration: .65,
        ease: [.16, 1, .3, 1]
      }
    }
  };
function Comp_R({
  text: e,
  className: i = "",
  as: a = "span",
  delay: o = 0,
  style: c
}) {
  let Comp_D = e.split(" "),
    x = s.motion[a];
  return <Comp_X initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .25
  }} variants={n} custom={o} style={c} className={`inline-block ${i}`}>{Comp_D.map((e, i) => <span className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">{<span variants={l} className="inline-block will-change-[transform,opacity,filter]">{e}</span>}</span>)}</Comp_X>;
}
let o = {
    hidden: {
      transition: {
        staggerChildren: .005,
        staggerDirection: -1
      }
    },
    visible: {
      transition: {
        staggerChildren: .013,
        delayChildren: .15
      }
    }
  },
  c = {
    hidden: {
      opacity: 0,
      y: 1.5,
      transition: {
        duration: .08,
        ease: "easeOut"
      }
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: .12,
        ease: "easeOut"
      }
    }
  };
function Comp_D({
  text: e,
  className: i = "",
  inView: a = !0
}) {
  let n = e.split(" ");
  return <span initial="hidden" animate={a ? "visible" : "hidden"} variants={o} className={`inline ${i}`}>{n.map((e, i) => <span className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0">{Array.from(e).map((e, i) => <span variants={c} className="inline-block">{e}</span>)}</span>)}</span>;
}
let x = (0, i.createContext)(!1);
function Comp_M() {
  return <img src="https://cdn.jiro.build/Patrick/All%20SVG/title%20left%20icon.svg" alt="Title Left Icon" className="w-[22px] h-[18px] object-contain shrink-0" loading="eager" />;
}
function Comp_P({
  size: e = 16
}) {
  return <svg width={e} height={e} viewBox="0 0 24 24" fill="#F59E0B" stroke="#F59E0B" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />}</svg>;
}
function Comp_H() {
  return <svg className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#10120E]/40 inline-block mr-1.5 -mt-1 shrink-0" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">{<path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.324 1.487-4.474 3.738-4.664 5.385A4.474 4.474 0 0 1 8 11.23c2.485 0 4.5 2.015 4.5 4.5 0 2.485-2.015 4.5-4.5 4.5-1.464 0-2.656-.639-3.417-2.909zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.324 1.487-4.474 3.738-4.664 5.385A4.474 4.474 0 0 1 18 11.23c2.485 0 4.5 2.015 4.5 4.5 0 2.485-2.015 4.5-4.5 4.5-1.464 0-2.656-.639-3.417-2.909z" />}</svg>;
}
function Comp_U() {
  return <svg className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#10120E]/40 inline-block ml-1.5 -mt-1 shrink-0" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">{<path d="M19.417 6.679C20.447 7.773 21 9 21 10.989c0 3.5-2.457 6.637-6.03 8.188l-.893-1.378c3.324-1.487 4.474-3.738 4.664-5.385A4.474 4.474 0 0 1 16 12.77c-2.485 0-4.5-2.015-4.5-4.5 0-2.485 2.015-4.5 4.5-4.5 1.464 0 2.656.639 3.417 2.909zm-10 0C10.447 7.773 11 9 11 10.989c0 3.5-2.457 6.637-6.03 8.188l-.893-1.378c3.324-1.487 4.474-3.738 4.664-5.385A4.474 4.474 0 0 1 6 12.77c-2.485 0-4.5-2.015-4.5-4.5 0-2.485 2.015-4.5 4.5-4.5 1.464 0 2.656.639 3.417 2.909z" />}</svg>;
}
let f = [{
    id: "test-1",
    name: "Daniel",
    location: "Austin, TX",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png",
    quote: "Starting my mornings with the 45-minute flow completely resolved my chronic lower back stiffness. The guidance is exceptionally thoughtful and attentive.",
    rating: 5
  }, {
    id: "test-2",
    name: "Samuel",
    location: "Seattle, WA",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2003.png",
    quote: "Professional, authentic, and truly grounded. Each sequence explains alignment clearly so you feel both challenged and safe throughout the entire session.",
    rating: 5
  }, {
    id: "test-3",
    name: "Michael",
    location: "Chicago, IL",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png",
    quote: "Amazing practice! The breathwork and restorative nidra helped me sleep soundly after months of high-pressure work stress. Highly recommend to everyone!",
    rating: 5
  }, {
    id: "test-4",
    name: "Ethan",
    location: "Denver, CO",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2005.png",
    quote: "Warm communication and an uplifting atmosphere. You can feel that Patrick genuinely cares about each member’s personal wellness and longevity.",
    rating: 5
  }, {
    id: "test-5",
    name: "Jason",
    location: "Miami, FL",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2007.png",
    quote: "The core strength and alignment classes transformed my flexibility and posture within 3 weeks. Top-notch studio atmosphere with zero fluff.",
    rating: 5
  }, {
    id: "test-6",
    name: "Lucas",
    location: "San Diego, CA",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2009.png",
    quote: "Fast response, crystal clear instruction, and a deeply peaceful community. Every session leaves me centered, energized, and ready for the day.",
    rating: 5
  }],
  g = [{
    id: "test-7",
    name: "Kevin",
    location: "Phoenix, AZ",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2007.png",
    quote: "The mindfulness sound bath experience was transcendent. The acoustic resonance combined with gentle somatic stretching worked wonders for my joints.",
    rating: 5
  }, {
    id: "test-8",
    name: "Oliver",
    location: "Boston, MA",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2003.png",
    quote: "Reliable, skilled, and super respectful instruction. I walk out of every vinyasa session feeling lighter, grounded, and physically renewed.",
    rating: 5
  }, {
    id: "test-9",
    name: "Ryan",
    location: "Dallas, TX",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2009.png",
    quote: "I’ve practiced at multiple studios over the years and this community exceeded all my expectations. Genuine depth, patience, and real results.",
    rating: 5
  }, {
    id: "test-10",
    name: "Sean",
    location: "Charlotte, NC",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png",
    quote: "Finally found a yoga studio that balances authentic spiritual discipline with modern physiological anatomy. I will be practicing here for life.",
    rating: 5
  }, {
    id: "test-11",
    name: "Chris",
    location: "Portland, OR",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2011.png",
    quote: "Outstanding energy and welcoming vibe. Practicing pranayama breathwork fixed my shallow breathing habits in no time. Truly life-changing!",
    rating: 5
  }, {
    id: "test-12",
    name: "Noah",
    location: "Nashville, TN",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2005.png",
    quote: "Very professional and deeply knowledgeable. Gave me custom posture modifications that protected my knee while building incredible stability.",
    rating: 5
  }];
function Comp_V({
  testimonial: e
}) {
  let s = (0, i.useContext)(x);
  return <div id={e.id} className="w-[340px] sm:w-[380px] md:w-[420px] shrink-0 bg-[#E1E9E7] hover:bg-[#FDFDFE] rounded-[22px] sm:rounded-[26px] p-6 sm:p-7 flex flex-col justify-between border border-[#10120E]/[0.07] hover:border-[#10120E]/[0.12] shadow-none hover:shadow-[0_12px_32px_rgba(16,18,14,0.06)] transition-colors duration-300 cursor-pointer">{<div className="flex flex-col gap-3.5 sm:gap-4">{<div className="flex items-center gap-1">{Array.from({
          length: e.rating
        }).map((e, i) => <Comp_P size={17} />)}</div>}{<p className="font-['Almarai'] font-normal text-[15px] sm:text-[16px] lg:text-[18px] leading-[155%] text-[#10120E]/90 tracking-[-0.015em]">{<Comp_H />}{<Comp_D text={e.quote} inView={s} />}{<Comp_U />}</p>}</div>}{<div className="flex items-center gap-3.5 pt-5 sm:pt-6 mt-4 border-t border-[#10120E]/[0.07]">{<img src={e.avatar} alt={e.name} referrerPolicy="no-referrer" className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover shrink-0 ring-2 ring-[#E1E9E7] bg-[#DFEAE6]" loading="lazy" />}{<div className="flex flex-col">{<span className="font-['Almarai'] font-bold text-[16px] sm:text-[17px] leading-[120%] text-[#10120E]">{e.name}</span>}{<span className="font-['Almarai'] font-normal text-[13px] sm:text-[14px] leading-[130%] text-[#10120E]/60 mt-0.5">{e.location}</span>}</div>}</div>}</div>;
}
export default function Section05_Testimonials() {
  let e = (0, i.useRef)(null),
    n = (0, a.useInView)(e, {
      once: !1,
      amount: .15
    });
  return <Provider value={n}>{<section ref={e} id="testimonials" className="relative w-full bg-[#E1E9E7] text-[#10120E] font-['Almarai'] pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24 overflow-hidden flex flex-col justify-center">{<div className="w-full max-w-[1228px] mx-auto px-5 sm:px-8 md:px-12 flex flex-col items-center text-center mb-8 sm:mb-10">{<div initial={{
          opacity: 0,
          y: 16
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !0
        }} transition={{
          duration: .5
        }} className="flex items-center gap-2.5 mb-3 sm:mb-4">{<Comp_M />}{<span className="font-['Almarai'] font-normal text-[14px] sm:text-[15px] lg:text-[16px] leading-[140%] tracking-[-0.02em] uppercase text-[#10120E]/80">SUCCESS STORIES</span>}</div>}{<h2 className="font-['Almarai'] font-normal text-[32px] sm:text-[46px] md:text-[54px] lg:text-[62px] leading-[115%] tracking-[-0.03em] text-[#10120E] max-w-[700px] mx-auto">{<Comp_R text="See how yoga changed their daily lives" delay={.15} />}</h2>}{<div initial={{
          opacity: 0,
          y: 16
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !0
        }} transition={{
          duration: .5,
          delay: .2
        }} className="flex items-center justify-center flex-wrap gap-2.5 sm:gap-3.5 mt-4 sm:mt-5 text-[#10120E]">{<div className="flex items-center gap-1">{Array.from({
              length: 5
            }).map((e, i) => <Comp_P size={18} />)}</div>}{<span className="font-['Almarai'] font-bold text-[16px] sm:text-[17px] text-[#10120E]">4.9/5</span>}{<span className="h-4 w-px bg-[#10120E]/25 mx-1" aria-hidden="true" />}{<span className="font-['Almarai'] font-normal text-[15px] sm:text-[16px] text-[#10120E]/80">500+ Happy Members</span>}</div>}</div>}{<div className="relative w-full flex flex-col gap-4 sm:gap-5">{<div className="w-full overflow-hidden flex py-1">{<div className="animate-marquee-left flex items-center gap-4 sm:gap-5 shrink-0">{f.map(e => <Comp_V testimonial={e} />)}{f.map(e => <Comp_V testimonial={e} />)}</div>}</div>}{<div className="w-full overflow-hidden flex py-1">{<div className="animate-marquee-right flex items-center gap-4 sm:gap-5 shrink-0">{g.map(e => <Comp_V testimonial={e} />)}{g.map(e => <Comp_V testimonial={e} />)}</div>}</div>}{<div className="absolute top-0 left-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-[#E1E9E7] to-transparent pointer-events-none z-10" />}{<div className="absolute top-0 right-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-[#E1E9E7] to-transparent pointer-events-none z-10" />}</div>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
        @keyframes marquee-left {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee-left {
          display: flex;
          width: max-content;
          animation: marquee-left 100s linear infinite;
          will-change: transform;
        }
        .animate-marquee-right {
          display: flex;
          width: max-content;
          animation: marquee-right 105s linear infinite;
          will-change: transform;
        }
        .animate-marquee-left:hover,
        .animate-marquee-right:hover {
          animation-play-state: paused;
        }
      `}</style>}</section>}</Provider>;
}
```

### File 6 of 11: /components/templates/personal-yoga-trainer-portfolio-patrick/Section06_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_N({
  children: e,
  className: i = ""
}) {
  return <span className={`relative inline-block overflow-hidden leading-tight ${i}`}>{<span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[120%]">{e}</span>}{<span aria-hidden="true" className="absolute inset-0 inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -translate-y-[120%] group-hover:translate-y-0">{e}</span>}</span>;
}
function Comp_L({
  children: e,
  className: i = ""
}) {
  return <div className={`relative overflow-hidden flex items-center justify-center shrink-0 ${i}`}>{<div className="flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[120%]">{e}</div>}{<div aria-hidden="true" className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-[120%] group-hover:translate-y-0">{e}</div>}</div>;
}
let r = {
    hidden: {
      transition: {
        staggerChildren: .04,
        staggerDirection: -1
      }
    },
    visible: (e = 0) => ({
      transition: {
        delayChildren: e,
        staggerChildren: .045
      }
    })
  },
  o = {
    hidden: {
      opacity: 0,
      Comp_X: -26,
      filter: "blur(10px)",
      transition: {
        duration: .5,
        ease: [.16, 1, .3, 1]
      }
    },
    visible: {
      opacity: 1,
      Comp_X: 0,
      filter: "blur(0px)",
      transition: {
        duration: .65,
        ease: [.16, 1, .3, 1]
      }
    }
  };
function Comp_C({
  text: e,
  className: i = "",
  as: a = "span",
  delay: Comp_N = 0,
  style: Comp_L
}) {
  let Comp_D = e.split(" "),
    Comp_X = s.motion[a];
  return <Comp_X initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .25
  }} variants={r} custom={Comp_N} style={Comp_L} className={`inline-block ${i}`}>{Comp_D.map((e, i) => <span className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">{<span variants={o} className="inline-block will-change-[transform,opacity,filter]">{e}</span>}</span>)}</Comp_X>;
}
function Comp_D() {
  return <img src="https://cdn.jiro.build/Patrick/All%20SVG/title%20left%20icon.svg" alt="Title Left Icon" className="w-[22px] h-[18px] object-contain shrink-0" loading="eager" />;
}
function Comp_X({
  size: e = 18
}) {
  return <svg width={e} height={e} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M7 17L17 7M17 7H9M17 7V15" stroke="#10120E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
let m = [{
  id: "starter",
  badge: "STARTER",
  title: "Single Classes",
  items: [{
    label: "Drop-in Class (Any Style)",
    price: "$20"
  }, {
    label: "Private 1-on-1 Session",
    price: "$60"
  }, {
    label: "5 Class Pack",
    price: "$90"
  }, {
    label: "10 Class Pack",
    price: "$160"
  }],
  buttonText: "View All Classes"
}, {
  id: "monthly",
  badge: "MOST POPULAR",
  title: "Monthly Memberships",
  isPopular: !0,
  items: [{
    label: "Basic – 4 Classes / Month",
    price: "$59"
  }, {
    label: "Essential – 8 Classes / Month",
    price: "$99"
  }, {
    label: "Transformation – 12 Classes / Month",
    price: "$139"
  }, {
    label: "Unlimited Classes / Month",
    price: "$179"
  }],
  buttonText: "View All Classes"
}, {
  id: "annual",
  badge: "BEST VALUE",
  title: "Annual Membership",
  items: [{
    label: "Unlimited Classes (1 Year)",
    price: "$1,499"
  }, {
    label: "4 Friend Passes (Per Year)",
    price: "Included"
  }, {
    label: "Special Workshops Access",
    price: "Included"
  }, {
    label: "Personal Progress Guidance",
    price: "Included"
  }],
  buttonText: "View All Classes"
}];
export default function Section06_Works() {
  let [e, r] = (0, i.useState)("monthly"),
    o = (0, i.useRef)(null),
    p = (0, a.useInView)(o, {
      once: !1,
      amount: .15
    }),
    h = {
      hidden: e => ({
        opacity: 0,
        y: 65,
        transition: {
          duration: .55,
          ease: [.16, 1, .3, 1],
          delay: (2 - e) * .14
        }
      }),
      visible: e => ({
        opacity: 1,
        y: 0,
        transition: {
          duration: .7,
          ease: [.16, 1, .3, 1],
          delay: .16 * e + .1
        }
      })
    },
    u = {
      hidden: {
        opacity: 0,
        y: 12
      },
      visible: e => ({
        opacity: 1,
        y: 0,
        transition: {
          duration: .5,
          delay: .06 * e,
          ease: [.16, 1, .3, 1]
        }
      })
    };
  return <section ref={o} id="pricing" className="relative w-full bg-[#FDFDFE] text-[#10120E] font-['Almarai'] py-20 sm:py-24 lg:py-24 px-5 sm:px-8 md:px-12 lg:px-[5.625vw] overflow-hidden">{<div className="w-full flex flex-col gap-12 sm:gap-16 lg:gap-20">{<div className="w-full flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 sm:gap-8">{<div className="flex flex-col items-start gap-3 sm:gap-4 max-w-[720px]">{<div initial={{
            opacity: 0,
            y: 16
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: !0
          }} transition={{
            duration: .5
          }} className="flex items-center gap-2.5">{<Comp_D />}{<span className="font-['Almarai'] font-normal text-[14px] sm:text-[15px] lg:text-[16px] leading-[140%] tracking-[-0.02em] uppercase text-[#10120E]/80">OUR PRICING</span>}</div>}{<h2 className="font-['Almarai'] font-normal text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] xl:text-[70px] leading-[110%] tracking-[-0.03em] text-[#10120E]">{<Comp_C text="Classes & Monthly" delay={.15} className="block" />}{<Comp_C text="Memberships" delay={.25} className="block" />}</h2>}</div>}{<div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !0
        }} transition={{
          duration: .6,
          delay: .2
        }} className="w-full lg:max-w-[450px] lg:pb-2 text-[#10120E]/75">{<p className="font-['Almarai'] font-normal text-[16px] sm:text-[18px] lg:text-[20px] leading-[150%] tracking-[-0.01em]">Flexible options for every stage of your yoga journey. Choose a plan that fits your goals and lifestyle.</p>}</div>}</div>}{<div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" onMouseLeave={() => r("monthly")}>{m.map((i, a) => {
          let o = e === i.id;
          return <div id={`pricing-card-${i.id}`} custom={a} variants={h} initial="hidden" animate={p ? "visible" : "hidden"} onMouseEnter={() => r(i.id)} className={`w-full rounded-[26px] p-7 sm:p-9 flex flex-col justify-between transition-colors duration-300 cursor-pointer border ${o ? "bg-[#E1E9E7] border-[#10120E]/[0.16] shadow-[0_16px_36px_rgba(16,18,14,0.06)]" : "bg-[#FDFDFE] border-[#10120E]/[0.10] shadow-none hover:border-[#10120E]/[0.14]"}`}>{<div className="flex flex-col">{<div className="flex flex-col items-center text-center pb-5">{<span custom={0} variants={u} className={`font-['Almarai'] font-bold text-[12px] sm:text-[13px] tracking-[0.08em] uppercase mb-1.5 ${i.isPopular ? "text-[#0D6B42]" : "text-[#10120E]/60"}`}>{i.badge}</span>}{<h3 custom={1} variants={u} className="font-['Almarai'] font-bold text-[22px] sm:text-[25px] leading-[120%] text-[#10120E]">{i.title}</h3>}{<div custom={2} variants={u} className="w-16 h-[1.5px] bg-[#10120E]/15 mt-3 rounded-full" />}</div>}{<div className="flex flex-col divide-y divide-[#10120E]/[0.08] my-3">{i.items.map((e, i) => <div custom={3 + i} variants={u} className="flex items-center justify-between py-3.5 sm:py-4 gap-3 text-[#10120E]">{<span className="font-['Almarai'] font-normal text-[15px] sm:text-[16px] lg:text-[18px] leading-[140%] text-[#10120E]/85">{e.label}</span>}{<span className="font-['Almarai'] font-bold text-[16px] sm:text-[17px] lg:text-[18px] leading-[140%] text-[#10120E] shrink-0">{e.price}</span>}</div>)}</div>}</div>}{<div custom={3 + i.items.length} variants={u} className="pt-6 mt-2 flex justify-center">{<a href="#classes" whileHover={{
                boxShadow: "0 4px 14px rgba(16, 18, 14, 0.22)"
              }} whileTap={{
                scale: .98
              }} className="inline-flex items-center justify-center gap-3 bg-[#10120E] text-white pl-6 pr-2 py-1.5 rounded-full font-['Almarai'] font-normal text-[15px] sm:text-[16px] shadow-sm transition-all duration-300 group cursor-pointer">{<Comp_N>{i.buttonText}</Comp_N>}{<Comp_L className="w-8 h-8 rounded-full bg-[#E1E5A5] text-[#10120E]">{<Comp_X size={16} />}</Comp_L>}</a>}</div>}</div>;
        })}</div>}</div>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
      `}</style>}</section>;
}
```

### File 7 of 11: /components/templates/personal-yoga-trainer-portfolio-patrick/Section07_Services.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_L({
  children: e,
  className: i = ""
}) {
  return <span className={`relative inline-block overflow-hidden leading-tight ${i}`}>{<span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[120%]">{e}</span>}{<span aria-hidden="true" className="absolute inset-0 inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -translate-y-[120%] group-hover:translate-y-0">{e}</span>}</span>;
}
function Comp_R({
  children: e,
  className: i = ""
}) {
  return <div className={`relative overflow-hidden flex items-center justify-center shrink-0 ${i}`}>{<div className="flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[120%]">{e}</div>}{<div aria-hidden="true" className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-[120%] group-hover:translate-y-0">{e}</div>}</div>;
}
let o = {
    hidden: {
      transition: {
        staggerChildren: .04,
        staggerDirection: -1
      }
    },
    visible: (e = 0) => ({
      transition: {
        delayChildren: e,
        staggerChildren: .045
      }
    })
  },
  c = {
    hidden: {
      opacity: 0,
      Comp_X: -26,
      filter: "blur(10px)",
      transition: {
        duration: .5,
        ease: [.16, 1, .3, 1]
      }
    },
    visible: {
      opacity: 1,
      Comp_X: 0,
      filter: "blur(0px)",
      transition: {
        duration: .65,
        ease: [.16, 1, .3, 1]
      }
    }
  };
function Comp_D({
  text: e,
  className: i = "",
  as: a = "span",
  delay: n = 0,
  style: Comp_L
}) {
  let Comp_R = e.split(" "),
    Comp_X = s.motion[a];
  return <Comp_X initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .25
  }} variants={o} custom={n} style={Comp_L} className={`inline-block ${i}`}>{Comp_R.map((e, i) => <span className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">{<span variants={c} className="inline-block will-change-[transform,opacity,filter]">{e}</span>}</span>)}</Comp_X>;
}
function Comp_X() {
  return <img src="https://cdn.jiro.build/Patrick/All%20SVG/title%20left%20icon.svg" alt="Title Left Icon" className="w-[22px] h-[18px] object-contain shrink-0" loading="eager" />;
}
function Comp_M({
  size: e = 18
}) {
  return <svg width={e} height={e} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M7 17L17 7M17 7H9M17 7V15" stroke="#10120E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
let p = [{
    number: "01",
    title: "Explore Our Offerings",
    description: "Browse class styles, schedules, and membership tiers to find the perfect fit for your lifestyle.",
    image: "/images/male_yogi_morning.jpg"
  }, {
    number: "02",
    title: "Book Your Session",
    description: "Pick a time that works for you and schedule your session in just a few simple steps.",
    image: "/images/male_yogi_benefits.jpg"
  }, {
    number: "03",
    title: "Arrive & Settle In",
    description: "Step into our tranquil studio or join online with everything prepared for your comfort and focus.",
    image: "/images/male_yogi_yin.jpg"
  }, {
    number: "04",
    title: "Practice Mindfully",
    description: "Flow through guided postures with expert instructors tailored to your body and breath rhythm.",
    image: "/images/male_yogi_vinyasa.jpg"
  }, {
    number: "05",
    title: "Reflect & Grow",
    description: "Gain mental clarity, track physical progress, and celebrate your daily well-being milestones.",
    image: "/images/male_yogi_restorative.jpg"
  }],
  h = [10, -10, 20, -20, 0];
function Comp_U({
  step: e,
  index: i,
  progress: a
}) {
  let Comp_L = h[i],
    Comp_R = (0, n.useTransform)(a, [0, .76, .95, 1], [0, 0, Comp_L, Comp_L]),
    o = 0 === Comp_L ? 0 : Comp_R,
    c = (0, n.useTransform)(a, [0, .08], ["50%", "0%"]),
    Comp_X = (0, n.useTransform)(a, [0, .08], ["50%", "0%"]),
    Comp_M = (0, n.useTransform)(a, [0, .08], [.94, 1]);
  if (0 === i) return <div style={{
    zIndex: 1,
    Comp_X: c,
    y: Comp_X,
    scale: Comp_M,
    opacity: 1,
    rotate: o,
    transformOrigin: "center center"
  }} className="absolute inset-0 w-full h-full rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-[0_24px_50px_rgba(16,18,14,0.18)] border border-[#10120E]/[0.12] bg-[#1a2e22] select-none">{<img src={e.image} alt={e.title} className="w-full h-full object-cover object-center select-none pointer-events-none" loading="eager" />}{<div className="absolute inset-0 bg-gradient-to-t from-[#10120E]/90 via-[#10120E]/30 to-[#10120E]/20" />}{<div className="absolute inset-0 p-7 sm:p-9 flex flex-col justify-between z-10">{<div className="flex items-start justify-between">{<span className="font-['Almarai'] font-bold text-[36px] sm:text-[44px] md:text-[50px] leading-none text-white tracking-[-0.03em] drop-shadow-sm">{e.number}</span>}</div>}{<div className="flex flex-col gap-2.5 max-w-[460px]">{<h3 className="font-['Almarai'] font-bold text-[24px] sm:text-[28px] md:text-[32px] leading-[120%] tracking-[-0.02em] text-white drop-shadow-sm">{e.title}</h3>}{<p className="font-['Almarai'] font-normal text-[15px] sm:text-[16px] md:text-[17px] leading-[150%] text-white/85">{e.description}</p>}</div>}</div>}</div>;
  let p = .08 + (i - 1) * .15,
    Comp_F = p + .05,
    Comp_G = 4 === i ? .7 : Comp_F + .1,
    v = (0, n.useTransform)(a, [0, p, Comp_F, Comp_G, 1], ["125%", "125%", "52%", "0%", "0%"]),
    w = (0, n.useTransform)(a, [0, p, Comp_F, Comp_G, 1], ["125%", "125%", "52%", "0%", "0%"]),
    j = (0, n.useTransform)(a, [p - .005, p + .015, 1], [0, 1, 1]),
    b = (0, n.useTransform)(a, [p, Comp_F, Comp_G], [.9, .94, 1]);
  return <div style={{
    zIndex: i + 1,
    Comp_X: v,
    y: w,
    scale: b,
    opacity: j,
    rotate: o,
    transformOrigin: "center center"
  }} className="absolute inset-0 w-full h-full rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-[0_24px_50px_rgba(16,18,14,0.18)] border border-[#10120E]/[0.12] bg-[#1a2e22] select-none">{<img src={e.image} alt={e.title} referrerPolicy="no-referrer" className="w-full h-full object-cover object-center select-none pointer-events-none" loading="lazy" />}{<div className="absolute inset-0 bg-gradient-to-t from-[#10120E]/90 via-[#10120E]/30 to-[#10120E]/20" />}{<div className="absolute inset-0 p-7 sm:p-9 flex flex-col justify-between z-10">{<div className="flex items-start justify-between">{<span className="font-['Almarai'] font-bold text-[36px] sm:text-[44px] md:text-[50px] leading-none text-white tracking-[-0.03em] drop-shadow-sm">{e.number}</span>}</div>}{<div className="flex flex-col gap-2.5 max-w-[460px]">{<h3 className="font-['Almarai'] font-bold text-[24px] sm:text-[28px] md:text-[32px] leading-[120%] tracking-[-0.02em] text-white drop-shadow-sm">{<Comp_D text={e.title} delay={.05} />}</h3>}{<p className="font-['Almarai'] font-normal text-[15px] sm:text-[16px] md:text-[17px] leading-[150%] text-white/85">{e.description}</p>}</div>}</div>}</div>;
}
function Comp_F({
  progress: e
}) {
  return <div className="flex items-center gap-2">{p.map((i, s) => <Comp_G index={s} progress={e} />)}</div>;
}
function Comp_G({
  index: e,
  progress: i
}) {
  let a = [[0, .18], [.18, .33], [.33, .48], [.48, .63], [.63, 1]][e],
    Comp_L = (0, n.useTransform)(i, e => e >= a[0] && e < a[1] ? "28px" : "10px"),
    Comp_R = (0, n.useTransform)(i, e => e >= a[0] && e < a[1] ? 1 : .25);
  return <div style={{
    width: Comp_L,
    opacity: Comp_R
  }} className="h-2.5 rounded-full bg-[#10120E] transition-all duration-200" />;
}
export default function Section07_Services() {
  let e = (0, i.useRef)(null),
    {
      scrollYProgress: n
    } = (0, a.useScroll)({
      target: e,
      offset: ["start start", "end end"]
    });
  return <div id="process" ref={e} className="relative w-full bg-[#E1E9E7] h-[400vh]">{<section style={{
      height: "100vh",
      minHeight: "100vh",
      maxHeight: "100vh"
    }} className="sticky top-0 w-full bg-[#E1E9E7] text-[#10120E] font-['Almarai'] h-[100vh] min-h-[100vh] max-h-[100vh] overflow-hidden flex items-center px-5 sm:px-8 md:px-12 lg:px-[5.625vw]">{<div className="w-full my-auto flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-16 py-6 sm:py-8 lg:py-10">{<div className="w-full lg:w-[48%] flex flex-col items-start gap-4 sm:gap-6 shrink-0 z-10">{<div className="flex items-center gap-2.5">{<Comp_X />}{<span className="font-['Almarai'] font-normal text-[14px] sm:text-[15px] lg:text-[16px] leading-[140%] tracking-[-0.02em] uppercase text-[#10120E]/80">OUR PROCESS</span>}</div>}{<h2 className="font-['Almarai'] font-normal text-[36px] sm:text-[48px] md:text-[56px] lg:text-[62px] xl:text-[68px] leading-[110%] tracking-[-0.03em] text-[#10120E] max-w-[560px]">{<Comp_D text="A simple path to" delay={.15} className="block" />}{<Comp_D text="better well-being" delay={.25} className="block" />}</h2>}{<p className="font-['Almarai'] font-normal text-[16px] sm:text-[18px] lg:text-[19px] leading-[150%] text-[#10120E]/75 max-w-[480px]">Getting started is easy. Follow a clear and supportive process designed to help you choose the right sessions and stay consistent.</p>}{<div className="pt-2 sm:pt-4 flex flex-wrap items-center gap-6">{<a href="#classes" whileHover={{
              boxShadow: "0 4px 14px rgba(16, 18, 14, 0.22)"
            }} whileTap={{
              scale: .98
            }} className="inline-flex items-center justify-center gap-3.5 bg-[#10120E] text-white pl-7 pr-2.5 py-2 rounded-full font-['Almarai'] font-normal text-[16px] sm:text-[17px] shadow-sm transition-all duration-300 group cursor-pointer">{<Comp_L>Join Class Now</Comp_L>}{<Comp_R className="w-9 h-9 rounded-full bg-[#E1E5A5] text-[#10120E]">{<Comp_M size={17} />}</Comp_R>}</a>}{<Comp_F progress={n} />}</div>}</div>}{<div className="w-full lg:w-[50%] h-[55vh] sm:h-[65vh] lg:h-[72vh] max-h-[640px] relative flex items-center justify-center">{<div className="relative w-full max-w-[480px] h-full">{p.map((e, i) => <Comp_U step={e} index={i} progress={n} />)}</div>}</div>}</div>}</section>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
      `}</style>}</div>;
}
```

### File 8 of 11: /components/templates/personal-yoga-trainer-portfolio-patrick/Section08_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_R({
  children: e,
  className: i = ""
}) {
  return <span className={`relative inline-block overflow-hidden leading-tight ${i}`}>{<span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[120%]">{e}</span>}{<span aria-hidden="true" className="absolute inset-0 inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -translate-y-[120%] group-hover:translate-y-0">{e}</span>}</span>;
}
function Comp_O({
  children: e,
  className: i = ""
}) {
  return <div className={`relative overflow-hidden flex items-center justify-center shrink-0 ${i}`}>{<div className="flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[120%]">{e}</div>}{<div aria-hidden="true" className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-[120%] group-hover:translate-y-0">{e}</div>}</div>;
}
let c = {
    hidden: {
      transition: {
        staggerChildren: .04,
        staggerDirection: -1
      }
    },
    visible: (e = 0) => ({
      transition: {
        delayChildren: e,
        staggerChildren: .045
      }
    })
  },
  d = {
    hidden: {
      opacity: 0,
      Comp_X: -26,
      filter: "blur(10px)",
      transition: {
        duration: .5,
        ease: [.16, 1, .3, 1]
      }
    },
    visible: {
      opacity: 1,
      Comp_X: 0,
      filter: "blur(0px)",
      transition: {
        duration: .65,
        ease: [.16, 1, .3, 1]
      }
    }
  };
function Comp_X({
  text: e,
  className: i = "",
  as: a = "span",
  delay: n = 0,
  style: l
}) {
  let Comp_R = e.split(" "),
    Comp_O = s.motion[a];
  return <Comp_O initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .25
  }} variants={c} custom={n} style={l} className={`inline-block ${i}`}>{Comp_R.map((e, i) => <span className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">{<span variants={d} className="inline-block will-change-[transform,opacity,filter]">{e}</span>}</span>)}</Comp_O>;
}
function Comp_M() {
  return <img src="https://cdn.jiro.build/Patrick/All%20SVG/title%20left%20icon.svg" alt="Title Left Icon" className="w-[22px] h-[18px] object-contain shrink-0" loading="eager" />;
}
function Comp_P({
  className: e = "w-5 h-5"
}) {
  return <svg className={e} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">{<path d="M17.472 14.382C17.112 14.202 15.344 13.332 15.014 13.212C14.684 13.092 14.444 13.032 14.204 13.392C13.964 13.752 13.274 14.562 13.064 14.802C12.854 15.042 12.644 15.072 12.284 14.892C11.924 14.712 10.764 14.332 9.384 13.102C8.304 12.142 7.574 10.952 7.364 10.592C7.154 10.232 7.344 10.042 7.524 9.862C7.684 9.702 7.884 9.442 8.064 9.232C8.244 9.022 8.304 8.872 8.424 8.632C8.544 8.392 8.484 8.182 8.394 8.002C8.304 7.822 7.584 6.052 7.284 5.332C6.994 4.632 6.694 4.732 6.474 4.722C6.274 4.712 6.034 4.712 5.794 4.712C5.554 4.712 5.164 4.802 4.834 5.162C4.504 5.522 3.574 6.392 3.574 8.162C3.574 9.932 4.864 11.642 5.044 11.882C5.224 12.122 7.584 15.762 11.204 17.322C12.064 17.692 12.734 17.922 13.264 18.092C14.134 18.372 14.924 18.332 15.554 18.242C16.254 18.142 17.714 17.362 18.014 16.522C18.314 15.682 18.314 14.962 18.224 14.812C18.134 14.662 17.894 14.562 17.472 14.382ZM12.054 21.782C10.334 21.782 8.684 21.322 7.234 20.462L6.894 20.262L3.084 21.262L4.104 17.552L3.884 17.202C2.934 15.692 2.434 13.932 2.434 12.122C2.434 6.822 6.744 2.512 12.044 2.512C14.614 2.512 17.034 3.512 18.844 5.332C20.664 7.152 21.664 9.562 21.664 12.132C21.664 17.432 17.354 21.782 12.054 21.782Z" />}</svg>;
}
function Comp_H({
  size: e = 18
}) {
  return <svg width={e} height={e} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M7 17L17 7M17 7H9M17 7V15" stroke="#10120E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
export default function Section08_About() {
  let [e, c] = (0, i.useState)({
      name: "",
      email: "",
      classInterest: "",
      message: ""
    }),
    [d, u] = (0, i.useState)(!1);
  return <section id="contacts" className="relative w-full bg-[#FDFDFE] text-[#10120E] font-['Almarai'] py-[96px] px-5 sm:px-8 md:px-12 lg:px-[5.625vw] overflow-hidden">{<div className="w-full max-w-[1360px] mx-auto flex flex-col gap-12 sm:gap-14 lg:gap-16">{<div className="flex flex-col items-center text-center max-w-[590px] w-full mx-auto">{<div initial={{
          opacity: 0,
          y: 16
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !0
        }} transition={{
          duration: .5
        }} className="flex items-center gap-2.5 mb-1">{<Comp_M />}{<span className="font-['Almarai'] font-normal text-[14px] sm:text-[15px] lg:text-[16px] leading-[140%] tracking-[-0.02em] uppercase text-[#10120E]/80">CONTACTS</span>}</div>}{<h2 className="font-['Almarai'] font-normal text-[40px] sm:text-[52px] md:text-[60px] lg:text-[68px] leading-[110%] tracking-[-0.03em] text-[#10120E]">{<Comp_X text="Get in touch" delay={.15} />}</h2>}{<Comp_P initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !0
        }} transition={{
          duration: .6,
          delay: .2
        }} className="mt-2 font-['Almarai'] font-normal text-[16px] sm:text-[18px] lg:text-[20px] leading-[150%] text-[#10120E]/75 w-full max-w-[590px]">Have questions about our classes or ready to start your yoga journey? Reach out and we'll get back to you within 24 hours.</Comp_P>}{<div initial={{
          opacity: 0,
          scale: .95
        }} whileInView={{
          opacity: 1,
          scale: 1
        }} viewport={{
          once: !0
        }} transition={{
          duration: .5,
          delay: .3
        }} className="flex items-center justify-center gap-3.5 pt-4 sm:pt-5">{<a href="mailto:contact@zenflow.yoga" aria-label="Email Us" className="w-12 h-12 rounded-[14px] bg-[#E1E9E7] text-[#10120E] flex items-center justify-center hover:bg-[#d5dedb] hover:scale-105 active:scale-95 transition-all duration-200">{<Mail className="w-5 h-5 text-[#10120E]" strokeWidth={1.8} />}</a>}{<a href="https://wa.me/" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="w-12 h-12 rounded-[14px] bg-[#E1E9E7] text-[#10120E] flex items-center justify-center hover:bg-[#d5dedb] hover:scale-105 active:scale-95 transition-all duration-200">{<Comp_P className="w-5 h-5 text-[#10120E]" />}</a>}{<a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram" className="w-12 h-12 rounded-[14px] bg-[#E1E9E7] text-[#10120E] flex items-center justify-center hover:bg-[#d5dedb] hover:scale-105 active:scale-95 transition-all duration-200">{<Instagram className="w-5 h-5 text-[#10120E]" strokeWidth={1.8} />}</a>}</div>}</div>}{<div className="w-full h-fit grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch overflow-hidden">{<div initial={{
          opacity: 0,
          Comp_X: -80
        }} whileInView={{
          opacity: 1,
          Comp_X: 0
        }} viewport={{
          once: !1,
          amount: .2
        }} transition={{
          duration: .85,
          ease: [.16, 1, .3, 1]
        }} className="w-full h-full min-h-[420px] rounded-[24px] sm:rounded-[28px] overflow-hidden relative shadow-sm border border-[#10120E]/[0.08] flex">{<video initial={{
            opacity: 0,
            Comp_X: -50
          }} whileInView={{
            opacity: 1,
            Comp_X: 0
          }} viewport={{
            once: !1,
            amount: .2
          }} transition={{
            duration: .85,
            ease: [.16, 1, .3, 1]
          }} src="https://cdn.jiro.build/Patrick/All%20Images/one%20person%20yoga.mp4" autoPlay={!0} loop={!0} muted={!0} playsInline={!0} preload="auto" className="w-full h-full object-cover object-center flex-1" />}</div>}{<div initial={{
          opacity: 0,
          Comp_X: 80
        }} whileInView={{
          opacity: 1,
          Comp_X: 0
        }} viewport={{
          once: !1,
          amount: .2
        }} transition={{
          duration: .85,
          ease: [.16, 1, .3, 1]
        }} className="w-full h-full bg-[#E1E9E7] rounded-[24px] sm:rounded-[28px] p-6 sm:p-8 lg:p-10 xl:p-12 flex flex-col justify-between shadow-sm border border-[#10120E]/[0.06]">{<form onSubmit={e => {
            e.preventDefault(), u(!0), setTimeout(() => {
              u(!1), c({
                name: "",
                email: "",
                classInterest: "",
                message: ""
              });
            }, 4e3);
          }} className="w-full h-full flex flex-col justify-between gap-4 sm:gap-5 lg:gap-6">{<div className="flex flex-col gap-1.5 sm:gap-2">{<label htmlFor="contact-name" className="font-['Almarai'] font-medium text-[15px] sm:text-[16px] lg:text-[17px] 2xl:text-[18px] text-[#10120E]/90">Name</label>}{<input id="contact-name" type="text" required={!0} placeholder="Your name" value={e.name} onChange={t => c({
                ...e,
                name: t.target.value
              })} className="w-full bg-white text-[#10120E] placeholder-[#10120E]/40 rounded-[12px] sm:rounded-[14px] px-4 sm:px-5 py-3 sm:py-3.5 lg:py-4 2xl:py-4.5 text-[15px] sm:text-[16px] lg:text-[17px] 2xl:text-[18px] font-['Almarai'] outline-none border border-transparent focus:border-[#10120E]/30 transition-all duration-200 shadow-xs" />}</div>}{<div className="flex flex-col gap-1.5 sm:gap-2">{<label htmlFor="contact-email" className="font-['Almarai'] font-medium text-[15px] sm:text-[16px] lg:text-[17px] 2xl:text-[18px] text-[#10120E]/90">Email</label>}{<input id="contact-email" type="email" required={!0} placeholder="you@example.com" value={e.email} onChange={t => c({
                ...e,
                email: t.target.value
              })} className="w-full bg-white text-[#10120E] placeholder-[#10120E]/40 rounded-[12px] sm:rounded-[14px] px-4 sm:px-5 py-3 sm:py-3.5 lg:py-4 2xl:py-4.5 text-[15px] sm:text-[16px] lg:text-[17px] 2xl:text-[18px] font-['Almarai'] outline-none border border-transparent focus:border-[#10120E]/30 transition-all duration-200 shadow-xs" />}</div>}{<div className="flex flex-col gap-1.5 sm:gap-2 flex-1">{<label htmlFor="contact-message" className="font-['Almarai'] font-medium text-[15px] sm:text-[16px] lg:text-[17px] 2xl:text-[18px] text-[#10120E]/90">Message</label>}{<textarea id="contact-message" required={!0} placeholder="Your message..." value={e.message} onChange={t => c({
                ...e,
                message: t.target.value
              })} className="w-full flex-1 bg-white text-[#10120E] placeholder-[#10120E]/40 rounded-[12px] sm:rounded-[14px] p-4 sm:p-5 text-[15px] sm:text-[16px] lg:text-[17px] 2xl:text-[18px] font-['Almarai'] outline-none border border-transparent focus:border-[#10120E]/30 transition-all duration-200 resize-y shadow-xs min-h-[100px] lg:min-h-[120px]" />}</div>}{<div className="flex flex-col gap-1.5 sm:gap-2">{<label htmlFor="contact-class" className="font-['Almarai'] font-medium text-[15px] sm:text-[16px] lg:text-[17px] 2xl:text-[18px] text-[#10120E]/90">Which class are you interested in?</label>}{<div className="relative">{<select id="contact-class" value={e.classInterest} onChange={t => c({
                  ...e,
                  classInterest: t.target.value
                })} className="w-full bg-white text-[#10120E] rounded-[12px] sm:rounded-[14px] px-4 sm:px-5 py-3 sm:py-3.5 lg:py-4 2xl:py-4.5 text-[15px] sm:text-[16px] lg:text-[17px] 2xl:text-[18px] font-['Almarai'] outline-none border border-transparent focus:border-[#10120E]/30 transition-all duration-200 shadow-xs appearance-none cursor-pointer">{<option value="" disabled={!0} className="text-[#10120E]/40">Select a class...</option>}{<option value="vinyasa">Vinyasa Flow</option>}{<option value="hatha">Hatha Gentle</option>}{<option value="yin">Yin & Restorative Yoga</option>}{<option value="ashtanga">Ashtanga Intensive</option>}{<option value="pranayama">Pranayama & Meditation</option>}{<option value="private">Private 1-on-1 Sessions</option>}</select>}{<div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#10120E]/60">{<svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">{<path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />}</svg>}</div>}</div>}</div>}{<div className="pt-2">{<button type="submit" whileHover={{
                boxShadow: "0 4px 14px rgba(16, 18, 14, 0.22)"
              }} whileTap={{
                scale: .985
              }} className="w-full bg-[#10120E] text-white rounded-full py-2.5 sm:py-3 lg:py-3.5 pl-6 pr-2.5 flex items-center justify-between font-['Almarai'] font-normal text-[16px] sm:text-[17px] lg:text-[18px] shadow-sm transition-all duration-300 group cursor-pointer">{<div className="mx-auto pl-8">{<Comp_R>{d ? "Message Sent Successfully!" : "Send Message"}</Comp_R>}</div>}{<Comp_O className="w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-[#E1E5A5] text-[#10120E]">{<Comp_H size={18} />}</Comp_O>}</button>}</div>}{<AnimatePresence>{d && <Comp_P initial={{
                opacity: 0,
                y: -6
              }} animate={{
                opacity: 1,
                y: 0
              }} exit={{
                opacity: 0
              }} className="text-center text-[15px] text-[#10120E] font-medium pt-1">Thank you! We'll be in touch within 24 hours.</Comp_P>}</AnimatePresence>}</form>}</div>}</div>}</div>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
      `}</style>}</section>;
}
```

### File 9 of 11: /components/templates/personal-yoga-trainer-portfolio-patrick/Section09_Content.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_S({
  children: e,
  className: i = ""
}) {
  return <span className={`relative inline-block overflow-hidden leading-tight ${i}`}>{<span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[120%]">{e}</span>}{<span aria-hidden="true" className="absolute inset-0 inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -translate-y-[120%] group-hover:translate-y-0">{e}</span>}</span>;
}
function Comp_A({
  children: e,
  className: i = ""
}) {
  return <div className={`relative overflow-hidden flex items-center justify-center shrink-0 ${i}`}>{<div className="flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[120%]">{e}</div>}{<div aria-hidden="true" className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-[120%] group-hover:translate-y-0">{e}</div>}</div>;
}
let n = {
    hidden: {
      transition: {
        staggerChildren: .04,
        staggerDirection: -1
      }
    },
    visible: (e = 0) => ({
      transition: {
        delayChildren: e,
        staggerChildren: .045
      }
    })
  },
  l = {
    hidden: {
      opacity: 0,
      x: -26,
      filter: "blur(10px)",
      transition: {
        duration: .5,
        ease: [.16, 1, .3, 1]
      }
    },
    visible: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: {
        duration: .65,
        ease: [.16, 1, .3, 1]
      }
    }
  };
function Comp_R({
  text: e,
  className: Comp_S = "",
  as: Comp_A = "span",
  delay: Comp_O = 0,
  style: Comp_C
}) {
  let d = e.split(" "),
    x = i.motion[Comp_A];
  return <Comp_X initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .25
  }} variants={n} custom={Comp_O} style={Comp_C} className={`inline-block ${Comp_S}`}>{d.map((e, Comp_S) => <span className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">{<span variants={l} className="inline-block will-change-[transform,opacity,filter]">{e}</span>}</span>)}</Comp_X>;
}
function Comp_O() {
  return <img src="https://cdn.jiro.build/Patrick/All%20SVG/title%20left%20icon.svg" alt="Title Left Icon" className="w-[22px] h-[18px] object-contain shrink-0" loading="eager" />;
}
function Comp_C({
  size: e = 18
}) {
  return <svg width={e} height={e} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M7 17L17 7M17 7H9M17 7V15" stroke="#10120E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
let d = [{
  id: "blog-1",
  author: {
    name: "Arif Rahman",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png"
  },
  category: "Wellness",
  date: "18 Sep, 2026",
  image: "/images/male_yogi_pranayama.jpg",
  title: "How Yoga Helped Me Reduce Stress and Sleep Better",
  link: "#"
}, {
  id: "blog-2",
  author: {
    name: "Nayeem Hasan",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2004.png"
  },
  category: "Mindfulness",
  date: "12 Sep, 2026",
  image: "/images/male_yogi_morning.jpg",
  title: "A Complete Beginner’s Guide to Yoga at Home",
  link: "#"
}, {
  id: "blog-3",
  author: {
    name: "Tanvir Ahmed",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2003.png"
  },
  category: "Flexibility",
  date: "08 Sep, 2026",
  image: "/images/male_yogi_vinyasa.jpg",
  title: "5 Simple Yoga Poses for a Healthier and Happier You",
  link: "#"
}];
export default function Section09_Content() {
  return <section id="blogs" className="relative w-full bg-[#E1E9E7] text-[#10120E] font-['Almarai'] py-20 sm:py-24 lg:py-28 px-5 sm:px-8 md:px-12 lg:px-[5.625vw] overflow-hidden">{<div className="w-full flex flex-col">{<div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-5 sm:gap-6">{<div className="flex flex-col items-start gap-2.5 sm:gap-3 max-w-[720px]">{<div initial={{
            opacity: 0,
            y: 16
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: !0
          }} transition={{
            duration: .5
          }} className="flex items-center gap-2.5">{<Comp_O />}{<span className="font-['Almarai'] font-normal text-[14px] sm:text-[15px] lg:text-[16px] leading-[140%] tracking-[-0.02em] uppercase text-[#10120E]/80">OUR BLOG</span>}</div>}{<h2 className="font-['Almarai'] font-normal text-[36px] sm:text-[46px] md:text-[54px] lg:text-[64px] leading-[112%] tracking-[-0.03em] text-[#10120E]">{<Comp_R text="Fresh from the journal" delay={.15} />}</h2>}</div>}{<Comp_A href="#articles" initial={{
          opacity: 0,
          scale: .95
        }} whileInView={{
          opacity: 1,
          scale: 1
        }} viewport={{
          once: !0
        }} whileHover={{
          boxShadow: "0 4px 14px rgba(16, 18, 14, 0.22)"
        }} whileTap={{
          scale: .98
        }} transition={{
          duration: .5
        }} className="inline-flex items-center justify-center gap-3.5 bg-[#10120E] text-white pl-6 pr-2 py-2 rounded-full font-['Almarai'] font-normal text-[15px] sm:text-[16px] lg:text-[17px] leading-[140%] tracking-[-0.02em] shadow-sm transition-all duration-300 group cursor-pointer shrink-0 md:mb-1">{<Comp_S>View all articles</Comp_S>}{<Comp_A className="w-[34px] h-[34px] sm:w-[36px] sm:h-[36px] rounded-full bg-[#E1E5A5] text-[#10120E]">{<Comp_C size={17} />}</Comp_A>}</Comp_A>}</div>}{<div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] mt-[48px] items-stretch">{d.map((e, Comp_S) => <div initial={{
          opacity: 0,
          y: 28
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !0
        }} transition={{
          duration: .6,
          delay: .1 * (Comp_S + 1)
        }} whileHover={{
          y: -6
        }} className="w-full bg-[#E1E9E7] hover:bg-[#FDFDFE] rounded-[20px] sm:rounded-[24px] p-0 flex flex-col justify-between shadow-xs hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-300 group cursor-pointer border border-[#10120E]/[0.12] hover:border-[#10120E]/20 overflow-hidden">{<div className="w-full px-5 sm:px-6 pt-5 pb-4 flex items-center justify-between gap-2">{<div className="flex items-center gap-2.5 min-w-0">{<img src={e.author.avatar} alt={e.author.name} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover shrink-0 border border-[#10120E]/10" loading="lazy" />}{<span className="font-['Almarai'] font-normal text-[14px] sm:text-[15px] text-[#10120E] truncate">{e.author.name}</span>}</div>}{<div className="flex items-center gap-1.5 text-[13px] sm:text-[14px] text-[#10120E]/70 font-['Almarai'] shrink-0">{<span className="font-normal">{e.category}</span>}{<span className="w-1 h-1 rounded-full bg-[#10120E]/60 inline-block mx-0.5" />}{<span className="font-normal">{e.date}</span>}</div>}</div>}{<div className="w-full aspect-[16/10] overflow-hidden relative rounded-none bg-[#E1E9E7]/40">{<img src={e.image} alt={e.title} referrerPolicy="no-referrer" className="w-full h-full object-cover object-center rounded-none transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-1.5" loading="lazy" />}</div>}{<div className="w-full px-5 sm:px-6 pt-4 pb-5 sm:pb-6">{<h3 className="font-['Almarai'] font-bold text-[18px] sm:text-[20px] lg:text-[21px] xl:text-[22px] leading-[135%] tracking-[-0.02em] text-[#10120E] transition-colors duration-200">{<Comp_R text={e.title} delay={.08} />}</h3>}</div>}</div>)}</div>}</div>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
      `}</style>}</section>;
}
```

### File 10 of 11: /components/templates/personal-yoga-trainer-portfolio-patrick/Section10_FAQ.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_R({
  children: e,
  className: i = ""
}) {
  return <span className={`relative inline-block overflow-hidden leading-tight ${i}`}>{<span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[120%]">{e}</span>}{<span aria-hidden="true" className="absolute inset-0 inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -translate-y-[120%] group-hover:translate-y-0">{e}</span>}</span>;
}
function Comp_O({
  children: e,
  className: i = ""
}) {
  return <div className={`relative overflow-hidden flex items-center justify-center shrink-0 ${i}`}>{<div className="flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[120%]">{e}</div>}{<div aria-hidden="true" className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-[120%] group-hover:translate-y-0">{e}</div>}</div>;
}
let c = {
    hidden: {
      transition: {
        staggerChildren: .04,
        staggerDirection: -1
      }
    },
    visible: (e = 0) => ({
      transition: {
        delayChildren: e,
        staggerChildren: .045
      }
    })
  },
  d = {
    hidden: {
      opacity: 0,
      Comp_X: -26,
      filter: "blur(10px)",
      transition: {
        duration: .5,
        ease: [.16, 1, .3, 1]
      }
    },
    visible: {
      opacity: 1,
      Comp_X: 0,
      filter: "blur(0px)",
      transition: {
        duration: .65,
        ease: [.16, 1, .3, 1]
      }
    }
  };
function Comp_X({
  text: e,
  className: i = "",
  as: a = "span",
  delay: n = 0,
  style: l
}) {
  let Comp_R = e.split(" "),
    Comp_O = s.motion[a];
  return <Comp_O initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .25
  }} variants={c} custom={n} style={l} className={`inline-block ${i}`}>{Comp_R.map((e, i) => <span className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">{<span variants={d} className="inline-block will-change-[transform,opacity,filter]">{e}</span>}</span>)}</Comp_O>;
}
function Comp_M() {
  return <img src="https://cdn.jiro.build/Patrick/All%20SVG/title%20left%20icon.svg" alt="Title Left Icon" className="w-[22px] h-[18px] object-contain shrink-0" loading="eager" />;
}
function Comp_P({
  size: e = 18
}) {
  return <svg width={e} height={e} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M7 17L17 7M17 7H9M17 7V15" stroke="#10120E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
let h = [{
  id: "classes-offered",
  question: "What kind of yoga classes do you offer?",
  answer: "I offer a variety of classes including Hatha, Vinyasa, Yoga for Beginners, Flexibility & Mobility, and Mindfulness Yoga. Each class is designed to suit different goals and experience levels."
}, {
  id: "prior-experience",
  question: "Do I need prior experience to join?",
  answer: "Not at all! Our beginner sessions and foundational flows are tailored for those stepping onto the mat for the very first time, with personalized posture modifications offered throughout."
}, {
  id: "what-to-bring",
  question: "What should I bring to a class?",
  answer: "Wear comfortable, breathable clothing. We provide high-density mats, organic cotton blocks, and straps, but you are always welcome to bring your personal mat and a reusable water bottle."
}, {
  id: "online-classes",
  question: "Can I join online classes?",
  answer: "Yes! We offer live interactive Zoom streams for all core time slots as well as on-demand access to our library of guided video practices and restorative breathwork exercises."
}, {
  id: "how-to-book",
  question: "How do I book a class?",
  answer: "You can book directly via our schedule on this website, choose single drop-ins or monthly memberships, or send us a quick note through our contact form."
}, {
  id: "injury-limitation",
  question: "What if I have a physical limitation or injury?",
  answer: "Please let us know before the session begins. Our instructors are trained to provide supportive variations, gentle props, and low-impact modifications to safeguard your joints and body."
}];
export default function Section10_FAQ() {
  let [e, c] = (0, i.useState)("classes-offered");
  return <section id="faqs" className="relative w-full bg-[#FDFDFE] text-[#10120E] font-['Almarai'] py-20 sm:py-24 lg:py-28 px-5 sm:px-8 md:px-12 lg:px-[5.625vw] overflow-hidden">{<div className="w-full flex flex-col">{<div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-20 items-start">{<div className="lg:col-span-5 flex flex-col justify-between h-full gap-12 sm:gap-16 lg:gap-20">{<div className="flex flex-col">{<div initial={{
              opacity: 0,
              y: 16
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: !0
            }} transition={{
              duration: .5
            }} className="flex items-center gap-2.5 mb-3 sm:mb-4">{<Comp_M />}{<span className="font-['Almarai'] font-normal text-[14px] sm:text-[15px] lg:text-[16px] leading-[140%] tracking-[0.06em] uppercase text-[#10120E]/80">QUESTIONS & ANSWERS</span>}</div>}{<h2 className="font-['Almarai'] font-normal text-[38px] sm:text-[48px] md:text-[56px] lg:text-[62px] xl:text-[66px] leading-[108%] tracking-[-0.03em] text-[#10120E]">{<Comp_X text="Clear answers for your yoga journey" delay={.15} />}</h2>}{<Comp_P initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: !0
            }} transition={{
              duration: .6,
              delay: .2
            }} className="mt-4 sm:mt-5 font-['Almarai'] font-normal text-[16px] sm:text-[18px] lg:text-[19px] leading-[150%] text-[#10120E]/70 max-w-[480px]">Find quick answers about classes, booking, preparation and everything you need to feel confident.</Comp_P>}</div>}{<div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: !0
          }} transition={{
            duration: .6,
            delay: .3
          }} className="w-full max-w-[480px] bg-[#E1E9E7] rounded-[24px] sm:rounded-[28px] p-7 sm:p-9 md:p-10 flex flex-col justify-between border border-[#10120E]/[0.08] shadow-xs">{<div>{<h3 className="font-['Almarai'] font-bold text-[24px] sm:text-[28px] lg:text-[30px] leading-[120%] tracking-[-0.02em] text-[#10120E]">{<Comp_X text="Still have questions?" delay={.1} />}</h3>}{<p className="mt-3 font-['Almarai'] font-normal text-[15px] sm:text-[16px] lg:text-[17px] leading-[150%] text-[#10120E]/75">I'm here to help! Reach out and get personalized guidance about classes, schedules or your practice.</p>}</div>}{<div className="pt-6 sm:pt-8 flex items-center">{<a href="#contacts" whileHover={{
                boxShadow: "0 4px 14px rgba(16, 18, 14, 0.22)"
              }} whileTap={{
                scale: .98
              }} className="inline-flex items-center gap-3 bg-[#10120E] text-white pl-6 pr-2 py-1.5 rounded-full font-['Almarai'] font-normal text-[15px] sm:text-[16px] shadow-sm transition-all duration-300 group cursor-pointer">{<Comp_R>Ask a Question</Comp_R>}{<Comp_O className="w-8 h-8 rounded-full bg-[#E1E5A5] text-[#10120E]">{<Comp_P size={16} />}</Comp_O>}</a>}</div>}</div>}</div>}{<div className="lg:col-span-7 flex flex-col gap-3.5 sm:gap-4 w-full">{h.map((i, Comp_R) => {
            let Comp_O = e === i.id;
            return <div id={`faq-item-${i.id}`} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: !0
            }} transition={{
              duration: .5,
              delay: .08 * Comp_R
            }} className={`w-full rounded-[20px] sm:rounded-[24px] border transition-colors duration-300 overflow-hidden ${Comp_O ? "bg-[#E1E9E7] border-[#10120E]/[0.05]" : "bg-[#FDFDFE] border-[#10120E]/[0.06] hover:border-[#10120E]/[0.1]"}`}>{<button type="button" onClick={() => {
                var t;
                c(e === (t = i.id) ? null : t);
              }} aria-expanded={Comp_O} className="w-full text-left p-5 sm:p-6 md:p-7 flex items-center justify-between gap-4 cursor-pointer select-none group">{<span style={{
                  fontWeight: 400
                }} className="font-['Almarai'] text-[17px] sm:text-[19px] lg:text-[20px] leading-[130%] text-[#10120E] group-hover:text-[#10120E]/90 transition-colors">{i.question}</span>}{<div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${Comp_O ? "bg-[#10120E] text-white" : "bg-[#10120E]/[0.08] text-[#10120E] group-hover:bg-[#10120E]/[0.14]"}`}>{Comp_O ? <ChevronUp className="w-5 h-5 transition-transform duration-200" strokeWidth={2.2} /> : <ChevronDown className="w-5 h-5 transition-transform duration-200" strokeWidth={2.2} />}</div>}</button>}{<AnimatePresence initial={!1}>{Comp_O && <div id={`faq-answer-${i.id}`} initial={{
                  opacity: 0,
                  height: 0
                }} animate={{
                  opacity: 1,
                  height: "auto",
                  transition: {
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }
                }} exit={{
                  opacity: 0,
                  height: 0,
                  transition: {
                    duration: .25,
                    ease: [.16, 1, .3, 1]
                  }
                }} className="overflow-hidden">{<div style={{
                    fontWeight: 400
                  }} className="px-5 sm:px-6 md:px-7 pb-6 sm:pb-7 pt-0 text-[#10120E]/75 font-['Almarai'] text-[15px] sm:text-[16px] lg:text-[17px] leading-[160%]">{i.answer}</div>}</div>}</AnimatePresence>}</div>;
          })}</div>}</div>}</div>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
      `}</style>}</section>;
}
```

### File 11 of 11: /components/templates/personal-yoga-trainer-portfolio-patrick/Section11_Footer.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_L({
  children: e,
  className: i = ""
}) {
  return <span className={`relative inline-block overflow-hidden leading-tight ${i}`}>{<span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[120%]">{e}</span>}{<span aria-hidden="true" className="absolute inset-0 inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -translate-y-[120%] group-hover:translate-y-0">{e}</span>}</span>;
}
function Comp_R({
  children: e,
  className: i = ""
}) {
  return <div className={`relative overflow-hidden flex items-center justify-center shrink-0 ${i}`}>{<div className="flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[120%]">{e}</div>}{<div aria-hidden="true" className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-[120%] group-hover:translate-y-0">{e}</div>}</div>;
}
let o = {
    hidden: {
      transition: {
        staggerChildren: .04,
        staggerDirection: -1
      }
    },
    visible: (e = 0) => ({
      transition: {
        delayChildren: e,
        staggerChildren: .045
      }
    })
  },
  c = {
    hidden: {
      opacity: 0,
      Comp_X: -26,
      filter: "blur(10px)",
      transition: {
        duration: .5,
        ease: [.16, 1, .3, 1]
      }
    },
    visible: {
      opacity: 1,
      Comp_X: 0,
      filter: "blur(0px)",
      transition: {
        duration: .65,
        ease: [.16, 1, .3, 1]
      }
    }
  };
function Comp_D({
  text: e,
  className: i = "",
  as: a = "span",
  delay: n = 0,
  style: Comp_L
}) {
  let Comp_R = e.split(" "),
    Comp_X = s.motion[a];
  return <Comp_X initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .25
  }} variants={o} custom={n} style={Comp_L} className={`inline-block ${i}`}>{Comp_R.map((e, i) => <span className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">{<span variants={c} className="inline-block will-change-[transform,opacity,filter]">{e}</span>}</span>)}</Comp_X>;
}
function Comp_X({
  size: e = 18,
  strokeColor: i = "#10120E"
}) {
  return <svg width={e} height={e} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M7 17L17 7M17 7H9M17 7V15" stroke={i} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_M({
  className: e = "w-4 h-4"
}) {
  return <svg className={e} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">{<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />}</svg>;
}
function Comp_P({
  className: e = "w-4 h-4"
}) {
  return <svg className={e} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">{<path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />}</svg>;
}
function Comp_H({
  className: e = "w-4 h-4"
}) {
  return <svg className={e} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">{<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />}</svg>;
}
function Comp_U({
  className: e = "w-4 h-4"
}) {
  return <svg className={e} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">{<path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.65 1.65 0 1 0 0-3.3 1.65 1.65 0 0 0 0 3.3m1.4 9.74V10.13H5.06v8.37z" />}</svg>;
}
function Comp_F({
  className: e = "w-4 h-4"
}) {
  return <svg className={e} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">{<path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" />}</svg>;
}
export default function Section11_Footer() {
  let [e, o] = (0, i.useState)(""),
    [c, g] = (0, i.useState)(!1);
  return <footer id="footer" className="relative w-full bg-[#10120E] text-[#ECF4F3] font-['Almarai'] overflow-hidden pt-12 sm:pt-14 lg:pt-16 pb-[24px] flex flex-col justify-between lg:min-h-screen lg:h-screen">{<div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">{<img src="/images/male_yogi_hero.jpg" alt="Yoga Meditation Background" referrerPolicy="no-referrer" className="w-full h-full object-cover object-center filter brightness-[0.4] contrast-[1.1] opacity-25" />}{<div className="absolute inset-0 bg-gradient-to-t from-[#10120E] via-[#10120E]/75 to-[#10120E]" />}{<div className="absolute inset-0 bg-radial from-transparent via-[#10120E]/50 to-[#10120E]" />}</div>}{<div className="relative z-10 w-full px-5 sm:px-8 md:px-12 lg:px-[5.625vw]">{<div className="w-full flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-8 xl:gap-12 pb-8 sm:pb-12 lg:pb-14 xl:pb-16">{<div className="flex flex-col items-start shrink-0">{<h2 style={{
            width: "360px"
          }} className="font-['Almarai'] font-normal text-[36px] sm:text-[44px] lg:text-[46px] xl:text-[50px] leading-[112%] tracking-[-0.03em] text-white">{<Comp_D text="Yoga for a" delay={.1} className="block text-white" />}{<Comp_D text="happier," delay={.18} className="inline-block text-white" />} {<Comp_D text="healthier you." delay={.26} className="inline-block text-[#E1E5A5]" />}</h2>}{<Comp_P initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: !0
          }} transition={{
            duration: .6,
            delay: .1
          }} className="mt-5 font-['Almarai'] font-normal text-[15px] sm:text-[16px] lg:text-[17px] leading-[150%] text-white/70 max-w-[360px]">Personalized yoga training to help you move better and live a calmer life.</Comp_P>}{<div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: !0
          }} transition={{
            duration: .6,
            delay: .2
          }} className="mt-8">{<a href="#classes" whileHover={{
              boxShadow: "0 4px 14px rgba(225, 229, 165, 0.35)"
            }} whileTap={{
              scale: .98
            }} className="inline-flex items-center gap-3 bg-[#E1E5A5] text-[#10120E] pl-6 pr-2 py-1.5 rounded-full font-['Almarai'] font-medium text-[15px] sm:text-[16px] shadow-sm transition-all duration-300 group cursor-pointer">{<Comp_L>Join a Class</Comp_L>}{<Comp_R className="w-8 h-8 rounded-full bg-[#10120E] text-[#E1E5A5]">{<Comp_X size={16} strokeColor="#E1E5A5" />}</Comp_R>}</a>}</div>}</div>}{<div style={{
          width: "580px"
        }} className="flex flex-col sm:flex-row items-start justify-between gap-8 lg:gap-10">{<div style={{
            width: "280px"
          }} className="flex flex-col shrink-0">{<span style={{
              fontWeight: "bold"
            }} className="font-['Almarai'] font-bold text-[14px] uppercase tracking-[0.08em] text-white/60 mb-5">QUICK LINKS</span>}{<div className="flex items-start justify-between gap-8 sm:gap-10 text-[17px] sm:text-[18px] leading-[140%] text-white/80">{<div style={{
                width: "160px"
              }} className="flex flex-col gap-3.5 shrink-0">{<a href="#privacy" className="hover:text-[#E1E5A5] transition-colors whitespace-nowrap">Privacy Policy</a>}{<a href="#refund" className="hover:text-[#E1E5A5] transition-colors whitespace-nowrap">Refund Policy</a>}{<a href="#terms" className="hover:text-[#E1E5A5] transition-colors whitespace-nowrap">Terms & Condition</a>}</div>}{<div style={{
                width: "80px"
              }} className="flex flex-col gap-3.5 shrink-0">{<a href="#blogs" className="hover:text-[#E1E5A5] transition-colors whitespace-nowrap">Blog</a>}{<a href="#contacts" className="hover:text-[#E1E5A5] transition-colors whitespace-nowrap">Contact</a>}</div>}</div>}</div>}{<div style={{
            width: "240px"
          }} className="flex flex-col gap-6 shrink-0">{<div className="text-left">{<span style={{
                fontWeight: "bold",
                textAlign: "left"
              }} className="font-['Almarai'] font-bold text-[14px] uppercase tracking-[0.08em] text-white/60 mb-4 block text-left">GET IN TOUCH</span>}{<div className="flex flex-col gap-3.5 text-[17px] sm:text-[18px] text-white/85">{<a href="tel:+88012345" className="flex items-center gap-2.5 hover:text-[#E1E5A5] transition-colors group">{<Phone className="w-4 h-4 text-[#E1E5A5] shrink-0" />}{<span>+880 12345</span>}</a>}{<a href="mailto:hello@patrickdear.com" className="flex items-center gap-2.5 hover:text-[#E1E5A5] transition-colors group">{<Mail className="w-4 h-4 text-[#E1E5A5] shrink-0" />}{<span>hello@patrickdear.com</span>}</a>}</div>}</div>}{<div className="pt-2">{<span className="font-['Almarai'] font-normal text-[14px] uppercase tracking-[0.08em] text-white/60 mb-2.5 block">OFFICE</span>}{<p className="text-[17px] sm:text-[18px] leading-[150%] text-white/80">123 Madison{<br />}Street, New York, USA</p>}</div>}</div>}</div>}{<div style={{
          width: "320px"
        }} className="flex flex-col items-start shrink-0">{<div className="flex items-center gap-2.5 sm:gap-3 mb-7">{<a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter / X" className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-[#E1E5A5] text-[#E1E5A5] hover:text-[#10120E] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 group">{<Comp_M className="w-[17px] h-[17px] transition-colors duration-200" />}</a>}{<a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-[#E1E5A5] text-[#E1E5A5] hover:text-[#10120E] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 group">{<Comp_P className="w-[17px] h-[17px] transition-colors duration-200" />}</a>}{<a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-[#E1E5A5] text-[#E1E5A5] hover:text-[#10120E] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 group">{<Comp_H className="w-[17px] h-[17px] transition-colors duration-200" />}</a>}{<a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-[#E1E5A5] text-[#E1E5A5] hover:text-[#10120E] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 group">{<Comp_U className="w-[17px] h-[17px] transition-colors duration-200" />}</a>}{<a href="https://slack.com" target="_blank" rel="noopener noreferrer" aria-label="Slack" className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-[#E1E5A5] text-[#E1E5A5] hover:text-[#10120E] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 group">{<Comp_F className="w-[17px] h-[17px] transition-colors duration-200" />}</a>}</div>}{<div className="w-full flex flex-col">{<h4 style={{
              fontSize: "20px",
              fontWeight: "bold"
            }} className="font-['Almarai'] text-white">Subscribe to the Newsletter</h4>}{<p style={{
              fontSize: "16px"
            }} className="mt-1 leading-[140%] text-white/65">Get yoga tips, wellness advice and exclusive updates straight to your inbox.</p>}{<form onSubmit={t => {
              t.preventDefault(), e.trim() && (g(!0), setTimeout(() => {
                g(!1), o("");
              }, 3500));
            }} className="mt-4 w-full bg-white rounded-full p-1 pl-4 flex items-center justify-between border border-transparent focus-within:border-[#E1E5A5] transition-all shadow-sm">{<input type="email" required={!0} placeholder="Your email" value={e} onChange={e => o(e.target.value)} className="w-full bg-transparent text-[#10120E] placeholder-[#10120E]/50 text-[14px] sm:text-[15px] outline-none font-['Almarai'] py-1.5" />}{<button type="submit" className="group relative overflow-hidden bg-[#10120E] hover:bg-[#E1E5A5] text-white hover:text-[#10120E] px-5 sm:px-6 py-2 rounded-full text-[13px] sm:text-[14px] font-medium transition-all duration-300 shrink-0 cursor-pointer shadow-none hover:shadow-[0_4px_12px_rgba(0,0,0,0.18)]">{<Comp_L>{c ? "Joined!" : "Subscribe"}</Comp_L>}</button>}</form>}{<p style={{
              fontSize: "14px"
            }} className="mt-2 text-white/50">By submitting, you agree to our Privacy Policy.</p>}</div>}</div>}</div>}</div>}{<div initial={{
      opacity: 0,
      y: 60
    }} whileInView={{
      opacity: 1,
      y: 0
    }} viewport={{
      once: !1,
      amount: .15
    }} transition={{
      duration: .85,
      ease: [.16, 1, .3, 1]
    }} className="relative z-10 w-full px-4 sm:px-6 md:px-8 lg:px-[5.625vw] overflow-hidden mt-auto flex items-end justify-center pb-2 sm:pb-3 lg:pb-4">{<h1 style={{
        backgroundImage: "linear-gradient(180deg, rgba(144, 158, 131, 0.48) 0%, rgba(86, 96, 76, 0.28) 45%, rgba(32, 38, 28, 0.12) 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent"
      }} className="font-['Inter_Tight',sans-serif] font-normal text-[22vw] sm:text-[13.8vw] md:text-[14.2vw] lg:text-[14.6vw] xl:text-[14.9vw] leading-[82%] sm:leading-[78%] tracking-[-0.04em] uppercase w-full flex flex-col sm:flex-row items-center justify-between sm:gap-x-4 md:gap-x-6 lg:gap-x-8">{<span className="block w-full sm:w-auto text-center sm:text-left shrink-0">PATRICK</span>}{<span className="block w-full sm:w-auto text-center sm:text-right shrink-0">DEAR</span>}</h1>}</div>}{<div initial={{
      opacity: 0,
      y: 40
    }} whileInView={{
      opacity: 1,
      y: 0
    }} viewport={{
      once: !1,
      amount: .15
    }} transition={{
      duration: .75,
      delay: .1,
      ease: [.16, 1, .3, 1]
    }} className="relative z-20 w-full px-5 sm:px-8 md:px-12 lg:px-[5.625vw] pt-2 sm:pt-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px] sm:text-[15px] lg:text-[16px] text-white/60">{<p>© 2026 Patrick Dear. All rights reserved.</p>}{<div className="flex items-center gap-4 sm:gap-6 text-white/60">{<a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>}{<span>•</span>}{<a href="#terms" className="hover:text-white transition-colors">Terms of Use</a>}{<span>•</span>}{<a href="#cookies" className="hover:text-white transition-colors">Cookies Policy</a>}</div>}</div>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
      `}</style>}</footer>;
}
```

### Install Dependencies:
(no external dependencies required)

### Update /app/page.tsx:

Replace the contents of /app/page.tsx with:

```tsx
"use client";

import Section01_HeaderHero from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section01_HeaderHero";
import Section02_About from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section02_About";
import Section03_Content from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section03_Content";
import Section04_Works from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section04_Works";
import Section05_Testimonials from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section05_Testimonials";
import Section06_Works from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section06_Works";
import Section07_Services from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section07_Services";
import Section08_About from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section08_About";
import Section09_Content from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section09_Content";
import Section10_FAQ from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section10_FAQ";
import Section11_Footer from "@/components/templates/personal-yoga-trainer-portfolio-patrick/Section11_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Content />
      <Section04_Works />
      <Section05_Testimonials />
      <Section06_Works />
      <Section07_Services />
      <Section08_About />
      <Section09_Content />
      <Section10_FAQ />
      <Section11_Footer />
    </main>
  );
}

```

### Rules:
- Copy each file EXACTLY as provided
- Do NOT modify, refactor, or rename anything
- Do NOT change any Tailwind classes
- Do NOT add features or "improvements"
- Just create the 11 files and update page.tsx