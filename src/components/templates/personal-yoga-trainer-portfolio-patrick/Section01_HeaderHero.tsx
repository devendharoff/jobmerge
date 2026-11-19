// @ts-nocheck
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
      `}</img>}</header>;
  });