// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useSyncExternalStore } from 'react';
import * as motionMod from 'motion/react';
const a = React;
const n = motionMod;
const o = motionMod;
const r = motionMod;
function Comp_X({
  className: e = "w-5 h-5"
}) {
  return <svg viewBox="0 0 24 24" fill="currentColor" className={e} aria-hidden="true">{<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />}</svg>;
}
let f = Array(8).fill(null);
export default function Section10_Footer() {
  let e = React.useRef(null),
    m = React.useRef(null),
    p = framerMotion.useInView(e, {
      amount: .15,
      once: !1
    }),
    [h, u] = React.useState(!1),
    [g, j] = React.useState({
      Comp_X: 0,
      y: 0
    });
  return <footer ref={e} id="footer" className="jsx-924d8109fb2e9bea relative w-full bg-[#080808] text-[#FBFBFB] pt-[85px] pb-[32px] overflow-hidden">{<style dangerouslySetInnerHTML={{ __html: `@import "https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}@keyframes footerMarqueeAnim{0%{transform:translate(0%)}to{transform:translate(-50%)}}.footer-marquee-track{will-change:transform;flex-flow:row;width:max-content;transition:animation-duration .8s;animation:220s linear infinite footerMarqueeAnim;display:flex}.footer-marquee-track.slowed{animation-duration:420s}` }} />}{<div className="jsx-924d8109fb2e9bea absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[1000px] h-[450px] bg-[#D3AF37]/[0.035] rounded-full blur-[220px] pointer-events-none" />}{<div ref={m} animate={p ? {
      opacity: 1,
      y: 0,
      filter: "blur(0px)"
    } : {
      opacity: 0,
      y: 25,
      filter: "blur(10px)"
    }} transition={{
      duration: .85,
      ease: [.16, 1, .3, 1]
    }} onMouseEnter={() => u(!0)} onMouseLeave={() => u(!1)} onMouseMove={e => {
      if (!m.current) return;
      let t = m.current.getBoundingClientRect(),
        s = e.clientX - t.left,
        a = e.clientY - t.top;
      j({
        Comp_X: Math.min(Math.max(10, s - 110), t.width - 250),
        y: Math.min(Math.max(10, a - 26), t.height - 60)
      });
    }} className="relative w-full min-h-[290px] sm:min-h-[340px] md:min-h-[380px] lg:min-h-[420px] flex items-center justify-center overflow-hidden select-none mb-12 sm:mb-16 md:mb-20 cursor-pointer">{<div className={`jsx-924d8109fb2e9bea absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none transition-opacity duration-700 whitespace-nowrap flex-nowrap ${h ? "opacity-25" : "opacity-100"}`}>{<div className={`jsx-924d8109fb2e9bea footer-marquee-track flex-nowrap whitespace-nowrap ${h ? "slowed" : ""}`}>{[0, 1].map(e => <div className="jsx-924d8109fb2e9bea flex flex-row items-center flex-nowrap shrink-0 whitespace-nowrap">{f.map((s, a) => {
              let i = "LET'S TALK";
              return <div className="jsx-924d8109fb2e9bea inline-flex flex-row items-center flex-nowrap shrink-0 whitespace-nowrap gap-5 sm:gap-7 md:gap-9 mx-5 sm:mx-7 md:mx-9">{<span className="jsx-924d8109fb2e9bea font-['Antonio'] text-[70px] sm:text-[105px] md:text-[145px] lg:text-[180px] xl:text-[215px] font-bold tracking-tight uppercase leading-none whitespace-nowrap shrink-0 inline-flex flex-row">{i.split("").map((e, s) => <span initial={{
                    y: 35,
                    opacity: 0
                  }} animate={p ? {
                    y: [25, -12, 0],
                    opacity: 1
                  } : {
                    y: 35,
                    opacity: 0
                  }} transition={{
                    duration: .7,
                    delay: p ? .04 * s : 0,
                    ease: [.16, 1, .3, 1]
                  }} className="inline-block bg-gradient-to-b from-[#FFFFFF] via-[#E8E8E8] to-[#7B7B7B] bg-clip-text text-transparent">{" " === e ? " " : e}</span>)}</span>}{<span className="jsx-924d8109fb2e9bea font-['Antonio'] text-[70px] sm:text-[105px] md:text-[145px] lg:text-[180px] xl:text-[215px] font-bold tracking-tight uppercase leading-none whitespace-nowrap shrink-0 inline-flex flex-row">{"LAW".split("").map((e, s) => <span initial={{
                    y: 35,
                    opacity: 0
                  }} animate={p ? {
                    y: [25, -12, 0],
                    opacity: 1
                  } : {
                    y: 35,
                    opacity: 0
                  }} transition={{
                    duration: .7,
                    delay: p ? (i.length + s) * .04 : 0,
                    ease: [.16, 1, .3, 1]
                  }} className="inline-block bg-gradient-to-r from-[#F5E08F] via-[#D3AF37] to-[#8C6D18] bg-clip-text text-transparent">{e}</span>)}</span>}{<span className="jsx-924d8109fb2e9bea text-[#D3AF37] text-2xl sm:text-3xl md:text-4xl font-serif shrink-0 whitespace-nowrap">•</span>}</div>;
            })}</div>)}</div>}</div>}{<div initial={{
        y: 220,
        opacity: 0,
        scale: .92
      }} animate={p ? {
        y: 0,
        opacity: 1,
        scale: 1
      } : {
        y: 220,
        opacity: 0,
        scale: .92
      }} transition={{
        duration: 1.6,
        ease: [.16, 1, .3, 1]
      }} className="relative z-10 flex flex-col items-center justify-center pointer-events-none">{<div className="jsx-924d8109fb2e9bea relative w-[185px] h-[245px] sm:w-[230px] sm:h-[300px] md:w-[265px] md:h-[345px] lg:w-[295px] lg:h-[385px] rounded-2xl overflow-hidden bg-[#080808] rotate-[3.5deg] border-0 outline-none transition-all duration-500 hover:rotate-[2deg]">{<default src="https://cdn.jiro.build/Alex/All%20Images/alex%20person%20img%2001.webp" alt="Alex Carter Legal Counsel" fill={!0} sizes="(max-width: 768px) 230px, 300px" className="object-cover object-center border-0 outline-none transition-transform duration-700 ease-out" priority={!0} referrerPolicy="no-referrer" />}{<div className="jsx-924d8109fb2e9bea absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/40 to-transparent pointer-events-none" />}{<div className="jsx-924d8109fb2e9bea absolute inset-x-0 bottom-0 h-28 sm:h-36 bg-gradient-to-t from-[#080808] via-[#080808]/90 to-transparent backdrop-blur-[2px] pointer-events-none" />}</div>}</div>}{<a href="#contact" initial={!1} animate={h ? {
        opacity: 1,
        scale: 1,
        Comp_X: g.Comp_X,
        y: g.y
      } : {
        opacity: 0,
        scale: .7,
        Comp_X: g.Comp_X,
        y: g.y
      }} transition={{
        type: "spring",
        damping: 22,
        stiffness: 240,
        mass: .5,
        opacity: {
          duration: .2
        }
      }} className={`absolute top-0 left-0 z-30 flex flex-row items-center p-2 pr-5 sm:pr-6 gap-3 bg-[#D3AF37] border border-[#F5E08F]/50 shadow-[0px_14px_45px_rgba(211,175,55,0.35)] rounded-2xl transition-all duration-300 group cursor-pointer -rotate-12 ${h ? "pointer-events-auto" : "pointer-events-none"}`}>{<div className="jsx-924d8109fb2e9bea w-10 h-10 sm:w-[48px] sm:h-[48px] bg-[#080808] rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">{<ArrowUpRight className="w-5 h-5 sm:w-7 sm:h-7 text-[#D3AF37] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />}</div>}{<span className="jsx-924d8109fb2e9bea font-['Antonio'] font-bold text-lg sm:text-xl md:text-[26px] leading-tight tracking-[-0.03em] text-[#080808] whitespace-nowrap">Book a Consultation</span>}</a>}</div>}{<div className="jsx-924d8109fb2e9bea relative z-10 w-full max-w-full px-6 md:px-12 lg:px-[90px]">{<div className="jsx-924d8109fb2e9bea flex flex-col md:flex-row items-center justify-between gap-8 pb-12 sm:pb-16 border-b border-white/[0.08]">{<nav className="jsx-924d8109fb2e9bea flex flex-wrap items-center justify-center gap-6 sm:gap-9">{[{
            name: "Home",
            href: "#"
          }, {
            name: "About",
            href: "#aboutme"
          }, {
            name: "Services",
            href: "#services"
          }, {
            name: "Blog",
            href: "#blogs"
          }, {
            name: "Contact",
            href: "#contact"
          }].map(e => <default href={e.href} className="text-sm sm:text-base text-gray-400 hover:text-white font-medium transition-colors duration-200">{e.name}</default>)}</nav>}{<div className="jsx-924d8109fb2e9bea flex items-center gap-5 sm:gap-6">{<a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="jsx-924d8109fb2e9bea text-[#D3AF37] hover:text-[#FFF2B2] transition-transform duration-200 hover:scale-110">{<div className="jsx-924d8109fb2e9bea w-8 h-8 rounded border border-[#D3AF37]/70 flex items-center justify-center">{<Linkedin className="w-4 h-4 fill-current" />}</div>}</a>}{<a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="jsx-924d8109fb2e9bea text-[#D3AF37] hover:text-[#FFF2B2] transition-transform duration-200 hover:scale-110 flex items-center justify-center w-8 h-8">{<Comp_X className="w-5 h-5 fill-current" />}</a>}{<a href="mailto:alex@carterlaw.com" aria-label="Email Alex Carter" className="jsx-924d8109fb2e9bea text-[#D3AF37] hover:text-[#FFF2B2] transition-transform duration-200 hover:scale-110 flex items-center justify-center w-8 h-8">{<Mail className="w-5 h-5" />}</a>}</div>}</div>}{<div className="jsx-924d8109fb2e9bea pt-8 sm:pt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">{<div className="jsx-924d8109fb2e9bea flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs sm:text-sm">{<span className="jsx-924d8109fb2e9bea font-['Antonio'] text-[#D3AF37] font-bold tracking-wider uppercase text-sm sm:text-base">ALEX CARTER</span>}{<span className="jsx-924d8109fb2e9bea text-gray-500">—</span>}{<span className="jsx-924d8109fb2e9bea text-gray-400 font-normal">Personal Lawyer & Legal Consultant</span>}</div>}{<p className="jsx-924d8109fb2e9bea text-xs sm:text-sm text-gray-500 font-normal">© 2026 Alex Carter. All rights reserved.</p>}</div>}</div>}</footer>;
}