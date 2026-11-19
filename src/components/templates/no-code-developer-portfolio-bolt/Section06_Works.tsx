// @ts-nocheck
"use client";

import { clsx } from 'clsx';

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_A(...e) {
  return clsx(clsx(e));
}
let n = [{
  number: "01.",
  title: "DISCOVERY",
  description: "Understanding your business goals, current workflow structure, and identifying automation opportunities that improve efficiency and scalability.",
  logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/card%20logo%2001.svg"
}, {
  number: "02.",
  title: "STRATEGY",
  description: "Planning scalable workflows, system architecture, and automation logic tailored to your business operations.",
  logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/card%20logo%2002.svg"
}, {
  number: "03.",
  title: "WIREFRAMING",
  description: "Designing modern digital experiences with clean interfaces, smooth usability, and user-focused layouts built for clarity and performance.",
  logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/card%20logo%2003.svg"
}, {
  number: "04.",
  title: "NO-CODE DEVELOPMENT",
  description: "Developing scalable digital systems using modern no-code tools, fast integrations, and flexible workflow-driven solutions.",
  logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/card%20logo%2004.svg"
}, {
  number: "05.",
  title: "AUTOMATION SETUP",
  description: "Connecting APIs, automations, and AI-powered workflows to streamline repetitive tasks and improve operational efficiency.",
  logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/card%20logo%2005.svg"
}, {
  number: "06.",
  title: "LAUNCH & SCALE",
  description: "Testing, refining, and optimizing the entire system to ensure long-term scalability, performance, and seamless business growth.",
  logo: "https://cdn.jiro.build/Jahid/Random/Portfolio/Michal%20bolt/All%20SVG/card%20logo%2006.svg"
}];
function Comp_R({
  step: e,
  index: s,
  isVisible: l,
  scrollProgress: i
}) {
  let o = .85 / n.length,
    c = .15 + s * o,
    x = c + o,
    d = c + .3 * o,
    p = x - .3 * o,
    m = 1,
    f = 0,
    h = 1;
  if (i < c) m = 0, f = 200, h = .9;else if (i < d) {
    let e = (i - c) / (d - c);
    m = e, f = 200 * (1 - e), h = .9 + .1 * e;
  } else if (i < p) m = 1, f = 0, h = 1;else if (i < x) {
    let e = (i - p) / (x - p);
    m = 1 - e, f = -200 * e, h = 1 - .1 * e;
  } else m = 0, f = -200, h = .9;
  return <div style={{
    opacity: i > .15 ? m : +!!l,
    transform: i > .15 ? `translateY(${f}px) scale(${h})` : `translateY(${60 * !l}px) scale(1)`,
    transition: i > .15 ? "none" : "all 0.6s ease-out",
    transitionDelay: i > .15 ? "0ms" : `${150 * s}ms`,
    zIndex: s + 10
  }} className={Comp_A("absolute inset-0 bg-[#F2EDEA] p-[40px] lg:p-[72px] flex flex-col items-center justify-center gap-[40px] rounded-[4px] shadow-sm text-center")}>{<div className="w-[120px] h-[120px] relative">{<img src={e.logo} alt={e.title} className="absolute inset-0 w-full h-full object-contain" referrerPolicy="no-referrer" />}</div>}{<div className="flex flex-col items-center gap-[12px]">{<span className="font-bebas text-[28px] leading-none text-[#141414] tracking-tight">{e.number}</span>}{<h3 className="font-bebas text-[72px] lg:text-[84px] leading-[0.9] tracking-[-1.5px] text-[#141414] uppercase">{e.title}</h3>}</div>}{<p className="font-inter text-[18px] lg:text-[20px] leading-[1.5] tracking-tight text-[#5F5F5F] max-w-[420px] mx-auto text-balance">{e.description}</p>}</div>;
}

export default Comp_R;
