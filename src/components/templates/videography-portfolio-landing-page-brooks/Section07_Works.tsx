// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
n.default.registerPlugin(r.ScrollTrigger);
let l = [{
    id: "01",
    video: "https://cdn.jiro.build/Nathaniel/All%20Images/project%20video%2001.mp4",
    leftTitle: "EVERY FRAME\nA STORY",
    rightTitle: "EVERY STORY\nA MEMORY",
    topLeftTag: "FEATURE FILMS",
    topRightTag: "DOCUMENTARIES",
    paragraph: "CRAFTING CINEMATIC EXPERIENCES THAT CONNECT AND INSPIRE"
  }, {
    id: "02",
    video: "https://cdn.jiro.build/Nathaniel/All%20Images/project%20video%2002.mp4",
    leftTitle: "ETERNAL\nHEROES",
    rightTitle: "POWERFUL\nLEGACY",
    topLeftTag: "COMMERCIAL",
    topRightTag: "CINEMATIC",
    paragraph: "BOLD VISUAL NARRATIVES BUILT FOR GLOBAL BRANDS AND CREATORS"
  }, {
    id: "03",
    video: "https://cdn.jiro.build/Nathaniel/All%20Images/project%20video%2003.mp4",
    leftTitle: "NEXFLOW\nPERSPECTIVE",
    rightTitle: "DYNAMIC\nFLUIDITY",
    topLeftTag: "BRAND FILM",
    topRightTag: "CREATIVE",
    paragraph: "SEAMLESS MOTION DESIGN AND HIGH IMPACT VISUAL STORYTELLING"
  }, {
    id: "04",
    video: "https://cdn.jiro.build/Nathaniel/All%20Images/project%20video%2004.mp4",
    leftTitle: "TURING\nVISION",
    rightTitle: "FUTURE\nHORIZON",
    topLeftTag: "INNOVATION",
    topRightTag: "DOCUMENTARY",
    paragraph: "EXPLORING THE BOUNDARIES OF CREATIVE CINEMATOGRAPHY"
  }, {
    id: "05",
    video: "https://cdn.jiro.build/Nathaniel/All%20Images/project%20video%2005.mp4",
    leftTitle: "UNISTUDIO\nLIVE REEL",
    rightTitle: "UNFORGETTABLE\nSOUNDSCAPE",
    topLeftTag: "MUSIC VIDEO",
    topRightTag: "EVENTS",
    paragraph: "HIGH ENERGY PRODUCTION WITH CAPTIVATING RHYTHM AND LIGHTS"
  }, {
    id: "06",
    video: "https://cdn.jiro.build/Nathaniel/All%20Images/project%20video%2006.mp4",
    leftTitle: "WEBHIRE\nEXPERIENCE",
    rightTitle: "DIGITAL\nDISRUPTION",
    topLeftTag: "CAMPAIGN",
    topRightTag: "COMMERCIAL",
    paragraph: "DISRUPTIVE DIGITAL VISUALS BUILT TO LEAVE A LASTING IMPRESSION"
  }],
  o = [{
    name: "ALL",
    count: "430+"
  }, {
    name: "BRAND FILMS",
    count: "23"
  }, {
    name: "COMMERCIALS",
    count: "63"
  }, {
    name: "DOCUMENTARIES",
    count: "49"
  }, {
    name: "MUSIC VIDEOS",
    count: "105"
  }, {
    name: "EVENT COVERAGE",
    count: "36"
  }];
