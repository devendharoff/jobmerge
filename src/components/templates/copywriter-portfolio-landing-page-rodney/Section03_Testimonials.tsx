// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let n = [{
  id: "step-01",
  number: "01.",
  title: "Discover &\nUnderstand",
  description: "I dive deep into your brand, audience, and goals to understand what truly matters.",
  mainVideo: "https://cdn.jiro.build/Rodney/All%20Images/how%20it%20works%2001.mp4",
  posterImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1200&auto=format&fit=crop&q=85",
  insetThumbnail: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&auto=format&fit=crop&q=80"
}, {
  id: "step-02",
  number: "02.",
  title: "Research &\nStrategize",
  description: "I dive deep into your brand, audience, and goals to understand what truly matters.",
  mainVideo: "https://cdn.jiro.build/Rodney/All%20Images/how%20it%20works%2002.mp4",
  posterImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&auto=format&fit=crop&q=85",
  insetThumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format&fit=crop&q=80"
}, {
  id: "step-03",
  number: "03.",
  title: "Write With\nPurpose",
  description: "I dive deep into your brand, audience, and goals to understand what truly matters.",
  mainVideo: "https://cdn.jiro.build/Rodney/All%20Images/how%20it%20works%2003.mp4",
  posterImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&auto=format&fit=crop&q=85",
  insetThumbnail: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&auto=format&fit=crop&q=80"
}, {
  id: "step-04",
  number: "04.",
  title: "Refine &\nPerfect",
  description: "I dive deep into your brand, audience, and goals to understand what truly matters.",
  mainVideo: "https://cdn.jiro.build/Rodney/All%20Images/how%20it%20works%2004.mp4",
  posterImage: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&auto=format&fit=crop&q=85",
  insetThumbnail: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=80"
}];
export default function Section03_Testimonials() {
  let [e, o] = React.useState("step-02"),
    l = n.find(t => t.id === e) || n[1];
  return <section id="process-outer-section" className="relative flex flex-col items-start w-full bg-[#161F1C] p-[5px] box-border text-[#161F1C] select-none">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Oswald:wght@400;500;600;700&display=swap');
        .font-oswald { font-family: 'Oswald', sans-serif; }
        .font-inter-tight { font-family: 'Inter Tight', sans-serif; }
      `
    }} />}{<div id="process-top-row" className="flex flex-col lg:flex-row justify-between items-start lg:items-end w-full p-6 sm:p-8 md:p-[48px_32px] gap-8 lg:gap-[60px] xl:gap-[249px] bg-[#F2F9DA] rounded-[16px] box-border mb-[5px]">{<div id="process-title-heading-column" className="flex flex-col items-start gap-[16px] sm:gap-[24px] md:gap-[32px] w-full max-w-[775px]">{<span id="process-eyebrow" className="font-oswald font-medium text-[18px] sm:text-[21px] leading-[1.2] tracking-[-0.04em] text-[#161F1C] uppercase">My writing process</span>}{<h2 id="process-heading" className="font-oswald font-medium text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] leading-[1.04] tracking-[-0.04em] text-[#161F1C]">My proven process for high-converting copy that delivers.</h2>}</div>}{<div id="process-subheading-column" className="w-full max-w-[502px]">{<p id="process-subheading" className="font-inter-tight font-medium text-[17px] sm:text-[19px] md:text-[22px] leading-[1.4] sm:leading-[1.6] tracking-[-0.01em] text-[#161F1C]/80">A clear, strategic approach that effectively turns ideas into compelling words people connect with - and action they simply can't ignore.</p>}</div>}</div>}{<div id="process-container-row" className="grid grid-cols-1 lg:grid-cols-[1.36fr_1fr] gap-[3px] w-full items-stretch">{<div id="process-cards-container" className="flex flex-col items-start w-full gap-[5px]">{n.map((i, s) => {
          let r = i.id === e;
          return <div id={`process-card-${i.id}`} initial={{
            opacity: 0,
            x: -80
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !1,
            amount: .15
          }} transition={{
            duration: .85,
            delay: .12 * s,
            ease: [.22, 1, .36, 1]
          }} onClick={() => o(i.id)} onMouseEnter={() => o(i.id)} className={`group flex flex-col md:flex-row items-start md:items-center justify-between w-full p-6 sm:p-8 md:p-[36px_32px] lg:p-[48px_32px] gap-6 md:gap-8 rounded-[12px] cursor-pointer transition-all duration-300 ${r ? "bg-[#BAEB7E] text-[#161F1C]" : "bg-[#F8F8EF] text-[#161F1C] hover:bg-[#F2F9DA]/70"}`}>{<div className="flex flex-row items-center gap-[20px] flex-shrink-0">{<span className="font-oswald font-medium text-[44px] sm:text-[50px] md:text-[56px] leading-[1.04] tracking-[-0.04em] text-[#161F1C] w-[60px] sm:w-[73px]">{i.number}</span>}{<h3 className="font-oswald font-medium text-[30px] sm:text-[36px] md:text-[40px] leading-[1.04] tracking-[-0.04em] text-[#161F1C] whitespace-pre-line">{i.title}</h3>}</div>}{<div className="w-full md:max-w-[374px]">{<p className="font-inter-tight font-normal text-[16px] sm:text-[18px] md:text-[20px] leading-[1.5] sm:leading-[1.6] tracking-[-0.01em] text-[#161F1C]/80">{i.description}</p>}</div>}</div>;
        })}</div>}{<div id="process-image-container" initial={{
        opacity: 0,
        x: 80
      }} whileInView={{
        opacity: 1,
        x: 0
      }} viewport={{
        once: !1,
        amount: .15
      }} transition={{
        duration: .85,
        delay: .2,
        ease: [.22, 1, .36, 1]
      }} className="relative w-full h-[450px] sm:h-[550px] lg:h-full min-h-[480px] lg:min-h-[695px] bg-[#BAEB7E] rounded-[16px] overflow-hidden flex flex-col justify-between">{<div className="relative w-full h-full bg-[#161F1C]">{<AnimatePresence mode="wait">{<div initial={{
              opacity: .2,
              scale: 1.02
            }} animate={{
              opacity: 1,
              scale: 1
            }} exit={{
              opacity: .2
            }} transition={{
              duration: .4,
              ease: "easeInOut"
            }} className="absolute inset-0 w-full h-full overflow-hidden">{<video src={l.mainVideo} poster={l.posterImage} autoPlay={!0} loop={!0} muted={!0} playsInline={!0} className="w-full h-full object-cover" />}</div>}</AnimatePresence>}{<div className="absolute inset-0 bg-gradient-to-t from-[#161F1C]/40 via-transparent to-transparent pointer-events-none" />}{<div className="absolute right-4 bottom-4 sm:right-6 sm:bottom-6 w-[180px] sm:w-[220px] md:w-[240px] h-[130px] sm:h-[160px] md:h-[180px] rounded-[8px] sm:rounded-[10px] overflow-hidden border-2 sm:border-4 border-[#F8F8EF] shadow-2xl z-20 group hover:scale-105 transition-transform duration-300">{<default src={l.insetThumbnail} alt="Workspace preview" fill={!0} sizes="240px" className="object-cover" referrerPolicy="no-referrer" />}</div>}</div>}</div>}</div>}</section>;
}