// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = [{
  id: "01",
  number: "01.",
  title: "CINEMATIC VIDEOGRAPHY",
  subheading: "HIGH-QUALITY CINEMATIC VIDEOS THAT TELL YOUR STORY WITH EMOTION, VISUALS, AND PURPOSE.",
  tags: ["PORTRAIT", "HEADSHOT", "LIFESTYLE"],
  image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200"
}, {
  id: "02",
  number: "02.",
  title: "EVENT COVERAGE",
  subheading: "CAPTURING MEMORABLE MOMENTS, CONFERENCES, AND LIVE EXPERIENCES WITH DYNAMIC CINEMATIC FLAIR.",
  tags: ["CONFERENCE", "FESTIVAL", "LIFESTYLE"],
  image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200"
}, {
  id: "03",
  number: "03.",
  title: "COMMERCIAL & BRANDING",
  subheading: "ELEVATING BRANDS WITH STRIKING PROMOTIONAL FILMS AND IMPACTFUL VISUAL STORYTELLING.",
  tags: ["BRAND FILM", "COMMERCIAL", "PRODUCT"],
  image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1200"
}, {
  id: "04",
  number: "04.",
  title: "CREATIVE & MUSIC VIDEOS",
  subheading: "VISUALLY STUNNING MUSIC VIDEOS AND ARTISTIC PROJECTS TAILORED TO DISRUPT AND INSPIRE.",
  tags: ["MUSIC VIDEO", "CREATIVE", "SHORT FILM"],
  image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=1200"
}, {
  id: "05",
  number: "05.",
  title: "DOCUMENTARY & FILM",
  subheading: "DEEP-DIVE DOCUMENTARY PRODUCTION BRINGING REAL-WORLD STORIES AND HUMAN PERSPECTIVES TO LIGHT.",
  tags: ["DOCUMENTARY", "SHORT FILM", "INTERVIEW"],
  image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=1200"
}, {
  id: "06",
  number: "06.",
  title: "POST-PRODUCTION & EDITING",
  subheading: "MASTER LEVEL COLOR GRADING, SOUND DESIGN, AND VFX EDITING TO PERFECT EVERY FRAME.",
  tags: ["COLOR GRADE", "SOUND DESIGN", "VFX EDIT"],
  image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=1200"
}];
export default function Section06_Services() {
  let e = useRef(null),
    [l, o] = useState(0),
    {
      scrollYProgress: x
    } = framerMotion.useScroll({
      target: e,
      offset: ["start start", "end end"]
    });
  framerMotion.useMotionValueEvent(x, "change", e => {
    let t = 1 / r.length,
      s = Math.min(r.length - 1, Math.floor(e / t));
    s !== l && o(s);
  });
  let c = e => {
    o(e);
  };
  return <section ref={e} id="services" style={{
    height: `${100 * r.length}vh`
  }} className="relative w-full bg-[#EB3F18] font-['Geist',sans-serif] select-none">{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap');
      `}</img>}{<div className="sticky top-0 w-full h-screen bg-[#EB3F18] px-[24px] sm:px-[32px] md:px-[40px] xl:px-[48px] 2xl:px-[64px] pt-[36px] sm:pt-[42px] md:pt-[48px] xl:pt-[64px] 2xl:pt-[72px] pb-0 flex items-start justify-center overflow-hidden">{<div className="w-full h-full max-h-[calc(100vh-64px)] flex flex-col lg:flex-row items-stretch justify-between gap-[24px]">{<div className="relative flex-1 h-full min-h-[320px] max-h-[750px] overflow-hidden">{r.map((e, s) => {
            let a = s === l,
              n = s === l + 1,
              r = s < l,
              o = "130%";
            return r ? o = "-105%" : a ? o = "0%" : n && (o = "calc(100% - 75px)"), <div onClick={() => c(s)} animate={{
              y: o,
              scale: a ? 1 : n ? .98 : .95
            }} transition={{
              duration: .7,
              ease: [.16, 1, .3, 1]
            }} style={{
              zIndex: a ? 30 : n ? 20 : r ? 10 : 1,
              height: "calc(100% - 90px)"
            }} className="absolute top-0 left-0 right-0 w-full rounded-[4px] overflow-hidden cursor-pointer shadow-xl">{<img src={e.image} alt={e.title} className={`w-full h-full object-cover transition-all duration-700 ease-out ${a ? "grayscale-0 contrast-100" : "grayscale contrast-125 opacity-80"}`} />}{!a && <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" />}</div>;
          })}</div>}{<div className="w-full lg:w-[475px] shrink-0 py-[16px] lg:py-[32px] xl:py-[64px] flex flex-col items-start justify-start gap-[32px] lg:gap-[48px] xl:gap-[64px] overflow-y-auto no-scrollbar h-full">{r.map((e, s) => {
            let a = s === l;
            return <div onClick={() => c(s)} animate={{
              opacity: a ? 1 : .4
            }} transition={{
              duration: .4,
              ease: "easeInOut"
            }} className="w-full flex flex-col items-start cursor-pointer group transition-all duration-300">{<span className="text-[#0A0A0A] font-['Geist',sans-serif] text-[24px] sm:text-[28px] xl:text-[32px] font-medium leading-[150%] tracking-[-0.96px] uppercase m-0 p-0">{e.number}</span>}{<h3 initial={{
                opacity: 0,
                y: 20
              }} whileInView={{
                opacity: 1,
                y: 0
              }} viewport={{
                once: !1,
                amount: .2
              }} transition={{
                duration: .65,
                ease: [.16, 1, .3, 1]
              }} className="text-[#0A0A0A] font-['Libre_Franklin',sans-serif] text-[32px] sm:text-[42px] md:text-[48px] xl:text-[56px] font-bold leading-none tracking-[-1.68px] uppercase m-0 p-0 mt-0">{e.title}</h3>}{a && <div initial={{
                opacity: 0,
                height: 0
              }} animate={{
                opacity: 1,
                height: "auto"
              }} exit={{
                opacity: 0,
                height: 0
              }} transition={{
                duration: .5,
                ease: [.16, 1, .3, 1]
              }} className="w-full flex flex-col items-start overflow-hidden">{<p className="mt-[12px] text-[rgba(10,10,10,0.70)] font-['Geist',sans-serif] text-[15px] sm:text-[16px] xl:text-[18px] font-medium leading-[150%] tracking-[-0.54px] uppercase max-w-[350px] w-full m-0">{e.subheading}</p>}{<div className="mt-[32px] flex items-center flex-wrap gap-[6px]">{e.tags.map(e => <div className="px-[10px] py-[7px] bg-white/10 flex items-center justify-center gap-[10px] backdrop-blur-xs">{<span className="text-[rgba(10,10,10,0.70)] text-center font-['Geist',sans-serif] text-[14px] sm:text-[16px] xl:text-[18px] font-medium leading-[150%] tracking-[-0.54px] uppercase">{e}</span>}</div>)}</div>}</div>}</div>;
          })}</div>}</div>}</div>}</section>;
}