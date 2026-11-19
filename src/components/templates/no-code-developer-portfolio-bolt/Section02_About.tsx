// @ts-nocheck
"use client";

import { clsx } from 'clsx';

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_O(...e) {
  return clsx(clsx(e));
}
let c = [{
    image: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20Images/man%20image.png",
    label: "No-Code First",
    text: "I build scalable no-code systems and smart automations that help startups move faster & grow smarter.",
    number: "01"
  }, {
    image: "https://images.unsplash.com/photo-1542641728-6ca359b085f4?q=80&w=1000&auto=format&fit=crop",
    label: "Digital Strategy",
    text: "Transforming complex business requirements into elegant digital solutions that scale with your growth.",
    number: "02"
  }, {
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
    label: "Future Proof",
    text: "Providing the technical foundation that ensures your business stays ahead of the curve in an AI-driven world.",
    number: "03"
  }],
  x = ({
    card: e,
    index: n,
    scrollYProgress: r
  }) => {
    let [Comp_O, x] = s.default.useState(!1);
    s.default.useEffect(() => {
      x(!0);
    }, []);
    let d = n / c.length,
      p = Comp_O && window.innerWidth >= 1024,
      m = framerMotion.useScroll().scrollYProgress,
      f = r || m,
      h = framerMotion.useTransform(f, 0 === n ? [0, 1] : [Math.max(0, d - .15), Math.min(1, d), 1], 0 === n ? [0, 0] : [1e3 * !!p, 0, 0]),
      g = framerMotion.useTransform(f, 0 === n ? [0, 1] : [Math.max(0, d - .15), Math.min(1, d), 1], 0 === n ? [1, 1] : [0, 1, 1]);
    return <div style={{
      x: p ? h : 0,
      opacity: p ? g : 1,
      zIndex: n + 10
    }} className="relative lg:absolute right-0 top-0 w-full lg:w-[868px] h-[500px] bg-[#141414] p-8 lg:px-[44px] lg:py-[40px] flex flex-col items-start overflow-hidden group flex-shrink-0">{<div className="absolute inset-0 opacity-[0.05] pointer-events-none z-0" style={{
        background: "repeating-linear-gradient(45deg, #FFF 0, #FFF 1px, transparent 1px, transparent 12px)"
      }} />}{<span className="absolute right-[-10px] bottom-[-60px] lg:right-[-20px] lg:bottom-[-100px] text-[#F72E0F] font-cousine text-[200px] lg:text-[456px] font-bold leading-none tracking-[-10px] lg:tracking-[-34.41px] select-none z-[1] opacity-90">{e.number}</span>}{<div className="relative z-10 w-full h-full flex flex-col justify-between">{<div className="w-full flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-4">{<div className="relative w-full lg:w-auto">{<div className="w-[280px] lg:w-[313px] h-[180px] lg:h-[188px] rounded-[100px] overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-500 border border-white/10">{<img src={e.image} alt={e.label} className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" />}</div>}{<div className="absolute top-1/2 -right-4 -translate-y-1/2 select-none">{<img src="https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/star%20element%20bolt.svg" alt="logo" width={40} height={40} className="w-[36px] lg:w-[48px] h-auto grayscale brightness-200 invert" referrerPolicy="no-referrer" />}</div>}</div>}{<div className="text-left lg:text-right mt-2 lg:mt-0">{<h3 className="font-bebas text-[32px] lg:text-[38px] font-normal leading-none tracking-tight text-[#F72E0F] uppercase">{e.label}</h3>}</div>}</div>}{<div className="w-full mt-auto max-w-[480px]">{<p className="font-inter text-[20px] lg:text-[26px] font-normal lg:font-medium leading-tight lg:leading-[34px] tracking-tight text-[#E6E6E6]">{e.text}</p>}</div>}</div>}</div>;
  },
  d = () => {
    let [e, i] = s.default.useState(!1),
      a = ["NO-CODE", "AUTOMATE REPETITIVE WORK", "SCALABLE DIGITAL SYSTEMS", "BUILT TO GROW WITH YOUR BUSINESS"];
    return <div className="relative w-full overflow-hidden whitespace-nowrap py-4" onMouseEnter={() => i(!0)} onMouseLeave={() => i(!1)}>{<div animate={e ? {
        x: 0
      } : {
        x: [0, -1e3]
      }} transition={{
        duration: 20,
        repeat: 1 / 0,
        ease: "linear"
      }} className="inline-flex items-center gap-12">{[void 0, void 0, void 0, void 0].map((l, i) => <div className="flex items-center gap-12">{a.map((l, i) => <React.Fragment>{<span className={Comp_O("font-bebas text-[48px] font-normal leading-[44px] tracking-[-0.48px] uppercase transition-colors duration-300", e ? "text-[#141414]" : "text-[#F72E0F]")}>{l}</span>}{<div className="relative w-[42px] h-[40px] flex-shrink-0">{<img src="https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/star%20element%20bolt.svg" alt="separator" className={Comp_O("absolute inset-0 w-full h-full transition-all duration-300", e ? "brightness-0" : "")} referrerPolicy="no-referrer" />}</div>}</React.Fragment>)}</div>)}</div>}</div>;
  };

export default Comp_O;
