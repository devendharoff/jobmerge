// @ts-nocheck
"use client";

import { clsx } from 'clsx';

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

function m(...e) {
    return clsx(clsx(e));
  }
  export default (function ({
    className: e
  }) {
    let [x, c] = s.default.useState(null),
      w = [{
        icon: e => <o.Send className={m("w-6 h-6 md:w-[1.4vw] md:h-[1.4vw] lg:w-6 lg:h-6 transition-transform duration-500", e && "translate-x-1 -translate-y-1")} />,
        link: "https://jiro.build/",
        label: "Telegram"
      }, {
        icon: () => <span className="font-inter text-[18px] font-bold">Bē</span>,
        link: "https://www.behance.net/yscalestudio",
        label: "Behance"
      }, {
        icon: () => <d.Linkedin className="w-6 h-6" />,
        link: "https://www.linkedin.com/in/hellomdjahidhasan/",
        label: "Linkedin"
      }];
    return <React.Fragment>{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Bebas+Neue&display=swap" rel="stylesheet" />}{<footer id="footer-01-bolt" className={m("w-full h-auto p-[1.5vw] bg-[#F2EDEA]", e)}>{<div className="w-full bg-[#141414] rounded-[4px] px-[3vw] py-[4vw] md:px-[4vw] md:py-[4vw] flex flex-col items-center overflow-hidden min-h-[70vh] lg:min-h-[85vh] justify-between">{<div className="w-full flex flex-row items-start justify-between mb-[4vw] lg:mb-[5vw]">{<div className="flex items-center gap-[1vw]">{<div className="w-8 h-8 md:w-[2.5vw] md:h-[2.5vw] lg:w-[2vw] lg:h-[2vw] flex items-center justify-center text-[#808080]">{<i.Globe className="w-full h-full" strokeWidth={1.5} />}</div>}{<div className="flex flex-col">{<span className="font-inter text-[10px] md:text-[0.7vw] lg:text-[0.8vw] font-medium text-[#808080] uppercase tracking-wider">EST.</span>}{<span className="font-inter text-[10px] md:text-[0.7vw] lg:text-[0.8vw] font-medium text-[#808080] tracking-wider">2021</span>}</div>}</div>}{<button onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: "smooth"
              });
            }} className="flex flex-col items-center gap-[0.5vw] group cursor-pointer">{<div className="w-10 h-10 md:w-[3vw] md:h-[3vw] lg:w-[3vw] lg:h-[3vw] rounded-full border border-white/10 flex items-center justify-center text-white transition-all duration-500 group-hover:bg-[#F72E0F] group-hover:border-[#F72E0F]">{<a.ArrowUp className="w-5 h-5 md:w-[1vw] md:h-[1vw] lg:w-[1vw] lg:h-[1vw] transition-transform duration-500 group-hover:-translate-y-1" />}</div>}{<div className="flex flex-col items-center">{<span className="font-inter text-[10px] md:text-[0.6vw] lg:text-[0.7vw] font-bold text-white tracking-[0.2em] uppercase leading-tight">BACK</span>}{<span className="font-inter text-[10px] md:text-[0.6vw] lg:text-[0.7vw] font-bold text-white tracking-[0.2em] uppercase leading-tight">TO TOP</span>}</div>}</button>}{<div className="flex items-center gap-[1vw] text-right">{<div className="flex flex-col">{<span className="font-inter text-[10px] md:text-[0.7vw] lg:text-[0.8vw] font-medium text-[#808080] tracking-wider">2026 ©</span>}{<span className="font-inter text-[10px] md:text-[0.7vw] lg:text-[0.8vw] font-medium text-[#808080] uppercase tracking-wider">ALL RIGHTS RESERVED</span>}</div>}{<div className="w-8 h-8 md:w-[2.5vw] md:h-[2.5vw] lg:w-[2vw] lg:h-[2vw] flex items-center justify-center text-[#808080]">{<r className="w-full h-full" strokeWidth={1.5} />}</div>}</div>}</div>}{<div className="w-full flex flex-col items-start mb-[4vw] lg:mb-[5vw]">{<div className="flex items-center gap-[2vw] mb-[2vw]">{<div className="flex items-center">{<span className="font-bebas text-[60px] md:text-[6vw] lg:text-[8vw] leading-none text-white transition-all duration-300">M</span>}{<div className="w-[10px] h-[10px] md:w-[1vw] md:h-[1vw] lg:w-[1.2vw] lg:h-[1.2vw] bg-[#F72E0F] ml-[0.8vw] mt-[1.5vw] md:mt-[1.5vw]" />}</div>}{<h2 className="font-bebas text-[32px] md:text-[3.2vw] lg:text-[4vw] leading-none text-white uppercase tracking-tight ml-[1vw] transition-all duration-300">MICHAL BOLT</h2>}</div>}{<div className="flex flex-row items-stretch gap-[4vw] lg:gap-[4vw]">{<div className="flex flex-col">{<span className="font-inter text-[12px] md:text-[1vw] lg:text-[1vw] text-[#808080] font-medium leading-[1.6] tracking-[-0.3px] uppercase">© MICHAL BOLT</span>}{<span className="font-inter text-[12px] md:text-[1vw] lg:text-[1vw] text-[#808080] font-medium leading-[1.6] tracking-[-0.3px] uppercase">CREATIVE</span>}</div>}{<div className="w-[1px] bg-white/10" />}{<div className="flex flex-col">{<span className="font-inter text-[12px] md:text-[1vw] lg:text-[1vw] text-white font-medium leading-[1.6] tracking-[-0.3px] uppercase">NO-CODE AUTOMATION</span>}{<span className="font-inter text-[12px] md:text-[1vw] lg:text-[1vw] text-white font-medium leading-[1.6] tracking-[-0.3px] uppercase">DESIGNER & BUILDER</span>}</div>}</div>}</div>}{<div className="relative w-full h-[150px] md:h-[15vw] lg:h-[22vh] mb-[4vw] lg:mb-[6vw] flex items-center justify-center overflow-visible">{[...Array(6)].map((e, s) => <motion.div initial={{
              scaleX: .8,
              opacity: 0
            }} animate={{
              scaleX: [.8, 1.1, .8],
              opacity: [.1, .3, .1],
              rotate: [0, +(s % 2 == 0 ? 1 : -1), 0]
            }} transition={{
              duration: 4 + s,
              repeat: 1 / 0,
              ease: "easeInOut"
            }} className={m("absolute w-full h-[2px] blur-[1px]", 0 === s ? "bg-gradient-to-r from-transparent via-[#F72E0F] to-transparent" : 1 === s ? "bg-gradient-to-r from-transparent via-[#F77E0F] to-transparent" : 2 === s ? "bg-gradient-to-r from-transparent via-white to-transparent" : 3 === s ? "bg-gradient-to-r from-transparent via-[#FF6B35] to-transparent" : 4 === s ? "bg-gradient-to-r from-transparent via-[#808080] to-transparent" : "bg-gradient-to-r from-transparent via-[#F72E0F]/50 to-transparent")} style={{
              top: `${45 + 2 * s}%`,
              transform: `scaleY(${1 + .5 * s})`
            }} />)}{<svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">{<defs>{<linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">{<stop offset="0%" stopColor="transparent" />}{<stop offset="40%" stopColor="#F72E0F" />}{<stop offset="60%" stopColor="#F77E0F" />}{<stop offset="100%" stopColor="transparent" />}</linearGradient>}</defs>}{[void 0, void 0, void 0, void 0, void 0].map((e, s) => <motion.path d={`M 0 ${100 + 5 * s} Q ${200 + 50 * s} ${50 - 30 * s}, 400 ${100 + 5 * s} T 800 ${100 + 5 * s}`} fill="none" stroke="url(#waveGradient)" strokeWidth="1.5" initial={{
                pathLength: 0,
                opacity: 0
              }} animate={{
                pathLength: [.8, 1, .8],
                opacity: [.2, .5, .2],
                d: [`M 0 150 Q 400 ${50 + 20 * s}, 800 150 T 1600 150`, `M 0 150 Q 400 ${250 - 20 * s}, 800 150 T 1600 150`, `M 0 150 Q 400 ${50 + 20 * s}, 800 150 T 1600 150`]
              }} transition={{
                duration: 5 + s,
                repeat: 1 / 0,
                ease: "easeInOut"
              }} className="opacity-40" />)}</svg>}</div>}{<div className="w-full flex lg:flex-row flex-col items-end lg:items-center justify-between gap-[10vw] lg:gap-0 mt-auto">{<div className="flex flex-col items-start w-full lg:w-[25%] lg:order-1 order-3">{<div className="flex gap-[1vw] mb-[3vw] lg:mb-[2vw]">{<div className="w-8 h-8 md:w-[2vw] md:h-[2vw] lg:w-[2.2vw] lg:h-[2.2vw] rounded-full border border-white/10 flex items-center justify-center text-[#808080]">{<i.Globe className="w-1/2 h-1/2" />}</div>}{<div className="w-8 h-8 md:w-[2vw] md:h-[2vw] lg:w-[2.2vw] lg:h-[2.2vw] rounded-full border border-white/10 flex items-center justify-center text-[#808080]">{<n.Settings className="w-1/2 h-1/2" />}</div>}</div>}{<p className="font-inter text-[12px] md:text-[1.2vw] lg:text-[0.9vw] leading-[1.6] text-[#808080] max-w-[400px] lg:max-w-[20vw] uppercase font-medium">I DESIGN AND BUILD NO-CODE AUTOMATIONS, WORKFLOWS AND DIGITAL SYSTEMS THAT HELP BUSINESSES GROW.</p>}</div>}{<div className="flex flex-col items-start lg:items-start text-left w-full lg:flex-1 lg:px-[4vw] lg:order-2 order-1">{<h3 className="font-bebas text-[40px] md:text-[5vw] lg:text-[4vw] leading-[0.95] text-white uppercase max-w-full lg:max-w-[25vw]">READY TO TRANSFORM {<span className="text-white">YOUR NEXT BIG</span>} {<span className="text-white/40">IDEA INTO REALITY?</span>}</h3>}</div>}{<div className="w-full lg:w-[30%] flex flex-col items-start lg:items-end lg:order-3 order-2">{<div className="flex flex-col items-start lg:items-end mb-[4vw] lg:mb-[2vw] w-full">{<span className="font-inter text-[10px] md:text-[1vw] lg:text-[0.8vw] font-bold text-[#808080] tracking-[0.2em] uppercase mb-[1vw]">LET'S CONNECT</span>}{<a href="mailto:HELLO@MICHALBOLT.COM" className="font-bebas text-[28px] md:text-[3.5vw] lg:text-[3vw] text-white hover:text-[#F72E0F] transition-colors duration-300 border-b-2 border-white underline-offset-[1vw] decoration-white whitespace-nowrap">HELLO@MICHALBOLT.COM</a>}</div>}{<div className="flex gap-[1vw]">{w.map((e, s) => {
                  let l = null === x ? 0 === s : x === s;
                  return <a href={e.link} target="_blank" rel="noopener noreferrer" onMouseEnter={() => c(s)} onMouseLeave={() => c(null)} className={m("w-[60px] h-[45px] md:w-[6vw] md:h-[4.5vw] lg:w-[5.5vw] lg:h-[4vw] flex items-center justify-center transition-all duration-300", l ? "bg-[#F72E0F] text-white shadow-[0_10px_30px_rgba(247,46,15,0.3)]" : "bg-white/5 text-[#808080]")}>{e.icon(l)}</a>;
                })}</div>}</div>}</div>}</div>}{<style>{`
          #footer-01-bolt .font-bebas { font-family: 'Bebas Neue', sans-serif; }
          #footer-01-bolt .font-inter { font-family: 'Inter', sans-serif; }
        `}</img>}</footer>}</React.Fragment>;
  });