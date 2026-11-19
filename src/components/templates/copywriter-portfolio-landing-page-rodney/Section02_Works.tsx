// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let l = [{
  id: "project-01",
  title: "AI-Powered Digital Banking",
  category: "Fintech / Brand Narrative & Conversion Copy",
  client: "PureBank Inc.",
  year: "2026",
  image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1400&auto=format&fit=crop&q=85",
  description: "Complete end-to-end copywriting and web experience narrative for next-gen AI banking. Designed to turn complex financial intelligence into intuitive, human-centered stories.",
  stats: "+142% Signup Conversion",
  tag: "Fintech"
}, {
  id: "project-02",
  title: "Capture® Visual Storytelling",
  category: "Creative Studio / Editorial & Brand Identity",
  client: "Capture Studios Global",
  year: "2025",
  image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1400&auto=format&fit=crop&q=85",
  description: "Brand manifesto, website copy, and client acquisition campaign for a luxury fashion and commercial photography collective.",
  stats: "Featured on Awwwards & FWA",
  tag: "Photography"
}, {
  id: "project-03",
  title: "Joy Bliss Sparkling Ritual",
  category: "CPG Beverage / DTC Product Launch",
  client: "Joy Bliss Beverage Co.",
  year: "2026",
  image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=1200&auto=format&fit=crop&q=85",
  description: "Crafted vibrant sensory packaging copy, taglines, and digital storefront storytelling for functional botanical beverages.",
  stats: "Sold out 1st batch in 48 hours",
  tag: "DTC / CPG"
}, {
  id: "project-04",
  title: "NOMA AI Operating System",
  category: "Enterprise SaaS / Positioning & Microcopy",
  client: "NOMA Technologies",
  year: "2026",
  image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&auto=format&fit=crop&q=85",
  description: "Positioning matrix, product UX writing, and landing page headlines for an ambitious B2B business intelligence suite.",
  stats: "$4.2M Pipeline Generated",
  tag: "B2B SaaS"
}, {
  id: "project-05",
  title: "Boundless Bits Product Design",
  category: "Digital Agency / Strategic Manifesto",
  client: "Boundless Bits Studio",
  year: "2025",
  image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=85",
  description: 'Comprehensive design agency narrative: "Build faster with a dedicated design partner." High-impact SaaS conversion messaging.',
  stats: "98% Client Retention",
  tag: "Design Studio"
}];
export default function Section02_Works() {
  let [e, d] = React.useState(l),
    [c, x] = React.useState(null),
    [p, m] = React.useState(null),
    [u, f] = React.useState(null),
    h = e => {
      f(e);
    },
    g = e => {
      e.preventDefault();
    },
    w = e => {
      u && u !== e && (d(t => {
        let i = t.findIndex(e => e.id === u),
          s = t.findIndex(t => t.id === e);
        if (-1 === i || -1 === s) return t;
        let a = [...t],
          [r] = a.splice(i, 1);
        return a.splice(s, 0, r), a;
      }), f(null));
    },
    b = e.slice(0, 2),
    y = e.slice(2);
  return <section id="selected-work-outer-container" className="relative flex flex-col items-start w-full bg-[#161F1C] p-[5px] box-border text-[#161F1C] select-none">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Oswald:wght@400;500;600;700&display=swap');
        .font-oswald { font-family: 'Oswald', sans-serif; }
        .font-inter-tight { font-family: 'Inter Tight', sans-serif; }
        @keyframes marquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } }
        .animate-marquee { display: flex; width: max-content; animation: marquee 14s linear infinite; }
      `
    }} />}{<div id="selected-work-inner-box" className="flex flex-col items-start w-full gap-[5px]">{<div id="selected-work-top-row" className="flex flex-col lg:flex-row justify-between items-start lg:items-end w-full p-6 sm:p-8 md:p-[48px_32px] gap-8 lg:gap-[60px] xl:gap-[249px] bg-[#F2F9DA] rounded-[16px] box-border">{<div id="frame-226" className="flex flex-col items-start gap-[16px] sm:gap-[24px] md:gap-[32px] w-full max-w-[775px]">{<span id="selected-work-eyebrow" className="font-oswald font-medium text-[18px] sm:text-[21px] leading-[1.2] tracking-[-0.04em] text-[#161F1C] uppercase">Selected work</span>}{<h2 id="selected-work-heading" className="font-oswald font-medium text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] leading-[1.04] tracking-[-0.04em] text-[#161F1C]">Words that connect, stories that convert, results that speak.</h2>}</div>}{<div id="frame-227" className="flex flex-col justify-between items-start pt-2 lg:pt-[10px] gap-[20px] sm:gap-[28px] md:gap-[32px] w-full max-w-[502px]">{<p id="selected-work-subheading" className="font-inter-tight font-medium text-[17px] sm:text-[19px] md:text-[22px] leading-[1.4] sm:leading-[1.6] tracking-[-0.01em] text-[#161F1C]/80">A showcase of my best copywriting projects - crafted to engage, persuade, and deliver real impact.</p>}{<button id="btn-view-all-work" type="button" onClick={() => m(e[0])} className="group flex flex-row justify-between items-center w-full pb-[8px] sm:pb-[10px] border-b-[1.5px] border-[#161F1C] cursor-pointer hover:opacity-80 transition-opacity">{<span className="font-oswald font-medium text-[24px] sm:text-[28px] md:text-[32px] leading-none tracking-[-0.04em] text-[#161F1C] uppercase">View all Work</span>}{<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] flex-shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200">{<path d="M5 17L17 5M17 5H7.5M17 5V14.5" stroke="#161F1C" strokeWidth="2.8" strokeLinecap="square" />}</svg>}</button>}</div>}</div>}{<div id="card-container-grid" className="flex flex-col items-start w-full gap-[5px]">{<div id="projects-row-1" className="flex flex-col md:flex-row items-stretch w-full gap-[5px] min-h-[380px] sm:min-h-[440px] md:min-h-[490px]">{b.map((e, i) => {
            let r = c === e.id,
              n = "project-01" === e.id,
              o = "project-02" === e.id;
            return <div id={n ? "default-project-container-01" : o ? "default-project-container-02" : `project-card-${e.id}`} initial={{
              opacity: 0,
              x: 0 === i ? -80 : 80
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: !1,
              amount: .15
            }} transition={{
              duration: .9,
              delay: .1 * i,
              ease: [.22, 1, .36, 1]
            }} draggable={!0} onDragStart={() => h(e.id)} onDragOver={g} onDrop={() => w(e.id)} onMouseEnter={() => x(e.id)} onMouseLeave={() => x(t => t === e.id ? null : t)} onClick={() => {
              x(e.id), m(e);
            }} className={`relative flex-1 min-w-0 h-[380px] sm:h-[440px] md:h-[490px] rounded-[12px] overflow-hidden cursor-pointer bg-[#161F1C] border border-[#161F1C]/20 transition-all duration-300 ${u === e.id ? "opacity-40 scale-[0.98]" : "opacity-100"}`}>{<default src={e.image} alt={e.title} fill={!0} sizes="(max-width: 768px) 100vw, 50vw" className={`object-cover transition-all duration-500 will-change-transform ${r ? "filter-none grayscale-0 brightness-100 scale-105" : "grayscale contrast-125 brightness-90 scale-100"}`} referrerPolicy="no-referrer" />}{<div className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${r ? "bg-black/25" : "bg-black/40"}`} />}{<div id="frame-234-ticker-bar" className={`absolute inset-x-0 top-1/2 -translate-y-1/2 h-[36px] bg-[#BAEB7E] border-y border-[#161F1C] flex items-center overflow-hidden z-20 shadow-lg pointer-events-none transition-all duration-300 ${r ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}>{<div className="flex whitespace-nowrap animate-marquee">{[0, 1, 2, 3, 4, 5, 6, 7].map(e => <div className="flex items-center gap-3 px-3 flex-shrink-0">{<span className="font-oswald font-medium text-[20px] leading-none tracking-[-0.04em] text-[#161F1C] uppercase">View More</span>}{<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[14px] h-[14px] flex-shrink-0">{<path d="M3.5 12.5L12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5" stroke="#161F1C" strokeWidth="2.2" strokeLinecap="square" />}</svg>}</div>)}</div>}</div>}</div>;
          })}</div>}{<div id="projects-row-2" className="flex flex-col md:flex-row items-stretch w-full gap-[5px] min-h-[380px] sm:min-h-[440px] md:min-h-[490px]">{y.map((e, i) => {
            let r = c === e.id,
              n = "project-03" === e.id,
              o = "project-04" === e.id,
              l = "project-05" === e.id;
            return <div id={n ? "default-project-container-03" : o ? "default-project-container-04" : l ? "hover-active-project-container" : `project-card-${e.id}`} initial={0 === i ? {
              opacity: 0,
              x: -80,
              y: 0
            } : 1 === i ? {
              opacity: 0,
              x: 0,
              y: 80
            } : {
              opacity: 0,
              x: 80,
              y: 0
            }} whileInView={{
              opacity: 1,
              x: 0,
              y: 0
            }} viewport={{
              once: !1,
              amount: .15
            }} transition={{
              duration: .9,
              delay: .12 * i,
              ease: [.22, 1, .36, 1]
            }} draggable={!0} onDragStart={() => h(e.id)} onDragOver={g} onDrop={() => w(e.id)} onMouseEnter={() => x(e.id)} onMouseLeave={() => x(t => t === e.id ? null : t)} onClick={() => {
              x(e.id), m(e);
            }} className={`relative flex-1 min-w-0 h-[380px] sm:h-[440px] md:h-[490px] rounded-[12px] overflow-hidden cursor-pointer bg-[#161F1C] border border-[#161F1C]/20 transition-all duration-300 ${u === e.id ? "opacity-40 scale-[0.98]" : "opacity-100"}`}>{<default src={e.image} alt={e.title} fill={!0} sizes="(max-width: 768px) 100vw, 33vw" className={`object-cover transition-all duration-500 will-change-transform ${r ? "filter-none grayscale-0 brightness-100 scale-105" : "grayscale contrast-125 brightness-90 scale-100"}`} referrerPolicy="no-referrer" />}{<div className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${r ? "bg-black/25" : "bg-black/40"}`} />}{<div id="frame-234-ticker-bar" className={`absolute inset-x-0 top-1/2 -translate-y-1/2 h-[36px] bg-[#BAEB7E] border-y border-[#161F1C] flex items-center overflow-hidden z-20 shadow-lg pointer-events-none transition-all duration-300 ${r ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}>{<div className="flex whitespace-nowrap animate-marquee">{[0, 1, 2, 3, 4, 5, 6, 7].map(e => <div className="flex items-center gap-3 px-3 flex-shrink-0">{<span className="font-oswald font-medium text-[20px] leading-none tracking-[-0.04em] text-[#161F1C] uppercase">View More</span>}{<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[14px] h-[14px] flex-shrink-0">{<path d="M3.5 12.5L12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5" stroke="#161F1C" strokeWidth="2.2" strokeLinecap="square" />}</svg>}</div>)}</div>}</div>}</div>;
          })}</div>}</div>}</div>}{<AnimatePresence>{p && <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">{<div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} onClick={() => m(null)} className="fixed inset-0 bg-[#161F1C]/80 backdrop-blur-md" />}{<div initial={{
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
        }} className="relative w-full max-w-3xl bg-[#F8F8EF] text-[#161F1C] border border-[#161F1C] rounded-[16px] p-6 sm:p-8 md:p-10 shadow-2xl z-10 overflow-hidden">{<div className="flex items-start justify-between pb-6 border-b border-[#161F1C]/15">{<div>{<span className="text-xs uppercase font-oswald tracking-widest text-[#161F1C]/60">{p.category}</span>}{<h3 className="font-oswald font-medium text-3xl sm:text-4xl text-[#161F1C] mt-1">{p.title}</h3>}</div>}{<button type="button" onClick={() => m(null)} className="p-2 rounded-md border border-[#161F1C]/20 hover:bg-[#161F1C] hover:text-[#F8F8EF] transition-colors cursor-pointer" aria-label="Close modal">{<X className="w-5 h-5" />}</button>}</div>}{<div className="py-6 space-y-6">{<div className="relative w-full h-[240px] sm:h-[300px] rounded-lg overflow-hidden border border-[#161F1C]/20 bg-[#161F1C]">{<default src={p.image} alt={p.title} fill={!0} className="object-cover" referrerPolicy="no-referrer" />}</div>}{<div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-[#161F1C]/5 rounded-lg border border-[#161F1C]/10 font-inter-tight text-xs">{<div>{<span className="text-[#161F1C]/60 block font-medium">Client</span>}{<span className="font-semibold text-sm text-[#161F1C]">{p.client}</span>}</div>}{<div>{<span className="text-[#161F1C]/60 block font-medium">Year</span>}{<span className="font-semibold text-sm text-[#161F1C]">{p.year}</span>}</div>}{<div>{<span className="text-[#161F1C]/60 block font-medium">Key Outcome</span>}{<span className="font-semibold text-sm text-[#161F1C]">{p.stats}</span>}</div>}</div>}{<p className="font-inter-tight text-base sm:text-lg text-[#161F1C]/85 leading-relaxed">{p.description}</p>}</div>}{<div className="pt-4 border-t border-[#161F1C]/15 flex items-center justify-between">{<span className="font-oswald text-xs uppercase tracking-wider text-[#161F1C]/60">Rodney Moore Case Study</span>}{<div className="flex items-center gap-3">{<button type="button" onClick={() => m(null)} className="px-4 py-2 font-oswald text-xs uppercase tracking-wider text-[#161F1C]/70 hover:text-[#161F1C] transition-colors">Close</button>}{<a href="mailto:rodney@moorecopy.com?subject=Inquiry%20regarding%20Selected%20Works" className="flex items-center gap-1.5 px-4 py-2 bg-[#BAEB7E] text-[#161F1C] font-oswald text-xs uppercase tracking-wider rounded font-medium hover:bg-[#a8df63] transition-colors">Discuss Similar Project{<ExternalLink className="w-3.5 h-3.5" />}</a>}</div>}</div>}</div>}</div>}</AnimatePresence>}</section>;
}