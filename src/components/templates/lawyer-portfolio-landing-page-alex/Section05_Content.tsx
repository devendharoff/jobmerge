// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useSyncExternalStore } from 'react';
import * as motionMod from 'motion/react';
const a = React;
const n = motionMod;
const o = motionMod;
const r = motionMod;
function Comp_O({
  target: e,
  direction: s,
  isInView: a,
  delay: i = 0,
  loopIfZero: n = !1
}) {
  let Comp_L = [];
  if ("bottom-to-top" === s) {
    if (0 === e && n) Comp_L = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];else for (let t = 0; t <= e; t++) Comp_L.push(t);
  } else for (let t = e; t >= 0; t--) Comp_L.push(t);
  let d = "bottom-to-top" === s,
    c = Comp_L.length,
    x = c - 1,
    f = `${d ? 0 : -(x / c * 100)}%`,
    m = `${d ? -(x / c * 100) : 0}%`;
  return <div className="relative inline-block h-[1.22em] overflow-hidden align-middle select-none">{<div initial={{
      y: f
    }} animate={{
      y: a ? m : f
    }} transition={{
      duration: 1.85,
      delay: i,
      ease: [.16, 1, .3, 1]
    }} className="flex flex-col">{Comp_L.map((e, s) => <span className="h-[1.22em] min-w-[0.58em] flex items-center justify-center leading-[1.22em] px-0.5 text-center bg-gradient-to-b from-[#FFF4CC] via-[#D3AF37] to-[#997722] bg-clip-text text-transparent font-['Antonio'] uppercase">{e}</span>)}</div>}</div>;
}
function Comp_L({
  text: e,
  className: s = "",
  delay: a = 0,
  highlightWord: i = "",
  highlightClass: n = "text-[#D3AF37]"
}) {
  let Comp_O = e.split(" ");
  return <span initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .15
  }} variants={{
    hidden: {},
    visible: {
      transition: {
        staggerChildren: .025,
        delayChildren: a
      }
    }
  }} className={`inline-block ${s}`}>{Comp_O.map((e, s) => {
      let a = i && e.toLowerCase().includes(i.toLowerCase());
      return <span className={`inline-block whitespace-nowrap mr-[0.25em] ${a ? n : ""}`}>{Array.from(e).map((e, s) => <span variants={{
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
        }} className="inline-block">{e}</span>)}</span>;
    })}</span>;
}
export default function Section05_Content() {
  let e = React.useRef(null),
    d = framerMotion.useInView(e, {
      amount: .25,
      once: !1
    });
  return <section ref={e} id="metrics" className="jsx-f33ef652ea0d3543 relative w-full bg-[#0A0A0A] text-[#FBFBFB] py-[90px] pl-0 overflow-hidden select-none">{<style dangerouslySetInnerHTML={{ __html: `@import "https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}` }} />}{<div className="jsx-f33ef652ea0d3543 absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[900px] h-[450px] bg-[#D3AF37]/[0.05] rounded-full blur-[160px] pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 relative z-10 w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 flex flex-col items-center">{<div initial={{
        opacity: 0,
        y: -16
      }} animate={d ? {
        opacity: 1,
        y: 0
      } : {
        opacity: 0,
        y: -16
      }} transition={{
        duration: .7,
        ease: [.16, 1, .3, 1]
      }} className="inline-flex items-center gap-2 mb-8 sm:mb-10 text-xs sm:text-sm tracking-wide font-inter-tight">{<span className="jsx-f33ef652ea0d3543 text-[#D3AF37] text-sm leading-none">✧</span>}{<span className="jsx-f33ef652ea0d3543 text-white/80 font-normal">The {<span className="jsx-f33ef652ea0d3543 text-[#D3AF37] font-medium">Dunny</span>} Way</span>}</div>}{<div className="jsx-f33ef652ea0d3543 relative w-full flex items-center justify-center -mb-2 sm:-mb-4 md:-mb-6 overflow-visible">{<div initial={{
          opacity: 0,
          scale: .96
        }} animate={d ? {
          opacity: 1,
          scale: 1
        } : {
          opacity: 0,
          scale: .96
        }} transition={{
          duration: 1.1,
          ease: [.16, 1, .3, 1]
        }} className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-visible z-0">{<span className="jsx-f33ef652ea0d3543 font-['Antonio'] text-[15vw] sm:text-[14vw] md:text-[13vw] lg:text-[170px] xl:text-[200px] font-bold uppercase tracking-[0.05em] sm:tracking-[0.08em] leading-none text-transparent bg-clip-text bg-gradient-to-b from-[#D3AF37]/25 via-[#D3AF37]/10 to-[#D3AF37]/0 opacity-90 text-center whitespace-nowrap">JUSTICE</span>}</div>}{<div initial={{
          opacity: 0,
          y: 25,
          scale: .94
        }} animate={d ? {
          opacity: 1,
          y: 0,
          scale: 1
        } : {
          opacity: 0,
          y: 25,
          scale: .94
        }} transition={{
          duration: .9,
          delay: .15,
          ease: [.16, 1, .3, 1]
        }} className="relative z-10 w-[140px] h-[180px] sm:w-[170px] sm:h-[220px] md:w-[200px] md:h-[255px] rounded-t-[10px] sm:rounded-t-[14px] overflow-hidden bg-transparent group cursor-pointer">{<default src="https://cdn.jiro.build/Alex/All%20Images/alex%20person%20img%2002.webp" alt="Alex Carter - Senior Legal Counsel" fill={!0} sizes="(max-width: 640px) 150px, (max-width: 1024px) 200px, 220px" className="object-cover object-[center_20%] transition-transform duration-700 ease-out group-hover:scale-[1.04]" style={{
            maskImage: "linear-gradient(to bottom, black 50%, transparent 98%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 50%, transparent 98%)"
          }} referrerPolicy="no-referrer" priority={!0} />}{<div className="jsx-f33ef652ea0d3543 absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/75 to-transparent pointer-events-none" />}</div>}</div>}{<div initial={{
        opacity: 0,
        y: 24
      }} animate={d ? {
        opacity: 1,
        y: 0
      } : {
        opacity: 0,
        y: 24
      }} transition={{
        duration: .85,
        delay: .25,
        ease: [.16, 1, .3, 1]
      }} className="mt-6 sm:mt-8 md:mt-10 text-center max-w-[820px]">{<h2 className="jsx-f33ef652ea0d3543 font-['Antonio'] uppercase tracking-tight font-normal text-[42px] sm:text-[54px] md:text-[66px] lg:text-[76px] leading-[0.96] text-white">{<Comp_L text="You deserve counsel that fights for you" highlightWord="fights" highlightClass="text-[#D3AF37] bg-gradient-to-r from-[#F7E7A9] via-[#D3AF37] to-[#E3C363] bg-clip-text text-transparent" delay={.15} />}</h2>}{<p className="jsx-f33ef652ea0d3543 mt-4 sm:mt-5 text-sm sm:text-base md:text-[17px] text-white/65 font-inter-tight leading-relaxed max-w-[620px] mx-auto">We believe every client, whether an individual or a business, deserves the same level of commitment, clear communication, and a results-driven approach.</p>}</div>}{<div className="jsx-f33ef652ea0d3543 w-full mt-14 sm:mt-18 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-14 text-center">{<div className="jsx-f33ef652ea0d3543 flex flex-col items-center justify-center">{<div className="jsx-f33ef652ea0d3543 relative inline-flex items-center justify-center font-['Antonio'] uppercase font-normal text-6xl sm:text-7xl lg:text-[88px] leading-[1.22em] tracking-tight select-none py-1">{<Comp_O target={1} direction="top-to-bottom" isInView={d} delay={.25} />}{<Comp_O target={5} direction="bottom-to-top" isInView={d} delay={.25} />}{<div className="jsx-f33ef652ea0d3543 relative inline-block h-[1.22em] overflow-hidden align-middle px-0.5">{<span initial={{
                y: "100%",
                opacity: 0
              }} animate={d ? {
                y: "0%",
                opacity: 1
              } : {
                y: "100%",
                opacity: 0
              }} transition={{
                duration: 1.6,
                delay: .35,
                ease: [.16, 1, .3, 1]
              }} className="h-[1.22em] flex items-center justify-center leading-[1.22em] bg-gradient-to-b from-[#FFF4CC] via-[#D3AF37] to-[#997722] bg-clip-text text-transparent">+</span>}</div>}</div>}{<p initial={{
            opacity: 0,
            y: 12
          }} animate={d ? {
            opacity: 1,
            y: 0
          } : {
            opacity: 0,
            y: 12
          }} transition={{
            duration: .9,
            delay: .5,
            ease: [.16, 1, .3, 1]
          }} className="mt-3.5 text-sm sm:text-base text-white/70 font-inter-tight font-normal">Years of Experience</p>}</div>}{<div className="jsx-f33ef652ea0d3543 flex flex-col items-center justify-center">{<div className="jsx-f33ef652ea0d3543 relative inline-flex items-center justify-center font-['Antonio'] uppercase font-normal text-6xl sm:text-7xl lg:text-[88px] leading-[1.22em] tracking-tight select-none py-1">{<Comp_O target={9} direction="top-to-bottom" isInView={d} delay={.35} />}{<Comp_O target={8} direction="bottom-to-top" isInView={d} delay={.35} />}{<div className="jsx-f33ef652ea0d3543 relative inline-block h-[1.22em] overflow-hidden align-middle px-0.5">{<span initial={{
                y: "100%",
                opacity: 0
              }} animate={d ? {
                y: "0%",
                opacity: 1
              } : {
                y: "100%",
                opacity: 0
              }} transition={{
                duration: 1.6,
                delay: .45,
                ease: [.16, 1, .3, 1]
              }} className="h-[1.22em] flex items-center justify-center leading-[1.22em] bg-gradient-to-b from-[#FFF4CC] via-[#D3AF37] to-[#997722] bg-clip-text text-transparent text-[0.8em]">%</span>}</div>}</div>}{<p initial={{
            opacity: 0,
            y: 12
          }} animate={d ? {
            opacity: 1,
            y: 0
          } : {
            opacity: 0,
            y: 12
          }} transition={{
            duration: .9,
            delay: .6,
            ease: [.16, 1, .3, 1]
          }} className="mt-3.5 text-sm sm:text-base text-white/70 font-inter-tight font-normal">Client Success Rate</p>}</div>}{<div className="jsx-f33ef652ea0d3543 flex flex-col items-center justify-center">{<div className="jsx-f33ef652ea0d3543 relative inline-flex items-center justify-center font-['Antonio'] uppercase font-normal text-6xl sm:text-7xl lg:text-[88px] leading-[1.22em] tracking-tight select-none py-1">{<div className="jsx-f33ef652ea0d3543 relative inline-block h-[1.22em] overflow-hidden align-middle px-0.5">{<span initial={{
                y: "-100%",
                opacity: 0
              }} animate={d ? {
                y: "0%",
                opacity: 1
              } : {
                y: "-100%",
                opacity: 0
              }} transition={{
                duration: 1.6,
                delay: .45,
                ease: [.16, 1, .3, 1]
              }} className="h-[1.22em] flex items-center justify-center leading-[1.22em] bg-gradient-to-b from-[#FFF4CC] via-[#D3AF37] to-[#997722] bg-clip-text text-transparent text-[0.85em]">$</span>}</div>}{<Comp_O target={5} direction="top-to-bottom" isInView={d} delay={.45} />}{<Comp_O target={0} direction="bottom-to-top" isInView={d} delay={.45} loopIfZero={!0} />}{<div className="jsx-f33ef652ea0d3543 relative inline-block h-[1.22em] overflow-hidden align-middle px-0.5">{<span initial={{
                y: "100%",
                opacity: 0
              }} animate={d ? {
                y: "0%",
                opacity: 1
              } : {
                y: "100%",
                opacity: 0
              }} transition={{
                duration: 1.6,
                delay: .55,
                ease: [.16, 1, .3, 1]
              }} className="h-[1.22em] flex items-center justify-center leading-[1.22em] bg-gradient-to-b from-[#FFF4CC] via-[#D3AF37] to-[#997722] bg-clip-text text-transparent text-[0.8em]">M+</span>}</div>}</div>}{<p initial={{
            opacity: 0,
            y: 12
          }} animate={d ? {
            opacity: 1,
            y: 0
          } : {
            opacity: 0,
            y: 12
          }} transition={{
            duration: .7,
            delay: .75,
            ease: [.16, 1, .3, 1]
          }} className="mt-3.5 text-sm sm:text-base text-white/70 font-inter-tight font-normal">In Client Recoveries</p>}</div>}</div>}</div>}</section>;
}