export default function Section07_Works() {
  let e = useRef(null),
    x = useRef(null),
    [c, p] = useState(0),
    [m, d] = useState(!1),
    [h, f] = useState({
      x: 0,
      y: 0
    }),
    [u, g] = useState(!1);
  useEffect(() => {
    let t = n.default.context(() => {
      e.current && r.ScrollTrigger.create({
        trigger: e.current,
        start: "top top",
        end: () => `+=${window.innerHeight * (l.length - 1)}`,
        pin: !0,
        scrub: !0,
        anticipatePin: 1,
        onUpdate: e => {
          p(Math.min(l.length - 1, Math.floor(e.progress * l.length)));
        }
      });
    }, e);
    return () => t.revert();
  }, []);
  let N = l[c],
    E = l[(c - 1 + l.length) % l.length],
    w = l[(c + 1) % l.length],
    j = useRef(c),
    [v, I] = useState(l[0].video);
  return useEffect(() => {
    j.current !== c && (I(l[j.current].video), j.current = c);
  }, [c]), <section ref={e} id="projects" className="relative w-full h-screen bg-[#0A0A0A] font-['Geist',sans-serif] select-none overflow-hidden">{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap');
      `}</img>}{<div className="w-full h-screen overflow-hidden flex flex-col justify-between items-center bg-[#0A0A0A] text-white p-0">{<div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-[#0A0A0A]">{<video src={v} autoPlay={!0} loop={!0} muted={!0} playsInline={!0} className="absolute inset-0 w-full h-full object-cover z-0" />}{<AnimatePresence mode="sync">{<video initial={{
            clipPath: "inset(0% 50% 0% 50%)",
            scale: 1.05
          }} animate={{
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1
          }} exit={{
            opacity: 1
          }} transition={{
            duration: 1.1,
            ease: [.42, 0, .18, 1]
          }} src={N.video} autoPlay={!0} loop={!0} muted={!0} playsInline={!0} className="absolute inset-0 w-full h-full object-cover z-10" />}</AnimatePresence>}</div>}{<div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 pointer-events-none overflow-hidden">{<AnimatePresence mode="popLayout">{<div initial={{
            y: "-100%"
          }} animate={{
            y: "0%"
          }} exit={{
            y: "-100%"
          }} transition={{
            duration: .85,
            ease: [.42, 0, .18, 1]
          }} className="w-[240px] sm:w-[280px] xl:w-[320px] h-[90px] sm:h-[110px] xl:h-[130px] rounded-b-[4px] overflow-hidden shadow-2xl bg-black/80">{<video src={`${E.video}#t=0.5`} preload="auto" muted={!0} playsInline={!0} className="w-full h-full object-cover" />}</div>}</AnimatePresence>}</div>}{<div className="relative z-20 w-full max-w-[1600px] px-[16px] sm:px-[24px] md:px-[36px] xl:px-[48px] flex flex-col items-center justify-center h-full my-auto pt-[60px] pb-[60px]">{<div className="relative flex flex-col items-center w-full">{<div initial={{
            opacity: 0,
            y: -10
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: !1,
            amount: .2
          }} transition={{
            duration: .6,
            ease: [.16, 1, .3, 1]
          }} className="w-full max-w-[min(580px,82vw)] h-[24px] mb-[12px] flex justify-between items-center px-0 shrink-0">{<span className="text-[rgba(255,255,255,0.75)] font-['Geist',sans-serif] text-[12px] sm:text-[14px] xl:text-[15px] font-medium tracking-[-0.5px] uppercase">{N.topLeftTag}</span>}{<span className="text-[rgba(255,255,255,0.75)] font-['Geist',sans-serif] text-[12px] sm:text-[14px] xl:text-[15px] font-medium tracking-[-0.5px] uppercase">{N.topRightTag}</span>}</div>}{<div className="flex items-center justify-center gap-[16px] sm:gap-[24px] md:gap-[32px] w-full">{<div className="flex-1 flex justify-end text-right min-w-0">{<div initial={{
                opacity: 0,
                x: -20
              }} animate={{
                opacity: 1,
                x: 0
              }} transition={{
                duration: .5,
                ease: [.16, 1, .3, 1]
              }} className="whitespace-pre-line z-20">{<h3 className="text-white font-['Libre_Franklin',sans-serif] text-[18px] sm:text-[28px] md:text-[36px] lg:text-[44px] xl:text-[52px] font-bold leading-[1.05] tracking-[-1.5px] uppercase m-0 p-0 drop-shadow-md">{N.leftTitle}</h3>}</div>}</div>}{<div ref={x} onClick={() => d(!m)} onMouseEnter={() => g(!0)} onMouseLeave={() => g(!1)} onMouseMove={e => {
              if (!x.current) return;
              let t = x.current.getBoundingClientRect();
              f({
                x: e.clientX - t.left,
                y: e.clientY - t.top
              });
            }} animate={{
              width: m ? "100vw" : "min(580px, 82vw)",
              height: m ? "100vh" : "min(376px, 42vh)"
            }} transition={{
              duration: .6,
              ease: [.16, 1, .3, 1]
            }} className={`relative shrink-0 overflow-hidden cursor-pointer bg-transparent rounded-[4px] flex items-center justify-center ${m ? "fixed inset-0 z-50 rounded-none border-none" : "shadow-[0_0_0_9999px_rgba(0,0,0,0.68)] border border-white/10"}`}>{!m && <React.Fragment>{<svg className="absolute top-[8px] left-[8px] w-[18px] sm:w-[22px] h-[18px] sm:h-[22px] text-[#EB3F18] z-30" viewBox="0 0 20 20" fill="none">{<path d="M1 19V1H19" stroke="currentColor" strokeWidth="2" />}</svg>}{<svg className="absolute top-[8px] right-[8px] w-[18px] sm:w-[22px] h-[18px] sm:h-[22px] text-[#EB3F18] z-30" viewBox="0 0 20 20" fill="none">{<path d="M19 19V1H1" stroke="currentColor" strokeWidth="2" />}</svg>}{<svg className="absolute bottom-[8px] left-[8px] w-[18px] sm:w-[22px] h-[18px] sm:h-[22px] text-[#EB3F18] z-30" viewBox="0 0 20 20" fill="none">{<path d="M1 1V19H19" stroke="currentColor" strokeWidth="2" />}</svg>}{<svg className="absolute bottom-[8px] right-[8px] w-[18px] sm:w-[22px] h-[18px] sm:h-[22px] text-white z-30" viewBox="0 0 20 20" fill="none">{<path d="M19 1V19H1" stroke="currentColor" strokeWidth="2" />}</svg>}</React.Fragment>}{u && !m && <div initial={{
                opacity: 0,
                scale: .8
              }} animate={{
                opacity: 1,
                scale: 1
              }} exit={{
                opacity: 0,
                scale: .8
              }} style={{
                position: "absolute",
                left: h.x,
                top: h.y,
                transform: "translate(-50%, -50%)"
              }} className="pointer-events-none z-40 px-[16px] py-[10px] bg-black/75 backdrop-blur-md rounded-full border border-white/30 flex items-center gap-[8px] shadow-2xl">{<span className="text-white font-['Geist',sans-serif] text-[12px] sm:text-[13px] font-medium tracking-tight uppercase whitespace-nowrap">PLAY VIDEO</span>}{<svg className="w-[12px] h-[12px] text-[#EB3F18]" fill="currentColor" viewBox="0 0 24 24">{<path d="M8 5v14l11-7z" />}</svg>}</div>}</div>}{<div className="flex-1 flex justify-start text-left min-w-0">{<div initial={{
                opacity: 0,
                x: 20
              }} animate={{
                opacity: 1,
                x: 0
              }} transition={{
                duration: .5,
                ease: [.16, 1, .3, 1]
              }} className="whitespace-pre-line z-20">{<h3 className="text-white font-['Libre_Franklin',sans-serif] text-[18px] sm:text-[28px] md:text-[36px] lg:text-[44px] xl:text-[52px] font-bold leading-[1.05] tracking-[-1.5px] uppercase m-0 p-0 drop-shadow-md">{N.rightTitle}</h3>}</div>}</div>}</div>}{<div className="h-[52px] min-h-[52px] mt-[12px] flex items-center justify-center shrink-0 w-full">{<p initial={{
              opacity: 0,
              y: 15
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: !1,
              amount: .2
            }} transition={{
              duration: .6,
              ease: [.16, 1, .3, 1]
            }} className="text-[rgba(255,255,255,0.50)] font-['Geist',sans-serif] text-[13px] sm:text-[15px] xl:text-[18px] font-medium leading-[150%] tracking-[-0.54px] uppercase text-center max-w-[580px] m-0">{N.paragraph}</p>}</div>}</div>}</div>}{<div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 pointer-events-none overflow-hidden">{<AnimatePresence mode="popLayout">{<div initial={{
            y: "100%"
          }} animate={{
            y: "0%"
          }} exit={{
            y: "100%"
          }} transition={{
            duration: .85,
            ease: [.42, 0, .18, 1]
          }} className="w-[240px] sm:w-[280px] xl:w-[320px] h-[90px] sm:h-[110px] xl:h-[130px] rounded-t-[4px] overflow-hidden shadow-2xl bg-black/80">{<video src={`${w.video}#t=0.5`} preload="auto" muted={!0} playsInline={!0} className="w-full h-full object-cover" />}</div>}</AnimatePresence>}</div>}{<div className="absolute bottom-0 left-0 right-0 z-30 px-[24px] sm:px-[32px] md:px-[40px] xl:px-[48px] 2xl:px-[64px] pb-[16px] sm:pb-[24px] flex items-end justify-between pointer-events-auto">{<div className="flex items-center gap-[20px] sm:gap-[32px] xl:gap-[48px]">{<div className="flex items-center gap-[12px]">{<button onClick={() => {
              p(e => (e - 1 + l.length) % l.length);
            }} aria-label="Previous Project" className="flex items-center justify-center text-white/60 hover:text-white transition-colors cursor-pointer group">{<svg className="w-[28px] h-[16px] sm:w-[36px] sm:h-[20px] transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 36 20">{<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M35 10H3M11 2L3 10l8 8" />}</svg>}</button>}{<button onClick={() => {
              p(e => (e + 1) % l.length);
            }} aria-label="Next Project" className="flex items-center justify-center text-[#EB3F18] hover:text-[#EB3F18]/80 transition-colors cursor-pointer group">{<svg className="w-[28px] h-[16px] sm:w-[36px] sm:h-[20px] transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 36 20">{<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M1 10h32m-8-8l8 8-8 8" />}</svg>}</button>}</div>}{<span className="text-white/80 font-['Geist',sans-serif] text-[12px] sm:text-[14px] font-medium tracking-tight uppercase">SLIDER {<span className="text-white/40 mx-1">/</span>} PROJECTS</span>}</div>}{<div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !1,
          amount: .2
        }} transition={{
          duration: .7,
          delay: .2,
          ease: [.16, 1, .3, 1]
        }} className="hidden md:flex flex-col items-end gap-[3px] text-right">{o.map((e, s) => <div className={`text-[11px] sm:text-[12px] xl:text-[13px] font-medium tracking-tight uppercase transition-colors cursor-pointer ${0 === s ? "text-white" : "text-white/60 hover:text-white"}`}>{e.name} {<span className="text-[#EB3F18] font-bold">({e.count})</span>}</div>)}</div>}</div>}</div>}</section>;
}