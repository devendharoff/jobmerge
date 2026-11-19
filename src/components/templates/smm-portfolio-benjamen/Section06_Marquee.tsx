// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let n = [{
    id: "instagram",
    targetNum: 10,
    suffix: "M+",
    heading: "Total Reach Generated",
    subheading: "Helping brands expand visibility through strategic content, community engagement, and social media growth.",
    bottomText: "Instagram",
    defaultPercent: 93
  }, {
    id: "followers",
    targetNum: 179,
    suffix: "K+",
    heading: "Followers Grown",
    subheading: "Building engaged audiences through platform-specific growth strategies and consistent content execution.",
    bottomText: "Audience Growth",
    defaultPercent: 55
  }, {
    id: "campaigns",
    targetNum: 200,
    suffix: "+",
    heading: "Campaigns Managed",
    subheading: "Delivering measurable results through content marketing, paid campaigns, and performance tracking.",
    bottomText: "Campaigns",
    defaultPercent: 18
  }],
  l = "Track performance, measure engagement, and uncover growth opportunities through data-driven social media insights and audience behavior analysis.".split(" "),
  r = {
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
  o = {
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
  c = ({
    item: e
  }) => {
    var n;
    let l = React.useRef(null),
      r = useInView(l, {
        once: !1,
        amount: .2
      }),
      [o, c] = React.useState(!1),
      [x, d] = React.useState(0),
      p = r ? o ? 100 : e.defaultPercent : 0;
    React.useEffect(() => {
      let t;
      if (!r) return void d(0);
      let a = e.targetNum,
        i = performance.now(),
        s = e => {
          let n = Math.min((e - i) / 1200, 1);
          d(Math.floor(n * (2 - n) * a)), n < 1 ? t = requestAnimationFrame(s) : d(a);
        };
      return t = requestAnimationFrame(s), () => cancelAnimationFrame(t);
    }, [r, o, e.targetNum]);
    let m = "instagram" === (n = e.id) ? 0 : "followers" === n ? 145 : 195 * ("campaigns" === n);
    return <div ref={l} onMouseEnter={() => c(!0)} onMouseLeave={() => c(!1)} className="relative w-full max-w-[352px] lg:max-w-none lg:flex-1 h-[540px] rounded-[28px] border border-[rgba(0,0,0,0.08)] bg-[#F5F5F5] overflow-hidden cursor-pointer select-none transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.04)]">{<div className="absolute inset-0 w-full h-full p-6 sm:p-[32px] overflow-hidden pointer-events-none flex flex-col justify-start text-left z-10 transition-colors duration-500">{<div style={{
          marginTop: `${m}px`
        }} className="flex flex-col justify-start text-left w-full">{<div className="font-shoulders text-[72px] sm:text-[88px] font-medium leading-none tracking-[1.76px] uppercase text-[#000000]">{x}{e.suffix}</div>}{<div className="h-[10px]" />}{<h3 className="font-geist text-[20px] sm:text-[22px] font-semibold leading-[1.5] tracking-[-0.176px] text-[#000000]">{e.heading}</h3>}{<div className="h-[10px]" />}{<p className="font-geist text-[15px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.128px] max-w-[304px] text-[#525252]">{e.subheading}</p>}</div>}{<div className="flex-1 min-h-[20px]" />}{<div className="font-geist text-[20px] sm:text-[22px] font-semibold leading-[1.5] tracking-[-0.176px] text-[#171717]">{e.bottomText}</div>}</div>}{<div animate={{
        height: `${p}%`
      }} transition={{
        type: "spring",
        damping: 35,
        stiffness: 25,
        mass: 1.8
      }} className="absolute bottom-0 left-0 right-0 w-full overflow-visible z-20 pointer-events-none">{<div className="absolute inset-0 bg-black pointer-events-none" />}{<div className="absolute top-0 left-0 right-0 h-[32px] overflow-visible pointer-events-none -translate-y-[96%]">{<svg viewBox="0 0 240 28" className="absolute left-0 w-[200%] h-full fill-black animate-wave-1" preserveAspectRatio="none">{<path d="M0,15 Q30,5 60,15 T120,15 Q150,5 180,15 T240,15 L240,28 L0,28 Z" />}</svg>}{<svg viewBox="0 0 240 28" className="absolute left-0 w-[200%] h-full fill-black opacity-35 animate-wave-2" preserveAspectRatio="none">{<path d="M0,15 Q30,25 60,15 T120,15 Q150,25 180,15 T240,15 L240,28 L0,28 Z" />}</svg>}</div>}</div>}{<div animate={{
        height: `${p}%`
      }} transition={{
        type: "spring",
        damping: 35,
        stiffness: 25,
        mass: 1.8
      }} className="absolute bottom-0 left-0 right-0 w-full overflow-hidden z-30 pointer-events-none">{<div className="absolute bottom-0 left-0 w-full h-[540px] p-6 sm:p-[32px] overflow-hidden pointer-events-none flex flex-col justify-start text-left text-white">{<div style={{
            marginTop: `${m}px`
          }} className="flex flex-col justify-start text-left w-full text-white">{<div className="font-shoulders text-[72px] sm:text-[88px] font-medium leading-none tracking-[1.76px] uppercase">{x}{e.suffix}</div>}{<div className="h-[10px]" />}{<h3 className="font-geist text-[20px] sm:text-[22px] font-semibold leading-[1.5] tracking-[-0.176px]">{e.heading}</h3>}{<div className="h-[10px]" />}{<p className="font-geist text-[15px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.128px] max-w-[304px] text-zinc-300">{e.subheading}</p>}</div>}{<div className="flex-1 min-h-[20px]" />}{<div className="font-geist text-[20px] sm:text-[22px] font-semibold leading-[1.5] tracking-[-0.176px]">{e.bottomText}</div>}</div>}</div>}</div>;
  };
export default function Section06_Marquee() {
  let e = React.useRef(null);
  return <div ref={e} id="results" className="w-full bg-[#FFFFFF] relative overflow-hidden text-[#000000] selection:bg-neutral-100">{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Geist:wght@100..900&family=Inter:ital,wght@0,300..900;1,300..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');
        .font-shoulders { font-family: "Big Shoulders Display", sans-serif !important; }
        .font-geist { font-family: "Geist", sans-serif !important; }
        .font-sans { font-family: "Inter", sans-serif !important; }
        .font-mono { font-family: "JetBrains Mono", monospace !important; }

        @keyframes wave-move-left {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes wave-move-right {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .animate-wave-1 {
          animation: wave-move-left 6s linear infinite;
        }
        .animate-wave-2 {
          animation: wave-move-right 9s linear infinite;
        }
      `}</img>}{<div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-0 lg:gap-[36px]">{<div className="hidden lg:flex w-[186px] flex-shrink-0 border-r border-[rgba(0,0,0,0.10)]" />}{<div className="flex flex-col items-start xl:w-[1090px] w-full pb-[120px] gap-[64px] pt-12 lg:pt-[48px]">{<h2 variants={r} initial="hidden" whileInView="visible" viewport={{
          once: !0,
          margin: "-120px"
        }} className="w-full text-[28px] sm:text-[38px] lg:text-[48px] font-medium leading-[1.3] sm:leading-[1.25] lg:leading-[1.12] tracking-[-1.44px] font-geist text-[#000000] text-left">{<div className="float-left flex items-center gap-[12px] h-[28px] sm:h-[36px] lg:h-[40px] mr-[48px] sm:mr-[72px] select-none">{<div className="w-[12px] h-[12px] rounded-full bg-[rgba(0,0,0,0.15)] flex-shrink-0 animate-pulse" />}{<span className="text-[18px] sm:text-[24px] font-medium tracking-[-0.24px] font-geist leading-none text-[#000000]">Result & Metrics</span>}</div>}{l.map((e, a) => <span className="inline-block whitespace-nowrap mr-[0.25em]">{e.split("").map((e, a) => <span variants={o} className="inline-block">{e}</span>)}</span>)}</h2>}{<div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between w-full lg:w-[1090px] gap-[24px] lg:gap-[16px] mx-auto lg:mx-0">{n.map(e => <Comp_C item={e} />)}</div>}</div>}</div>}</div>;
}