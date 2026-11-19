// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

let d = [{
    id: 1,
    date: "Sep 18, 2026",
    title: "What to Do When You're Served with a Lawsuit",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200&auto=format&fit=crop",
    alt: "Golden scales of justice on mahogany executive desk with law books"
  }, {
    id: 2,
    date: "Sep 12, 2026",
    title: "5 Legal Steps Every Small Business Should Take",
    image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=1200&auto=format&fit=crop",
    alt: "Attorney in tailored suit signing legal documents with fountain pen and gavel"
  }, {
    id: 3,
    date: "Sep 9, 2026",
    title: "Understanding Your Rights during a Criminal Investigation",
    image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1200&auto=format&fit=crop",
    alt: "Bronze Lady Justice statue with balanced scales in dark law library"
  }];
  function u({
    text: e,
    className: r = "",
    delay: i = 0,
    highlightWord: s = "",
    highlightClass: o = "text-[#D3AF37]"
  }) {
    let a = e.split(" ");
    return <motion.span initial="hidden" whileInView="visible" viewport={{
      once: !1,
      amount: .15
    }} variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: .02,
          delayChildren: i
        }
      }
    }} className={`inline-block ${r}`}>{a.map((e, r) => {
        let i = s && e.toLowerCase().includes(s.toLowerCase());
        return <span className={`inline-block whitespace-nowrap mr-[0.25em] ${i ? o : ""}`}>{Array.from(e).map((e, r) => <motion.span variants={{
            hidden: {
              opacity: 0,
              filter: "blur(8px)",
              y: 6
            },
            visible: {
              opacity: 1,
              filter: "blur(0px)",
              y: 0,
              transition: {
                duration: .45,
                ease: [.2, .65, .3, .9]
              }
            }
          }} className="inline-block">{e}</motion.span>)}</span>;
      })}</motion.span>;
  }
  export default (function () {
    let e = useRef(null),
      c = useInView(e, {
        amount: .18,
        once: !1
      });
    return <section ref={e} id="blogs" className="jsx-f33ef652ea0d3543 relative w-full bg-[#0A0A0A] text-[#FBFBFB] py-24 sm:py-32 md:py-36 overflow-hidden select-none">{<style id="f33ef652ea0d3543">{"@import \"https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap\";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}"}</img>}{<div className="jsx-f33ef652ea0d3543 absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[1100px] h-[500px] bg-[#D3AF37]/[0.035] rounded-full blur-[200px] pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 relative z-10 w-full max-w-full px-6 md:px-12 lg:px-[90px]">{<div className="jsx-f33ef652ea0d3543 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 lg:gap-12 mb-12 sm:mb-16 md:mb-20">{<div className="jsx-f33ef652ea0d3543 flex-shrink-0">{<h2 className="jsx-f33ef652ea0d3543 font-['Antonio'] uppercase tracking-tight text-[48px] sm:text-[64px] md:text-[76px] lg:text-[86px] leading-[0.94] text-white">{<u text="Latest Insights" highlightWord="Insights" highlightClass="bg-gradient-to-r from-[#FFF4CC] via-[#D3AF37] to-[#C49826] bg-clip-text text-transparent" delay={.1} />}</h2>}</div>}{<div className="jsx-f33ef652ea0d3543 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 w-full lg:w-auto lg:flex-1 lg:pl-8">{<motion.p initial={{
              opacity: 0,
              y: 24,
              filter: "blur(8px)"
            }} animate={c ? {
              opacity: 1,
              y: 0,
              filter: "blur(0px)"
            } : {
              opacity: 0,
              y: 24,
              filter: "blur(8px)"
            }} transition={{
              duration: .85,
              delay: .12,
              ease: [.16, 1, .3, 1]
            }} className="text-white/70 text-sm sm:text-base font-inter-tight leading-relaxed max-w-sm">Practical legal insights, expert advice, and resources to help you navigate life's legal challenges.</motion.p>}{<motion.a href="#blogs" initial={{
              opacity: 0,
              x: 20,
              filter: "blur(8px)"
            }} animate={c ? {
              opacity: 1,
              x: 0,
              filter: "blur(0px)"
            } : {
              opacity: 0,
              x: 20,
              filter: "blur(8px)"
            }} transition={{
              duration: .85,
              delay: .18,
              ease: [.16, 1, .3, 1]
            }} className="group inline-flex items-center gap-2.5 text-white/90 hover:text-[#D3AF37] transition-all duration-300 text-sm sm:text-[15px] font-medium font-inter-tight cursor-pointer py-1">{<a.CornerDownRight className="w-4 h-4 text-[#D3AF37] transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-0.5" />}{<span className="jsx-f33ef652ea0d3543 tracking-wide">Check out more</span>}</motion.a>}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] items-stretch">{<motion.article initial={{
            opacity: 0,
            y: 40,
            filter: "blur(12px)"
          }} animate={c ? {
            opacity: 1,
            y: 0,
            filter: "blur(0px)"
          } : {
            opacity: 0,
            y: 40,
            filter: "blur(12px)"
          }} transition={{
            duration: .9,
            delay: .22,
            ease: [.16, 1, .3, 1]
          }} className="group flex flex-col cursor-pointer">{<div className="jsx-f33ef652ea0d3543 relative w-full aspect-[16/10.5] rounded-[20px] sm:rounded-[24px] overflow-hidden bg-[#141414] border border-white/[0.08] shadow-[0_12px_36px_rgba(0,0,0,0.6)] group-hover:border-[#D3AF37]/40 group-hover:shadow-[0_16px_44px_rgba(211,175,55,0.12)] transition-all duration-500">{<img src={d[0].image} alt={d[0].alt} fill={!0} sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px" className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]" priority={!0} referrerPolicy="no-referrer" />}{<div className="jsx-f33ef652ea0d3543 absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 absolute top-4 right-4 sm:top-5 sm:right-5 w-4 h-4 sm:w-5 sm:h-5 pointer-events-none">{<div className="jsx-f33ef652ea0d3543 absolute top-0 right-0 w-full h-[2px] bg-[#D3AF37] shadow-[0_0_8px_#D3AF37]" />}{<div className="jsx-f33ef652ea0d3543 absolute top-0 right-0 h-full w-[2px] bg-[#D3AF37] shadow-[0_0_8px_#D3AF37]" />}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 pt-4 sm:pt-5 flex flex-col items-start flex-1 justify-between">{<div className="jsx-f33ef652ea0d3543">{<time className="jsx-f33ef652ea0d3543 text-white/50 text-xs sm:text-[13px] font-inter-tight font-normal tracking-wide">{d[0].date}</time>}{<h3 className="jsx-f33ef652ea0d3543 font-['Antonio'] uppercase tracking-tight text-xl sm:text-2xl lg:text-[25px] leading-[1.1] text-white group-hover:text-[#D3AF37] transition-colors duration-300 mt-2">{<u text={d[0].title} delay={.15} />}</h3>}</div>}{<button type="button" className="jsx-f33ef652ea0d3543 mt-4 sm:mt-5 px-5 py-1.5 rounded-full border border-white/20 group-hover:border-[#D3AF37] bg-transparent group-hover:bg-[#D3AF37]/10 text-white/90 group-hover:text-[#D3AF37] text-xs sm:text-sm font-medium font-inter-tight transition-all duration-300 active:scale-95 cursor-pointer inline-flex items-center gap-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.4)]">{<span className="jsx-f33ef652ea0d3543">Read More</span>}{<l.ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />}</button>}</div>}</motion.article>}{<motion.article initial={{
            opacity: 0,
            y: 40,
            filter: "blur(12px)"
          }} animate={c ? {
            opacity: 1,
            y: 0,
            filter: "blur(0px)"
          } : {
            opacity: 0,
            y: 40,
            filter: "blur(12px)"
          }} transition={{
            duration: .9,
            delay: .32,
            ease: [.16, 1, .3, 1]
          }} className="group flex flex-col cursor-pointer">{<div className="jsx-f33ef652ea0d3543 relative w-full aspect-[16/10.5] rounded-[20px] sm:rounded-[24px] overflow-hidden bg-[#141414] border border-white/[0.08] shadow-[0_12px_36px_rgba(0,0,0,0.6)] group-hover:border-[#D3AF37]/40 group-hover:shadow-[0_16px_44px_rgba(211,175,55,0.12)] transition-all duration-500">{<img src={d[1].image} alt={d[1].alt} fill={!0} sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px" className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]" referrerPolicy="no-referrer" />}{<div className="jsx-f33ef652ea0d3543 absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 absolute top-4 right-4 sm:top-5 sm:right-5 w-4 h-4 sm:w-5 sm:h-5 pointer-events-none">{<div className="jsx-f33ef652ea0d3543 absolute top-0 right-0 w-full h-[2px] bg-[#D3AF37] shadow-[0_0_8px_#D3AF37]" />}{<div className="jsx-f33ef652ea0d3543 absolute top-0 right-0 h-full w-[2px] bg-[#D3AF37] shadow-[0_0_8px_#D3AF37]" />}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 pt-4 sm:pt-5 flex flex-col items-start flex-1 justify-between">{<div className="jsx-f33ef652ea0d3543">{<time className="jsx-f33ef652ea0d3543 text-white/50 text-xs sm:text-[13px] font-inter-tight font-normal tracking-wide">{d[1].date}</time>}{<h3 className="jsx-f33ef652ea0d3543 font-['Antonio'] uppercase tracking-tight text-xl sm:text-2xl lg:text-[25px] leading-[1.1] text-white group-hover:text-[#D3AF37] transition-colors duration-300 mt-2">{<u text={d[1].title} delay={.2} />}</h3>}</div>}{<button type="button" className="jsx-f33ef652ea0d3543 mt-4 sm:mt-5 px-5 py-1.5 rounded-full border border-white/20 group-hover:border-[#D3AF37] bg-transparent group-hover:bg-[#D3AF37]/10 text-white/90 group-hover:text-[#D3AF37] text-xs sm:text-sm font-medium font-inter-tight transition-all duration-300 active:scale-95 cursor-pointer inline-flex items-center gap-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.4)]">{<span className="jsx-f33ef652ea0d3543">Read More</span>}{<l.ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />}</button>}</div>}</motion.article>}{<motion.article initial={{
            opacity: 0,
            y: 40,
            filter: "blur(12px)"
          }} animate={c ? {
            opacity: 1,
            y: 0,
            filter: "blur(0px)"
          } : {
            opacity: 0,
            y: 40,
            filter: "blur(12px)"
          }} transition={{
            duration: .9,
            delay: .42,
            ease: [.16, 1, .3, 1]
          }} className="group flex flex-col cursor-pointer">{<div className="jsx-f33ef652ea0d3543 relative w-full aspect-[16/10.5] rounded-[20px] sm:rounded-[24px] overflow-hidden bg-[#141414] border border-white/[0.08] shadow-[0_12px_36px_rgba(0,0,0,0.6)] group-hover:border-[#D3AF37]/40 group-hover:shadow-[0_16px_44px_rgba(211,175,55,0.12)] transition-all duration-500">{<img src={d[2].image} alt={d[2].alt} fill={!0} sizes="(max-width: 1024px) 100vw, 320px" className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]" referrerPolicy="no-referrer" />}{<div className="jsx-f33ef652ea0d3543 absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 absolute top-4 right-4 sm:top-5 sm:right-5 w-4 h-4 sm:w-5 sm:h-5 pointer-events-none">{<div className="jsx-f33ef652ea0d3543 absolute top-0 right-0 w-full h-[2px] bg-[#D3AF37] shadow-[0_0_8px_#D3AF37]" />}{<div className="jsx-f33ef652ea0d3543 absolute top-0 right-0 h-full w-[2px] bg-[#D3AF37] shadow-[0_0_8px_#D3AF37]" />}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 pt-4 sm:pt-5 flex flex-col items-start">{<time className="jsx-f33ef652ea0d3543 text-white/50 text-xs sm:text-[13px] font-inter-tight font-normal tracking-wide">{d[2].date}</time>}{<h3 className="jsx-f33ef652ea0d3543 font-['Antonio'] uppercase tracking-tight text-xl sm:text-2xl lg:text-[25px] leading-[1.1] text-white group-hover:text-[#D3AF37] transition-colors duration-300 mt-2">{<u text={d[2].title} delay={.25} />}</h3>}{<button type="button" className="jsx-f33ef652ea0d3543 mt-4 sm:mt-5 px-5 py-1.5 rounded-full border border-white/20 group-hover:border-[#D3AF37] bg-transparent group-hover:bg-[#D3AF37]/10 text-white/90 group-hover:text-[#D3AF37] text-xs sm:text-sm font-medium font-inter-tight transition-all duration-300 active:scale-95 cursor-pointer inline-flex items-center gap-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.4)]">{<span className="jsx-f33ef652ea0d3543">Read More</span>}{<l.ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />}</button>}</div>}</motion.article>}</div>}</div>}</section>;
  });