// @ts-nocheck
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
  let e = React.useRef(null),
    {
      scrollYProgress: s
    } = framerMotion.useScroll({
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
  let l = framerMotion.useTransform(i, a, [.1, 1]);
  return <span style={{
    opacity: l
  }} className="inline transition-colors">{e}</span>;
}
function Comp_H() {
  let e = React.useRef(null),
    s = framerMotion.useInView(e, {
      once: !0,
      margin: "-50px"
    }),
    [a, n] = React.useState(0);
  return React.useEffect(() => {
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
      `}</img>}</section>;
}