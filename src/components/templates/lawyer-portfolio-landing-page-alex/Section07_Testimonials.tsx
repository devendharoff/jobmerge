// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useSyncExternalStore } from 'react';
import * as motionMod from 'motion/react';
const a = React;
const n = motionMod;
const o = motionMod;
const r = motionMod;
function Comp_L({
  text: e,
  className: s = "",
  delay: a = 0,
  highlightWord: r = "",
  highlightClass: n = "text-[#D3AF37]"
}) {
  let o = e.split(" ");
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
  }} className={`inline-block ${s}`}>{o.map((e, s) => {
      let a = r && e.toLowerCase().includes(r.toLowerCase());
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
export default function Section07_Testimonials() {
  let e = React.useRef(null),
    d = framerMotion.useInView(e, {
      amount: .15,
      once: !1
    }),
    [c, x] = React.useState("ongoing");
  return <section ref={e} id="pricing" className="jsx-f33ef652ea0d3543 relative w-full bg-[#0A0A0A] text-[#FBFBFB] py-[90px] overflow-hidden select-none">{<style dangerouslySetInnerHTML={{ __html: `@import "https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}` }} />}{<div className="jsx-f33ef652ea0d3543 absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] sm:w-[900px] h-[450px] bg-[#D3AF37]/[0.045] rounded-full blur-[170px] pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 relative z-10 w-full max-w-[1080px] mx-auto px-6 sm:px-10 lg:px-12 flex flex-col items-center">{<div initial={{
        opacity: 0,
        y: -16,
        scale: .95
      }} animate={d ? {
        opacity: 1,
        y: 0,
        scale: 1
      } : {
        opacity: 0,
        y: -16,
        scale: .95
      }} transition={{
        duration: .8,
        ease: [.16, 1, .3, 1]
      }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#161616] border border-[#D3AF37]/25 shadow-[0_4px_20px_rgba(0,0,0,0.5)] mb-8">{<Scale className="w-3.5 h-3.5 text-[#D3AF37]" />}{<span className="jsx-f33ef652ea0d3543 text-xs sm:text-sm font-medium tracking-wide text-white/90 font-inter-tight">Pricing</span>}</div>}{<div className="jsx-f33ef652ea0d3543 text-center max-w-[760px] mx-auto">{<h2 className="jsx-f33ef652ea0d3543 font-['Antonio'] uppercase tracking-tight text-[44px] sm:text-[56px] md:text-[68px] lg:text-[76px] leading-[0.98] text-white">{<Comp_L text="Legal Support That Fits Your Needs" highlightWord="Fits" highlightClass="bg-gradient-to-r from-[#FFF4CC] via-[#D3AF37] to-[#A38128] bg-clip-text text-transparent" delay={.1} />}</h2>}{<p initial={{
          opacity: 0,
          y: 16
        }} animate={d ? {
          opacity: 1,
          y: 0
        } : {
          opacity: 0,
          y: 16
        }} transition={{
          duration: .85,
          delay: .2,
          ease: [.16, 1, .3, 1]
        }} className="mt-5 text-sm sm:text-base md:text-[17px] text-white/65 font-inter-tight leading-relaxed max-w-[580px] mx-auto">Choose a service plan designed to give you the right level of support, clarity, and peace of mind.</p>}</div>}{<div className="jsx-f33ef652ea0d3543 w-full mt-14 sm:mt-18 md:mt-20 flex flex-col gap-8">{<div initial={{
          opacity: 0,
          y: 35,
          scale: .97
        }} animate={d ? {
          opacity: 1,
          y: 0,
          scale: 1
        } : {
          opacity: 0,
          y: 35,
          scale: .97
        }} transition={{
          duration: .95,
          delay: .3,
          ease: [.16, 1, .3, 1]
        }} onMouseEnter={() => x("consultation")} onMouseLeave={() => x("ongoing")} onClick={() => x("consultation")} className={`relative rounded-[28px] sm:rounded-[32px] p-7 sm:p-10 md:p-12 transition-all duration-500 ease-out cursor-pointer ${"consultation" === c ? "bg-gradient-to-br from-[#1C180E] via-[#141414] to-[#0F0F0F] border border-[#D3AF37]/80 shadow-[0_0_35px_rgba(211,175,55,0.14),0_20px_45px_rgba(0,0,0,0.85)]" : "bg-[#131313] border border-white/[0.08] shadow-[0_12px_30px_rgba(0,0,0,0.5)]"}`}>{<div className="jsx-f33ef652ea0d3543 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">{<div className="jsx-f33ef652ea0d3543 lg:col-span-6 flex flex-col justify-between h-full">{<div className="jsx-f33ef652ea0d3543">{<span className={`jsx-f33ef652ea0d3543 inline-block px-4 py-1.5 rounded-full text-xs font-medium font-inter-tight tracking-wide mb-6 sm:mb-8 transition-colors duration-300 ${"consultation" === c ? "bg-[#D3AF37]/20 text-[#F5E296] border border-[#D3AF37]/40" : "bg-white/[0.06] text-white/70 border border-white/10"}`}>Consultation</span>}{<h3 className="jsx-f33ef652ea0d3543 font-['Antonio'] uppercase tracking-tight text-3xl sm:text-4xl md:text-[42px] leading-tight text-white mb-3">{<Comp_L text="One Time Consultation" delay={.15} />}</h3>}{<p className="jsx-f33ef652ea0d3543 text-sm sm:text-base text-white/80 font-inter-tight mb-4">Get clear guidance for your legal questions.</p>}{<p className="jsx-f33ef652ea0d3543 text-xs sm:text-sm text-white/50 font-inter-tight leading-relaxed max-w-[420px] mb-8">Perfect for individuals or businesses who need expert advice on a specific matter.</p>}</div>}{<div className="jsx-f33ef652ea0d3543 pt-2">{<button type="button" className={`jsx-f33ef652ea0d3543 w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${"consultation" === c ? "bg-gradient-to-r from-[#FCE89B] via-[#E2C358] to-[#CCA02B] text-black shadow-[0_4px_24px_rgba(211,175,55,0.35)] opacity-100 scale-[1.01]" : "bg-[#D3AF37] text-black opacity-50 hover:opacity-80"}`}>{<span className="jsx-f33ef652ea0d3543">Book a Consultation</span>}{<ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />}</button>}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 lg:col-span-6 lg:pl-6 xl:pl-10 lg:border-l lg:border-white/[0.06]">{<h4 className="jsx-f33ef652ea0d3543 text-base sm:text-lg font-medium text-white font-inter-tight mb-5 sm:mb-6">What's Included:</h4>}{<ul className="jsx-f33ef652ea0d3543 space-y-4">{["60-minute private consultation", "Expert legal advice on your specific issue", "Case evaluation and next steps", "Available in-person or online", "No obligation to hire afterward"].map((e, s) => <li className="jsx-f33ef652ea0d3543 flex items-center gap-3.5">{<span className={`jsx-f33ef652ea0d3543 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${"consultation" === c ? "bg-[#D3AF37]/15 text-[#D3AF37] border border-[#D3AF37]/35" : "bg-white/[0.05] text-white/40 border border-white/[0.08]"}`}>{<Scale className="w-4 h-4" />}</span>}{<span className={`jsx-f33ef652ea0d3543 text-xs sm:text-sm font-inter-tight transition-colors duration-300 ${"consultation" === c ? "text-white/90" : "text-white/60"}`}>{e}</span>}</li>)}</ul>}</div>}</div>}</div>}{<div initial={{
          opacity: 0,
          y: 35,
          scale: .97
        }} animate={d ? {
          opacity: 1,
          y: 0,
          scale: 1
        } : {
          opacity: 0,
          y: 35,
          scale: .97
        }} transition={{
          duration: .95,
          delay: .45,
          ease: [.16, 1, .3, 1]
        }} onMouseEnter={() => x("ongoing")} onClick={() => x("ongoing")} className={`relative rounded-[28px] sm:rounded-[32px] p-7 sm:p-10 md:p-12 transition-all duration-500 ease-out cursor-pointer ${"ongoing" === c ? "bg-gradient-to-br from-[#1C180E] via-[#141414] to-[#0F0F0F] border border-[#D3AF37]/80 shadow-[0_0_35px_rgba(211,175,55,0.14),0_20px_45px_rgba(0,0,0,0.85)]" : "bg-[#131313] border border-white/[0.08] shadow-[0_12px_30px_rgba(0,0,0,0.5)]"}`}>{<div className="jsx-f33ef652ea0d3543 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">{<div className="jsx-f33ef652ea0d3543 lg:col-span-6 flex flex-col justify-between h-full">{<div className="jsx-f33ef652ea0d3543">{<span className={`jsx-f33ef652ea0d3543 inline-block px-4 py-1.5 rounded-full text-xs font-medium font-inter-tight tracking-wide mb-6 sm:mb-8 transition-colors duration-300 ${"ongoing" === c ? "bg-[#D3AF37]/20 text-[#F5E296] border border-[#D3AF37]/40" : "bg-white/[0.06] text-white/70 border border-white/10"}`}>Ongoing Legal Support</span>}{<div className="jsx-f33ef652ea0d3543 flex items-baseline gap-2 mb-3">{<span className="jsx-f33ef652ea0d3543 font-['Antonio'] text-5xl sm:text-6xl md:text-[68px] leading-none text-white tracking-tight">$499</span>}{<span className="jsx-f33ef652ea0d3543 text-base sm:text-lg text-white/60 font-inter-tight font-normal">/ month</span>}</div>}{<p className="jsx-f33ef652ea0d3543 text-sm sm:text-base text-white/80 font-inter-tight mb-4">Ongoing legal support to keep you and your business protected.</p>}{<p className="jsx-f33ef652ea0d3543 text-xs sm:text-sm text-white/50 font-inter-tight leading-relaxed max-w-[420px] mb-8">Ideal for businesses and individuals who need continuous legal guidance.</p>}</div>}{<div className="jsx-f33ef652ea0d3543 pt-2">{<button type="button" className={`jsx-f33ef652ea0d3543 w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${"ongoing" === c ? "bg-gradient-to-r from-[#FCE89B] via-[#E2C358] to-[#CCA02B] text-black shadow-[0_4px_24px_rgba(211,175,55,0.35)] opacity-100 scale-[1.01]" : "bg-[#D3AF37] text-black opacity-50 hover:opacity-80"}`}>{<span className="jsx-f33ef652ea0d3543">Get Started Today</span>}{<ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />}</button>}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 lg:col-span-6 lg:pl-6 xl:pl-10 lg:border-l lg:border-white/[0.06]">{<h4 className="jsx-f33ef652ea0d3543 text-base sm:text-lg font-medium text-white font-inter-tight mb-5 sm:mb-6">What's Included:</h4>}{<ul className="jsx-f33ef652ea0d3543 space-y-4">{["Unlimited email & phone support", "Contract review and legal document guidance", "Ongoing legal consultations", "Priority response (within 24 hours)", "Monthly legal updates and compliance reminders", "Discounted rates for additional services", "Flexible pause or cancel anytime"].map((e, s) => <li className="jsx-f33ef652ea0d3543 flex items-center gap-3.5">{<span className={`jsx-f33ef652ea0d3543 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${"ongoing" === c ? "bg-[#D3AF37]/15 text-[#D3AF37] border border-[#D3AF37]/35" : "bg-white/[0.05] text-white/40 border border-white/[0.08]"}`}>{<Scale className="w-4 h-4" />}</span>}{<span className={`jsx-f33ef652ea0d3543 text-xs sm:text-sm font-inter-tight transition-colors duration-300 ${"ongoing" === c ? "text-white/90" : "text-white/60"}`}>{e}</span>}</li>)}</ul>}</div>}</div>}</div>}</div>}</div>}</section>;
}