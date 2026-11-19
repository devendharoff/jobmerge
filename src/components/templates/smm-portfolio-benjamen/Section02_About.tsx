// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let l = (...e) => e.filter(Boolean).join(" "),
  r = "I help brands grow through strategic content, social media marketing, and audience engagement—creating systems that turn visibility into measurable growth.".split(" "),
  o = {
    hidden: {
      opacity: 1
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: .012,
        delayChildren: .15
      }
    }
  },
  c = {
    hidden: {
      opacity: 0,
      y: 15
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 24,
        stiffness: 150
      }
    }
  },
  x = {
    hidden: {
      opacity: 0,
      y: 30
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: .8,
        ease: [.16, 1, .3, 1],
        delay: .35
      }
    }
  };
export default function Section02_About() {
  let e = React.useRef(null),
    d = React.useRef(null),
    [p, m] = React.useState(!0),
    [f, h] = React.useState(!1),
    [g, u] = React.useState(!1),
    [b, w] = React.useState(!1),
    [v, j] = React.useState(!1),
    [y, N] = React.useState(!1),
    [k, A] = React.useState(0),
    [I, S] = React.useState(!1);
  React.useEffect(() => {
    let e = () => {
      m(window.innerWidth >= 1024);
    };
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []);
  let {
      scrollYProgress: E
    } = useScroll({
      target: d,
      offset: ["start end", "end start"]
    }),
    B = framerMotion.useTransform(E, [0, .25], [-70, 0]),
    M = framerMotion.useTransform(E, [0, .25], [.85, 1]),
    R = framerMotion.useTransform(E, [0, .22, .35, .55], [0, 1, 1, 0]),
    _ = framerMotion.useTransform(E, [0, .22], [0, 1]),
    F = framerMotion.useTransform(E, [.35, .65], [320, 0]),
    C = framerMotion.useTransform(E, [.35, .65], [16, 0]),
    T = framerMotion.useTransform(E, [.35, .65], [418, 1090]),
    L = framerMotion.useTransform(E, [.35, .65], [320, 740]),
    G = framerMotion.useTransform(E, [.35, .65], [16, 24]),
    J = framerMotion.useTransform(E, [.38, .58], [0, 1]);
  React.useEffect(() => E.onChange(e => {
    e > .35 && e < .85 ? N(!0) : N(!1);
  }), [E]);
  let V = React.useRef(null),
    D = React.useRef(null);
  return React.useEffect(() => {
    V.current && (y ? V.current.play().catch(() => {}) : V.current.pause());
  }, [y]), React.useEffect(() => {
    D.current && D.current.play().catch(() => {});
  }, []), <div ref={e} id="about" className="w-full bg-[#FFFFFF] relative overflow-hidden text-[#000000] selection:bg-neutral-100">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Geist:wght@100..900&family=Inter:ital,wght@0,300..900;1,300..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');
        .font-shoulders { font-family: "Big Shoulders Display", sans-serif !important; }
        .font-geist { font-family: "Geist", sans-serif !important; }
        .font-sans { font-family: "Inter", sans-serif !important; }
        .font-mono { font-family: "JetBrains Mono", monospace !important; }
      `
    }} />}{<div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-0 lg:gap-[36px]">{<div className="hidden lg:flex w-[186px] flex-shrink-0 border-r border-[rgba(0,0,0,0.10)]" />}{<div className="flex flex-col items-start xl:w-[1090px] w-full pb-[96px] gap-[64px] pt-8 lg:pt-[12px]">{<h2 variants={o} initial="hidden" whileInView="visible" viewport={{
          once: !0,
          margin: "-120px"
        }} className="w-full text-[28px] sm:text-[38px] lg:text-[48px] font-medium leading-[1.3] sm:leading-[1.25] lg:leading-[1.12] tracking-[-1.44px] font-geist text-[#000000] text-left">{<div className="float-left flex items-center gap-[12px] h-[28px] sm:h-[36px] lg:h-[40px] mr-[48px] sm:mr-[72px] select-none">{<div className="w-[12px] h-[12px] rounded-full bg-[rgba(0,0,0,0.15)] flex-shrink-0 animate-pulse" />}{<span className="text-[18px] sm:text-[24px] font-medium tracking-[-0.24px] font-geist leading-none text-[#000000]">About</span>}</div>}{r.map((e, a) => <span className="inline-block whitespace-nowrap mr-[0.25em]">{e.split("").map((e, a) => <span variants={c} className="inline-block">{e}</span>)}</span>)}</h2>}{<div initial="hidden" whileInView="visible" onViewportEnter={() => {
          if (I) return;
          S(!0);
          let e = 0,
            t = setInterval(() => {
              A(e += 1), e >= 78 && clearInterval(t);
            }, Math.floor(15.384615384615385));
        }} viewport={{
          once: !0,
          margin: "-100px"
        }} className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-[40px] w-full max-w-[940px]">{<span className="text-[110px] md:text-[148px] font-medium leading-none tracking-[2.96px] font-shoulders uppercase text-[#000000] select-none min-w-[200px] tabular-nums">{k}+</span>}{<p variants={x} className="max-w-[703px] w-full text-[18px] md:text-[24px] font-medium leading-normal tracking-[-0.24px] font-geist text-[rgba(0,0,0,0.80)]">Brands, startups, and personal brands have trusted my strategies to improve reach, engagement, and online visibility.</p>}</div>}{<div ref={d} className="w-full relative mt-4 select-none" style={{
          perspective: "1200px"
        }}>{p ? <div className="relative w-full flex flex-col items-end">{<div className="flex items-center justify-start h-[320px] w-full relative overflow-visible">{<div style={{
                width: F,
                opacity: R,
                marginRight: C,
                rotateX: B,
                scale: M,
                transformOrigin: "top center"
              }} className="h-[320px] rounded-[16px] bg-[#f5f5f7] overflow-hidden border border-neutral-100 flex-shrink-0">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/about%20me%2001.png" alt="Benjamen Cavalon profile mockup" className="w-full h-full object-cover" referrerPolicy="no-referrer" />}</div>}{<div style={{
                width: T,
                height: L,
                borderRadius: G,
                rotateX: B,
                scale: M,
                opacity: _,
                transformOrigin: "top center"
              }} className={l("relative overflow-hidden border border-neutral-100 flex-shrink-0 z-20 group transition-shadow duration-500", "bg-[#FAF9F6]")}>{<video ref={D} autoPlay={!0} muted={!0} loop={!0} playsInline={!0} className="absolute inset-0 w-full h-full object-cover z-0" src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/about%20me%2002.mp4" />}{<div style={{
                  opacity: J
                }} className="absolute inset-0 w-full h-full bg-[#000000] z-10">{<video ref={V} muted={!0} loop={!0} playsInline={!0} className="w-full h-full object-cover" src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/about%20me%2002.mp4" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 pointer-events-none" />}</div>}{<div style={{
                  opacity: J
                }} className="absolute inset-0 items-center justify-center flex z-30 pointer-events-none">{<button onMouseEnter={() => w(!0)} onMouseLeave={() => {
                    w(!1), j(!1);
                  }} onMouseDown={() => j(!0)} onMouseUp={() => j(!1)} className={l("pointer-events-auto flex items-center gap-[12px] px-6 py-4 rounded-full bg-white text-[#000000] font-medium text-[16px] tracking-[-0.128px] font-sans cursor-pointer transition-all duration-300", "shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_44px_rgba(0,0,0,0.18)] active:shadow-[0_4px_12px_rgba(0,0,0,0.06)]", "transform hover:-translate-y-[2px] active:translate-y-[1px]")}>{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[180px]">{<span animate={{
                        y: v ? -20 : b ? -24 : 0,
                        rotateX: v ? -45 : b ? -90 : 0,
                        opacity: +!b
                      }} transition={{
                        duration: .35,
                        ease: [.16, 1, .3, 1]
                      }} className="inline-block origin-top whitespace-nowrap leading-none">See Campaign Results</span>}{<span initial={{
                        y: 24,
                        rotateX: 90,
                        opacity: 0
                      }} animate={{
                        y: v ? 0 : 24 * !b,
                        rotateX: v ? 0 : 90 * !b,
                        opacity: +!!b
                      }} transition={{
                        duration: .35,
                        ease: [.16, 1, .3, 1]
                      }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none">See Campaign Results</span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" className="invert" animate={{
                        x: v || b ? [0, 20, -20, 0] : 0,
                        y: v || b ? [0, -20, 20, 0] : 0,
                        opacity: b || v ? [1, 0, 0, 1] : 1
                      }} transition={{
                        duration: .45,
                        ease: [.16, 1, .3, 1]
                      }} />}</div>}</button>}</div>}</div>}{<div style={{
                width: F,
                opacity: R,
                marginLeft: C,
                rotateX: B,
                scale: M,
                transformOrigin: "top center"
              }} className="h-[320px] rounded-[16px] bg-[#f5f5f7] overflow-hidden border border-neutral-100 flex-shrink-0">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/about%20me%2003.png" alt="Benjamen content planning desk" className="w-full h-full object-cover" referrerPolicy="no-referrer" />}</div>}</div>}{<div className="relative mt-6 mr-0 flex justify-end w-full">{<button onMouseEnter={() => h(!0)} onMouseLeave={() => {
                h(!1), u(!1);
              }} onMouseDown={() => u(!0)} onMouseUp={() => u(!1)} className={l("flex items-center gap-[12px] px-6 py-4 rounded-full bg-[#000000] text-white font-medium text-[16px] tracking-[-0.128px] font-sans cursor-pointer transition-all duration-300", "shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] active:shadow-[0_2px_4px_rgba(0,0,0,0.02)]", "transform hover:-translate-y-[2px] active:translate-y-[1px]")}>{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[124px]">{<span animate={{
                    y: g ? -20 : f ? -24 : 0,
                    rotateX: g ? -45 : f ? -90 : 0,
                    opacity: +!f
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="inline-block origin-top whitespace-nowrap leading-none">More About Me</span>}{<span initial={{
                    y: 24,
                    rotateX: 90,
                    opacity: 0
                  }} animate={{
                    y: g ? 0 : 24 * !f,
                    rotateX: g ? 0 : 90 * !f,
                    opacity: +!!f
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none">More About Me</span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" animate={{
                    x: g || f ? [0, 20, -20, 0] : 0,
                    y: g || f ? [0, -20, 20, 0] : 0,
                    opacity: f || g ? [1, 0, 0, 1] : 1
                  }} transition={{
                    duration: .45,
                    ease: [.16, 1, .3, 1]
                  }} className="w-[20px] h-[20px]" />}</div>}</button>}</div>}</div> : <div className="flex flex-col gap-8 w-full">{<div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">{<div initial={{
                opacity: 0,
                y: 30
              }} whileInView={{
                opacity: 1,
                y: 0
              }} viewport={{
                once: !0,
                margin: "-100px"
              }} transition={{
                duration: .6
              }} className="h-[300px] sm:h-[350px] w-full rounded-[16px] overflow-hidden border border-neutral-100 shadow-sm">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/about%20me%2001.png" alt="Benjamen representation grid" className="w-full h-full object-cover" referrerPolicy="no-referrer" />}</div>}{<div initial={{
                opacity: 0,
                y: 30
              }} whileInView={{
                opacity: 1,
                y: 0
              }} viewport={{
                once: !0,
                margin: "-100px"
              }} transition={{
                duration: .6
              }} className="h-[300px] sm:h-[350px] w-full rounded-[16px] overflow-hidden border border-neutral-100 shadow-sm">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/about%20me%2003.png" alt="Benjamen workspace layout" className="w-full h-full object-cover" referrerPolicy="no-referrer" />}</div>}</div>}{<div initial={{
              opacity: 0,
              scale: .95
            }} whileInView={{
              opacity: 1,
              scale: 1
            }} viewport={{
              once: !0
            }} transition={{
              duration: .7
            }} className="relative w-full h-[320px] sm:h-[480px] rounded-[16px] overflow-hidden bg-black border border-neutral-200 shadow-lg group">{<video autoPlay={!0} muted={!0} loop={!0} playsInline={!0} className="w-full h-full object-cover" src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/about%20me%2002.mp4" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />}{<div className="absolute inset-0 items-center justify-center flex z-30">{<button onMouseEnter={() => w(!0)} onMouseLeave={() => w(!1)} className={l("flex items-center gap-[10px] px-5 py-3 rounded-full bg-white text-[#000000] font-medium text-[15px] font-sans active:scale-95 transition-transform duration-200 shadow-lg")}>{<span>See Campaign Results</span>}{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" className="w-[18px] h-[18px] invert" />}</button>}</div>}</div>}{<div className="flex w-full justify-center">{<button onMouseEnter={() => h(!0)} onMouseLeave={() => {
                h(!1), u(!1);
              }} onMouseDown={() => u(!0)} onMouseUp={() => u(!1)} className={l("flex items-center gap-[12px] px-6 py-4 rounded-full bg-[#000000] text-white font-medium text-[16px] font-sans h-[48px] cursor-pointer transition-all duration-300", "shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] active:shadow-[0_2px_4px_rgba(0,0,0,0.02)]", "transform hover:-translate-y-[2px] active:translate-y-[1px]")}>{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[120px]">{<span animate={{
                    y: g ? -20 : f ? -24 : 0,
                    rotateX: g ? -45 : f ? -90 : 0,
                    opacity: +!f
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="inline-block origin-top whitespace-nowrap leading-none">More About Me</span>}{<span initial={{
                    y: 24,
                    rotateX: 90,
                    opacity: 0
                  }} animate={{
                    y: g ? 0 : 24 * !f,
                    rotateX: g ? 0 : 90 * !f,
                    opacity: +!!f
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none text-center">More About Me</span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" animate={{
                    x: g || f ? [0, 20, -20, 0] : 0,
                    y: g || f ? [0, -20, 20, 0] : 0,
                    opacity: f || g ? [1, 0, 0, 1] : 1
                  }} transition={{
                    duration: .45,
                    ease: [.16, 1, .3, 1]
                  }} className="w-[20px] h-[20px] absolute inset-0" />}</div>}</button>}</div>}</div>}</div>}</div>}</div>}</div>;
}