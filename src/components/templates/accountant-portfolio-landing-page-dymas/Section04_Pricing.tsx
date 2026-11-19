// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let l = [{
  number: "#001",
  title: "Clear Financial Reporting",
  description: "I turn complex financial data into clear reports that make business performance easier to understand and act on. I turn complex financial data into clear reports that."
}, {
  number: "#002",
  title: "Smart Tax Planning",
  description: "I plan ahead to reduce avoidable tax pressure, improve efficiency, and keep every filing organized and on track I plan ahead to reduce avoidable tax pressure."
}, {
  number: "#003",
  title: "Accurate Bookkeeping",
  description: "I keep records accurate and up to date so your numbers stay reliable, organized, and ready when you need them. I keep records accurate and up to date so your numbers."
}, {
  number: "#004",
  title: "Practical Business Advisory",
  description: "I connect the numbers to real business decisions, helping you manage cash flow, plan ahead, and grow with confidence manage cash flow, plan ahead, and grow with confidence."
}];
export default function Section04_Pricing() {
  let e = React.useRef(null),
    {
      scrollYProgress: r
    } = framerMotion.useScroll({
      target: e,
      offset: ["start start", "end end"]
    }),
    o = framerMotion.useTransform(r, [0, .12], [0, 1]),
    c = framerMotion.useTransform(r, [0, .12], [16, 0]),
    p = framerMotion.useTransform(c, e => `blur(${e}px)`),
    d = framerMotion.useTransform(r, [0, .12], [60, 0]),
    x = framerMotion.useTransform(r, [.02, .18], [-40, 0]),
    m = framerMotion.useTransform(r, [.02, .18], [0, 1]),
    u = framerMotion.useTransform(r, [.05, .22], [40, 0]),
    f = framerMotion.useTransform(r, [.05, .22], [0, 1]),
    h = framerMotion.useTransform(r, [.15, .3], ["100vh", "0px"]),
    g = framerMotion.useTransform(r, [.15, .25], [0, 1]),
    y = framerMotion.useTransform(r, [.3, .45], ["100vh", "0px"]),
    w = framerMotion.useTransform(r, [.3, .4], [0, 1]),
    b = framerMotion.useTransform(r, [.45, .6], ["100vh", "0px"]),
    E = framerMotion.useTransform(r, [.45, .55], [0, 1]),
    v = framerMotion.useTransform(r, [.6, .75], ["100vh", "0px"]),
    j = framerMotion.useTransform(r, [.6, .7], [0, 1]),
    N = [h, y, b, v],
    k = [g, w, E, j];
  return <React.Fragment>{<script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: "Ethan Dymas Accounting Process",
        description: "4-step approach to clear financial management, tax optimization, and sustainable business growth.",
        step: l.map((e, t) => ({
          "@type": "HowToStep",
          position: t + 1,
          name: e.title,
          text: e.description
        }))
      })
    }} />}{<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Inter+Tight:ital,wght@0,100..900;1,100..900&display=swap" />}{<div ref={e} id="process" className="relative w-full h-[350vh] bg-[#E7E7E7] text-[#1202E7] font-inter-tight">{<div className="sticky top-0 w-full h-screen overflow-hidden bg-[#E7E7E7] flex flex-col justify-between py-4 sm:py-8 lg:py-[40px]">{<div style={{
          opacity: o,
          filter: p,
          y: d
        }} className="relative w-[calc(100%-16px)] sm:w-[calc(100%-32px)] md:w-[calc(100%-32px)] lg:w-[calc(100%-96px)] max-w-[1520px] 2xl:max-w-none mx-auto h-full flex flex-col justify-between items-start isolation-isolate px-4 sm:px-8 lg:px-[32px]">{<div style={{
            x: x,
            opacity: m
          }} className="w-full max-w-[650px] shrink-0 pt-4 lg:pt-8 z-10">{<h2 className="font-big-shoulders font-semibold text-[64px] sm:text-[96px] lg:text-[146px] leading-[110%] tracking-[-0.03em] uppercase text-[#1202E7]">MY APPROACH</h2>}</div>}{<div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">{<div className="relative w-full max-w-[540px] h-[480px] flex items-center justify-center pointer-events-auto">{l.map((e, i) => <div style={{
                top: `${20 * i}px`,
                y: N[i],
                opacity: k[i],
                zIndex: 10 + i
              }} className="absolute inset-x-0 w-full h-[400px] bg-[#E7E7E7] border border-[#1101E7] flex flex-col justify-between shadow-2xl rounded-none">{<div className="w-full h-[64px] px-6 flex items-center gap-2 border-b border-[#1101E7] bg-[#E7E7E7]">{<div className="w-4 h-4 rounded-full bg-[#0809F6] shrink-0" />}{<div className="w-4 h-4 rounded-full bg-[#0809F6] shrink-0" />}</div>}{<div className="p-6 sm:p-8 flex flex-col gap-6 flex-1 justify-between bg-[#E7E7E7]">{<span className="font-big-shoulders font-extrabold text-[24px] leading-[110%] tracking-[-0.03em] uppercase text-[#1202E7]">{e.number}</span>}{<div className="flex flex-col gap-3">{<h3 className="font-big-shoulders font-bold text-[32px] sm:text-[40px] lg:text-[44px] leading-[110%] tracking-[-0.03em] text-[#1202E7]">{e.title}</h3>}{<p className="font-inter-tight font-normal text-[16px] sm:text-[18px] lg:text-[20px] leading-[150%] tracking-[-0.01em] text-[#1202E7]/90 line-clamp-3">{e.description}</p>}</div>}</div>}</div>)}</div>}</div>}{<div className="w-full flex justify-end items-center pb-4 lg:pb-8 z-10">{<p style={{
              x: u,
              opacity: f
            }} className="w-full max-w-[593px] font-big-shoulders font-semibold text-[28px] sm:text-[40px] lg:text-[52px] leading-[120%] tracking-[-0.03em] text-right text-[#1202E7]">I help businesses stay financially clear, organized, and prepared for sustainable growth.</p>}</div>}</div>}</div>}</div>}</React.Fragment>;
}