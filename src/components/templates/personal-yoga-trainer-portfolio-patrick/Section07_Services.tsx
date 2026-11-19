// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_L({
  children: e,
  className: i = ""
}) {
  return <span className={`relative inline-block overflow-hidden leading-tight ${i}`}>{<span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[120%]">{e}</span>}{<span aria-hidden="true" className="absolute inset-0 inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -translate-y-[120%] group-hover:translate-y-0">{e}</span>}</span>;
}
function Comp_R({
  children: e,
  className: i = ""
}) {
  return <div className={`relative overflow-hidden flex items-center justify-center shrink-0 ${i}`}>{<div className="flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[120%]">{e}</div>}{<div aria-hidden="true" className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-[120%] group-hover:translate-y-0">{e}</div>}</div>;
}
let o = {
    hidden: {
      transition: {
        staggerChildren: .04,
        staggerDirection: -1
      }
    },
    visible: (e = 0) => ({
      transition: {
        delayChildren: e,
        staggerChildren: .045
      }
    })
  },
  c = {
    hidden: {
      opacity: 0,
      Comp_X: -26,
      filter: "blur(10px)",
      transition: {
        duration: .5,
        ease: [.16, 1, .3, 1]
      }
    },
    visible: {
      opacity: 1,
      Comp_X: 0,
      filter: "blur(0px)",
      transition: {
        duration: .65,
        ease: [.16, 1, .3, 1]
      }
    }
  };
function Comp_D({
  text: e,
  className: i = "",
  as: a = "span",
  delay: n = 0,
  style: Comp_L
}) {
  let Comp_R = e.split(" "),
    Comp_X = s.motion[a];
  return <Comp_X initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .25
  }} variants={o} custom={n} style={Comp_L} className={`inline-block ${i}`}>{Comp_R.map((e, i) => <span className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">{<span variants={c} className="inline-block will-change-[transform,opacity,filter]">{e}</span>}</span>)}</Comp_X>;
}
function Comp_X() {
  return <img src="https://cdn.jiro.build/Patrick/All%20SVG/title%20left%20icon.svg" alt="Title Left Icon" className="w-[22px] h-[18px] object-contain shrink-0" loading="eager" />;
}
function Comp_M({
  size: e = 18
}) {
  return <svg width={e} height={e} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M7 17L17 7M17 7H9M17 7V15" stroke="#10120E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
let p = [{
    number: "01",
    title: "Explore Our Offerings",
    description: "Browse class styles, schedules, and membership tiers to find the perfect fit for your lifestyle.",
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80"
  }, {
    number: "02",
    title: "Book Your Session",
    description: "Pick a time that works for you and schedule your session in just a few simple steps.",
    image: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&w=800&q=80"
  }, {
    number: "03",
    title: "Arrive & Settle In",
    description: "Step into our tranquil studio or join online with everything prepared for your comfort and focus.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80"
  }, {
    number: "04",
    title: "Practice Mindfully",
    description: "Flow through guided postures with expert instructors tailored to your body and breath rhythm.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80"
  }, {
    number: "05",
    title: "Reflect & Grow",
    description: "Gain mental clarity, track physical progress, and celebrate your daily well-being milestones.",
    image: "https://images.unsplash.com/photo-1552196563-552467389814?auto=format&fit=crop&w=800&q=80"
  }],
  h = [10, -10, 20, -20, 0];
function Comp_U({
  step: e,
  index: i,
  progress: a
}) {
  let Comp_L = h[i],
    Comp_R = framerMotion.useTransform(a, [0, .76, .95, 1], [0, 0, Comp_L, Comp_L]),
    o = 0 === Comp_L ? 0 : Comp_R,
    c = framerMotion.useTransform(a, [0, .08], ["50%", "0%"]),
    Comp_X = framerMotion.useTransform(a, [0, .08], ["50%", "0%"]),
    Comp_M = framerMotion.useTransform(a, [0, .08], [.94, 1]);
  if (0 === i) return <div style={{
    zIndex: 1,
    Comp_X: c,
    y: Comp_X,
    scale: Comp_M,
    opacity: 1,
    rotate: o,
    transformOrigin: "center center"
  }} className="absolute inset-0 w-full h-full rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-[0_24px_50px_rgba(16,18,14,0.18)] border border-[#10120E]/[0.12] bg-[#1a2e22] select-none">{<img src={e.image} alt={e.title} className="w-full h-full object-cover object-center select-none pointer-events-none" loading="eager" />}{<div className="absolute inset-0 bg-gradient-to-t from-[#10120E]/90 via-[#10120E]/30 to-[#10120E]/20" />}{<div className="absolute inset-0 p-7 sm:p-9 flex flex-col justify-between z-10">{<div className="flex items-start justify-between">{<span className="font-['Almarai'] font-bold text-[36px] sm:text-[44px] md:text-[50px] leading-none text-white tracking-[-0.03em] drop-shadow-sm">{e.number}</span>}</div>}{<div className="flex flex-col gap-2.5 max-w-[460px]">{<h3 className="font-['Almarai'] font-bold text-[24px] sm:text-[28px] md:text-[32px] leading-[120%] tracking-[-0.02em] text-white drop-shadow-sm">{e.title}</h3>}{<p className="font-['Almarai'] font-normal text-[15px] sm:text-[16px] md:text-[17px] leading-[150%] text-white/85">{e.description}</p>}</div>}</div>}</div>;
  let p = .08 + (i - 1) * .15,
    Comp_F = p + .05,
    Comp_G = 4 === i ? .7 : Comp_F + .1,
    v = framerMotion.useTransform(a, [0, p, Comp_F, Comp_G, 1], ["125%", "125%", "52%", "0%", "0%"]),
    w = framerMotion.useTransform(a, [0, p, Comp_F, Comp_G, 1], ["125%", "125%", "52%", "0%", "0%"]),
    j = framerMotion.useTransform(a, [p - .005, p + .015, 1], [0, 1, 1]),
    b = framerMotion.useTransform(a, [p, Comp_F, Comp_G], [.9, .94, 1]);
  return <div style={{
    zIndex: i + 1,
    Comp_X: v,
    y: w,
    scale: b,
    opacity: j,
    rotate: o,
    transformOrigin: "center center"
  }} className="absolute inset-0 w-full h-full rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-[0_24px_50px_rgba(16,18,14,0.18)] border border-[#10120E]/[0.12] bg-[#1a2e22] select-none">{<img src={e.image} alt={e.title} referrerPolicy="no-referrer" className="w-full h-full object-cover object-center select-none pointer-events-none" loading="lazy" />}{<div className="absolute inset-0 bg-gradient-to-t from-[#10120E]/90 via-[#10120E]/30 to-[#10120E]/20" />}{<div className="absolute inset-0 p-7 sm:p-9 flex flex-col justify-between z-10">{<div className="flex items-start justify-between">{<span className="font-['Almarai'] font-bold text-[36px] sm:text-[44px] md:text-[50px] leading-none text-white tracking-[-0.03em] drop-shadow-sm">{e.number}</span>}</div>}{<div className="flex flex-col gap-2.5 max-w-[460px]">{<h3 className="font-['Almarai'] font-bold text-[24px] sm:text-[28px] md:text-[32px] leading-[120%] tracking-[-0.02em] text-white drop-shadow-sm">{<Comp_D text={e.title} delay={.05} />}</h3>}{<p className="font-['Almarai'] font-normal text-[15px] sm:text-[16px] md:text-[17px] leading-[150%] text-white/85">{e.description}</p>}</div>}</div>}</div>;
}
function Comp_F({
  progress: e
}) {
  return <div className="flex items-center gap-2">{p.map((i, s) => <Comp_G index={s} progress={e} />)}</div>;
}
function Comp_G({
  index: e,
  progress: i
}) {
  let a = [[0, .18], [.18, .33], [.33, .48], [.48, .63], [.63, 1]][e],
    Comp_L = framerMotion.useTransform(i, e => e >= a[0] && e < a[1] ? "28px" : "10px"),
    Comp_R = framerMotion.useTransform(i, e => e >= a[0] && e < a[1] ? 1 : .25);
  return <div style={{
    width: Comp_L,
    opacity: Comp_R
  }} className="h-2.5 rounded-full bg-[#10120E] transition-all duration-200" />;
}
export default function Section07_Services() {
  let e = React.useRef(null),
    {
      scrollYProgress: n
    } = framerMotion.useScroll({
      target: e,
      offset: ["start start", "end end"]
    });
  return <div id="process" ref={e} className="relative w-full bg-[#E1E9E7] h-[400vh]">{<section style={{
      height: "100vh",
      minHeight: "100vh",
      maxHeight: "100vh"
    }} className="sticky top-0 w-full bg-[#E1E9E7] text-[#10120E] font-['Almarai'] h-[100vh] min-h-[100vh] max-h-[100vh] overflow-hidden flex items-center px-5 sm:px-8 md:px-12 lg:px-[5.625vw]">{<div className="w-full my-auto flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-16 py-6 sm:py-8 lg:py-10">{<div className="w-full lg:w-[48%] flex flex-col items-start gap-4 sm:gap-6 shrink-0 z-10">{<div className="flex items-center gap-2.5">{<Comp_X />}{<span className="font-['Almarai'] font-normal text-[14px] sm:text-[15px] lg:text-[16px] leading-[140%] tracking-[-0.02em] uppercase text-[#10120E]/80">OUR PROCESS</span>}</div>}{<h2 className="font-['Almarai'] font-normal text-[36px] sm:text-[48px] md:text-[56px] lg:text-[62px] xl:text-[68px] leading-[110%] tracking-[-0.03em] text-[#10120E] max-w-[560px]">{<Comp_D text="A simple path to" delay={.15} className="block" />}{<Comp_D text="better well-being" delay={.25} className="block" />}</h2>}{<p className="font-['Almarai'] font-normal text-[16px] sm:text-[18px] lg:text-[19px] leading-[150%] text-[#10120E]/75 max-w-[480px]">Getting started is easy. Follow a clear and supportive process designed to help you choose the right sessions and stay consistent.</p>}{<div className="pt-2 sm:pt-4 flex flex-wrap items-center gap-6">{<a href="#classes" whileHover={{
              boxShadow: "0 4px 14px rgba(16, 18, 14, 0.22)"
            }} whileTap={{
              scale: .98
            }} className="inline-flex items-center justify-center gap-3.5 bg-[#10120E] text-white pl-7 pr-2.5 py-2 rounded-full font-['Almarai'] font-normal text-[16px] sm:text-[17px] shadow-sm transition-all duration-300 group cursor-pointer">{<Comp_L>Join Class Now</Comp_L>}{<Comp_R className="w-9 h-9 rounded-full bg-[#E1E5A5] text-[#10120E]">{<Comp_M size={17} />}</Comp_R>}</a>}{<Comp_F progress={n} />}</div>}</div>}{<div className="w-full lg:w-[50%] h-[55vh] sm:h-[65vh] lg:h-[72vh] max-h-[640px] relative flex items-center justify-center">{<div className="relative w-full max-w-[480px] h-full">{p.map((e, i) => <Comp_U step={e} index={i} progress={n} />)}</div>}</div>}</div>}</section>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
      `}</img>}</div>;
}