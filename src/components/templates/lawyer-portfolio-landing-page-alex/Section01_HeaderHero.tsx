// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

function j(e) {
    return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }
  function y(e) {
    return window.addEventListener("scroll", e, {
      passive: !0
    }), () => window.removeEventListener("scroll", e);
  }
  function v() {
    return window.scrollY;
  }
  function w() {
    return window.innerWidth;
  }
  function b() {
    return window.innerHeight;
  }
  let N = [{
      name: "45 Degrees°",
      icon: <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 shrink-0" stroke="currentColor">{<path d="M7 17L17 7M17 7H9M17 7V15" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />}</svg>
    }, {
      name: "Acme Corp",
      icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0">{<path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />}</svg>
    }, {
      name: "Codecraft_",
      icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0">{<rect x="2" y="10" width="6" height="6" rx="1.2" />}{<rect x="8" y="4" width="6" height="6" rx="1.2" />}{<rect x="8" y="16" width="6" height="6" rx="1.2" />}{<rect x="14" y="10" width="6" height="6" rx="1.2" />}</svg>
    }, {
      name: "Convergence",
      icon: <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 shrink-0" stroke="currentColor">{<path d="M12 2V22M2 12H22M4.93 4.93L19.07 19.07M4.93 19.07L19.07 4.93" strokeWidth="2" strokeLinecap="round" />}{<circle cx="12" cy="12" r="2.5" fill="currentColor" />}</svg>
    }, {
      name: "Lightspeed",
      icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0">{<circle cx="7" cy="12" r="5" />}{<circle cx="17" cy="12" r="5" />}</svg>
    }, {
      name: "Luminary",
      icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0">{<path d="M18 5C14.7 5 12 7.7 12 11C12 14.3 14.7 17 18 17C14.5 19.8 9.5 19.2 6.8 15.7C4.1 12.2 4.7 7.2 8.2 4.5C11 2.3 15 2.8 18 5Z" />}</svg>
    }],
    _ = [...N, ...N, ...N, ...N];
  function S({
    text: e,
    className: s = "",
    delay: r = .2
  }) {
    let i = e.split(" ");
    return <motion.span initial="hidden" whileInView="visible" viewport={{
      once: !1,
      amount: .2
    }} variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: .03,
          delayChildren: r
        }
      }
    }} className={`inline-block ${s}`}>{i.map((e, s) => <span className="inline-block whitespace-nowrap mr-[0.25em]">{Array.from(e).map((e, s) => <motion.span variants={{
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
        }} className="inline-block">{e}</motion.span>)}</span>)}</motion.span>;
  }
  export default (function () {
    let [e, N] = useState(!1),
      [C, A] = useState(!1),
      [F, k] = useState(!1),
      [E, D] = useState(!1),
      R = r.default.useRef(0),
      P = useSyncExternalStore(y, v, () => 0),
      M = useSyncExternalStore(j, w, () => 1200),
      O = useSyncExternalStore(j, b, () => 800),
      T = Math.min(500, Math.max(280, .55 * (O || 800))),
      z = Math.min(1, Math.max(0, P / T)),
      L = P > .95 * T;
    useEffect(() => {
      let e = () => {
        let e = window.scrollY,
          t = e - R.current;
        e <= Math.min(500, Math.max(280, .65 * (O || 800))) || t > 4 ? D(!1) : t < -4 && D(!0), R.current = e;
      };
      return window.addEventListener("scroll", e, {
        passive: !0
      }), () => window.removeEventListener("scroll", e);
    }, [O]);
    let I = M < 768,
      B = Math.max(280, M - (I ? 48 : M >= 768 && M < 1024 ? 96 : 180)),
      $ = B / 5.188,
      U = Math.max(140, O - $ - (I ? 12 : 20)),
      q = I ? 18 : 22,
      V = U + (((I ? 56 : 64) - q) / 2 - U) * z,
      G = $ + (q - $) * z,
      [W, H] = useState({
        name: "",
        email: "",
        phone: "",
        practiceArea: "Corporate & Business Law",
        date: "",
        time: "10:00 AM",
        notes: ""
      });
    return useEffect(() => {
      let e = e => {
        "Escape" === e.key && (N(!1), A(!1));
      };
      return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
    }, []), <React.Fragment>{<style id="f33ef652ea0d3543">{"@import \"https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap\";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}"}</img>}{<header className="jsx-f33ef652ea0d3543 relative w-full min-h-screen lg:h-screen bg-[#0D0D0D] text-[#FBFBFB] flex flex-col justify-between overflow-hidden select-none">{<div className="jsx-f33ef652ea0d3543 absolute inset-0 z-0">{<img src="https://cdn.jiro.build/Alex/All%20Images/alex%20header%20bg.webp" alt="Alex Carter - Senior Business Lawyer" fill={!0} priority={!0} referrerPolicy="no-referrer" className="object-cover object-center lg:object-[center_top] brightness-[0.88] contrast-[1.05]" />}{<div className="jsx-f33ef652ea0d3543 absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-[#0D0D0D]/60 opacity-90" />}{<div className="jsx-f33ef652ea0d3543 absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/90 via-[#0D0D0D]/50 to-transparent opacity-95 lg:opacity-85" />}{<div className="jsx-f33ef652ea0d3543 absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#D3AF37]/10 rounded-full blur-[140px] pointer-events-none" />}</div>}{<div style={{
          paddingTop: "8px",
          paddingBottom: "12px"
        }} className="jsx-f33ef652ea0d3543 relative z-10 w-full max-w-full h-full min-h-screen flex flex-col justify-between px-6 md:px-12 lg:px-[90px] box-border">{<div style={{
            transform: E && L ? "translateY(-110%)" : "translateY(0)",
            opacity: E && L ? 0 : 1,
            pointerEvents: E && L ? "none" : "auto"
          }} className={`jsx-f33ef652ea0d3543 fixed top-0 left-0 right-0 z-50 px-6 md:px-12 lg:px-[90px] h-14 md:h-16 flex flex-row justify-between items-center transition-all duration-300 ${L ? "bg-[#0D0D0D]/40 backdrop-blur-md border-b border-white/[0.04] shadow-[0_4px_24px_rgba(0,0,0,0.25)]" : "bg-transparent border-0 border-none shadow-none"}`}>{<div onClick={() => window.scrollTo({
              top: 0,
              behavior: "smooth"
            })} title="Alex Carter - Back to Top" aria-label="Back to Top" className="jsx-f33ef652ea0d3543 cursor-pointer flex items-center group shrink-0 transition-transform duration-300 hover:scale-105 active:scale-95 gap-2.5 sm:gap-3">{<div className="jsx-f33ef652ea0d3543 w-8 h-8 md:w-9 md:h-9 relative flex items-center justify-center shrink-0">{<img src="https://cdn.jiro.build/Alex/All%20SVG/nav%20left%20top%20icon.svg" alt="Alex Carter" width={36} height={36} priority={!0} referrerPolicy="no-referrer" className="w-full h-full object-contain" />}</div>}{<div className="jsx-f33ef652ea0d3543 flex lg:hidden items-center h-5 sm:h-6 md:h-7 w-auto max-w-[130px] sm:max-w-[180px] md:max-w-[220px]">{<img src="https://cdn.jiro.build/Alex/All%20SVG/Name%20svg.svg" alt="ALEX CARTER" width={1406} height={271} priority={!0} referrerPolicy="no-referrer" className="h-full w-auto object-contain object-left" />}</div>}</div>}{<button onClick={() => N(!0)} aria-label="Open Navigation Menu" className="jsx-f33ef652ea0d3543 flex flex-row items-center gap-2 md:gap-3 cursor-pointer group py-2 px-3 rounded-md focus:outline-none shrink-0 transition-transform duration-300 hover:scale-105 active:scale-95">{<span className="jsx-f33ef652ea0d3543 font-antonio font-bold text-xl md:text-[22px] leading-none uppercase tracking-[-0.02em] text-[#FFFFFF]/90 group-hover:text-[#D3AF37] transition-colors">MENU</span>}{<div className="jsx-f33ef652ea0d3543 w-6 h-6 flex items-center justify-center relative">{<div className="jsx-f33ef652ea0d3543 w-full h-[14px] border-y-[2.33px] border-[#D3AF37] flex items-center justify-center group-hover:border-white transition-colors">{<div className="jsx-f33ef652ea0d3543 w-full h-[2px] bg-[#D3AF37] group-hover:bg-white transition-colors" />}</div>}</div>}</button>}</div>}{<div style={{
            opacity: Math.max(0, 1 - P / 350),
            transform: P > 0 ? `translateY(-${Math.min(80, .2 * P)}px)` : "none"
          }} className="jsx-f33ef652ea0d3543 w-full mt-16 sm:mt-20 md:mt-24 lg:mt-24 mb-auto pt-2 pb-6 md:pb-8 lg:py-0 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 lg:gap-12">{<motion.div initial={{
              opacity: 0,
              x: -30
            }} animate={{
              opacity: 1,
              x: 0
            }} transition={{
              duration: 1,
              delay: .2,
              ease: [.16, 1, .3, 1]
            }} className="flex flex-col items-start gap-8 md:gap-10 max-w-full lg:max-w-[660px]">{<h1 className="jsx-f33ef652ea0d3543 font-inter-tight font-medium text-4xl sm:text-5xl lg:text-[60px] leading-[1.15] lg:leading-[1.2] tracking-[-0.02em] text-[#FFFFFF]">{<S text="Trusted Legal Counsel For Growing Business" delay={.2} />}</h1>}{<div className="jsx-f33ef652ea0d3543 flex flex-row items-start gap-4">{<div className="jsx-f33ef652ea0d3543 w-6 h-6 shrink-0 mt-1 relative flex items-center justify-center">{<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="jsx-f33ef652ea0d3543 w-full h-full text-[#D3AF37]">{<rect x="3" y="2" width="18" height="3" rx="0.5" fill="#D3AF37" className="jsx-f33ef652ea0d3543" />}{<rect x="4" y="6" width="16" height="2" rx="0.5" fill="#D3AF37" className="jsx-f33ef652ea0d3543" />}{<path d="M6 9V18M10 9V18M14 9V18M18 9V18" stroke="#D3AF37" strokeWidth="2" strokeLinecap="round" className="jsx-f33ef652ea0d3543" />}{<rect x="4" y="19" width="16" height="3" rx="0.5" fill="#D3AF37" className="jsx-f33ef652ea0d3543" />}</svg>}</div>}{<p className="jsx-f33ef652ea0d3543 font-inter-tight font-medium text-xl sm:text-2xl lg:text-[28px] leading-[1.2] tracking-[-0.03em] text-[#FFFFFF]/90 max-w-[340px] sm:max-w-[420px]">Focused Representation With Purpose</p>}</div>}</motion.div>}{<motion.div initial={{
              opacity: 0,
              x: 140
            }} animate={{
              opacity: P > 260 ? 0 : 1,
              x: 140 * (P > 260)
            }} transition={{
              duration: 1,
              delay: P > 260 ? 0 : .25,
              ease: [.16, 1, .3, 1]
            }} className="hidden sm:flex w-[224px] min-h-[230px] p-5 bg-[#0D0D0D]/75 backdrop-blur-md border border-[#D3AF37]/80 rounded-[8px] flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.5)] group hover:border-[#D3AF37] transition-all duration-300">{<div className="jsx-f33ef652ea0d3543 flex flex-col items-center text-center gap-2">{<div className="jsx-f33ef652ea0d3543 w-12 h-12 rounded-full bg-[#D3AF37]/10 flex items-center justify-center border border-[#D3AF37]/30 text-[#D3AF37] group-hover:scale-110 transition-transform duration-300">{<svg viewBox="0 0 48 48" fill="none" className="jsx-f33ef652ea0d3543 w-8 h-8">{<path d="M24 10V34M16 16H32M16 16L11 26H21L16 16ZM32 16L27 26H37L32 16Z" stroke="#D3AF37" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="jsx-f33ef652ea0d3543" />}{<path d="M12 38C8 34 8 26 12 20M36 38C40 34 40 26 36 20" stroke="#D3AF37" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 2" className="jsx-f33ef652ea0d3543" />}</svg>}</div>}{<div className="jsx-f33ef652ea0d3543 flex flex-col">{<span className="jsx-f33ef652ea0d3543 text-[12px] uppercase tracking-[0.2em] font-semibold text-[#FBFBFB]/60 font-inter-tight">MEMBER OF THE</span>}{<span className="jsx-f33ef652ea0d3543 font-antonio font-bold text-[18px] tracking-wider text-[#D3AF37] uppercase">BAR ASSOCIATION</span>}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 w-full h-[1px] bg-[#D3AF37]/20 my-2" />}{<ul style={{
                height: "75.9844px"
              }} className="jsx-f33ef652ea0d3543 space-y-1.5 text-[#FFFFFF]/80 font-inter-tight font-medium flex flex-col justify-between">{<li className="jsx-f33ef652ea0d3543 flex items-center gap-2">{<span className="jsx-f33ef652ea0d3543 w-1.5 h-1.5 rounded-full bg-[#D3AF37] shrink-0" />}{<span className="jsx-f33ef652ea0d3543 text-[16px]">Legal Expertise</span>}</li>}{<li className="jsx-f33ef652ea0d3543 flex items-center gap-2">{<span className="jsx-f33ef652ea0d3543 w-1.5 h-1.5 rounded-full bg-[#D3AF37] shrink-0" />}{<span className="jsx-f33ef652ea0d3543 text-[16px]">Client-Focused</span>}</li>}{<li className="jsx-f33ef652ea0d3543 flex items-center gap-2">{<span className="jsx-f33ef652ea0d3543 w-1.5 h-1.5 rounded-full bg-[#D3AF37] shrink-0" />}{<span className="jsx-f33ef652ea0d3543 text-[16px]">Ethical Representation</span>}</li>}</ul>}</motion.div>}</div>}{<div className="jsx-f33ef652ea0d3543 block lg:hidden w-full relative z-20 pb-4 sm:pb-6 md:pb-8 pt-4 select-none">{<div className="jsx-f33ef652ea0d3543 relative w-full flex items-center justify-center">{<div style={{
                width: "100%",
                maxWidth: `${B}px`,
                height: `${$}px`
              }} className="jsx-f33ef652ea0d3543 w-full flex items-center justify-center">{<img src="https://cdn.jiro.build/Alex/All%20SVG/Name%20svg.svg" alt="ALEX CARTER" width={1406} height={271} priority={!0} referrerPolicy="no-referrer" className="w-full h-full object-contain object-center" />}</div>}{<motion.div initial={{
                opacity: 0,
                y: -140,
                rotate: -18,
                scale: .9
              }} animate={{
                opacity: P > 180 ? 0 : 1,
                y: P > 180 ? -140 : 0,
                rotate: -18,
                scale: P > 180 ? .9 : 1
              }} transition={{
                duration: 1,
                delay: P > 180 ? 0 : .3,
                ease: [.16, 1, .3, 1]
              }} whileHover={{
                rotate: -12,
                scale: 1.05
              }} whileTap={{
                scale: .95
              }} onClick={() => A(!0)} className="absolute top-1/2 -translate-y-1/2 z-20 flex flex-row items-center p-1.5 sm:p-2 pr-3.5 sm:pr-5 gap-2 sm:gap-3 bg-[#030404] border border-white/10 shadow-[0px_10px_40px_rgba(0,0,0,0.85)] rounded-xl sm:rounded-2xl cursor-pointer pointer-events-auto" style={{
                transformOrigin: "center center"
              }}>{<div className="jsx-f33ef652ea0d3543 w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-white rounded-lg sm:rounded-xl flex items-center justify-center shrink-0">{<l.ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-[#030404]" />}</div>}{<span className="jsx-f33ef652ea0d3543 font-antonio font-bold text-lg sm:text-2xl md:text-3xl leading-tight tracking-[-0.03em] text-[#D3AF37] whitespace-nowrap">Book a Consultation</span>}</motion.div>}</div>}</div>}{<div style={{
            top: `${V}px`,
            height: `${G}px`,
            transform: E && L ? "translateY(-140px)" : "none",
            opacity: E && L ? 0 : 1,
            transition: L ? "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease" : "none"
          }} className="jsx-f33ef652ea0d3543 hidden lg:flex fixed left-0 right-0 z-50 items-center justify-center pointer-events-none">{<div onClick={() => {
              z > .8 && window.scrollTo({
                top: 0,
                behavior: "smooth"
              });
            }} style={{
              width: `${B + (5.188 * q - B) * z}px`,
              height: `${G}px`,
              maxWidth: "100%"
            }} className={`jsx-f33ef652ea0d3543 flex items-center justify-center transition-transform ${z > .8 ? "pointer-events-auto cursor-pointer hover:scale-105" : "pointer-events-none"}`}>{<img src="https://cdn.jiro.build/Alex/All%20SVG/Name%20svg.svg" alt="ALEX CARTER" width={1406} height={271} priority={!0} referrerPolicy="no-referrer" className="w-full h-full object-contain object-center" onError={e => {
                e.currentTarget.style.display = "none";
                let t = document.getElementById("alex-fallback");
                t && (t.style.display = "block");
              }} />}{<div id="alex-fallback" className="jsx-f33ef652ea0d3543 hidden w-full text-center">{<span style={{
                  fontSize: `${Math.max(18, .7 * G)}px`
                }} className="jsx-f33ef652ea0d3543 font-antonio font-bold tracking-tighter text-[#D3AF37] uppercase leading-none block select-none whitespace-nowrap">ALEX-CARTER</span>}</div>}</div>}{<motion.div initial={{
              opacity: 0,
              y: -160,
              rotate: -20,
              scale: .9
            }} animate={{
              opacity: z > .12 ? 0 : 1,
              y: z > .12 ? -160 : 0,
              rotate: -20,
              scale: z > .12 ? .9 : 1
            }} transition={{
              duration: 1,
              delay: z > .12 ? 0 : .3,
              ease: [.16, 1, .3, 1]
            }} whileHover={z < .12 ? {
              rotate: -15,
              scale: 1.05,
              y: -4
            } : {}} whileTap={z < .12 ? {
              scale: .96
            } : {}} drag={z < .12} dragConstraints={{
              left: -100,
              right: 100,
              top: -50,
              bottom: 50
            }} onClick={() => z < .12 && A(!0)} className={`absolute top-1/2 -translate-y-1/2 z-20 flex flex-row items-center p-2 pr-5 gap-3 bg-[#030404] border border-white/10 shadow-[0px_10px_50px_rgba(0,0,0,0.8)] rounded-2xl group ${z < .12 ? "pointer-events-auto cursor-pointer" : "pointer-events-none"}`} style={{
              transformOrigin: "center center",
              display: z > .25 ? "none" : "flex"
            }}>{<div className="jsx-f33ef652ea0d3543 w-12 h-12 sm:w-[62px] sm:h-[62px] bg-white rounded-xl flex items-center justify-center shrink-0 group-hover:bg-[#D3AF37] transition-colors duration-300">{<l.ArrowUpRight className="w-6 h-6 sm:w-8 sm:h-8 text-[#030404] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />}</div>}{<span className="jsx-f33ef652ea0d3543 font-antonio font-bold text-xl sm:text-3xl md:text-[36px] leading-tight tracking-[-0.04em] text-[#D3AF37] group-hover:text-white transition-colors duration-300 whitespace-nowrap">Book a Consultation</span>}</motion.div>}</div>}</div>}{<AnimatePresence>{e && <motion.div initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} exit={{
            opacity: 0
          }} transition={{
            duration: .4
          }} className="fixed inset-0 z-50 bg-[#0D0D0D]/95 backdrop-blur-xl flex flex-col justify-between p-6 sm:p-12 lg:p-16 overflow-y-auto">{<div className="jsx-f33ef652ea0d3543 w-full max-w-[1420px] mx-auto flex justify-between items-center">{<div className="jsx-f33ef652ea0d3543 flex items-center gap-3">{<m.ShieldCheck className="w-8 h-8 text-[#D3AF37]" />}{<span className="jsx-f33ef652ea0d3543 font-antonio font-bold text-2xl tracking-wider text-[#D3AF37]">ALEX CARTER & ASSOCIATES</span>}</div>}{<motion.button whileHover={{
                rotate: 90,
                scale: 1.1
              }} whileTap={{
                scale: .9
              }} onClick={() => N(!1)} className="w-12 h-12 rounded-full border border-[#D3AF37]/30 flex items-center justify-center text-white hover:border-[#D3AF37] hover:text-[#D3AF37] transition-colors" aria-label="Close Menu">{<o.X className="w-6 h-6" />}</motion.button>}</div>}{<div className="jsx-f33ef652ea0d3543 w-full max-w-[1420px] mx-auto my-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">{<div className="jsx-f33ef652ea0d3543 lg:col-span-7 flex flex-col gap-4 sm:gap-6">{[{
                  name: "HOME",
                  href: "#"
                }, {
                  name: "ABOUT ALEX CARTER",
                  href: "#about"
                }, {
                  name: "PRACTICE AREAS",
                  href: "#services"
                }, {
                  name: "NOTABLE CASE RESULTS",
                  href: "#cases"
                }, {
                  name: "TESTIMONIALS",
                  href: "#testimonials"
                }, {
                  name: "PRICING & PLANS",
                  href: "#pricing"
                }, {
                  name: "LATEST INSIGHTS",
                  href: "#blogs"
                }, {
                  name: "CONTACT & LOCATION",
                  href: "#contact"
                }].map((e, s) => <motion.a href={e.href} initial={{
                  opacity: 0,
                  x: -30
                }} animate={{
                  opacity: 1,
                  x: 0
                }} transition={{
                  delay: .1 * s + .1
                }} onClick={() => N(!1)} className="font-antonio font-bold text-3xl sm:text-5xl lg:text-6xl text-[#FBFBFB] hover:text-[#D3AF37] transition-colors flex items-center justify-between group py-1 border-b border-white/5">{<span className="jsx-f33ef652ea0d3543">{e.name}</span>}{<g.ChevronRight className="w-8 h-8 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 text-[#D3AF37] transition-all" />}</motion.a>)}</div>}{<div className="jsx-f33ef652ea0d3543 lg:col-span-5 bg-[#141414] border border-[#D3AF37]/20 rounded-2xl p-8 flex flex-col gap-6">{<div className="jsx-f33ef652ea0d3543">{<span className="jsx-f33ef652ea0d3543 text-xs font-semibold tracking-widest text-[#D3AF37] uppercase font-inter-tight block mb-2">OFFICE HEADQUARTERS</span>}{<h3 className="jsx-f33ef652ea0d3543 font-antonio text-2xl font-bold text-white mb-4">CARTER LEGAL CHAMBERS</h3>}{<div className="jsx-f33ef652ea0d3543 space-y-4 text-sm text-gray-300 font-inter-tight">{<p className="jsx-f33ef652ea0d3543 flex items-start gap-3">{<f.MapPin className="w-5 h-5 text-[#D3AF37] shrink-0 mt-0.5" />}{<span className="jsx-f33ef652ea0d3543">750 Lexington Avenue, 24th Floor{<br className="jsx-f33ef652ea0d3543" />}New York, NY 10022</span>}</p>}{<p className="jsx-f33ef652ea0d3543 flex items-center gap-3">{<c.Phone className="w-5 h-5 text-[#D3AF37] shrink-0" />}{<span className="jsx-f33ef652ea0d3543">+1 (212) 555-0198</span>}</p>}{<p className="jsx-f33ef652ea0d3543 flex items-center gap-3">{<d.Mail className="w-5 h-5 text-[#D3AF37] shrink-0" />}{<span className="jsx-f33ef652ea0d3543">contact@alexcarterlaw.com</span>}</p>}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 pt-4 border-t border-white/10">{<button onClick={() => {
                    N(!1), A(!0);
                  }} className="jsx-f33ef652ea0d3543 w-full py-4 bg-[#D3AF37] hover:bg-[#b8972e] text-black font-antonio font-bold text-xl uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2">{<span className="jsx-f33ef652ea0d3543">SCHEDULE CONSULTATION</span>}{<l.ArrowUpRight className="w-5 h-5" />}</button>}</div>}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 w-full max-w-[1420px] mx-auto text-xs text-gray-500 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-white/10 pt-6 font-inter-tight">{<p className="jsx-f33ef652ea0d3543">© {new Date().getFullYear()} Alex Carter Law Chambers. All rights reserved.</p>}{<p className="jsx-f33ef652ea0d3543 text-gray-400">Attorney Advertising. Prior results do not guarantee a similar outcome.</p>}</div>}</motion.div>}</AnimatePresence>}{<AnimatePresence>{C && <motion.div initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} exit={{
            opacity: 0
          }} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">{<motion.div initial={{
              scale: .9,
              y: 20
            }} animate={{
              scale: 1,
              y: 0
            }} exit={{
              scale: .9,
              y: 20
            }} className="relative w-full max-w-xl bg-[#0D0D0D] border border-[#D3AF37]/50 rounded-2xl p-6 sm:p-8 text-[#FBFBFB] shadow-[0_25px_60px_rgba(0,0,0,0.9)] my-8">{<button onClick={() => A(!1)} aria-label="Close Booking Modal" className="jsx-f33ef652ea0d3543 absolute top-5 right-5 text-gray-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors">{<o.X className="w-6 h-6" />}</button>}{<div className="jsx-f33ef652ea0d3543 mb-6">{<div className="jsx-f33ef652ea0d3543 flex items-center gap-2 text-[#D3AF37] font-antonio font-bold text-sm tracking-wider uppercase mb-1">{<p.Award className="w-4 h-4" />}{<span className="jsx-f33ef652ea0d3543">CONFIDENTIAL LEGAL SESSION</span>}</div>}{<h2 className="jsx-f33ef652ea0d3543 font-antonio font-bold text-3xl sm:text-4xl text-white">BOOK A CONSULTATION</h2>}{<p className="jsx-f33ef652ea0d3543 text-sm text-gray-400 font-inter-tight mt-1">Schedule a direct strategy conference with Alex Carter.</p>}</div>}{F ? <motion.div initial={{
                opacity: 0,
                scale: .95
              }} animate={{
                opacity: 1,
                scale: 1
              }} className="py-12 flex flex-col items-center text-center gap-4">{<div className="jsx-f33ef652ea0d3543 w-16 h-16 rounded-full bg-[#D3AF37]/20 border-2 border-[#D3AF37] text-[#D3AF37] flex items-center justify-center">{<x.CheckCircle2 className="w-10 h-10" />}</div>}{<h3 className="jsx-f33ef652ea0d3543 font-antonio font-bold text-3xl text-white">REQUEST RECEIVED</h3>}{<p className="jsx-f33ef652ea0d3543 text-sm text-gray-300 font-inter-tight max-w-md">Thank you, {<strong className="jsx-f33ef652ea0d3543 text-[#D3AF37]">{W.name || "Valued Client"}</strong>}. Our senior legal team will contact you within 2 business hours to finalize your consultation time.</p>}</motion.div> : <form onSubmit={e => {
                e.preventDefault(), k(!0), setTimeout(() => {
                  k(!1), A(!1), H({
                    name: "",
                    email: "",
                    phone: "",
                    practiceArea: "Corporate & Business Law",
                    date: "",
                    time: "10:00 AM",
                    notes: ""
                  });
                }, 2800);
              }} className="jsx-f33ef652ea0d3543 space-y-4 font-inter-tight">{<div className="jsx-f33ef652ea0d3543">{<label className="jsx-f33ef652ea0d3543 block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-1">Full Name *</label>}{<input type="text" required={!0} placeholder="e.g. Jonathan Vance" value={W.name} onChange={e => H({
                    ...W,
                    name: e.target.value
                  })} className="jsx-f33ef652ea0d3543 w-full px-4 py-3 bg-[#171717] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#D3AF37] transition-colors" />}</div>}{<div className="jsx-f33ef652ea0d3543 grid grid-cols-1 sm:grid-cols-2 gap-4">{<div className="jsx-f33ef652ea0d3543">{<label className="jsx-f33ef652ea0d3543 block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-1">Work Email *</label>}{<input type="email" required={!0} placeholder="vance@corporation.com" value={W.email} onChange={e => H({
                      ...W,
                      email: e.target.value
                    })} className="jsx-f33ef652ea0d3543 w-full px-4 py-3 bg-[#171717] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#D3AF37] transition-colors" />}</div>}{<div className="jsx-f33ef652ea0d3543">{<label className="jsx-f33ef652ea0d3543 block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-1">Phone Number *</label>}{<input type="tel" required={!0} placeholder="+1 (555) 000-0000" value={W.phone} onChange={e => H({
                      ...W,
                      phone: e.target.value
                    })} className="jsx-f33ef652ea0d3543 w-full px-4 py-3 bg-[#171717] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#D3AF37] transition-colors" />}</div>}</div>}{<div className="jsx-f33ef652ea0d3543">{<label className="jsx-f33ef652ea0d3543 block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-1">Primary Practice Area</label>}{<select value={W.practiceArea} onChange={e => H({
                    ...W,
                    practiceArea: e.target.value
                  })} className="jsx-f33ef652ea0d3543 w-full px-4 py-3 bg-[#171717] border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#D3AF37] transition-colors">{<option value="Corporate & Business Law" className="jsx-f33ef652ea0d3543">Corporate & Business Law</option>}{<option value="Mergers & Acquisitions" className="jsx-f33ef652ea0d3543">Mergers & Acquisitions (M&A)</option>}{<option value="Commercial Litigation" className="jsx-f33ef652ea0d3543">Commercial Litigation</option>}{<option value="Intellectual Property" className="jsx-f33ef652ea0d3543">Intellectual Property Strategy</option>}{<option value="Regulatory Compliance" className="jsx-f33ef652ea0d3543">Regulatory & Compliance</option>}</select>}</div>}{<div className="jsx-f33ef652ea0d3543 grid grid-cols-1 sm:grid-cols-2 gap-4">{<div className="jsx-f33ef652ea0d3543">{<label className="jsx-f33ef652ea0d3543 block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-1 flex items-center gap-1.5">{<u.Calendar className="w-3.5 h-3.5 text-[#D3AF37]" />}{<span className="jsx-f33ef652ea0d3543">Preferred Date</span>}</label>}{<input type="date" required={!0} value={W.date} onChange={e => H({
                      ...W,
                      date: e.target.value
                    })} className="jsx-f33ef652ea0d3543 w-full px-4 py-3 bg-[#171717] border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#D3AF37] transition-colors" />}</div>}{<div className="jsx-f33ef652ea0d3543">{<label className="jsx-f33ef652ea0d3543 block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-1 flex items-center gap-1.5">{<h.Clock className="w-3.5 h-3.5 text-[#D3AF37]" />}{<span className="jsx-f33ef652ea0d3543">Preferred Time</span>}</label>}{<select value={W.time} onChange={e => H({
                      ...W,
                      time: e.target.value
                    })} className="jsx-f33ef652ea0d3543 w-full px-4 py-3 bg-[#171717] border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#D3AF37] transition-colors">{<option value="09:00 AM" className="jsx-f33ef652ea0d3543">09:00 AM EST</option>}{<option value="10:30 AM" className="jsx-f33ef652ea0d3543">10:30 AM EST</option>}{<option value="01:30 PM" className="jsx-f33ef652ea0d3543">01:30 PM EST</option>}{<option value="03:30 PM" className="jsx-f33ef652ea0d3543">03:30 PM EST</option>}{<option value="05:00 PM" className="jsx-f33ef652ea0d3543">05:00 PM EST</option>}</select>}</div>}</div>}{<div className="jsx-f33ef652ea0d3543">{<label className="jsx-f33ef652ea0d3543 block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-1">Brief Description of Legal Matter</label>}{<textarea rows={3} placeholder="Provide key details regarding your business or legal inquiry..." value={W.notes} onChange={e => H({
                    ...W,
                    notes: e.target.value
                  })} className="jsx-f33ef652ea0d3543 w-full px-4 py-3 bg-[#171717] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#D3AF37] transition-colors resize-none" />}</div>}{<button type="submit" className="jsx-f33ef652ea0d3543 w-full mt-2 py-4 bg-[#D3AF37] hover:bg-[#c2a030] text-[#0D0D0D] font-antonio font-bold text-xl uppercase tracking-wider rounded-xl transition-all duration-300 shadow-[0_5px_20px_rgba(211,175,55,0.3)] hover:shadow-[0_8px_30px_rgba(211,175,55,0.5)] cursor-pointer">CONFIRM CONSULTATION REQUEST</button>}</form>}</motion.div>}</motion.div>}</AnimatePresence>}</header>}{<section className="jsx-f33ef652ea0d3543 relative w-full bg-[#0D0D0D] text-[#FBFBFB] pt-[64px] pb-[80px] overflow-hidden">{<div className="jsx-f33ef652ea0d3543 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#D3AF37]/[0.03] rounded-full blur-[140px] pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 relative w-full overflow-hidden mb-16 sm:mb-24">{<div className="jsx-f33ef652ea0d3543 absolute left-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-r from-[#0D0D0D] to-transparent z-10 pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 absolute right-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-l from-[#0D0D0D] to-transparent z-10 pointer-events-none" />}{<motion.div animate={{
            x: ["0%", "-50%"]
          }} transition={{
            x: {
              repeat: 1 / 0,
              repeatType: "loop",
              duration: 28,
              ease: "linear"
            }
          }} className="flex flex-row items-center gap-12 sm:gap-16 md:gap-24 w-max whitespace-nowrap will-change-transform">{_.map((e, s) => <div className="jsx-f33ef652ea0d3543 flex items-center gap-2.5 sm:gap-3 text-white/50 hover:text-[#D3AF37] transition-colors duration-300 group cursor-default select-none">{<span className="jsx-f33ef652ea0d3543 opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 text-white/60 group-hover:text-[#D3AF37]">{e.icon}</span>}{<span className="jsx-f33ef652ea0d3543 font-inter-tight font-medium text-base sm:text-lg md:text-xl tracking-tight text-white/60 group-hover:text-white transition-colors duration-300">{e.name}</span>}</div>)}</motion.div>}</div>}{<div className="jsx-f33ef652ea0d3543 relative z-10 max-w-[1240px] mx-auto px-6 sm:px-8 md:px-12 flex flex-col items-center text-center">{<motion.h2 initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: !0,
            margin: "-100px"
          }} transition={{
            duration: .9,
            ease: [.16, 1, .3, 1]
          }} className="font-antonio font-bold text-4xl sm:text-5xl md:text-6xl lg:text-[76px] tracking-[-0.01em] uppercase text-[#FFFFFF] leading-[1.1] mb-6 sm:mb-8">TRUSTED. EXPERIENCED. STRATEGIC.</motion.h2>}{<motion.p initial={{
            opacity: 0,
            y: 25
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: !0,
            margin: "-100px"
          }} transition={{
            duration: .9,
            delay: .15,
            ease: [.16, 1, .3, 1]
          }} className="font-inter-tight font-normal text-base sm:text-lg md:text-xl text-[#FBFBFB]/70 max-w-[860px] leading-[1.65] sm:leading-[1.7] tracking-[-0.01em]">With over 12 years of experience in corporate and commercial law, I help business leaders make confident decisions. Known for a no-nonsense, solution-first approach, I supports clients in tech, finance, healthcare, and professional services.</motion.p>}</div>}</section>}</React.Fragment>;
  });