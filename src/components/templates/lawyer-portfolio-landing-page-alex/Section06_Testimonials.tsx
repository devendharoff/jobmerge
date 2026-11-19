// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useSyncExternalStore } from 'react';
import * as motionMod from 'motion/react';
const a = React;
const n = motionMod;
const o = motionMod;
const r = motionMod;
let c = [{
  id: 0,
  name: "David Mitchell",
  role: "Corporate Litigation Client",
  badge: "Business Dispute",
  titlePrefix: "CASE WON WITH",
  titleAccent: "CONFIDENCE",
  rating: "5.0",
  quote: "Alex listened carefully, explained everything clearly, and fought for the best outcome. I felt supported and informed throughout the entire legal process.",
  image: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png"
}, {
  id: 1,
  name: "Marcus Sterling",
  role: "Asset Protection Client",
  badge: "Wealth & Asset Protection",
  titlePrefix: "ASSETS SECURED",
  titleAccent: "FLAWLESSLY",
  rating: "5.0",
  quote: "From the initial consultation to final resolution, the strategic depth and relentless execution exceeded every expectation. An invaluable legal partner.",
  image: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2002.png"
}, {
  id: 2,
  name: "Julian Vance",
  role: "Commercial Property Client",
  badge: "Real Estate & Zoning",
  titlePrefix: "ZONING DISPUTE",
  titleAccent: "RESOLVED",
  rating: "4.9",
  quote: "When municipal hurdles stalled our development, Alex stepped in with authoritative legal precision. We secured approvals in record time without compromising our vision.",
  image: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2003.png"
}, {
  id: 3,
  name: "Arthur Pendelton",
  role: "Senior Advisory Client",
  badge: "Contractual Rights",
  titlePrefix: "JUSTICE & TRUST",
  titleAccent: "ATTAINED",
  rating: "5.0",
  quote: "Decades in corporate leadership taught me how rare true legal mastery is. This firm embodies relentless advocacy, pristine ethics, and supreme courtroom prowess.",
  image: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2004.png"
}, {
  id: 4,
  name: "Robert Hayes",
  role: "Family Estate Client",
  badge: "Estate & Probate",
  titlePrefix: "ESTATE PROBATE",
  titleAccent: "CLARITY",
  rating: "5.0",
  quote: "Compassionate, razor-sharp, and remarkably responsive. In the most stressful season of my life, having Alex in our corner gave my family absolute peace of mind.",
  image: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2005.png"
}, {
  id: 5,
  name: "Eleanor Vance",
  role: "Managing Partner, Apex Tech",
  badge: "Tech & IP Counsel",
  titlePrefix: "PATENTS & IP",
  titleAccent: "DEFENDED",
  rating: "5.0",
  quote: "Navigating cross-border intellectual property disputes was overwhelming until Alex took command. The strategic insight saved our proprietary technology and millions in value.",
  image: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2006.png"
}, {
  id: 6,
  name: "Gregory Bennett",
  role: "Chief Executive Officer",
  badge: "M&A Advisory",
  titlePrefix: "ACQUISITION CLOSED",
  titleAccent: "SEAMLESSLY",
  rating: "5.0",
  quote: "Alex handled our multi-entity merger with absolute precision. Every contract covenant, regulatory compliance item, and closing milestone was flawless.",
  image: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2007.png"
}, {
  id: 7,
  name: "Sophia Laurent",
  role: "Private Wealth Trustee",
  badge: "Trust & Governance",
  titlePrefix: "TRUST ASSETS",
  titleAccent: "SAFEGUARDED",
  rating: "5.0",
  quote: "Unmatched integrity and discretion. Alex structured our multi-generational family estate plan with clarity and meticulous attention to detail.",
  image: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2008.png"
}, {
  id: 8,
  name: "Brandon Cole",
  role: "Commercial Contractor",
  badge: "Contract Arbitration",
  titlePrefix: "DISPUTE WON",
  titleAccent: "DECISIVELY",
  rating: "4.9",
  quote: "In a high-stakes subcontractor litigation, Alex dismantled opposing arguments systematically and achieved a favorable summary judgment.",
  image: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2009.png"
}, {
  id: 9,
  name: "Victoria Chen",
  role: "Startup Co-Founder",
  badge: "Seed & Equity Formation",
  titlePrefix: "VENTURE EQUITY",
  titleAccent: "STRUCTURED",
  rating: "5.0",
  quote: "From corporate incorporation to our Series A legal drafting, Alex has been an indispensable counselor whose advice we trust without hesitation.",
  image: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2010.png"
}];
function Comp_X(e) {
  return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
}
function Comp_F() {
  return window.innerWidth;
}
function Comp_M() {
  return 1280;
}
export default function Section06_Testimonials() {
  let e = React.useRef(null),
    p = framerMotion.useInView(e, {
      amount: .2,
      once: !1
    }),
    h = React.useSyncExternalStore(Comp_X, Comp_F, Comp_M),
    u = h >= 1200,
    g = h >= 768 && h < 1200,
    [j, b] = React.useState({
      current: 0,
      prev: 0,
      dir: 1
    }),
    [w, v] = React.useState(!1),
    y = c.length,
    N = j.current,
    A = j.prev;
  j.dir, React.useEffect(() => {
    if (w || !p) return;
    let e = setInterval(() => {
      b(e => ({
        prev: e.current,
        current: (e.current + 1) % y,
        dir: 1
      }));
    }, 5200);
    return () => clearInterval(e);
  }, [w, p, y]);
  let F = () => {
      b(e => ({
        prev: e.current,
        current: (e.current + 1) % y,
        dir: 1
      }));
    },
    C = () => {
      b(e => ({
        prev: e.current,
        current: (e.current - 1 + y) % y,
        dir: -1
      }));
    },
    D = e => {
      if (e === N) return;
      let t = e > N ? 1 : -1;
      b(s => ({
        prev: s.current,
        current: e,
        dir: t
      }));
    },
    k = (e, t) => {
      let s = e - t;
      for (; s > 2;) s -= y;
      for (; s < -2;) s += y;
      return s;
    },
    _ = h >= 1024 ? 640 : Math.min(Math.max(480, h - 160), 560),
    E = _ / 2 + 65,
    S = e => u || g ? g ? 0 === e ? {
      Comp_X: 0,
      width: _,
      height: 390,
      opacity: 1,
      scale: 1,
      zIndex: 30,
      visible: !0
    } : -1 === e ? {
      Comp_X: -E,
      width: 85,
      height: 250,
      opacity: .72,
      scale: 1,
      zIndex: 20,
      visible: !0
    } : 1 === e ? {
      Comp_X: E,
      width: 85,
      height: 250,
      opacity: .72,
      scale: 1,
      zIndex: 20,
      visible: !0
    } : {
      Comp_X: -2 === e ? -E - 80 : E + 80,
      width: 60,
      height: 180,
      opacity: 0,
      scale: .7,
      zIndex: 0,
      visible: !1
    } : 0 === e ? {
      Comp_X: 0,
      width: 760,
      height: 380,
      opacity: 1,
      scale: 1,
      zIndex: 30,
      visible: !0
    } : -1 === e ? {
      Comp_X: -455,
      width: 105,
      height: 290,
      opacity: .75,
      scale: 1,
      zIndex: 20,
      visible: !0
    } : 1 === e ? {
      Comp_X: 455,
      width: 105,
      height: 290,
      opacity: .75,
      scale: 1,
      zIndex: 20,
      visible: !0
    } : -2 === e ? {
      Comp_X: -562,
      width: 70,
      height: 190,
      opacity: .5,
      scale: 1,
      zIndex: 10,
      visible: !0
    } : {
      Comp_X: 562,
      width: 70,
      height: 190,
      opacity: .5,
      scale: 1,
      zIndex: 10,
      visible: !0
    } : 0 === e ? {
      Comp_X: 0,
      width: Math.min(h - 32, 460),
      height: 380,
      opacity: 1,
      scale: 1,
      zIndex: 30,
      visible: !0
    } : {
      Comp_X: e > 0 ? 320 : -320,
      width: 80,
      height: 240,
      opacity: 0,
      scale: .6,
      zIndex: 0,
      visible: !1
    };
  return <section ref={e} id="testimonials" onMouseEnter={() => v(!0)} onMouseLeave={() => v(!1)} className="jsx-f33ef652ea0d3543 relative w-full bg-[#0A0A0A] text-[#FBFBFB] py-[90px] overflow-hidden select-none">{<style dangerouslySetInnerHTML={{ __html: `@import "https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}` }} />}{<div className="jsx-f33ef652ea0d3543 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[1000px] h-[480px] bg-[#D3AF37]/[0.04] rounded-full blur-[180px] pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 relative z-10 w-full max-w-full px-6 md:px-12 lg:px-[90px] flex flex-col items-center">{<div initial={{
        opacity: 0,
        y: -16
      }} animate={p ? {
        opacity: 1,
        y: 0
      } : {
        opacity: 0,
        y: -16
      }} transition={{
        duration: .8,
        ease: [.16, 1, .3, 1]
      }} className="flex items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-6">{<div className="jsx-f33ef652ea0d3543 w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[#D3AF37]/75" />}{<span className="jsx-f33ef652ea0d3543 text-xs sm:text-[13px] tracking-[0.28em] text-[#D3AF37] font-medium font-inter-tight uppercase">CLIENT STORIES</span>}{<div className="jsx-f33ef652ea0d3543 w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[#D3AF37]/75" />}</div>}{<div initial={{
        opacity: 0,
        y: 22
      }} animate={p ? {
        opacity: 1,
        y: 0
      } : {
        opacity: 0,
        y: 22
      }} transition={{
        duration: .85,
        delay: .1,
        ease: [.16, 1, .3, 1]
      }} className="text-center mb-12 sm:mb-16 md:mb-20">{<h2 className="jsx-f33ef652ea0d3543 font-['Antonio'] uppercase tracking-tight text-[44px] sm:text-[60px] md:text-[76px] lg:text-[88px] leading-[0.92]">{<span className="jsx-f33ef652ea0d3543 text-white block">REAL CLIENTS.</span>}{<span className="jsx-f33ef652ea0d3543 bg-gradient-to-r from-[#FFF4CC] via-[#D3AF37] to-[#A38128] bg-clip-text text-transparent block">REAL RESULTS.</span>}</h2>}</div>}{<div className="jsx-f33ef652ea0d3543 relative w-full max-w-[1300px] h-[430px] sm:h-[440px] md:h-[420px] mx-auto flex items-center justify-center">{u && <React.Fragment>{<div style={{
            left: "calc(50% - 527px)",
            width: "20px",
            height: "4px"
          }} className="jsx-f33ef652ea0d3543 absolute top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none z-15">{<div className="jsx-f33ef652ea0d3543 w-full h-[2px] bg-[#D3AF37]/80 shadow-[0_0_8px_rgba(211,175,55,0.6)]" />}{<div className="jsx-f33ef652ea0d3543 absolute w-2 h-2 rounded-full bg-[#F5E296] border border-[#D3AF37] shadow-[0_0_6px_#D3AF37]" />}</div>}{<div style={{
            left: "calc(50% - 402px)",
            width: "22px",
            height: "4px"
          }} className="jsx-f33ef652ea0d3543 absolute top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none z-15">{<div className="jsx-f33ef652ea0d3543 w-full h-[2.5px] bg-[#D3AF37] shadow-[0_0_10px_rgba(211,175,55,0.8)]" />}{<div className="jsx-f33ef652ea0d3543 absolute w-2.5 h-2.5 rounded-full bg-[#FFF4CC] border border-[#D3AF37] shadow-[0_0_8px_#D3AF37]" />}</div>}{<div style={{
            left: "calc(50% + 380px)",
            width: "22px",
            height: "4px"
          }} className="jsx-f33ef652ea0d3543 absolute top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none z-15">{<div className="jsx-f33ef652ea0d3543 w-full h-[2.5px] bg-[#D3AF37] shadow-[0_0_10px_rgba(211,175,55,0.8)]" />}{<div className="jsx-f33ef652ea0d3543 absolute w-2.5 h-2.5 rounded-full bg-[#FFF4CC] border border-[#D3AF37] shadow-[0_0_8px_#D3AF37]" />}</div>}{<div style={{
            left: "calc(50% + 507px)",
            width: "20px",
            height: "4px"
          }} className="jsx-f33ef652ea0d3543 absolute top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none z-15">{<div className="jsx-f33ef652ea0d3543 w-full h-[2px] bg-[#D3AF37]/80 shadow-[0_0_8px_rgba(211,175,55,0.6)]" />}{<div className="jsx-f33ef652ea0d3543 absolute w-2.5 h-2.5 rounded-full bg-[#F5E296] border border-[#D3AF37] shadow-[0_0_6px_#D3AF37]" />}</div>}</React.Fragment>}{g && <React.Fragment>{<div style={{
            left: `calc(50% - ${_ / 2 + 20}px)`,
            width: "18px",
            height: "4px"
          }} className="jsx-f33ef652ea0d3543 absolute top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none z-15">{<div className="jsx-f33ef652ea0d3543 w-full h-[2.5px] bg-[#D3AF37] shadow-[0_0_10px_rgba(211,175,55,0.8)]" />}{<div className="jsx-f33ef652ea0d3543 absolute w-2.5 h-2.5 rounded-full bg-[#FFF4CC] border border-[#D3AF37] shadow-[0_0_8px_#D3AF37]" />}</div>}{<div style={{
            left: `calc(50% + ${_ / 2 + 2}px)`,
            width: "18px",
            height: "4px"
          }} className="jsx-f33ef652ea0d3543 absolute top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none z-15">{<div className="jsx-f33ef652ea0d3543 w-full h-[2.5px] bg-[#D3AF37] shadow-[0_0_10px_rgba(211,175,55,0.8)]" />}{<div className="jsx-f33ef652ea0d3543 absolute w-2.5 h-2.5 rounded-full bg-[#FFF4CC] border border-[#D3AF37] shadow-[0_0_8px_#D3AF37]" />}</div>}</React.Fragment>}{c.map(e => {
          let s = k(e.id, N),
            a = k(e.id, A),
            n = 0 === s,
            l = 0 === a && 0 !== s,
            d = 0 !== a && 0 === s,
            c = -2 === a && 2 === s,
            Comp_X = 2 === a && -2 === s,
            Comp_F = c || Comp_X,
            Comp_M = S(s),
            p = S(a),
            h = Comp_M.Comp_X,
            u = Comp_M.opacity;
          c ? (h = [p.Comp_X, p.Comp_X - 45, Comp_M.Comp_X + 45, Comp_M.Comp_X], u = [p.opacity, 0, 0, Comp_M.opacity]) : Comp_X && (h = [p.Comp_X, p.Comp_X + 45, Comp_M.Comp_X - 45, Comp_M.Comp_X], u = [p.opacity, 0, 0, Comp_M.opacity]);
          let g = n ? 30 : l ? 25 : 1 === Math.abs(s) ? 20 : 10;
          return <div animate={{
            Comp_X: h,
            width: Comp_M.width,
            height: Comp_M.height,
            opacity: u,
            scale: Comp_M.scale,
            zIndex: g
          }} transition={{
            Comp_X: Comp_F ? {
              duration: .88,
              times: [0, .38, .42, 1],
              ease: "linear"
            } : {
              duration: .88,
              ease: [.22, 1, .36, 1]
            },
            scale: {
              duration: .88,
              ease: [.22, 1, .36, 1]
            },
            opacity: Comp_F ? {
              duration: .88,
              times: [0, .36, .44, 1],
              ease: "linear"
            } : {
              duration: .45,
              ease: "easeInOut"
            },
            width: d ? {
              duration: .46,
              delay: .36,
              ease: [.22, 1, .36, 1]
            } : l ? {
              duration: .36,
              ease: [.32, 0, .67, 0]
            } : {
              duration: .88,
              ease: [.22, 1, .36, 1]
            },
            height: d ? {
              duration: .46,
              delay: .36,
              ease: [.22, 1, .36, 1]
            } : l ? {
              duration: .36,
              ease: [.32, 0, .67, 0]
            } : {
              duration: .88,
              ease: [.22, 1, .36, 1]
            }
          }} onClick={() => {
            1 === s ? F() : -1 === s ? C() : 2 === s ? D((N + 2) % y) : -2 === s && D((N - 2 + y) % y);
          }} className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden cursor-pointer ${n ? "rounded-[24px] sm:rounded-[28px] md:rounded-[36px] bg-gradient-to-br from-[#161616] via-[#111111] to-[#0A0A0A] border-2 border-[#D3AF37] shadow-[0_0_45px_rgba(211,175,55,0.32),0_24px_60px_rgba(0,0,0,0.9)] p-5 sm:p-6 md:p-8 lg:p-10" : 1 === Math.abs(s) ? "rounded-[24px] sm:rounded-[28px] bg-[#121212] border-2 border-[#D3AF37]/70 shadow-[0_0_24px_rgba(211,175,55,0.22)] hover:opacity-100 hover:scale-[1.03] transition-all duration-300" : "rounded-[22px] bg-[#121212] border border-[#D3AF37]/40 shadow-[0_0_16px_rgba(211,175,55,0.12)] hover:opacity-90 hover:scale-105 transition-all duration-300"}`} style={{
            pointerEvents: Comp_M.visible ? "auto" : "none"
          }}>{n && <div className="jsx-f33ef652ea0d3543 absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#FFF4CC] to-transparent opacity-60 pointer-events-none" />}{n ? <div initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} transition={{
              duration: .35,
              delay: .38
            }} className="h-full w-full flex flex-col justify-between">{<div className="jsx-f33ef652ea0d3543 flex md:hidden flex-col justify-between h-full py-0.5">{<div className="jsx-f33ef652ea0d3543 flex items-center gap-3.5">{<div className="jsx-f33ef652ea0d3543 relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0 border border-[#D3AF37]/60 shadow-[0_4px_16px_rgba(0,0,0,0.7)] bg-[#141414]">{<default src={e.image} alt={e.name} fill={!0} sizes="70px" className="object-cover object-top" priority={!0} referrerPolicy="no-referrer" />}{e.isBook && <div className="jsx-f33ef652ea0d3543 absolute inset-0 flex items-center justify-center bg-black/40 text-center p-1">{<span className="jsx-f33ef652ea0d3543 font-['Antonio'] text-[9px] font-bold text-[#D3AF37] leading-tight">JUSTICE</span>}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 flex flex-col justify-center min-w-0">{<div className="jsx-f33ef652ea0d3543 flex items-center gap-2 mb-0.5">{<span className="jsx-f33ef652ea0d3543 font-['Antonio'] text-xl font-bold tracking-wider text-[#E5C158] leading-none">{e.rating}</span>}{<div className="jsx-f33ef652ea0d3543 flex items-center gap-0.5">{[void 0, void 0, void 0, void 0, void 0].map((e, s) => <Star className="w-3.5 h-3.5 fill-[#E5C158] text-[#E5C158] drop-shadow-[0_0_4px_rgba(229,193,88,0.5)]" />)}</div>}</div>}{<h4 className="jsx-f33ef652ea0d3543 font-['Antonio'] uppercase tracking-[0.03em] font-bold text-lg text-white leading-tight truncate">{e.name}</h4>}{<p className="jsx-f33ef652ea0d3543 font-inter-tight text-xs text-white/50 truncate">{e.role}</p>}</div>}</div>}{<h3 className="jsx-f33ef652ea0d3543 font-['Antonio'] uppercase tracking-tight text-xl sm:text-2xl leading-[1.1] text-white my-2.5">{<span className="jsx-f33ef652ea0d3543">{e.titlePrefix} </span>}{<span className="jsx-f33ef652ea0d3543 bg-gradient-to-r from-[#FFF4CC] via-[#D3AF37] to-[#C99C2B] bg-clip-text text-transparent font-bold">{e.titleAccent}</span>}</h3>}{<blockquote className="jsx-f33ef652ea0d3543 text-[13.5px] sm:text-sm text-white/80 font-inter-tight font-normal leading-relaxed line-clamp-4">“{e.quote}”</blockquote>}{<div className="jsx-f33ef652ea0d3543 pt-2 flex items-center justify-between border-t border-white/[0.06] mt-auto">{<span className="jsx-f33ef652ea0d3543 text-[11px] font-medium uppercase tracking-wider text-[#D3AF37]/90 font-inter-tight">{e.badge}</span>}{<span className="jsx-f33ef652ea0d3543 text-[10px] text-white/40 uppercase tracking-widest font-inter-tight">Verified Case</span>}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 hidden md:grid md:grid-cols-12 gap-5 lg:gap-7 items-center h-full w-full">{<div className="jsx-f33ef652ea0d3543 md:col-span-7 flex flex-col justify-between h-full py-1">{<div className="jsx-f33ef652ea0d3543 flex items-center gap-3 mb-2 sm:mb-3">{<span className="jsx-f33ef652ea0d3543 font-['Antonio'] text-2xl sm:text-[28px] font-bold tracking-wider text-[#E5C158] leading-none drop-shadow-[0_0_8px_rgba(229,193,88,0.4)]">{e.rating}</span>}{<div className="jsx-f33ef652ea0d3543 flex items-center gap-1">{[void 0, void 0, void 0, void 0, void 0].map((e, s) => <Star className="w-4 sm:w-[18px] h-4 sm:h-[18px] fill-[#E5C158] text-[#E5C158] drop-shadow-[0_0_6px_rgba(229,193,88,0.5)]" />)}</div>}</div>}{<h3 className="jsx-f33ef652ea0d3543 font-['Antonio'] uppercase tracking-tight text-2xl lg:text-[32px] leading-[1.05] text-white mb-2 sm:mb-3">{<span className="jsx-f33ef652ea0d3543">{e.titlePrefix} </span>}{<span className="jsx-f33ef652ea0d3543 bg-gradient-to-r from-[#FFF4CC] via-[#D3AF37] to-[#C99C2B] bg-clip-text text-transparent font-bold">{e.titleAccent}</span>}</h3>}{<blockquote className="jsx-f33ef652ea0d3543 text-[14px] lg:text-[17px] text-white/80 font-inter-tight font-normal leading-relaxed mb-3 sm:mb-4">“{e.quote}”</blockquote>}{<div className="jsx-f33ef652ea0d3543">{<h4 className="jsx-f33ef652ea0d3543 font-['Antonio'] uppercase tracking-[0.04em] font-bold text-lg sm:text-xl lg:text-2xl text-white leading-tight">{e.name}</h4>}{<p className="jsx-f33ef652ea0d3543 font-inter-tight text-xs sm:text-sm text-white/50 mt-0.5 tracking-normal">{e.role}</p>}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 md:col-span-5 flex justify-center h-full items-center">{<div className="jsx-f33ef652ea0d3543 relative w-full h-[250px] lg:h-[290px] max-w-[270px] rounded-[14px] sm:rounded-[18px] overflow-hidden border-none shadow-[0_12px_32px_rgba(0,0,0,0.7)] bg-[#141414]">{<default src={e.image} alt={e.name} fill={!0} sizes="(max-width: 1024px) 260px, 320px" className="object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]" priority={!0} referrerPolicy="no-referrer" />}{<div className="jsx-f33ef652ea0d3543 absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />}{e.isBook && <div className="jsx-f33ef652ea0d3543 absolute inset-0 flex flex-col items-center justify-center p-4 bg-black/40 backdrop-blur-[1px] pointer-events-none text-center">{<span className="jsx-f33ef652ea0d3543 font-['Antonio'] text-lg sm:text-xl font-bold tracking-[0.25em] text-[#D3AF37] leading-tight uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">JUSTICE{<br className="jsx-f33ef652ea0d3543" />}TRUST{<br className="jsx-f33ef652ea0d3543" />}RESULTS</span>}</div>}</div>}</div>}</div>}</div> : <div className="jsx-f33ef652ea0d3543 relative w-full h-full">{<default src={e.image} alt={e.name} fill={!0} sizes="130px" className={`object-cover object-top transition-all duration-500 ${2 === Math.abs(s) ? "grayscale contrast-110" : ""}`} referrerPolicy="no-referrer" />}{<div className="jsx-f33ef652ea0d3543 absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent pointer-events-none" />}{e.isBook ? <div className="jsx-f33ef652ea0d3543 absolute inset-0 flex flex-col items-center justify-center p-1 pointer-events-none text-center bg-black/30">{<span className="jsx-f33ef652ea0d3543 font-['Antonio'] text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#D3AF37] leading-tight uppercase">JUSTICE{<br className="jsx-f33ef652ea0d3543" />}TRUST{<br className="jsx-f33ef652ea0d3543" />}RESULTS</span>}</div> : 1 === Math.abs(s) ? <div className="jsx-f33ef652ea0d3543 absolute bottom-3 inset-x-2 text-center pointer-events-none">{<p className="jsx-f33ef652ea0d3543 text-[11px] font-medium text-white/80 font-inter-tight truncate">{e.name.split(" ")[0]}</p>}</div> : null}</div>}</div>;
        })}</div>}{<div className="jsx-f33ef652ea0d3543 mt-10 sm:mt-12 flex items-center gap-6">{<button type="button" onClick={C} aria-label="Previous Testimonial" className="jsx-f33ef652ea0d3543 w-9 h-9 rounded-full bg-white/[0.05] border border-white/10 hover:border-[#D3AF37]/50 hover:bg-[#D3AF37]/10 text-white/70 hover:text-[#D3AF37] flex items-center justify-center transition-all duration-300 active:scale-95 cursor-pointer">{<ChevronLeft className="w-4 h-4" />}</button>}{<div className="jsx-f33ef652ea0d3543 flex items-center gap-2.5">{c.map((e, s) => <button type="button" onClick={() => D(s)} aria-label={`Go to slide ${s + 1}`} className="jsx-f33ef652ea0d3543 transition-all duration-500 ease-out focus:outline-none cursor-pointer py-1">{s === N ? <div layoutId="activePill" className="w-8 sm:w-10 h-2.5 rounded-full bg-gradient-to-r from-[#FFF4CC] via-[#E2C358] to-[#CCA02B] shadow-[0_0_12px_rgba(211,175,55,0.6)]" /> : <div className="jsx-f33ef652ea0d3543 w-5 sm:w-6 h-2 rounded-full bg-white/20 hover:bg-white/40 transition-colors" />}</button>)}</div>}{<button type="button" onClick={F} aria-label="Next Testimonial" className="jsx-f33ef652ea0d3543 w-9 h-9 rounded-full bg-white/[0.05] border border-white/10 hover:border-[#D3AF37]/50 hover:bg-[#D3AF37]/10 text-white/70 hover:text-[#D3AF37] flex items-center justify-center transition-all duration-300 active:scale-95 cursor-pointer">{<ChevronRight className="w-4 h-4" />}</button>}</div>}</div>}</section>;
}