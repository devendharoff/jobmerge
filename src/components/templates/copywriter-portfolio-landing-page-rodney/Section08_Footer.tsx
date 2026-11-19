// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
export default function Section08_Footer() {
  let [e, r] = React.useState(!1),
    [n, o] = React.useState(!1),
    l = e => {
      let t = document.getElementById(e);
      t && t.scrollIntoView({
        behavior: "smooth"
      });
    };
  return <footer id="footer-section" className="relative flex flex-col items-start w-full bg-[#161F1C] p-[5px] gap-[5px] box-border text-[#161F1C] select-none">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Oswald:wght@400;500;600;700&display=swap');
        .font-oswald { font-family: 'Oswald', sans-serif; }
        .font-inter-tight { font-family: 'Inter Tight', sans-serif; }
      `
    }} />}{<div id="footer-frame-349" className="flex flex-col lg:flex-row items-stretch w-full gap-[5px]">{<div id="footer-left-container" initial={{
        opacity: 0,
        x: -90
      }} whileInView={{
        opacity: 1,
        x: 0
      }} viewport={{
        once: !1,
        amount: .15
      }} transition={{
        duration: .7,
        ease: [.22, 1, .36, 1]
      }} className="flex flex-col items-start justify-between w-full lg:w-[460px] lg:flex-shrink-0 min-h-[298px] bg-[#F2F9DA] rounded-[16px] p-[40px_24px] sm:p-[48px_32px] gap-[40px] box-border">{<div className="flex flex-row items-center w-full gap-[14px]">{<div className="relative w-[60px] h-[60px] rounded-[4px] overflow-hidden bg-[#161F1C] flex-shrink-0 border border-[#161F1C]/10">{<default src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80" alt="Rodney Moore" fill={!0} sizes="60px" className="object-cover object-center" referrerPolicy="no-referrer" />}</div>}{<div className="flex flex-col justify-center items-start gap-[2px]">{<h3 className="font-oswald font-semibold text-[30px] sm:text-[32px] leading-[1.1] tracking-[-0.04em] text-[#161F1C] uppercase whitespace-nowrap">RODNEY MOORE</h3>}{<p className="font-inter-tight font-normal text-[15px] sm:text-[16px] leading-[1.2] tracking-[-0.02em] text-[#161F1C]/80 whitespace-nowrap">Senior Copywriter & Brand Strategist</p>}</div>}</div>}{<p className="w-full max-w-[260px] font-oswald font-medium text-[22px] sm:text-[24px] leading-[130%] tracking-[-0.04em] text-[#161F1C]">I help brands find the right words to connect, convert, and grow.</p>}</div>}{<div id="footer-menu-container" initial={{
        opacity: 0,
        scaleX: .02
      }} whileInView={{
        opacity: 1,
        scaleX: 1
      }} viewport={{
        once: !1,
        amount: .15
      }} transition={{
        duration: .75,
        ease: [.22, 1, .36, 1]
      }} style={{
        transformOrigin: "center center"
      }} className="flex flex-row items-start justify-between w-full lg:flex-1 min-h-[298px] bg-[#F2F9DA] rounded-[16px] p-[40px_28px] sm:p-[48px] gap-[24px] sm:gap-[48px] box-border">{<div className="flex flex-col items-start gap-[20px] sm:gap-[31px] flex-1">{<h4 className="w-full font-oswald font-medium text-[22px] sm:text-[24px] leading-[1.2] tracking-[-0.04em] text-[#161F1C]">Quick Links</h4>}{<div className="flex flex-col items-start gap-[12px] sm:gap-[16px] w-full">{<button type="button" onClick={() => window.scrollTo({
              top: 0,
              behavior: "smooth"
            })} className="font-inter-tight font-semibold text-[20px] sm:text-[22px] leading-[120%] tracking-[-0.03em] text-[#161F1C] hover:text-[#4c8714] transition-colors cursor-pointer text-left">Home</button>}{<button type="button" onClick={() => l("process-section")} className="font-inter-tight font-normal text-[20px] sm:text-[22px] leading-[120%] tracking-[-0.03em] text-[#161F1C]/80 hover:text-[#161F1C] transition-colors cursor-pointer text-left">About Me</button>}{<button type="button" onClick={() => l("services-section")} className="font-inter-tight font-normal text-[20px] sm:text-[22px] leading-[120%] tracking-[-0.03em] text-[#161F1C]/80 hover:text-[#161F1C] transition-colors cursor-pointer text-left">Services</button>}{<button type="button" onClick={() => l("testimonials-section")} className="font-inter-tight font-normal text-[20px] sm:text-[22px] leading-[120%] tracking-[-0.03em] text-[#161F1C]/80 hover:text-[#161F1C] transition-colors cursor-pointer text-left">Testimonials</button>}</div>}</div>}{<div className="flex flex-col items-start gap-[20px] sm:gap-[31px] flex-1">{<h4 className="w-full font-oswald font-medium text-[22px] sm:text-[24px] leading-[1.2] tracking-[-0.04em] text-[#161F1C]">Useful Pages</h4>}{<div className="flex flex-col items-start gap-[12px] sm:gap-[16px] w-full">{<button type="button" onClick={() => l("contacts-section")} className="font-inter-tight font-normal text-[20px] sm:text-[22px] leading-[120%] tracking-[-0.03em] text-[#161F1C]/80 hover:text-[#161F1C] transition-colors cursor-pointer text-left">Privacy Policy</button>}{<button type="button" onClick={() => l("contacts-section")} className="font-inter-tight font-normal text-[20px] sm:text-[22px] leading-[120%] tracking-[-0.03em] text-[#161F1C]/80 hover:text-[#161F1C] transition-colors cursor-pointer text-left">Terms & Conditions</button>}{<button type="button" onClick={() => l("contacts-section")} className="font-inter-tight font-normal text-[20px] sm:text-[22px] leading-[120%] tracking-[-0.03em] text-[#161F1C]/80 hover:text-[#161F1C] transition-colors cursor-pointer text-left">Cookie Policy</button>}{<button type="button" onClick={() => l("contacts-section")} className="font-inter-tight font-normal text-[20px] sm:text-[22px] leading-[120%] tracking-[-0.03em] text-[#161F1C]/80 hover:text-[#161F1C] transition-colors cursor-pointer text-left">Refund Policy</button>}</div>}</div>}</div>}{<div id="footer-contacts-container" initial={{
        opacity: 0,
        x: 90
      }} whileInView={{
        opacity: 1,
        x: 0
      }} viewport={{
        once: !1,
        amount: .15
      }} transition={{
        duration: .7,
        ease: [.22, 1, .36, 1]
      }} className="flex flex-col justify-between items-start w-full lg:w-[460px] lg:flex-shrink-0 min-h-[298px] bg-[#F2F9DA] rounded-[16px] p-[40px_24px] sm:p-[48px_32px] gap-[32px] sm:gap-[40px] box-border">{<div className="flex flex-col items-start gap-[6px] sm:gap-[10px] w-full">{<span className="font-inter-tight font-normal text-[20px] sm:text-[22px] leading-[120%] tracking-[-0.03em] text-[#161F1C]/80">Email me at:</span>}{<div onClick={() => {
            navigator.clipboard.writeText("hello@rodneymoore.com"), r(!0), setTimeout(() => r(!1), 2e3);
          }} className="group flex items-center gap-2 cursor-pointer" title="Click to copy email">{<span className="font-oswald font-medium text-[30px] sm:text-[36px] leading-[1.2] tracking-[-0.04em] text-[#161F1C] group-hover:text-[#4c8714] transition-colors break-all">hello@rodneymoore.com</span>}{e && <span className="text-xs font-inter-tight bg-[#161F1C] text-[#F8F8EF] px-2 py-0.5 rounded">Copied!</span>}</div>}</div>}{<div className="flex flex-col items-start gap-[6px] sm:gap-[10px] w-full">{<span className="font-inter-tight font-normal text-[20px] sm:text-[22px] leading-[120%] tracking-[-0.03em] text-[#161F1C]/80">Book a free discovery call:</span>}{<div onClick={() => {
            navigator.clipboard.writeText("+012 3547 8374 3834"), o(!0), setTimeout(() => o(!1), 2e3);
          }} className="group flex items-center gap-2 cursor-pointer" title="Click to copy phone number">{<span className="font-oswald font-medium text-[30px] sm:text-[36px] leading-[1.2] tracking-[-0.04em] text-[#161F1C] group-hover:text-[#4c8714] transition-colors">+012 3547 8374 3834</span>}{n && <span className="text-xs font-inter-tight bg-[#161F1C] text-[#F8F8EF] px-2 py-0.5 rounded">Copied!</span>}</div>}</div>}</div>}</div>}{<div id="footer-cta-wrapper" initial={{
      opacity: 0,
      scaleX: .02
    }} whileInView={{
      opacity: 1,
      scaleX: 1
    }} viewport={{
      once: !1,
      amount: .15
    }} transition={{
      duration: .8,
      delay: .15,
      ease: [.22, 1, .36, 1]
    }} style={{
      transformOrigin: "center center"
    }} className="w-full box-border">{<button type="button" onClick={() => l("contacts-section")} className="group relative flex flex-col justify-center items-center w-full min-h-[114px] p-[36px_16px] sm:p-[40px_16px] bg-[#BAEB7E] border border-[#161F1C] rounded-[12px] cursor-pointer hover:bg-[#b0e86d] transition-all overflow-hidden box-border">{<div className="flex flex-row justify-center items-center gap-[15px] w-full">{<span className="font-oswald font-medium text-[28px] sm:text-[32px] leading-[32px] text-center tracking-[-0.04em] text-[#161F1C]">Schedule a Call</span>}{<div className="w-[22px] h-[22px] flex items-center justify-center flex-shrink-0">{<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[20px] h-[20px] sm:w-[22px] sm:h-[22px] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200">{<path d="M4.5 17.5L17.5 4.5M17.5 4.5H7.5M17.5 4.5V14.5" stroke="#161F1C" strokeWidth="2.98712" strokeLinecap="square" />}</svg>}</div>}</div>}</button>}</div>}{<div id="footer-bottom-bar" initial={{
      opacity: 0,
      y: 40
    }} whileInView={{
      opacity: 1,
      y: 0
    }} viewport={{
      once: !1,
      amount: .15
    }} transition={{
      duration: .6,
      delay: .25,
      ease: [.22, 1, .36, 1]
    }} className="flex flex-col sm:flex-row justify-between items-center w-full min-h-[52px] bg-[#F2F9DA] rounded-[10px] px-[20px] py-[16px] sm:px-[32px] sm:py-[20px] gap-[12px] sm:gap-[16px] box-border text-center sm:text-left">{<span className="font-inter-tight font-medium text-[15px] sm:text-[16px] leading-[14px] tracking-[-0.02em] text-[#161F1C]/70">© 2026 RodneyMoore. All rights reserved. | Designed by Jahid</span>}{<span className="font-inter-tight font-medium text-[15px] sm:text-[16px] leading-[14px] tracking-[-0.02em] text-[#161F1C]/70">Made by {<a href="https://jiro.build/" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#161F1C] transition-colors">Jiro.Build</a>}</span>}</div>}</footer>;
}