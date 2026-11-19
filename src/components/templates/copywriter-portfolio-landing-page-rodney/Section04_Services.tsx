// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let d = [{
  id: "srv-01",
  type: "icon-center",
  title: "Web Copywriting",
  subheading: "High-converting website copy that communicates your value clearly and turns visitors into customers.",
  iconName: "code-browser"
}, {
  id: "srv-02",
  type: "text-action",
  title: "Blog Writing",
  ctaText: "Leat’s write"
}, {
  id: "srv-03",
  type: "image",
  title: "Editorial & Story Desk",
  image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=85"
}, {
  id: "srv-04",
  type: "image",
  title: "Creative Brand Workspace",
  image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=85"
}, {
  id: "srv-05",
  type: "hover-active-combo",
  title: "Email Writing",
  subheading: "High-converting website copy that communicates your value clearly and turns visitors into customers.",
  ctaText: "Leat’s write",
  image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=85"
}, {
  id: "srv-06",
  type: "text-action",
  title: "Client Interviews",
  ctaText: "Leat’s write"
}, {
  id: "srv-07",
  type: "icon-center",
  title: "SEO Copywriting",
  subheading: "High-converting website copy that communicates your value clearly and turns visitors into customers.",
  iconName: "code-browser"
}, {
  id: "srv-08",
  type: "text-action",
  title: "Social Media Ads",
  ctaText: "Leat’s write"
}, {
  id: "srv-09",
  type: "image",
  title: "Focused Writing Session",
  image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=85"
}];
export default function Section04_Services() {
  let [e, c] = React.useState(d),
    [x, p] = React.useState("srv-05"),
    [m, u] = React.useState(null),
    [f, h] = React.useState(null),
    g = e => {
      h(e);
    },
    w = e => {
      e.preventDefault();
    },
    b = e => {
      f && f !== e && (c(t => {
        let i = t.findIndex(e => e.id === f),
          s = t.findIndex(t => t.id === e);
        if (-1 === i || -1 === s) return t;
        let a = [...t],
          [r] = a.splice(i, 1);
        return a.splice(s, 0, r), a;
      }), h(null));
    },
    y = e.slice(0, 3),
    v = e.slice(3, 6),
    j = e.slice(6),
    C = e => {
      let i = x === e.id,
        a = () => <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] flex-shrink-0">{<path d="M5 17L17 5M17 5H7.5M17 5V14.5" stroke="#161F1C" strokeWidth="2.8" strokeLinecap="square" />}</svg>;
      return "icon-center" === e.type ? <div className={`relative flex flex-col items-center justify-center text-center w-full h-full p-6 sm:p-8 md:p-[48px_32px] gap-6 rounded-[12px] transition-colors duration-300 ${i ? "bg-[#BAEB7E]" : "bg-[#F8F8EF]"}`}><div className="w-[64px] h-[64px] rounded-[12px] bg-[#161F1C] text-[#F8F8EF] flex flex-col justify-between p-2 shadow-sm flex-shrink-0"><div className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-[#BAEB7E]" /><div className="w-1.5 h-1.5 rounded-full bg-[#F8F8EF]/40" /><div className="w-1.5 h-1.5 rounded-full bg-[#F8F8EF]/40" /></div><div className="flex items-center justify-center font-mono text-[18px] font-bold tracking-tighter text-[#BAEB7E]">{"</>"}</div></div><div className="flex flex-col items-center gap-3 max-w-[420px]"><h3 className="font-oswald font-medium text-[32px] sm:text-[38px] md:text-[40px] leading-[1.04] tracking-[-0.04em] text-[#161F1C]">{e.title}</h3>{e.subheading && <p className="font-inter-tight font-normal text-[15px] sm:text-[17px] md:text-[18px] leading-[1.6] tracking-[-0.01em] text-[#161F1C]/80">{e.subheading}</p>}</div></div> : "text-action" === e.type ? <div className={`relative flex flex-col justify-between items-start w-full h-full p-6 sm:p-8 md:p-[32px] rounded-[12px] transition-colors duration-300 ${i ? "bg-[#BAEB7E]" : "bg-[#F8F8EF]"}`}><h3 className="font-oswald font-medium text-[32px] sm:text-[38px] md:text-[40px] leading-[1.04] tracking-[-0.04em] text-[#161F1C]">{e.title}</h3><div className="flex items-center justify-between w-full pb-[8px] sm:pb-[10px] border-b-[1.5px] border-[#161F1C] mt-auto"><span className="font-oswald font-medium text-[24px] sm:text-[28px] md:text-[32px] leading-none tracking-[-0.04em] text-[#161F1C]">{e.ctaText || "Leat’s write"}</span><Comp_A /></div></div> : "image" === e.type ? <div className="relative w-full h-full rounded-[12px] overflow-hidden bg-[#161F1C]">{e.image && <img src={e.image} alt={e.title} className={`w-full h-full object-cover transition-all duration-300 ${i ? "grayscale-0" : "grayscale"}`} />}{<div className="absolute inset-0 bg-black/20" />}</div> : "hover-active-combo" === e.type ? <div className={`relative flex flex-col md:flex-row items-stretch w-full h-full rounded-[12px] overflow-hidden transition-colors duration-300 ${i ? "bg-[#BAEB7E]" : "bg-[#F8F8EF]"}`}><div className="flex flex-col justify-between items-start p-6 sm:p-8 md:p-[32px] flex-1 min-w-0"><div className="flex flex-col gap-3"><h3 className="font-oswald font-medium text-[32px] sm:text-[38px] md:text-[40px] leading-[1.04] tracking-[-0.04em] text-[#161F1C]">{e.title}</h3>{e.subheading && <p className="font-inter-tight font-normal text-[15px] sm:text-[17px] md:text-[18px] leading-[1.6] tracking-[-0.01em] text-[#161F1C]/80 line-clamp-3">{e.subheading}</p>}</div><div className="flex items-center justify-between w-full pb-[8px] sm:pb-[10px] border-b-[1.5px] border-[#161F1C] mt-6"><span className="font-oswald font-medium text-[24px] sm:text-[28px] md:text-[32px] leading-none tracking-[-0.04em] text-[#161F1C]">{e.ctaText || "Leat’s write"}</span><Comp_A /></div></div><div className="relative w-full md:w-[48%] h-[200px] md:h-full flex-shrink-0 bg-[#161F1C] overflow-hidden">{e.image && <img src={e.image} alt={e.title} className={`w-full h-full object-cover transition-all duration-300 ${i ? "grayscale-0" : "grayscale"}`} />}</div></div> : null;
    };
  return <section id="services-container" className="relative flex flex-col items-start w-full bg-[#161F1C] p-[5px] box-border text-[#161F1C] select-none">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Oswald:wght@400;500;600;700&display=swap');
        .font-oswald { font-family: 'Oswald', sans-serif; }
        .font-inter-tight { font-family: 'Inter Tight', sans-serif; }
      `
    }} />}{<div id="services-top-row" className="flex flex-col lg:flex-row justify-between items-start lg:items-end w-full p-6 sm:p-8 md:p-[48px_32px] gap-8 lg:gap-[60px] xl:gap-[249px] bg-[#F2F9DA] rounded-[16px] box-border mb-[5px]">{<div id="services-frame-226" className="flex flex-col items-start gap-[16px] sm:gap-[24px] md:gap-[32px] w-full max-w-[450px]">{<span id="services-eyebrow" className="font-oswald font-medium text-[18px] sm:text-[21px] leading-[1.2] tracking-[-0.04em] text-[#161F1C] uppercase">My Services</span>}{<h2 id="services-heading" className="font-oswald font-medium text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] leading-[1.04] tracking-[-0.04em] text-[#161F1C]">Words that work for every brand.</h2>}</div>}{<div id="services-frame-227" className="flex flex-col justify-between items-start pt-2 lg:pt-[10px] gap-[20px] sm:gap-[28px] md:gap-[32px] w-full max-w-[502px]">{<p id="services-subheading" className="font-inter-tight font-medium text-[17px] sm:text-[19px] md:text-[22px] leading-[1.4] sm:leading-[1.6] tracking-[-0.01em] text-[#161F1C]/80">I provide professional copywriting services designed to connect with your audience for your brand.</p>}{<button id="btn-explore-my-works" type="button" onClick={() => u(e[0])} className="group flex flex-row justify-between items-center w-full pb-[8px] sm:pb-[10px] border-b-[1.5px] border-[#161F1C] cursor-pointer hover:opacity-80 transition-opacity">{<span className="font-oswald font-medium text-[24px] sm:text-[28px] md:text-[32px] leading-none tracking-[-0.04em] text-[#161F1C] uppercase">Explore my works</span>}{<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] flex-shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200">{<path d="M5 17L17 5M17 5H7.5M17 5V14.5" stroke="#161F1C" strokeWidth="2.8" strokeLinecap="square" />}</svg>}</button>}</div>}</div>}{<div id="services-grid-container" className="flex flex-col items-start w-full gap-[5px]">{<div id="services-row-1" className="flex flex-col md:flex-row items-stretch w-full gap-[5px] min-h-[340px]">{y.map((e, i) => {
          let s = "icon-center" === e.type || "hover-active-combo" === e.type;
          return <div initial={{
            opacity: 0,
            x: 0 === i ? -80 : 1 === i ? -30 : 80
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !1,
            amount: .15
          }} transition={{
            duration: .85,
            delay: .1 * i,
            ease: [.22, 1, .36, 1]
          }} draggable={!0} onDragStart={() => g(e.id)} onDragOver={w} onDrop={() => b(e.id)} onMouseEnter={() => p(e.id)} onClick={() => {
            p(e.id), u(e);
          }} className={`relative min-h-[300px] sm:min-h-[340px] cursor-pointer rounded-[12px] overflow-hidden transition-all duration-300 ${s ? "flex-[1.5]" : "flex-1"} ${f === e.id ? "opacity-40" : "opacity-100"}`}>{C(e)}</div>;
        })}</div>}{<div id="services-row-2" className="flex flex-col md:flex-row items-stretch w-full gap-[5px] min-h-[340px]">{v.map((e, i) => {
          let s = "icon-center" === e.type || "hover-active-combo" === e.type;
          return <div initial={{
            opacity: 0,
            x: 0 === i ? -80 : 1 === i ? -30 : 80
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !1,
            amount: .15
          }} transition={{
            duration: .85,
            delay: .1 * i,
            ease: [.22, 1, .36, 1]
          }} draggable={!0} onDragStart={() => g(e.id)} onDragOver={w} onDrop={() => b(e.id)} onMouseEnter={() => p(e.id)} onClick={() => {
            p(e.id), u(e);
          }} className={`relative min-h-[300px] sm:min-h-[340px] cursor-pointer rounded-[12px] overflow-hidden transition-all duration-300 ${s ? "flex-[1.5]" : "flex-1"} ${f === e.id ? "opacity-40" : "opacity-100"}`}>{C(e)}</div>;
        })}</div>}{<div id="services-row-3" className="flex flex-col md:flex-row items-stretch w-full gap-[5px] min-h-[340px]">{j.map((e, i) => {
          let s = "icon-center" === e.type || "hover-active-combo" === e.type;
          return <div initial={{
            opacity: 0,
            x: 0 === i ? -80 : 1 === i ? -30 : 80
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !1,
            amount: .15
          }} transition={{
            duration: .85,
            delay: .1 * i,
            ease: [.22, 1, .36, 1]
          }} draggable={!0} onDragStart={() => g(e.id)} onDragOver={w} onDrop={() => b(e.id)} onMouseEnter={() => p(e.id)} onClick={() => {
            p(e.id), u(e);
          }} className={`relative min-h-[300px] sm:min-h-[340px] cursor-pointer rounded-[12px] overflow-hidden transition-all duration-300 ${s ? "flex-[1.5]" : "flex-1"} ${f === e.id ? "opacity-40" : "opacity-100"}`}>{C(e)}</div>;
        })}</div>}</div>}{<AnimatePresence>{m && <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">{<div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} onClick={() => u(null)} className="fixed inset-0 bg-[#161F1C]/80 backdrop-blur-md" />}{<div initial={{
          opacity: 0,
          scale: .95,
          y: 20
        }} animate={{
          opacity: 1,
          scale: 1,
          y: 0
        }} exit={{
          opacity: 0,
          scale: .95,
          y: 20
        }} transition={{
          duration: .35,
          ease: [.22, 1, .36, 1]
        }} className="relative w-full max-w-2xl bg-[#F8F8EF] text-[#161F1C] border border-[#161F1C] rounded-[16px] p-6 sm:p-8 shadow-2xl z-10 overflow-hidden">{<div className="flex items-start justify-between pb-6 border-b border-[#161F1C]/15">{<div>{<span className="text-xs uppercase font-oswald tracking-widest text-[#161F1C]/60">Service Details</span>}{<h3 className="font-oswald font-medium text-3xl sm:text-4xl text-[#161F1C] mt-1">{m.title}</h3>}</div>}{<button type="button" onClick={() => u(null)} className="p-2 rounded-md border border-[#161F1C]/20 hover:bg-[#161F1C] hover:text-[#F8F8EF] transition-colors cursor-pointer" aria-label="Close">{<X className="w-5 h-5" />}</button>}</div>}{<div className="py-6 space-y-4 font-inter-tight">{<p className="text-base sm:text-lg text-[#161F1C]/85 leading-relaxed">{m.subheading || "Elevate your brand presence with laser-focused conversion copy tailored specifically to your audience."}</p>}{<div className="p-4 bg-[#BAEB7E]/20 border border-[#161F1C]/15 rounded-lg flex items-center gap-3">{<Mail className="w-5 h-5 text-[#161F1C]" />}{<span className="text-sm text-[#161F1C] font-medium">Typical turnaround: 5–7 business days with revisions included.</span>}</div>}</div>}{<div className="pt-4 border-t border-[#161F1C]/15 flex items-center justify-between">{<button type="button" onClick={() => u(null)} className="px-4 py-2 font-oswald text-xs uppercase tracking-wider text-[#161F1C]/70 hover:text-[#161F1C]">Close</button>}{<a href={`mailto:rodney@moorecopy.com?subject=Booking%20Inquiry:%20${encodeURIComponent(m.title)}`} className="flex items-center gap-1.5 px-5 py-2.5 bg-[#BAEB7E] text-[#161F1C] font-oswald text-xs uppercase tracking-wider rounded font-medium hover:bg-[#a8df63] transition-colors">Start Project ({m.title}){<ExternalLink className="w-3.5 h-3.5" />}</a>}</div>}</div>}</div>}</AnimatePresence>}</section>;
}