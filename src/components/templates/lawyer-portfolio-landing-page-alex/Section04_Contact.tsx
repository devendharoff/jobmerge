// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useSyncExternalStore } from 'react';
import * as motionMod from 'motion/react';
const a = React;
const n = motionMod;
const o = motionMod;
const r = motionMod;
let d = [{
  id: "case-1",
  title: "Startup to Success",
  subtitle: "Business Formation & Corporate Counsel",
  description: "Guided a growing tech company through incorporation, contract negotiation, and long-term legal strategy.",
  tags: ["Business Law", "Corporate Counsel"],
  imageUrl: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop",
  aspectClass: "aspect-[16/10]"
}, {
  id: "case-2",
  title: "Charges Dismissed",
  subtitle: "Criminal Defense & Trial Advocacy",
  description: "Successfully defended a client against felony charges, securing a full dismissal and expungement.",
  tags: ["Criminal Defense", "Case Dismissal"],
  imageUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200&auto=format&fit=crop",
  aspectClass: "aspect-[16/10]"
}, {
  id: "case-3",
  title: "High-Asset Estate Preservation",
  subtitle: "Family Enterprise & Private Mediation",
  description: "Protected multi-million family enterprise assets and negotiated amicable marital dissolution with total discretion.",
  tags: ["Family Law", "Asset Protection"],
  imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
  aspectClass: "aspect-[16/10]"
}, {
  id: "case-4",
  title: "Commercial Trial Victory",
  subtitle: "Civil Litigation & Partner Resolution",
  description: "Secured complete jury restitution and multi-million damages in a complex breach of fiduciary partnership dispute.",
  tags: ["Civil Litigation", "Trial Verdict"],
  imageUrl: "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?q=80&w=1200&auto=format&fit=crop",
  aspectClass: "aspect-[16/10]"
}, {
  id: "case-5",
  title: "Zoning & Master Acquisition",
  subtitle: "Real Estate Law & Development",
  description: "Secured municipal development approvals, zoning clearances, and closing for a premier 40-acre commercial logistics hub.",
  tags: ["Real Estate Law", "Zoning Clearance"],
  imageUrl: "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?q=80&w=1200&auto=format&fit=crop",
  aspectClass: "aspect-[16/10]"
}, {
  id: "case-6",
  title: "Intellectual Property Injunction",
  subtitle: "Patent & Trade Secret Litigation",
  description: "Obtained emergency federal injunction halting willful trademark infringement and protected proprietary software code.",
  tags: ["IP Litigation", "Trade Secrets"],
  imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
  aspectClass: "aspect-[16/10]"
}, {
  id: "case-7",
  title: "Cross-Border Arbitration",
  subtitle: "International Trade & Contract Enforcement",
  description: "Represented multinational supplier in international dispute, recovering $14M in withheld milestone disbursements.",
  tags: ["International Law", "Arbitration"],
  imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
  aspectClass: "aspect-[16/10]"
}];
function Comp_C({
  text: e,
  className: s = "",
  delay: a = 0
}) {
  let i = e.split(" ");
  return <span initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .15
  }} variants={{
    hidden: {},
    visible: {
      transition: {
        staggerChildren: .02,
        delayChildren: a
      }
    }
  }} className={`inline-block ${s}`}>{i.map((e, s) => <span className="inline-block whitespace-nowrap mr-[0.25em]">{Array.from(e).map((e, s) => <span variants={{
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
      }} className="inline-block">{e}</span>)}</span>)}</span>;
}
function Comp_X({
  item: e,
  variant: s = "wide",
  className: a = "",
  style: n
}) {
  return <a href="#contact" style={n} className={`${"mobile" === s ? "w-[82vw] sm:w-[65vw] md:w-[55vw] max-w-[480px] shrink-0 pointer-events-auto flex flex-col group cursor-pointer will-change-transform" : "wide" === s ? "w-[58%] max-w-[720px] pointer-events-auto flex flex-col group cursor-pointer will-change-transform" : "narrow" === s ? "w-[40%] max-w-[500px] pointer-events-auto flex flex-col group cursor-pointer will-change-transform" : "w-[52%] max-w-[640px] pointer-events-auto flex flex-col group cursor-pointer will-change-transform"} ${a}`}>{<div className="relative w-full aspect-[16/10] h-[260px] sm:h-[320px] md:h-[380px] lg:h-[440px] max-h-[480px] rounded-[18px] md:rounded-[24px] overflow-hidden border border-white/10 bg-[#161616] shadow-[0_24px_60px_rgba(0,0,0,0.8)] transition-all duration-500 group-hover:border-[#D3AF37]/50 group-hover:shadow-[0_24px_60px_rgba(211,175,55,0.15)]">{<default src={e.imageUrl} alt={e.title} fill={!0} sizes={"mobile" === s ? "(max-width: 768px) 85vw, 60vw" : "wide" === s ? "(max-width: 1024px) 60vw, 50vw" : "narrow" === s ? "(max-width: 1024px) 40vw, 35vw" : "(max-width: 1024px) 55vw, 45vw"} className="object-cover object-center grayscale contrast-105 transition-all duration-700 ease-out group-hover:scale-110 group-hover:rotate-[10deg] group-hover:grayscale-0 will-change-transform" referrerPolicy="no-referrer" priority={!0} />}{<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />}{<div className="absolute top-4 right-4 md:top-5 md:right-5 text-[#D3AF37] text-lg font-mono leading-none select-none opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">⌝</div>}</div>}{<div className="mt-3.5 md:mt-4 flex flex-col overflow-hidden">{<h3 className={`${"narrow" === s || "mobile" === s ? "text-[19px] sm:text-[22px] md:text-[26px]" : "text-[20px] sm:text-[24px] md:text-[28px]"} font-['Antonio'] uppercase tracking-tight text-white group-hover:text-[#D3AF37] transition-colors leading-tight`}>{<Comp_C text={e.title} delay={.05} />}</h3>}{<p className={`mt-1 text-[13px] sm:text-[14px] md:text-[15px] text-white/65 font-['Inter_Tight'] leading-relaxed ${"narrow" === s || "mobile" === s ? "max-w-[440px]" : "center" === s ? "max-w-[500px]" : "max-w-[540px]"} line-clamp-2`}>{e.description}</p>}{<div className="mt-2.5 flex flex-wrap gap-2">{e.tags.map(e => <span className="px-3 py-0.5 rounded-full text-[11px] md:text-[12px] font-medium font-['Inter_Tight'] border border-[#D3AF37]/40 text-[#D3AF37] bg-[#D3AF37]/5 backdrop-blur-xs transition-colors group-hover:border-[#D3AF37] group-hover:bg-[#D3AF37]/10">{e}</span>)}</div>}</div>}</a>;
}
export default function Section04_Contact() {
  let e = React.useRef(null),
    i = React.useRef(null),
    Comp_C = React.useRef(null),
    f = React.useRef(null),
    [m, p] = React.useState({
      start: 360,
      end: -1900
    }),
    [h, u] = React.useState({
      start: 0,
      end: -2400
    }),
    [g, j] = React.useState(null),
    {
      scrollYProgress: b
    } = framerMotion.useScroll({
      target: e,
      offset: ["start start", "end end"]
    });
  React.useEffect(() => {
    let e = () => {
      let e = window.innerHeight,
        t = window.innerWidth;
      if (t < 1024) {
        if (f.current) {
          let s = Math.max(0, f.current.scrollWidth - t + 48);
          u({
            start: 0,
            end: -s
          }), j(e + Math.round(1.1 * s));
        } else j(e + 2600);
      } else if (Comp_C.current && i.current) {
        let t = Comp_C.current,
          s = t.offsetTop,
          a = t.offsetHeight,
          i = Math.max(340, Math.round(.44 * e)),
          r = Math.round(.5 * e - (s + a / 2)),
          n = Math.abs(r - i);
        p({
          start: i,
          end: r
        }), j(e + Math.round(1.25 * n));
      }
    };
    e(), window.addEventListener("resize", e);
    let t = setTimeout(e, 150),
      s = setTimeout(e, 600);
    return () => {
      window.removeEventListener("resize", e), clearTimeout(t), clearTimeout(s);
    };
  }, []);
  let w = framerMotion.useTransform(b, e => m.start + e * (m.end - m.start)),
    v = framerMotion.useTransform(b, e => h.start + e * (h.end - h.start)),
    y = framerMotion.useTransform(b, [0, .2], [1, 0]),
    N = framerMotion.useTransform(b, [0, .2], [1, .94]),
    A = framerMotion.useTransform(b, [0, .2], [0, 10]),
    F = framerMotion.useTransform(A, e => `blur(${e}px)`),
    C = framerMotion.useTransform(b, [0, .2], ["0px", "-30px"]),
    D = framerMotion.useTransform(b, [0, .14], [12, 0]),
    k = framerMotion.useTransform(b, [0, .14], [36, 0]),
    _ = framerMotion.useTransform(b, [.1, .24], [12, 0]),
    E = framerMotion.useTransform(b, [.1, .24], [36, 0]),
    S = framerMotion.useTransform(b, [.22, .36], [12, 0]),
    T = framerMotion.useTransform(b, [.22, .36], [36, 0]),
    R = framerMotion.useTransform(b, [.34, .48], [12, 0]),
    I = framerMotion.useTransform(b, [.34, .48], [36, 0]),
    L = framerMotion.useTransform(b, [.46, .6], [12, 0]),
    M = framerMotion.useTransform(b, [.46, .6], [36, 0]),
    P = framerMotion.useTransform(b, [.58, .72], [12, 0]),
    O = framerMotion.useTransform(b, [.58, .72], [36, 0]),
    z = framerMotion.useTransform(b, [.7, .84], [12, 0]),
    B = framerMotion.useTransform(b, [.7, .84], [36, 0]);
  return <section className="jsx-f33ef652ea0d3543 relative w-full bg-[#0D0D0D] text-[#FBFBFB]">{<style dangerouslySetInnerHTML={{ __html: `@import "https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}` }} />}{<div id="cases" className="jsx-f33ef652ea0d3543 w-full" />}{<div ref={e} style={{
      height: g ? `${g}px` : "360vh",
      backgroundColor: "#0D0D0D"
    }} className="jsx-f33ef652ea0d3543 relative w-full">{<div style={{
        position: "sticky",
        top: 0,
        height: "100vh",
        backgroundColor: "#0D0D0D"
      }} className="jsx-f33ef652ea0d3543 sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-start bg-[#0D0D0D]">{<div style={{
          opacity: y,
          scale: N,
          filter: F,
          y: C
        }} className="absolute top-8 sm:top-10 md:top-12 inset-x-0 z-10 flex flex-col items-center text-center select-none pointer-events-none px-6 will-change-[transform,opacity,filter]">{<div className="jsx-f33ef652ea0d3543 inline-flex items-center gap-2 mb-3">{<span className="jsx-f33ef652ea0d3543 text-[#D3AF37] font-mono text-sm leading-none select-none">⌜</span>}{<span className="jsx-f33ef652ea0d3543 text-[12px] md:text-[13px] tracking-[0.22em] uppercase font-semibold text-white/80 font-['Inter_Tight']">Selected Case Studies</span>}</div>}{<h2 className="jsx-f33ef652ea0d3543 text-[40px] sm:text-[52px] md:text-[68px] lg:text-[76px] font-['Antonio'] uppercase tracking-tight leading-[0.95] text-white">Real results, {<br className="jsx-f33ef652ea0d3543" />}{<span className="jsx-f33ef652ea0d3543 bg-gradient-to-r from-[#D3AF37] via-[#F3E5AB] to-[#D3AF37] bg-clip-text text-transparent">stronger futures</span>}</h2>}{<div className="jsx-f33ef652ea0d3543 mt-3 text-[11px] md:text-[12px] tracking-[0.25em] uppercase text-white/40 font-mono">2K26 · Case Dossier</div>}</div>}{<div className="jsx-f33ef652ea0d3543 relative z-20 w-full h-full max-w-full overflow-hidden [perspective:1200px]">{<div ref={i} style={{
            y: w
          }} className="hidden lg:flex absolute inset-x-0 top-0 px-6 md:px-12 lg:px-[90px] flex-col space-y-16 will-change-transform pb-[90px] [perspective:1200px]">{<div className="jsx-f33ef652ea0d3543 flex items-start justify-between gap-8 lg:gap-10 pointer-events-auto [perspective:1200px]">{<Comp_X item={d[0]} variant="wide" style={{
                rotateX: D,
                y: k,
                transformOrigin: "bottom center"
              }} />}{<Comp_X item={d[1]} variant="narrow" className="mt-16" style={{
                rotateX: _,
                y: E,
                transformOrigin: "bottom center"
              }} />}</div>}{<div className="jsx-f33ef652ea0d3543 flex items-center justify-center pointer-events-auto [perspective:1200px]">{<Comp_X item={d[2]} variant="center" style={{
                rotateX: S,
                y: T,
                transformOrigin: "bottom center"
              }} />}</div>}{<div className="jsx-f33ef652ea0d3543 flex items-start justify-between gap-8 lg:gap-10 pointer-events-auto [perspective:1200px]">{<Comp_X item={d[3]} variant="wide" style={{
                rotateX: R,
                y: I,
                transformOrigin: "bottom center"
              }} />}{<Comp_X item={d[4]} variant="narrow" className="mt-16" style={{
                rotateX: L,
                y: M,
                transformOrigin: "bottom center"
              }} />}</div>}{<div ref={Comp_C} className="jsx-f33ef652ea0d3543 flex flex-col pointer-events-auto [perspective:1200px]">{<div className="jsx-f33ef652ea0d3543 flex items-start justify-between gap-8 lg:gap-10 [perspective:1200px]">{<Comp_X item={d[5]} variant="wide" style={{
                  rotateX: P,
                  y: O,
                  transformOrigin: "bottom center"
                }} />}{<Comp_X item={d[6]} variant="narrow" className="mt-16" style={{
                  rotateX: z,
                  y: B,
                  transformOrigin: "bottom center"
                }} />}</div>}{<div className="jsx-f33ef652ea0d3543 w-full flex justify-end items-center mt-5 md:mt-6 pointer-events-auto">{<a href="#contact" className="jsx-f33ef652ea0d3543 group inline-flex items-center gap-3 text-white hover:text-[#D3AF37] transition-colors duration-300">{<span className="jsx-f33ef652ea0d3543 w-9 h-9 rounded-full border border-white/20 group-hover:border-[#D3AF37] group-hover:bg-[#D3AF37]/10 flex items-center justify-center transition-all duration-300">{<ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />}</span>}{<span className="jsx-f33ef652ea0d3543 text-[24px] sm:text-[30px] md:text-[36px] font-['Antonio'] uppercase tracking-tight">All cases</span>}{<span className="jsx-f33ef652ea0d3543 text-[#D3AF37] text-[15px] sm:text-[17px] font-semibold -mt-2">(17)</span>}</a>}</div>}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 lg:hidden w-full h-full flex items-center pt-24 sm:pt-28">{<div ref={f} style={{
              Comp_X: v
            }} className="flex flex-row items-center gap-5 sm:gap-7 px-6 sm:px-10 will-change-transform pointer-events-auto">{d.map((e, s) => <Comp_X item={e} variant="mobile" className={s % 2 == 1 ? "mt-8 sm:mt-12" : ""} />)}{<div className="jsx-f33ef652ea0d3543 shrink-0 flex items-center justify-center px-8 sm:px-12 py-10 rounded-[20px] border border-white/10 bg-[#141414] hover:border-[#D3AF37]/50 transition-all duration-300">{<a href="#contact" className="jsx-f33ef652ea0d3543 group flex flex-col items-center gap-4 text-center text-white hover:text-[#D3AF37] transition-colors duration-300">{<span className="jsx-f33ef652ea0d3543 w-12 h-12 rounded-full border border-white/20 group-hover:border-[#D3AF37] group-hover:bg-[#D3AF37]/10 flex items-center justify-center transition-all duration-300">{<ArrowRight className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-1" />}</span>}{<span className="jsx-f33ef652ea0d3543 text-[28px] sm:text-[32px] font-['Antonio'] uppercase tracking-tight">All cases</span>}{<span className="jsx-f33ef652ea0d3543 text-[#D3AF37] text-[16px] font-semibold">(17)</span>}</a>}</div>}</div>}</div>}</div>}</div>}</div>}</section>;
}