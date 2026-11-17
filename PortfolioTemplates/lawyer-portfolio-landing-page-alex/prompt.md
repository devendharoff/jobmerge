## Add Template: Lawyer Portfolio Landing Page Alex

### File 1 of 10: /components/templates/lawyer-portfolio-landing-page-alex/Section01_HeaderHero.tsx

```tsx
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
    }, []), <React.Fragment>{<style id="f33ef652ea0d3543">{"@import \"https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap\";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}"}</style>}{<header className="jsx-f33ef652ea0d3543 relative w-full min-h-screen lg:h-screen bg-[#0D0D0D] text-[#FBFBFB] flex flex-col justify-between overflow-hidden select-none">{<div className="jsx-f33ef652ea0d3543 absolute inset-0 z-0">{<style src="https://cdn.jiro.build/Alex/All%20Images/alex%20header%20bg.webp" alt="Alex Carter - Senior Business Lawyer" fill={!0} priority={!0} referrerPolicy="no-referrer" className="object-cover object-center lg:object-[center_top] brightness-[0.88] contrast-[1.05]" />}{<div className="jsx-f33ef652ea0d3543 absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-[#0D0D0D]/60 opacity-90" />}{<div className="jsx-f33ef652ea0d3543 absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/90 via-[#0D0D0D]/50 to-transparent opacity-95 lg:opacity-85" />}{<div className="jsx-f33ef652ea0d3543 absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#D3AF37]/10 rounded-full blur-[140px] pointer-events-none" />}</div>}{<div style={{
          paddingTop: "8px",
          paddingBottom: "12px"
        }} className="jsx-f33ef652ea0d3543 relative z-10 w-full max-w-full h-full min-h-screen flex flex-col justify-between px-6 md:px-12 lg:px-[90px] box-border">{<div style={{
            transform: E && L ? "translateY(-110%)" : "translateY(0)",
            opacity: E && L ? 0 : 1,
            pointerEvents: E && L ? "none" : "auto"
          }} className={`jsx-f33ef652ea0d3543 fixed top-0 left-0 right-0 z-50 px-6 md:px-12 lg:px-[90px] h-14 md:h-16 flex flex-row justify-between items-center transition-all duration-300 ${L ? "bg-[#0D0D0D]/40 backdrop-blur-md border-b border-white/[0.04] shadow-[0_4px_24px_rgba(0,0,0,0.25)]" : "bg-transparent border-0 border-none shadow-none"}`}>{<div onClick={() => window.scrollTo({
              top: 0,
              behavior: "smooth"
            })} title="Alex Carter - Back to Top" aria-label="Back to Top" className="jsx-f33ef652ea0d3543 cursor-pointer flex items-center group shrink-0 transition-transform duration-300 hover:scale-105 active:scale-95 gap-2.5 sm:gap-3">{<div className="jsx-f33ef652ea0d3543 w-8 h-8 md:w-9 md:h-9 relative flex items-center justify-center shrink-0">{<style src="https://cdn.jiro.build/Alex/All%20SVG/nav%20left%20top%20icon.svg" alt="Alex Carter" width={36} height={36} priority={!0} referrerPolicy="no-referrer" className="w-full h-full object-contain" />}</div>}{<div className="jsx-f33ef652ea0d3543 flex lg:hidden items-center h-5 sm:h-6 md:h-7 w-auto max-w-[130px] sm:max-w-[180px] md:max-w-[220px]">{<style src="https://cdn.jiro.build/Alex/All%20SVG/Name%20svg.svg" alt="ALEX CARTER" width={1406} height={271} priority={!0} referrerPolicy="no-referrer" className="h-full w-auto object-contain object-left" />}</div>}</div>}{<button onClick={() => N(!0)} aria-label="Open Navigation Menu" className="jsx-f33ef652ea0d3543 flex flex-row items-center gap-2 md:gap-3 cursor-pointer group py-2 px-3 rounded-md focus:outline-none shrink-0 transition-transform duration-300 hover:scale-105 active:scale-95">{<span className="jsx-f33ef652ea0d3543 font-antonio font-bold text-xl md:text-[22px] leading-none uppercase tracking-[-0.02em] text-[#FFFFFF]/90 group-hover:text-[#D3AF37] transition-colors">MENU</span>}{<div className="jsx-f33ef652ea0d3543 w-6 h-6 flex items-center justify-center relative">{<div className="jsx-f33ef652ea0d3543 w-full h-[14px] border-y-[2.33px] border-[#D3AF37] flex items-center justify-center group-hover:border-white transition-colors">{<div className="jsx-f33ef652ea0d3543 w-full h-[2px] bg-[#D3AF37] group-hover:bg-white transition-colors" />}</div>}</div>}</button>}</div>}{<div style={{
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
              }} className="jsx-f33ef652ea0d3543 w-full flex items-center justify-center">{<style src="https://cdn.jiro.build/Alex/All%20SVG/Name%20svg.svg" alt="ALEX CARTER" width={1406} height={271} priority={!0} referrerPolicy="no-referrer" className="w-full h-full object-contain object-center" />}</div>}{<motion.div initial={{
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
            }} className={`jsx-f33ef652ea0d3543 flex items-center justify-center transition-transform ${z > .8 ? "pointer-events-auto cursor-pointer hover:scale-105" : "pointer-events-none"}`}>{<style src="https://cdn.jiro.build/Alex/All%20SVG/Name%20svg.svg" alt="ALEX CARTER" width={1406} height={271} priority={!0} referrerPolicy="no-referrer" className="w-full h-full object-contain object-center" onError={e => {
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
```

### File 2 of 10: /components/templates/lawyer-portfolio-landing-page-alex/Section02_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_D({
  text: e,
  className: s = "",
  delay: a = 0
}) {
  let i = e.split(" ");
  return <span initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .2
  }} variants={{
    hidden: {},
    visible: {
      transition: {
        staggerChildren: .025,
        delayChildren: a
      }
    }
  }} className={`inline-block ${s}`}>{i.map((e, s) => <span className="inline-block whitespace-nowrap mr-[0.24em]">{Array.from(e).map((e, s) => <span variants={{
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
export default function Section02_About() {
  let e = (0, a.useRef)(null),
    {
      scrollYProgress: c
    } = (0, n.useScroll)({
      target: e,
      offset: ["start 92%", "center 45%"]
    }),
    x = (0, o.useTransform)(c, [0, 1], [100, 0]),
    f = (0, o.useTransform)(x, e => `inset(0% 0% ${e}% 0%)`),
    m = (0, o.useTransform)(c, [0, .15, 1], [.1, .6, 1]);
  return <section className="jsx-f33ef652ea0d3543 relative w-full bg-[#0D0D0D] text-[#FBFBFB] py-[90px] overflow-hidden">{<default id="f33ef652ea0d3543">@import "https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}</default>}{<div className="jsx-f33ef652ea0d3543 absolute top-1/3 left-10 w-[500px] h-[500px] bg-[#D3AF37]/[0.035] rounded-full blur-[150px] pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 relative z-10 w-full max-w-full px-6 md:px-12 lg:px-[90px]">{<div className="jsx-f33ef652ea0d3543 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16 sm:mb-20 md:mb-28">{<div className="jsx-f33ef652ea0d3543 lg:col-span-3 pt-2">{<div initial={{
            opacity: 0,
            x: -20
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !1
          }} transition={{
            duration: .7
          }} className="inline-flex items-center gap-2 font-inter-tight text-xs sm:text-sm font-semibold tracking-wider uppercase select-none">{<span className="jsx-f33ef652ea0d3543 text-[#D3AF37]">(01)</span>}{<span className="jsx-f33ef652ea0d3543 text-white/80">ABOUT ME</span>}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 lg:col-span-9">{<h2 initial="hidden" whileInView="visible" viewport={{
            once: !1,
            amount: .2
          }} variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: .015
              }
            }
          }} className="font-antonio font-bold text-3xl sm:text-5xl md:text-6xl lg:text-[68px] leading-[1.12] sm:leading-[1.1] tracking-[-0.015em] uppercase">{[{
              text: "I",
              highlight: !1
            }, {
              text: "STAND",
              highlight: !1
            }, {
              text: "FOR",
              highlight: !1
            }, {
              text: "PEOPLE",
              highlight: !1
            }, {
              text: "WHO",
              highlight: !1
            }, {
              text: "REFUSE",
              highlight: !0
            }, {
              text: "TO",
              highlight: !1
            }, {
              text: "BACK",
              highlight: !1
            }, {
              text: "DOWN.",
              highlight: !1
            }, {
              text: "FEWER",
              highlight: !1
            }, {
              text: "OBSTACLES,",
              highlight: !1
            }, {
              text: "MORE",
              highlight: !1
            }, {
              text: "CLARITY,",
              highlight: !1
            }, {
              text: "AND",
              highlight: !1
            }, {
              text: "A",
              highlight: !1
            }, {
              text: "LAWYER",
              highlight: !1
            }, {
              text: "WHO",
              highlight: !1
            }, {
              text: "TREATS",
              highlight: !1
            }, {
              text: "YOUR",
              highlight: !1
            }, {
              text: "CASE",
              highlight: !1
            }, {
              text: "LIKE",
              highlight: !1
            }, {
              text: "IT",
              highlight: !1
            }, {
              text: "TRULY",
              highlight: !1
            }, {
              text: "MATTERS.",
              highlight: !1
            }].map((e, s) => <span className={`jsx-f33ef652ea0d3543 inline-block whitespace-nowrap mr-[0.24em] select-none ${e.highlight ? "text-[#D3AF37]" : "text-white"}`}>{Array.from(e.text).map((e, s) => <span variants={{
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
              }} className="inline-block">{e}</span>)}</span>)}</h2>}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">{<div ref={e} className="jsx-f33ef652ea0d3543 lg:col-span-5 flex flex-col max-w-[430px]">{<div className="jsx-f33ef652ea0d3543 w-full relative aspect-[4/4.2] max-h-[430px] rounded-[14px] overflow-hidden bg-transparent shadow-none border-0">{<div style={{
              clipPath: f,
              opacity: m
            }} className="w-full h-full relative will-change-[clip-path,opacity] rounded-[14px] overflow-hidden">{<default src="https://cdn.jiro.build/Alex/All%20Images/alex%20person%20img%2001.webp" alt="Alex Carter - Legal Counsel" fill={!0} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw" referrerPolicy="no-referrer" className="object-cover object-[center_20%] brightness-[0.95] contrast-[1.05] w-full h-full rounded-[14px]" />}{<div className="jsx-f33ef652ea0d3543 absolute bottom-4 right-4 sm:bottom-6 sm:right-6 pointer-events-none z-10">{<svg viewBox="0 0 260 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="jsx-f33ef652ea0d3543 w-36 sm:w-48 h-auto text-[#D3AF37]">{<path d="M18 65C32 20 48 10 58 45C64 65 52 75 42 70C30 65 32 40 45 35C62 28 80 55 90 40C98 28 108 55 116 42C122 32 135 60 148 40" stroke="#D3AF37" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="jsx-f33ef652ea0d3543" />}{<path d="M165 48C152 40 145 58 158 64C172 70 188 35 195 25C202 15 192 48 200 45C208 42 215 58 225 45C232 35 240 50 250 42" stroke="#D3AF37" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="jsx-f33ef652ea0d3543" />}{<path d="M175 45H220" stroke="#D3AF37" strokeWidth="2.2" strokeLinecap="round" className="jsx-f33ef652ea0d3543" />}</svg>}</div>}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 w-full flex justify-between items-center mt-5 px-1 font-inter-tight">{<span className="jsx-f33ef652ea0d3543 font-antonio font-bold text-lg sm:text-xl tracking-wider uppercase text-white">ALEX CARTER</span>}{<span className="jsx-f33ef652ea0d3543 text-xs sm:text-sm font-medium tracking-widest uppercase text-white/50">ATTORNEY AT LAW</span>}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 lg:col-span-7 flex flex-col justify-between h-full pt-2 lg:pl-6">{<div className="jsx-f33ef652ea0d3543">{<div initial={{
              opacity: 0,
              y: 15
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: !0
            }} transition={{
              duration: .6
            }} className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-white/60 font-inter-tight mb-8">(MY PHILOSOPHY)</div>}{<blockquote className="jsx-f33ef652ea0d3543 font-antonio font-bold text-2xl sm:text-4xl lg:text-[42px] leading-[1.2] uppercase text-white mb-8 sm:mb-10 tracking-tight">{<span className="jsx-f33ef652ea0d3543 text-[#D3AF37] mr-2">“</span>}{<Comp_D text="I BELIEVE EVERY CLIENT DESERVES A STRONG VOICE, A CLEAR PLAN, AND A LAWYER WHO TRULY LISTENS." delay={.1} />}{<span className="jsx-f33ef652ea0d3543 text-[#D3AF37] ml-2">”</span>}</blockquote>}{<p initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: !0
            }} transition={{
              duration: .8,
              delay: .2
            }} className="font-inter-tight font-normal text-base sm:text-lg text-white/65 max-w-[620px] leading-[1.7] mb-12 sm:mb-16">The law isn’t just a {<span className="jsx-f33ef652ea0d3543 underline decoration-white/40 underline-offset-4">profession</span>} to me — it’s a commitment to people, their rights, and their future. Every case is personal, and every client deserves honest guidance, strategic advice, and unwavering support.</p>}</div>}{<div initial={{
            opacity: 0,
            x: 20
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !0
          }} transition={{
            duration: .8,
            delay: .3
          }} className="flex justify-start sm:justify-end items-center">{<button onClick={() => {
              let e = document.getElementById("contact");
              e ? e.scrollIntoView({
                behavior: "smooth"
              }) : window.scrollTo({
                top: 0,
                behavior: "smooth"
              });
            }} className="jsx-f33ef652ea0d3543 group flex items-center gap-3 cursor-pointer py-2 focus:outline-none">{<span className="jsx-f33ef652ea0d3543 font-antonio font-bold text-sm sm:text-base tracking-widest uppercase text-white group-hover:text-[#D3AF37] transition-colors">SEE MY STORY</span>}{<div className="jsx-f33ef652ea0d3543 w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-[#D3AF37] group-hover:bg-[#b8972e] flex items-center justify-center text-[#0D0D0D] transition-transform duration-300 group-hover:translate-x-1 shadow-[0_4px_15px_rgba(211,175,55,0.4)]">{<ArrowRight className="w-5 h-5 stroke-[2.5]" />}</div>}</button>}</div>}</div>}</div>}</div>}</section>;
}
```

### File 3 of 10: /components/templates/lawyer-portfolio-landing-page-alex/Section03_Services.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

let d = [{
    id: "business-law",
    categoryNumber: "01.",
    categoryName: "Business Law",
    title: "Business Formation & Corporate Counsel",
    bullets: ["Start and structure your business with confidence", "Ongoing legal support as your company grows", "Contracts, compliance and risk management"],
    tags: ["Business Formation", "Contracts", "Compliance", "Intellectual Property"],
    detailedOverview: "From LLC and corporation formations to drafting high-stakes commercial agreements, we act as outside general counsel protecting entrepreneurs, founders, and established enterprises from liability and disputes.",
    images: [{
      url: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop",
      caption: "Corporate Strategy & Governance"
    }, {
      url: "https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=1000&auto=format&fit=crop",
      caption: "Contract Execution & Regulatory Advisory"
    }]
  }, {
    id: "family-law",
    categoryNumber: "02.",
    categoryName: "Family Law",
    title: "Divorce & Family Matters",
    bullets: ["Compassionate guidance during difficult times", "Protecting your family and children’s best interests", "Clear, practical solutions for a brighter future"],
    tags: ["Divorce", "Child Custody", "Spousal Support", "Mediation"],
    detailedOverview: "We bring empathy and courtroom rigor to family legal disputes, focusing on equitable asset division, tailored parenting plans, and private mediation to protect your family’s well-being and privacy.",
    images: [{
      url: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1000&auto=format&fit=crop",
      caption: "Private Client Consultation & Mediation"
    }, {
      url: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1000&auto=format&fit=crop",
      caption: "Protective Child & Spousal Agreements"
    }]
  }, {
    id: "criminal-defense",
    categoryNumber: "03.",
    categoryName: "Criminal Defense",
    title: "Felony & Misdemeanor Defense",
    bullets: ["Strong defense for your rights and freedom", "Thorough case analysis and strategic planning", "Dedicated representation at every stage"],
    tags: ["Felony Defense", "Misdemeanors", "DUI / DWI"],
    detailedOverview: "When your freedom and future are on the line, we deploy aggressive investigative strategies, challenge unlawful evidence, and fight tirelessly in courtrooms across state and federal jurisdictions.",
    images: [{
      url: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1000&auto=format&fit=crop",
      caption: "Courtroom Trial Advocacy & Defense"
    }, {
      url: "https://images.unsplash.com/photo-1436450412740-6b988f486c6b?q=80&w=1000&auto=format&fit=crop",
      caption: "Forensic Evidence & Case Investigation"
    }]
  }, {
    id: "civil-litigation",
    categoryNumber: "04.",
    categoryName: "Civil Litigation",
    title: "Commercial Litigation & Dispute Resolution",
    bullets: ["Relentless courtroom representation in high-stakes disputes", "Tailored arbitration and settlement negotiation strategies", "Protecting commercial assets, reputation, and rights"],
    tags: ["Commercial Litigation", "Breach of Contract", "Arbitration", "Appeals"],
    detailedOverview: "Handling intricate commercial claims, fiduciary disputes, and breach of fiduciary duties. We combine rigorous legal research with tenacious trial advocacy to secure favorable judgments and settlements.",
    images: [{
      url: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1000&auto=format&fit=crop",
      caption: "Federal & State Appellate Litigation"
    }, {
      url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1000&auto=format&fit=crop",
      caption: "Financial Audit & Deposition Prep"
    }]
  }, {
    id: "real-estate-law",
    categoryNumber: "05.",
    categoryName: "Real Estate Law",
    title: "Property Transactions & Land Development",
    bullets: ["Comprehensive support for commercial and residential closings", "Title examinations, zoning, and municipal permit clearance", "Decisive resolution of boundary, lease, and land disputes"],
    tags: ["Commercial Closings", "Zoning & Land Use", "Title Insurance"],
    detailedOverview: "Guiding developers, investors, and property owners through acquisitions, title clearances, environmental covenants, and complex municipal approvals to guarantee clean ownership and risk-free deals.",
    images: [{
      url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop",
      caption: "Commercial Land Development & Acquisitions"
    }, {
      url: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1000&auto=format&fit=crop",
      caption: "Title Examination & Closing Verification"
    }]
  }];
  function u({
    text: e,
    className: i = "",
    delay: r = 0,
    highlightWord: n = "",
    highlightClass: a = "text-[#D3AF37]"
  }) {
    let o = e.split(" ");
    return <motion.span initial="hidden" whileInView="visible" viewport={{
      once: !1,
      amount: .15
    }} variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: .025,
          delayChildren: r
        }
      }
    }} className={`inline-block ${i}`}>{o.map((e, i) => {
        let r = n && e.toLowerCase().includes(n.toLowerCase());
        return <span className={`inline-block whitespace-nowrap mr-[0.25em] ${r ? a : ""}`}>{Array.from(e).map((e, i) => <motion.span variants={{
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
          }} className="inline-block">{e}</motion.span>)}</span>;
      })}</motion.span>;
  }
  export default (function () {
    let [e, p] = useState(d[0].id),
      f = useRef(null),
      m = useRef(!1),
      h = useRef(0),
      g = useRef(null),
      x = useCallback((e, t) => {
        t?.stopPropagation(), m.current = !0, h.current = window.scrollY, p(t => t === e ? null : e), g.current && clearTimeout(g.current), g.current = setTimeout(() => {
          m.current = !1;
        }, 1500);
      }, []);
    return useEffect(() => {
      let e = !1,
        t = () => {
          e || (e = !0, requestAnimationFrame(() => {
            if (e = !1, m.current) if (!(Math.abs(window.scrollY - h.current) > 70)) return;else m.current = !1;
            if (!f.current) return;
            let t = f.current.getBoundingClientRect(),
              i = window.innerHeight,
              r = .68 * i,
              n = .28 * i,
              s = t.height + (r - n);
            if (t.top <= r && t.bottom >= n) {
              let e = Math.floor(Math.max(0, Math.min(.999, (r - t.top) / s)) * d.length);
              if (d[e]) {
                let t = d[e].id;
                p(e => e !== t ? t : e);
              }
            }
          }));
        };
      return window.addEventListener("scroll", t, {
        passive: !0
      }), () => {
        window.removeEventListener("scroll", t), g.current && clearTimeout(g.current);
      };
    }, []), <section className="jsx-f33ef652ea0d3543 relative w-full bg-[#0D0D0D] text-[#FBFBFB] py-16 sm:py-24 md:py-28 lg:py-[clamp(90px,8.5vh,170px)] overflow-hidden">{<style id="f33ef652ea0d3543">{"@import \"https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap\";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}"}</style>}{<div className="jsx-f33ef652ea0d3543 absolute top-1/4 right-0 w-[550px] h-[550px] bg-[#D3AF37]/[0.025] rounded-full blur-[160px] pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 relative z-10 w-full max-w-[2400px] mx-auto px-6 md:px-12 lg:px-[clamp(48px,5vw,120px)]">{<div className="jsx-f33ef652ea0d3543 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-14 sm:mb-18 md:mb-20 lg:mb-[clamp(56px,5.5vh,96px)] items-end">{<div className="jsx-f33ef652ea0d3543 lg:col-span-8 flex flex-col">{<div className="jsx-f33ef652ea0d3543 inline-flex items-center gap-2 mb-4 lg:mb-[clamp(16px,1.8vh,28px)]">{<span className="jsx-f33ef652ea0d3543 w-6 h-6 rounded-full bg-[#D3AF37] text-[#0D0D0D] font-bold text-xs flex items-center justify-center font-inter-tight">03</span>}{<span className="jsx-f33ef652ea0d3543 text-white/80 font-inter-tight text-xs sm:text-sm font-semibold tracking-wider uppercase">Our Legal Services</span>}</div>}{<h2 style={{
              maxWidth: "700px"
            }} className="jsx-f33ef652ea0d3543 w-full font-antonio font-bold text-3xl sm:text-5xl md:text-6xl lg:text-[clamp(48px,3.8vw,78px)] leading-[1.12] sm:leading-[1.1] tracking-[-0.015em] uppercase text-white">{<u text="Trusted expertise across every area of law we practice" highlightWord="practice" highlightClass="text-[#D3AF37]" delay={.1} />}</h2>}</div>}{<div className="jsx-f33ef652ea0d3543 lg:col-span-4 lg:pl-6 pb-2">{<p className="jsx-f33ef652ea0d3543 font-inter-tight text-base sm:text-lg lg:text-[clamp(17px,1.3vw,24px)] text-white/60 leading-[1.6]">I provide dedicated legal support with in-depth knowledge and a client-first approach across a wide range of practice areas.</p>}</div>}</div>}{<div ref={f} className="jsx-f33ef652ea0d3543 w-full flex flex-col border-t border-white/[0.08]">{d.map(i => {
            let r = e === i.id;
            return <div className="jsx-f33ef652ea0d3543 w-full border-b border-white/[0.08]">{<div onClick={e => x(i.id, e)} role="button" tabIndex={0} onKeyDown={e => {
                ("Enter" === e.key || " " === e.key) && (e.preventDefault(), x(i.id));
              }} className={`jsx-f33ef652ea0d3543 cursor-pointer select-none py-7 sm:py-8 md:py-9 lg:py-[clamp(32px,3vh,54px)] transition-all duration-300 outline-none focus:outline-none ${r ? "pr-0" : "pr-0 sm:pr-2 md:pr-4 lg:pr-6"}`}>{<div className="jsx-f33ef652ea0d3543 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">{<div className="jsx-f33ef652ea0d3543 lg:col-span-2 xl:col-span-2 flex items-center gap-2.5 font-inter-tight text-base sm:text-lg lg:text-[clamp(16px,1.18vw,22px)] font-semibold tracking-wider pt-1">{<span className="jsx-f33ef652ea0d3543 text-[#D3AF37] font-bold">{i.categoryNumber}</span>}{<span className="jsx-f33ef652ea0d3543 text-white/40 uppercase group-hover:text-white/60 transition-colors">{i.categoryName}</span>}</div>}{<div className="jsx-f33ef652ea0d3543 lg:col-span-6 xl:col-span-6 flex flex-col">{<h3 className="jsx-f33ef652ea0d3543 font-antonio font-bold text-2xl sm:text-3xl lg:text-[clamp(34px,2.75vw,54px)] uppercase text-white tracking-tight leading-[1.12] mb-4 lg:mb-[clamp(16px,1.8vh,26px)]">{<u text={i.title} delay={.05} />}</h3>}{<ul className="jsx-f33ef652ea0d3543 space-y-3 lg:space-y-[clamp(10px,1.1vh,16px)] font-inter-tight text-base sm:text-lg lg:text-[clamp(15px,1.18vw,22px)] text-white/70">{i.bullets.map((e, i) => <li className="jsx-f33ef652ea0d3543 flex items-start gap-3">{<o.CheckCircle2 className="w-[clamp(18px,1.2vw,22px)] h-[clamp(18px,1.2vw,22px)] text-[#D3AF37] shrink-0 mt-1 stroke-[2.2]" />}{<span className="jsx-f33ef652ea0d3543">{e}</span>}</li>)}</ul>}</div>}{<div className="jsx-f33ef652ea0d3543 lg:col-span-4 xl:col-span-4 lg:pl-6 xl:pl-8 flex flex-col justify-start space-y-4 lg:space-y-[clamp(14px,1.6vh,22px)]">{<div className="jsx-f33ef652ea0d3543">{<button type="button" onClick={e => x(i.id, e)} className={`jsx-f33ef652ea0d3543 outline-none focus:outline-none focus:ring-0 group inline-flex items-center gap-3 px-[clamp(18px,1.35vw,26px)] py-[clamp(8px,0.85vh,14px)] rounded-md border text-sm sm:text-base lg:text-[clamp(15px,1.18vw,22px)] font-inter-tight font-semibold tracking-wider uppercase transition-all duration-400 cursor-pointer ${r ? "bg-[#D3AF37] border-[#D3AF37] text-[#0D0D0D] font-bold shadow-[0_4px_20px_rgba(211,175,55,0.25)]" : "bg-transparent border-white/20 hover:border-[#D3AF37] text-white hover:bg-white/[0.03]"}`}>{<span className={"jsx-f33ef652ea0d3543 " + ((r ? "text-[#0D0D0D]" : "text-white group-hover:text-[#D3AF37] transition-colors") || "")}>See Details</span>}{<l.ArrowRight className={`w-[clamp(16px,1.15vw,22px)] h-[clamp(16px,1.15vw,22px)] transition-transform duration-300 group-hover:translate-x-1 ${r ? "text-[#0D0D0D]" : "text-[#D3AF37]"}`} />}</button>}</div>}{<div className="jsx-f33ef652ea0d3543 flex flex-wrap gap-2 lg:gap-[clamp(8px,0.6vw,12px)] pt-1">{i.tags.map((e, i) => <span className="jsx-f33ef652ea0d3543 bg-[#181818] text-white/70 border border-white/5 px-[clamp(10px,0.8vw,16px)] py-[clamp(4px,0.45vh,8px)] rounded text-xs sm:text-sm lg:text-[clamp(13px,1.05vw,19px)] font-inter-tight font-medium tracking-wide whitespace-nowrap">{e}</span>)}</div>}</div>}</div>}</div>}{<AnimatePresence initial={!1}>{r && <motion.div initial={{
                  height: 0,
                  opacity: 0
                }} animate={{
                  height: "auto",
                  opacity: 1,
                  transition: {
                    height: {
                      duration: .65,
                      ease: [.19, 1, .22, 1]
                    },
                    opacity: {
                      duration: .5,
                      ease: [.19, 1, .22, 1]
                    }
                  }
                }} exit={{
                  height: 0,
                  opacity: 0,
                  transition: {
                    height: {
                      duration: .45,
                      ease: [.25, 1, .5, 1]
                    },
                    opacity: {
                      duration: .25,
                      ease: "easeOut"
                    }
                  }
                }} className="overflow-hidden">{<div className="jsx-f33ef652ea0d3543 pb-8 sm:pb-10 lg:pb-[clamp(32px,3.5vh,60px)] pt-2">{<div className="jsx-f33ef652ea0d3543 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">{<div className="jsx-f33ef652ea0d3543 hidden lg:block lg:col-span-2 xl:col-span-2" />}{<div className="jsx-f33ef652ea0d3543 lg:col-span-10 xl:col-span-10">{<div className="jsx-f33ef652ea0d3543 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">{i.images.map((e, i) => <motion.div initial={{
                            opacity: 0,
                            y: 14,
                            scale: .98
                          }} animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            transition: {
                              duration: .6,
                              delay: .08 + .09 * i,
                              ease: [.19, 1, .22, 1]
                            }
                          }} className="relative group rounded-xl overflow-hidden aspect-[16/9.5] max-h-[clamp(210px,16vw,360px)] w-full bg-[#141414] border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.6)]">{<style src={e.url} alt={e.caption} fill={!0} sizes="(max-width: 768px) 100vw, 50vw" referrerPolicy="no-referrer" className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-[0.19,1,0.22,1] brightness-[0.92]" />}{<div className="jsx-f33ef652ea0d3543 absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs font-inter-tight text-white/90">{<span className="jsx-f33ef652ea0d3543 font-semibold tracking-wide uppercase text-[#D3AF37] text-xs sm:text-sm lg:text-[clamp(13px,1.05vw,19px)]">{e.caption}</span>}{<c.ExternalLink className="w-[clamp(14px,1vw,18px)] h-[clamp(14px,1vw,18px)] text-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />}</div>}</motion.div>)}</div>}</div>}</div>}</div>}</motion.div>}</AnimatePresence>}</div>;
          })}</div>}</div>}</section>;
  });
```

### File 4 of 10: /components/templates/lawyer-portfolio-landing-page-alex/Section04_Contact.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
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
  let e = (0, a.useRef)(null),
    i = (0, a.useRef)(null),
    Comp_C = (0, a.useRef)(null),
    f = (0, a.useRef)(null),
    [m, p] = (0, a.useState)({
      start: 360,
      end: -1900
    }),
    [h, u] = (0, a.useState)({
      start: 0,
      end: -2400
    }),
    [g, j] = (0, a.useState)(null),
    {
      scrollYProgress: b
    } = (0, n.useScroll)({
      target: e,
      offset: ["start start", "end end"]
    });
  (0, a.useEffect)(() => {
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
  let w = (0, o.useTransform)(b, e => m.start + e * (m.end - m.start)),
    v = (0, o.useTransform)(b, e => h.start + e * (h.end - h.start)),
    y = (0, o.useTransform)(b, [0, .2], [1, 0]),
    N = (0, o.useTransform)(b, [0, .2], [1, .94]),
    A = (0, o.useTransform)(b, [0, .2], [0, 10]),
    F = (0, o.useTransform)(A, e => `blur(${e}px)`),
    C = (0, o.useTransform)(b, [0, .2], ["0px", "-30px"]),
    D = (0, o.useTransform)(b, [0, .14], [12, 0]),
    k = (0, o.useTransform)(b, [0, .14], [36, 0]),
    _ = (0, o.useTransform)(b, [.1, .24], [12, 0]),
    E = (0, o.useTransform)(b, [.1, .24], [36, 0]),
    S = (0, o.useTransform)(b, [.22, .36], [12, 0]),
    T = (0, o.useTransform)(b, [.22, .36], [36, 0]),
    R = (0, o.useTransform)(b, [.34, .48], [12, 0]),
    I = (0, o.useTransform)(b, [.34, .48], [36, 0]),
    L = (0, o.useTransform)(b, [.46, .6], [12, 0]),
    M = (0, o.useTransform)(b, [.46, .6], [36, 0]),
    P = (0, o.useTransform)(b, [.58, .72], [12, 0]),
    O = (0, o.useTransform)(b, [.58, .72], [36, 0]),
    z = (0, o.useTransform)(b, [.7, .84], [12, 0]),
    B = (0, o.useTransform)(b, [.7, .84], [36, 0]);
  return <section className="jsx-f33ef652ea0d3543 relative w-full bg-[#0D0D0D] text-[#FBFBFB]">{<default id="f33ef652ea0d3543">@import "https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}</default>}{<div id="cases" className="jsx-f33ef652ea0d3543 w-full" />}{<div ref={e} style={{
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
```

### File 5 of 10: /components/templates/lawyer-portfolio-landing-page-alex/Section05_Content.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_O({
  target: e,
  direction: s,
  isInView: a,
  delay: i = 0,
  loopIfZero: n = !1
}) {
  let Comp_L = [];
  if ("bottom-to-top" === s) {
    if (0 === e && n) Comp_L = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];else for (let t = 0; t <= e; t++) Comp_L.push(t);
  } else for (let t = e; t >= 0; t--) Comp_L.push(t);
  let d = "bottom-to-top" === s,
    c = Comp_L.length,
    x = c - 1,
    f = `${d ? 0 : -(x / c * 100)}%`,
    m = `${d ? -(x / c * 100) : 0}%`;
  return <div className="relative inline-block h-[1.22em] overflow-hidden align-middle select-none">{<div initial={{
      y: f
    }} animate={{
      y: a ? m : f
    }} transition={{
      duration: 1.85,
      delay: i,
      ease: [.16, 1, .3, 1]
    }} className="flex flex-col">{Comp_L.map((e, s) => <span className="h-[1.22em] min-w-[0.58em] flex items-center justify-center leading-[1.22em] px-0.5 text-center bg-gradient-to-b from-[#FFF4CC] via-[#D3AF37] to-[#997722] bg-clip-text text-transparent font-['Antonio'] uppercase">{e}</span>)}</div>}</div>;
}
function Comp_L({
  text: e,
  className: s = "",
  delay: a = 0,
  highlightWord: i = "",
  highlightClass: n = "text-[#D3AF37]"
}) {
  let Comp_O = e.split(" ");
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
  }} className={`inline-block ${s}`}>{Comp_O.map((e, s) => {
      let a = i && e.toLowerCase().includes(i.toLowerCase());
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
export default function Section05_Content() {
  let e = (0, a.useRef)(null),
    d = (0, n.useInView)(e, {
      amount: .25,
      once: !1
    });
  return <section ref={e} id="metrics" className="jsx-f33ef652ea0d3543 relative w-full bg-[#0A0A0A] text-[#FBFBFB] py-[90px] pl-0 overflow-hidden select-none">{<default id="f33ef652ea0d3543">@import "https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}</default>}{<div className="jsx-f33ef652ea0d3543 absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[900px] h-[450px] bg-[#D3AF37]/[0.05] rounded-full blur-[160px] pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 relative z-10 w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 flex flex-col items-center">{<div initial={{
        opacity: 0,
        y: -16
      }} animate={d ? {
        opacity: 1,
        y: 0
      } : {
        opacity: 0,
        y: -16
      }} transition={{
        duration: .7,
        ease: [.16, 1, .3, 1]
      }} className="inline-flex items-center gap-2 mb-8 sm:mb-10 text-xs sm:text-sm tracking-wide font-inter-tight">{<span className="jsx-f33ef652ea0d3543 text-[#D3AF37] text-sm leading-none">✧</span>}{<span className="jsx-f33ef652ea0d3543 text-white/80 font-normal">The {<span className="jsx-f33ef652ea0d3543 text-[#D3AF37] font-medium">Dunny</span>} Way</span>}</div>}{<div className="jsx-f33ef652ea0d3543 relative w-full flex items-center justify-center -mb-2 sm:-mb-4 md:-mb-6 overflow-visible">{<div initial={{
          opacity: 0,
          scale: .96
        }} animate={d ? {
          opacity: 1,
          scale: 1
        } : {
          opacity: 0,
          scale: .96
        }} transition={{
          duration: 1.1,
          ease: [.16, 1, .3, 1]
        }} className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-visible z-0">{<span className="jsx-f33ef652ea0d3543 font-['Antonio'] text-[15vw] sm:text-[14vw] md:text-[13vw] lg:text-[170px] xl:text-[200px] font-bold uppercase tracking-[0.05em] sm:tracking-[0.08em] leading-none text-transparent bg-clip-text bg-gradient-to-b from-[#D3AF37]/25 via-[#D3AF37]/10 to-[#D3AF37]/0 opacity-90 text-center whitespace-nowrap">JUSTICE</span>}</div>}{<div initial={{
          opacity: 0,
          y: 25,
          scale: .94
        }} animate={d ? {
          opacity: 1,
          y: 0,
          scale: 1
        } : {
          opacity: 0,
          y: 25,
          scale: .94
        }} transition={{
          duration: .9,
          delay: .15,
          ease: [.16, 1, .3, 1]
        }} className="relative z-10 w-[140px] h-[180px] sm:w-[170px] sm:h-[220px] md:w-[200px] md:h-[255px] rounded-t-[10px] sm:rounded-t-[14px] overflow-hidden bg-transparent group cursor-pointer">{<default src="https://cdn.jiro.build/Alex/All%20Images/alex%20person%20img%2002.webp" alt="Alex Carter - Senior Legal Counsel" fill={!0} sizes="(max-width: 640px) 150px, (max-width: 1024px) 200px, 220px" className="object-cover object-[center_20%] transition-transform duration-700 ease-out group-hover:scale-[1.04]" style={{
            maskImage: "linear-gradient(to bottom, black 50%, transparent 98%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 50%, transparent 98%)"
          }} referrerPolicy="no-referrer" priority={!0} />}{<div className="jsx-f33ef652ea0d3543 absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/75 to-transparent pointer-events-none" />}</div>}</div>}{<div initial={{
        opacity: 0,
        y: 24
      }} animate={d ? {
        opacity: 1,
        y: 0
      } : {
        opacity: 0,
        y: 24
      }} transition={{
        duration: .85,
        delay: .25,
        ease: [.16, 1, .3, 1]
      }} className="mt-6 sm:mt-8 md:mt-10 text-center max-w-[820px]">{<h2 className="jsx-f33ef652ea0d3543 font-['Antonio'] uppercase tracking-tight font-normal text-[42px] sm:text-[54px] md:text-[66px] lg:text-[76px] leading-[0.96] text-white">{<Comp_L text="You deserve counsel that fights for you" highlightWord="fights" highlightClass="text-[#D3AF37] bg-gradient-to-r from-[#F7E7A9] via-[#D3AF37] to-[#E3C363] bg-clip-text text-transparent" delay={.15} />}</h2>}{<p className="jsx-f33ef652ea0d3543 mt-4 sm:mt-5 text-sm sm:text-base md:text-[17px] text-white/65 font-inter-tight leading-relaxed max-w-[620px] mx-auto">We believe every client, whether an individual or a business, deserves the same level of commitment, clear communication, and a results-driven approach.</p>}</div>}{<div className="jsx-f33ef652ea0d3543 w-full mt-14 sm:mt-18 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-14 text-center">{<div className="jsx-f33ef652ea0d3543 flex flex-col items-center justify-center">{<div className="jsx-f33ef652ea0d3543 relative inline-flex items-center justify-center font-['Antonio'] uppercase font-normal text-6xl sm:text-7xl lg:text-[88px] leading-[1.22em] tracking-tight select-none py-1">{<Comp_O target={1} direction="top-to-bottom" isInView={d} delay={.25} />}{<Comp_O target={5} direction="bottom-to-top" isInView={d} delay={.25} />}{<div className="jsx-f33ef652ea0d3543 relative inline-block h-[1.22em] overflow-hidden align-middle px-0.5">{<span initial={{
                y: "100%",
                opacity: 0
              }} animate={d ? {
                y: "0%",
                opacity: 1
              } : {
                y: "100%",
                opacity: 0
              }} transition={{
                duration: 1.6,
                delay: .35,
                ease: [.16, 1, .3, 1]
              }} className="h-[1.22em] flex items-center justify-center leading-[1.22em] bg-gradient-to-b from-[#FFF4CC] via-[#D3AF37] to-[#997722] bg-clip-text text-transparent">+</span>}</div>}</div>}{<p initial={{
            opacity: 0,
            y: 12
          }} animate={d ? {
            opacity: 1,
            y: 0
          } : {
            opacity: 0,
            y: 12
          }} transition={{
            duration: .9,
            delay: .5,
            ease: [.16, 1, .3, 1]
          }} className="mt-3.5 text-sm sm:text-base text-white/70 font-inter-tight font-normal">Years of Experience</p>}</div>}{<div className="jsx-f33ef652ea0d3543 flex flex-col items-center justify-center">{<div className="jsx-f33ef652ea0d3543 relative inline-flex items-center justify-center font-['Antonio'] uppercase font-normal text-6xl sm:text-7xl lg:text-[88px] leading-[1.22em] tracking-tight select-none py-1">{<Comp_O target={9} direction="top-to-bottom" isInView={d} delay={.35} />}{<Comp_O target={8} direction="bottom-to-top" isInView={d} delay={.35} />}{<div className="jsx-f33ef652ea0d3543 relative inline-block h-[1.22em] overflow-hidden align-middle px-0.5">{<span initial={{
                y: "100%",
                opacity: 0
              }} animate={d ? {
                y: "0%",
                opacity: 1
              } : {
                y: "100%",
                opacity: 0
              }} transition={{
                duration: 1.6,
                delay: .45,
                ease: [.16, 1, .3, 1]
              }} className="h-[1.22em] flex items-center justify-center leading-[1.22em] bg-gradient-to-b from-[#FFF4CC] via-[#D3AF37] to-[#997722] bg-clip-text text-transparent text-[0.8em]">%</span>}</div>}</div>}{<p initial={{
            opacity: 0,
            y: 12
          }} animate={d ? {
            opacity: 1,
            y: 0
          } : {
            opacity: 0,
            y: 12
          }} transition={{
            duration: .9,
            delay: .6,
            ease: [.16, 1, .3, 1]
          }} className="mt-3.5 text-sm sm:text-base text-white/70 font-inter-tight font-normal">Client Success Rate</p>}</div>}{<div className="jsx-f33ef652ea0d3543 flex flex-col items-center justify-center">{<div className="jsx-f33ef652ea0d3543 relative inline-flex items-center justify-center font-['Antonio'] uppercase font-normal text-6xl sm:text-7xl lg:text-[88px] leading-[1.22em] tracking-tight select-none py-1">{<div className="jsx-f33ef652ea0d3543 relative inline-block h-[1.22em] overflow-hidden align-middle px-0.5">{<span initial={{
                y: "-100%",
                opacity: 0
              }} animate={d ? {
                y: "0%",
                opacity: 1
              } : {
                y: "-100%",
                opacity: 0
              }} transition={{
                duration: 1.6,
                delay: .45,
                ease: [.16, 1, .3, 1]
              }} className="h-[1.22em] flex items-center justify-center leading-[1.22em] bg-gradient-to-b from-[#FFF4CC] via-[#D3AF37] to-[#997722] bg-clip-text text-transparent text-[0.85em]">$</span>}</div>}{<Comp_O target={5} direction="top-to-bottom" isInView={d} delay={.45} />}{<Comp_O target={0} direction="bottom-to-top" isInView={d} delay={.45} loopIfZero={!0} />}{<div className="jsx-f33ef652ea0d3543 relative inline-block h-[1.22em] overflow-hidden align-middle px-0.5">{<span initial={{
                y: "100%",
                opacity: 0
              }} animate={d ? {
                y: "0%",
                opacity: 1
              } : {
                y: "100%",
                opacity: 0
              }} transition={{
                duration: 1.6,
                delay: .55,
                ease: [.16, 1, .3, 1]
              }} className="h-[1.22em] flex items-center justify-center leading-[1.22em] bg-gradient-to-b from-[#FFF4CC] via-[#D3AF37] to-[#997722] bg-clip-text text-transparent text-[0.8em]">M+</span>}</div>}</div>}{<p initial={{
            opacity: 0,
            y: 12
          }} animate={d ? {
            opacity: 1,
            y: 0
          } : {
            opacity: 0,
            y: 12
          }} transition={{
            duration: .7,
            delay: .75,
            ease: [.16, 1, .3, 1]
          }} className="mt-3.5 text-sm sm:text-base text-white/70 font-inter-tight font-normal">In Client Recoveries</p>}</div>}</div>}</div>}</section>;
}
```

### File 6 of 10: /components/templates/lawyer-portfolio-landing-page-alex/Section06_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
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
  let e = (0, a.useRef)(null),
    p = (0, n.useInView)(e, {
      amount: .2,
      once: !1
    }),
    h = (0, a.useSyncExternalStore)(Comp_X, Comp_F, Comp_M),
    u = h >= 1200,
    g = h >= 768 && h < 1200,
    [j, b] = (0, a.useState)({
      current: 0,
      prev: 0,
      dir: 1
    }),
    [w, v] = (0, a.useState)(!1),
    y = c.length,
    N = j.current,
    A = j.prev;
  j.dir, (0, a.useEffect)(() => {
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
  return <section ref={e} id="testimonials" onMouseEnter={() => v(!0)} onMouseLeave={() => v(!1)} className="jsx-f33ef652ea0d3543 relative w-full bg-[#0A0A0A] text-[#FBFBFB] py-[90px] overflow-hidden select-none">{<default id="f33ef652ea0d3543">@import "https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}</default>}{<div className="jsx-f33ef652ea0d3543 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[1000px] h-[480px] bg-[#D3AF37]/[0.04] rounded-full blur-[180px] pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 relative z-10 w-full max-w-full px-6 md:px-12 lg:px-[90px] flex flex-col items-center">{<div initial={{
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
```

### File 7 of 10: /components/templates/lawyer-portfolio-landing-page-alex/Section07_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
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
  let e = (0, a.useRef)(null),
    d = (0, r.useInView)(e, {
      amount: .15,
      once: !1
    }),
    [c, x] = (0, a.useState)("ongoing");
  return <section ref={e} id="pricing" className="jsx-f33ef652ea0d3543 relative w-full bg-[#0A0A0A] text-[#FBFBFB] py-[90px] overflow-hidden select-none">{<default id="f33ef652ea0d3543">@import "https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}</default>}{<div className="jsx-f33ef652ea0d3543 absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] sm:w-[900px] h-[450px] bg-[#D3AF37]/[0.045] rounded-full blur-[170px] pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 relative z-10 w-full max-w-[1080px] mx-auto px-6 sm:px-10 lg:px-12 flex flex-col items-center">{<div initial={{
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
```

### File 8 of 10: /components/templates/lawyer-portfolio-landing-page-alex/Section08_Content.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

let d = [{
    id: 1,
    date: "Sep 18, 2026",
    title: "What to Do When You're Served with a Lawsuit",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200&auto=format&fit=crop",
    alt: "Golden scales of justice on mahogany executive desk with law books"
  }, {
    id: 2,
    date: "Sep 12, 2026",
    title: "5 Legal Steps Every Small Business Should Take",
    image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=1200&auto=format&fit=crop",
    alt: "Attorney in tailored suit signing legal documents with fountain pen and gavel"
  }, {
    id: 3,
    date: "Sep 9, 2026",
    title: "Understanding Your Rights during a Criminal Investigation",
    image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1200&auto=format&fit=crop",
    alt: "Bronze Lady Justice statue with balanced scales in dark law library"
  }];
  function u({
    text: e,
    className: r = "",
    delay: i = 0,
    highlightWord: s = "",
    highlightClass: o = "text-[#D3AF37]"
  }) {
    let a = e.split(" ");
    return <motion.span initial="hidden" whileInView="visible" viewport={{
      once: !1,
      amount: .15
    }} variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: .02,
          delayChildren: i
        }
      }
    }} className={`inline-block ${r}`}>{a.map((e, r) => {
        let i = s && e.toLowerCase().includes(s.toLowerCase());
        return <span className={`inline-block whitespace-nowrap mr-[0.25em] ${i ? o : ""}`}>{Array.from(e).map((e, r) => <motion.span variants={{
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
          }} className="inline-block">{e}</motion.span>)}</span>;
      })}</motion.span>;
  }
  export default (function () {
    let e = useRef(null),
      c = useInView(e, {
        amount: .18,
        once: !1
      });
    return <section ref={e} id="blogs" className="jsx-f33ef652ea0d3543 relative w-full bg-[#0A0A0A] text-[#FBFBFB] py-24 sm:py-32 md:py-36 overflow-hidden select-none">{<style id="f33ef652ea0d3543">{"@import \"https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap\";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}"}</style>}{<div className="jsx-f33ef652ea0d3543 absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[1100px] h-[500px] bg-[#D3AF37]/[0.035] rounded-full blur-[200px] pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 relative z-10 w-full max-w-full px-6 md:px-12 lg:px-[90px]">{<div className="jsx-f33ef652ea0d3543 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 lg:gap-12 mb-12 sm:mb-16 md:mb-20">{<div className="jsx-f33ef652ea0d3543 flex-shrink-0">{<h2 className="jsx-f33ef652ea0d3543 font-['Antonio'] uppercase tracking-tight text-[48px] sm:text-[64px] md:text-[76px] lg:text-[86px] leading-[0.94] text-white">{<u text="Latest Insights" highlightWord="Insights" highlightClass="bg-gradient-to-r from-[#FFF4CC] via-[#D3AF37] to-[#C49826] bg-clip-text text-transparent" delay={.1} />}</h2>}</div>}{<div className="jsx-f33ef652ea0d3543 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 w-full lg:w-auto lg:flex-1 lg:pl-8">{<motion.p initial={{
              opacity: 0,
              y: 24,
              filter: "blur(8px)"
            }} animate={c ? {
              opacity: 1,
              y: 0,
              filter: "blur(0px)"
            } : {
              opacity: 0,
              y: 24,
              filter: "blur(8px)"
            }} transition={{
              duration: .85,
              delay: .12,
              ease: [.16, 1, .3, 1]
            }} className="text-white/70 text-sm sm:text-base font-inter-tight leading-relaxed max-w-sm">Practical legal insights, expert advice, and resources to help you navigate life's legal challenges.</motion.p>}{<motion.a href="#blogs" initial={{
              opacity: 0,
              x: 20,
              filter: "blur(8px)"
            }} animate={c ? {
              opacity: 1,
              x: 0,
              filter: "blur(0px)"
            } : {
              opacity: 0,
              x: 20,
              filter: "blur(8px)"
            }} transition={{
              duration: .85,
              delay: .18,
              ease: [.16, 1, .3, 1]
            }} className="group inline-flex items-center gap-2.5 text-white/90 hover:text-[#D3AF37] transition-all duration-300 text-sm sm:text-[15px] font-medium font-inter-tight cursor-pointer py-1">{<a.CornerDownRight className="w-4 h-4 text-[#D3AF37] transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-0.5" />}{<span className="jsx-f33ef652ea0d3543 tracking-wide">Check out more</span>}</motion.a>}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] items-stretch">{<motion.article initial={{
            opacity: 0,
            y: 40,
            filter: "blur(12px)"
          }} animate={c ? {
            opacity: 1,
            y: 0,
            filter: "blur(0px)"
          } : {
            opacity: 0,
            y: 40,
            filter: "blur(12px)"
          }} transition={{
            duration: .9,
            delay: .22,
            ease: [.16, 1, .3, 1]
          }} className="group flex flex-col cursor-pointer">{<div className="jsx-f33ef652ea0d3543 relative w-full aspect-[16/10.5] rounded-[20px] sm:rounded-[24px] overflow-hidden bg-[#141414] border border-white/[0.08] shadow-[0_12px_36px_rgba(0,0,0,0.6)] group-hover:border-[#D3AF37]/40 group-hover:shadow-[0_16px_44px_rgba(211,175,55,0.12)] transition-all duration-500">{<style src={d[0].image} alt={d[0].alt} fill={!0} sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px" className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]" priority={!0} referrerPolicy="no-referrer" />}{<div className="jsx-f33ef652ea0d3543 absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 absolute top-4 right-4 sm:top-5 sm:right-5 w-4 h-4 sm:w-5 sm:h-5 pointer-events-none">{<div className="jsx-f33ef652ea0d3543 absolute top-0 right-0 w-full h-[2px] bg-[#D3AF37] shadow-[0_0_8px_#D3AF37]" />}{<div className="jsx-f33ef652ea0d3543 absolute top-0 right-0 h-full w-[2px] bg-[#D3AF37] shadow-[0_0_8px_#D3AF37]" />}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 pt-4 sm:pt-5 flex flex-col items-start flex-1 justify-between">{<div className="jsx-f33ef652ea0d3543">{<time className="jsx-f33ef652ea0d3543 text-white/50 text-xs sm:text-[13px] font-inter-tight font-normal tracking-wide">{d[0].date}</time>}{<h3 className="jsx-f33ef652ea0d3543 font-['Antonio'] uppercase tracking-tight text-xl sm:text-2xl lg:text-[25px] leading-[1.1] text-white group-hover:text-[#D3AF37] transition-colors duration-300 mt-2">{<u text={d[0].title} delay={.15} />}</h3>}</div>}{<button type="button" className="jsx-f33ef652ea0d3543 mt-4 sm:mt-5 px-5 py-1.5 rounded-full border border-white/20 group-hover:border-[#D3AF37] bg-transparent group-hover:bg-[#D3AF37]/10 text-white/90 group-hover:text-[#D3AF37] text-xs sm:text-sm font-medium font-inter-tight transition-all duration-300 active:scale-95 cursor-pointer inline-flex items-center gap-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.4)]">{<span className="jsx-f33ef652ea0d3543">Read More</span>}{<l.ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />}</button>}</div>}</motion.article>}{<motion.article initial={{
            opacity: 0,
            y: 40,
            filter: "blur(12px)"
          }} animate={c ? {
            opacity: 1,
            y: 0,
            filter: "blur(0px)"
          } : {
            opacity: 0,
            y: 40,
            filter: "blur(12px)"
          }} transition={{
            duration: .9,
            delay: .32,
            ease: [.16, 1, .3, 1]
          }} className="group flex flex-col cursor-pointer">{<div className="jsx-f33ef652ea0d3543 relative w-full aspect-[16/10.5] rounded-[20px] sm:rounded-[24px] overflow-hidden bg-[#141414] border border-white/[0.08] shadow-[0_12px_36px_rgba(0,0,0,0.6)] group-hover:border-[#D3AF37]/40 group-hover:shadow-[0_16px_44px_rgba(211,175,55,0.12)] transition-all duration-500">{<style src={d[1].image} alt={d[1].alt} fill={!0} sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px" className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]" referrerPolicy="no-referrer" />}{<div className="jsx-f33ef652ea0d3543 absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 absolute top-4 right-4 sm:top-5 sm:right-5 w-4 h-4 sm:w-5 sm:h-5 pointer-events-none">{<div className="jsx-f33ef652ea0d3543 absolute top-0 right-0 w-full h-[2px] bg-[#D3AF37] shadow-[0_0_8px_#D3AF37]" />}{<div className="jsx-f33ef652ea0d3543 absolute top-0 right-0 h-full w-[2px] bg-[#D3AF37] shadow-[0_0_8px_#D3AF37]" />}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 pt-4 sm:pt-5 flex flex-col items-start flex-1 justify-between">{<div className="jsx-f33ef652ea0d3543">{<time className="jsx-f33ef652ea0d3543 text-white/50 text-xs sm:text-[13px] font-inter-tight font-normal tracking-wide">{d[1].date}</time>}{<h3 className="jsx-f33ef652ea0d3543 font-['Antonio'] uppercase tracking-tight text-xl sm:text-2xl lg:text-[25px] leading-[1.1] text-white group-hover:text-[#D3AF37] transition-colors duration-300 mt-2">{<u text={d[1].title} delay={.2} />}</h3>}</div>}{<button type="button" className="jsx-f33ef652ea0d3543 mt-4 sm:mt-5 px-5 py-1.5 rounded-full border border-white/20 group-hover:border-[#D3AF37] bg-transparent group-hover:bg-[#D3AF37]/10 text-white/90 group-hover:text-[#D3AF37] text-xs sm:text-sm font-medium font-inter-tight transition-all duration-300 active:scale-95 cursor-pointer inline-flex items-center gap-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.4)]">{<span className="jsx-f33ef652ea0d3543">Read More</span>}{<l.ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />}</button>}</div>}</motion.article>}{<motion.article initial={{
            opacity: 0,
            y: 40,
            filter: "blur(12px)"
          }} animate={c ? {
            opacity: 1,
            y: 0,
            filter: "blur(0px)"
          } : {
            opacity: 0,
            y: 40,
            filter: "blur(12px)"
          }} transition={{
            duration: .9,
            delay: .42,
            ease: [.16, 1, .3, 1]
          }} className="group flex flex-col cursor-pointer">{<div className="jsx-f33ef652ea0d3543 relative w-full aspect-[16/10.5] rounded-[20px] sm:rounded-[24px] overflow-hidden bg-[#141414] border border-white/[0.08] shadow-[0_12px_36px_rgba(0,0,0,0.6)] group-hover:border-[#D3AF37]/40 group-hover:shadow-[0_16px_44px_rgba(211,175,55,0.12)] transition-all duration-500">{<style src={d[2].image} alt={d[2].alt} fill={!0} sizes="(max-width: 1024px) 100vw, 320px" className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]" referrerPolicy="no-referrer" />}{<div className="jsx-f33ef652ea0d3543 absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 absolute top-4 right-4 sm:top-5 sm:right-5 w-4 h-4 sm:w-5 sm:h-5 pointer-events-none">{<div className="jsx-f33ef652ea0d3543 absolute top-0 right-0 w-full h-[2px] bg-[#D3AF37] shadow-[0_0_8px_#D3AF37]" />}{<div className="jsx-f33ef652ea0d3543 absolute top-0 right-0 h-full w-[2px] bg-[#D3AF37] shadow-[0_0_8px_#D3AF37]" />}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 pt-4 sm:pt-5 flex flex-col items-start">{<time className="jsx-f33ef652ea0d3543 text-white/50 text-xs sm:text-[13px] font-inter-tight font-normal tracking-wide">{d[2].date}</time>}{<h3 className="jsx-f33ef652ea0d3543 font-['Antonio'] uppercase tracking-tight text-xl sm:text-2xl lg:text-[25px] leading-[1.1] text-white group-hover:text-[#D3AF37] transition-colors duration-300 mt-2">{<u text={d[2].title} delay={.25} />}</h3>}{<button type="button" className="jsx-f33ef652ea0d3543 mt-4 sm:mt-5 px-5 py-1.5 rounded-full border border-white/20 group-hover:border-[#D3AF37] bg-transparent group-hover:bg-[#D3AF37]/10 text-white/90 group-hover:text-[#D3AF37] text-xs sm:text-sm font-medium font-inter-tight transition-all duration-300 active:scale-95 cursor-pointer inline-flex items-center gap-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.4)]">{<span className="jsx-f33ef652ea0d3543">Read More</span>}{<l.ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />}</button>}</div>}</motion.article>}</div>}</div>}</section>;
  });
```

### File 9 of 10: /components/templates/lawyer-portfolio-landing-page-alex/Section09_Services.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let p = ["Corporate & Business Law", "Litigation & Dispute Resolution", "Intellectual Property", "Real Estate & Transactions", "Asset Protection & Estate Planning", "Other Legal Services"];
function Comp_H({
  text: e,
  className: s = "",
  delay: a = 0,
  highlightWord: i = "",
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
      let a = i && e.toLowerCase().includes(i.toLowerCase());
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
export default function Section09_Services() {
  let e = (0, a.useRef)(null),
    u = (0, n.useInView)(e, {
      amount: .2,
      once: !1
    }),
    [g, j] = (0, a.useState)({
      fullName: "",
      email: "",
      phone: "",
      service: "",
      message: ""
    }),
    [b, w] = (0, a.useState)(!1),
    v = (0, a.useRef)(null);
  (0, a.useEffect)(() => {
    function e(e) {
      v.current && !v.current.contains(e.target) && w(!1);
    }
    return document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e);
  }, []);
  let [y, N] = (0, a.useState)(!1),
    [A, F] = (0, a.useState)(!1);
  return <section id="contact" ref={e} className="jsx-f33ef652ea0d3543 relative w-full bg-[#0A0A0A] text-[#FBFBFB] py-[90px] overflow-hidden">{<default id="f33ef652ea0d3543">@import "https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}</default>}{<div className="jsx-f33ef652ea0d3543 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[500px] bg-[#D3AF37]/[0.035] rounded-full blur-[200px] pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 relative z-10 w-full max-w-[1300px] mx-auto px-6 sm:px-10 lg:px-12">{<div animate={u ? {
        opacity: 1,
        y: 0,
        filter: "blur(0px)"
      } : {
        opacity: 0,
        y: 35,
        filter: "blur(14px)"
      }} transition={{
        duration: .85,
        ease: [.16, 1, .3, 1]
      }} className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">{<div className="jsx-f33ef652ea0d3543 lg:col-span-6 flex flex-col rounded-3xl overflow-hidden bg-[#0A0A0A]">{<div className="jsx-f33ef652ea0d3543 relative w-full h-[360px] sm:h-[430px] lg:h-[460px] overflow-hidden bg-[#0A0A0A]">{<default src="https://cdn.jiro.build/Alex/All%20Images/alex%20person%20img.png" alt="Alex Carter in a private consultation with a client" fill={!0} sizes="(max-width: 1024px) 100vw, 540px" className="object-cover object-center" priority={!0} referrerPolicy="no-referrer" />}{<div className="jsx-f33ef652ea0d3543 absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent pointer-events-none" />}</div>}{<div className="jsx-f33ef652ea0d3543 pt-3 pb-4 sm:pt-4 sm:pb-6 px-2 sm:px-4 bg-[#0A0A0A] mt-auto">{<div className="jsx-f33ef652ea0d3543 flex items-center justify-between gap-4">{<a href="tel:+12129405500" className="jsx-f33ef652ea0d3543 flex items-center gap-3 sm:gap-3.5 group/call transition-all">{<div className="jsx-f33ef652ea0d3543 w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#D3AF37] bg-transparent flex items-center justify-center text-[#D3AF37] shrink-0 transition-transform group-hover/call:scale-105">{<Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#E5BE4A]" />}</div>}{<div className="jsx-f33ef652ea0d3543">{<span className="jsx-f33ef652ea0d3543 block text-xs font-medium text-gray-400">Call me</span>}{<span className="jsx-f33ef652ea0d3543 text-sm sm:text-base font-semibold text-white group-hover/call:text-[#E5BE4A] transition-colors whitespace-nowrap">+1 (212) 940-5500</span>}</div>}</a>}{<div className="jsx-f33ef652ea0d3543 h-8 w-[1px] bg-white/15 shrink-0" />}{<a href="mailto:alex@carterlaw.com" className="jsx-f33ef652ea0d3543 flex items-center gap-3 sm:gap-3.5 group/mail transition-all">{<div className="jsx-f33ef652ea0d3543 w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#D3AF37] bg-transparent flex items-center justify-center text-[#D3AF37] shrink-0 transition-transform group-hover/mail:scale-105">{<Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#E5BE4A]" />}</div>}{<div className="jsx-f33ef652ea0d3543">{<span className="jsx-f33ef652ea0d3543 block text-xs font-medium text-gray-400">Email me</span>}{<span className="jsx-f33ef652ea0d3543 text-sm sm:text-base font-semibold text-white group-hover/mail:text-[#E5BE4A] transition-colors whitespace-nowrap">alex@carterlaw.com</span>}</div>}</a>}</div>}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 lg:col-span-6 rounded-3xl bg-[#111111] border border-white/[0.08] p-6 sm:p-8 md:p-10 flex flex-col justify-center">{<div className="jsx-f33ef652ea0d3543 flex items-center justify-center gap-2 mb-4">{<span className="jsx-f33ef652ea0d3543 w-2 h-2 rounded-full bg-[#E5BE4A] shadow-[0_0_8px_#E5BE4A] animate-pulse" />}{<p className="jsx-f33ef652ea0d3543 text-xs sm:text-sm text-gray-300">Response guaranteed within {<span className="jsx-f33ef652ea0d3543 text-[#E5BE4A] font-semibold">1 business day</span>}</p>}</div>}{<h2 className="jsx-f33ef652ea0d3543 text-center font-['Antonio'] text-3xl sm:text-4xl md:text-[42px] uppercase tracking-tight font-bold leading-tight">{<Comp_H text="BOOK A CONSULTATION" highlightWord="CONSULTATION" highlightClass="text-transparent bg-clip-text bg-gradient-to-r from-[#FFF5D0] via-[#E5BE4A] to-[#D3AF37]" delay={.1} />}</h2>}{<p className="jsx-f33ef652ea0d3543 text-center text-xs sm:text-sm text-gray-400 mt-2 mb-7 max-w-md mx-auto leading-relaxed">Share your details and get expert legal guidance tailored to your situation.</p>}{y ? <div initial={{
            opacity: 0,
            scale: .95
          }} animate={{
            opacity: 1,
            scale: 1
          }} className="py-12 px-6 rounded-2xl bg-[#161616] border border-[#D3AF37]/30 text-center flex flex-col items-center justify-center my-auto">{<div className="jsx-f33ef652ea0d3543 w-14 h-14 rounded-full bg-[#D3AF37]/15 border border-[#D3AF37] flex items-center justify-center text-[#E5BE4A] mb-4">{<CheckCircle2 className="w-7 h-7" />}</div>}{<h3 className="jsx-f33ef652ea0d3543 font-['Antonio'] text-2xl uppercase tracking-tight text-white mb-2">CONSULTATION REQUEST RECEIVED</h3>}{<p className="jsx-f33ef652ea0d3543 text-gray-300 text-sm max-w-sm mb-6 leading-relaxed">Thank you, {<span className="jsx-f33ef652ea0d3543 text-[#E5BE4A] font-medium">{g.fullName || "there"}</span>}. Alex Carter and our executive legal team have received your inquiry and will reach out to you within 1 business day.</p>}{<button type="button" onClick={() => {
              N(!1), j({
                fullName: "",
                email: "",
                phone: "",
                service: "",
                message: ""
              });
            }} className="jsx-f33ef652ea0d3543 px-6 py-2.5 rounded-full border border-white/20 text-xs text-white uppercase tracking-wider hover:border-[#D3AF37] hover:text-[#D3AF37] transition-colors">Send Another Message</button>}</div> : <form onSubmit={e => {
            (e.preventDefault(), g.service) ? (F(!0), setTimeout(() => {
              F(!1), N(!0);
            }, 700)) : w(!0);
          }} className="jsx-f33ef652ea0d3543 space-y-4 sm:space-y-4.5">{<div className="jsx-f33ef652ea0d3543 grid grid-cols-1 sm:grid-cols-2 gap-4">{<div className="jsx-f33ef652ea0d3543">{<label className="jsx-f33ef652ea0d3543 block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">Full name{<span className="jsx-f33ef652ea0d3543 text-[#D3AF37] ml-0.5">*</span>}</label>}{<input type="text" required={!0} value={g.fullName} onChange={e => j({
                  ...g,
                  fullName: e.target.value
                })} placeholder="Enter your full name" className="jsx-f33ef652ea0d3543 w-full bg-[#181818] border border-white/[0.09] rounded-xl px-4 py-3 sm:py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#D3AF37] focus:ring-1 focus:ring-[#D3AF37] transition-all" />}</div>}{<div className="jsx-f33ef652ea0d3543">{<label className="jsx-f33ef652ea0d3543 block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">Email address{<span className="jsx-f33ef652ea0d3543 text-[#D3AF37] ml-0.5">*</span>}</label>}{<input type="email" required={!0} value={g.email} onChange={e => j({
                  ...g,
                  email: e.target.value
                })} placeholder="alex@carterlaw.com" className="jsx-f33ef652ea0d3543 w-full bg-[#181818] border border-white/[0.09] rounded-xl px-4 py-3 sm:py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#D3AF37] focus:ring-1 focus:ring-[#D3AF37] transition-all" />}</div>}</div>}{<div className="jsx-f33ef652ea0d3543">{<label className="jsx-f33ef652ea0d3543 block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">Phone number</label>}{<input type="tel" value={g.phone} onChange={e => j({
                ...g,
                phone: e.target.value
              })} placeholder="Your contact number" className="jsx-f33ef652ea0d3543 w-full bg-[#181818] border border-white/[0.09] rounded-xl px-4 py-3 sm:py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#D3AF37] focus:ring-1 focus:ring-[#D3AF37] transition-all" />}</div>}{<div ref={v} className="jsx-f33ef652ea0d3543 relative z-30">{<label className="jsx-f33ef652ea0d3543 block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">Service needed{<span className="jsx-f33ef652ea0d3543 text-[#D3AF37] ml-0.5">*</span>}</label>}{<button type="button" onClick={() => w(e => !e)} className={`jsx-f33ef652ea0d3543 w-full bg-[#181818] border rounded-xl px-4 py-3 sm:py-3.5 text-sm text-left flex items-center justify-between transition-all cursor-pointer ${b ? "border-[#D3AF37] ring-1 ring-[#D3AF37]" : "border-white/[0.09] hover:border-white/20"}`}>{<span className={"jsx-f33ef652ea0d3543 " + ((g.service ? "text-white" : "text-gray-500") || "")}>{g.service || "Select a Service"}</span>}{<ChevronDown className={`w-4 h-4 text-[#D3AF37] transition-transform duration-200 ${b ? "rotate-180" : ""}`} />}</button>}{<AnimatePresence>{b && <div initial={{
                  opacity: 0,
                  y: -6,
                  scale: .98
                }} animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1
                }} exit={{
                  opacity: 0,
                  y: -6,
                  scale: .98
                }} transition={{
                  duration: .18,
                  ease: "easeOut"
                }} className="absolute top-full left-0 right-0 mt-2 bg-[#161616] border border-[#D3AF37]/35 rounded-xl py-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.85)] z-50 overflow-hidden backdrop-blur-md">{p.map(e => {
                    let s = g.service === e;
                    return <button type="button" onClick={() => {
                      j(t => ({
                        ...t,
                        service: e
                      })), w(!1);
                    }} className={`jsx-f33ef652ea0d3543 w-full px-4 py-2.5 text-left text-sm flex items-center justify-between transition-colors cursor-pointer ${s ? "bg-[#D3AF37]/15 text-[#E5BE4A] font-medium" : "text-gray-300 hover:bg-white/[0.06] hover:text-white"}`}>{<span className="jsx-f33ef652ea0d3543">{e}</span>}{s && <Check className="w-4 h-4 text-[#D3AF37]" />}</button>;
                  })}</div>}</AnimatePresence>}</div>}{<div className="jsx-f33ef652ea0d3543">{<label className="jsx-f33ef652ea0d3543 block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">Message</label>}{<textarea rows={4} value={g.message} onChange={e => j({
                ...g,
                message: e.target.value
              })} placeholder="Write your message here..." className="jsx-f33ef652ea0d3543 w-full bg-[#181818] border border-white/[0.09] rounded-xl px-4 py-3 sm:py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#D3AF37] focus:ring-1 focus:ring-[#D3AF37] transition-all resize-none" />}</div>}{<button type="submit" disabled={A} className="jsx-f33ef652ea0d3543 w-full group mt-2 bg-gradient-to-r from-[#F0CA57] via-[#E5BE4A] to-[#D3AF37] hover:from-[#FAD872] hover:via-[#F0CA57] hover:to-[#DEC04E] text-[#0A0A0A] font-semibold text-sm sm:text-base py-3.5 sm:py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_4px_24px_rgba(211,175,55,0.25)] hover:shadow-[0_6px_30px_rgba(211,175,55,0.4)] active:scale-[0.99] cursor-pointer">{<span className="jsx-f33ef652ea0d3543">{A ? "Sending inquiry..." : "Send message"}</span>}{<ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1" />}</button>}</form>}</div>}</div>}</div>}</section>;
}
```

### File 10 of 10: /components/templates/lawyer-portfolio-landing-page-alex/Section10_Footer.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_X({
  className: e = "w-5 h-5"
}) {
  return <svg viewBox="0 0 24 24" fill="currentColor" className={e} aria-hidden="true">{<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />}</svg>;
}
let f = Array(8).fill(null);
export default function Section10_Footer() {
  let e = (0, a.useRef)(null),
    m = (0, a.useRef)(null),
    p = (0, o.useInView)(e, {
      amount: .15,
      once: !1
    }),
    [h, u] = (0, a.useState)(!1),
    [g, j] = (0, a.useState)({
      Comp_X: 0,
      y: 0
    });
  return <footer ref={e} id="footer" className="jsx-924d8109fb2e9bea relative w-full bg-[#080808] text-[#FBFBFB] pt-[85px] pb-[32px] overflow-hidden">{<default id="924d8109fb2e9bea">@import "https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}@keyframes footerMarqueeAnim{0%{transform:translate(0%)}to{transform:translate(-50%)}}.footer-marquee-track{will-change:transform;flex-flow:row;width:max-content;transition:animation-duration .8s;animation:220s linear infinite footerMarqueeAnim;display:flex}.footer-marquee-track.slowed{animation-duration:420s}</default>}{<div className="jsx-924d8109fb2e9bea absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[1000px] h-[450px] bg-[#D3AF37]/[0.035] rounded-full blur-[220px] pointer-events-none" />}{<div ref={m} animate={p ? {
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
```

### Install Dependencies:
(no external dependencies required)

### Update /app/page.tsx:

Replace the contents of /app/page.tsx with:

```tsx
"use client";

import Section01_HeaderHero from "@/components/templates/lawyer-portfolio-landing-page-alex/Section01_HeaderHero";
import Section02_About from "@/components/templates/lawyer-portfolio-landing-page-alex/Section02_About";
import Section03_Services from "@/components/templates/lawyer-portfolio-landing-page-alex/Section03_Services";
import Section04_Contact from "@/components/templates/lawyer-portfolio-landing-page-alex/Section04_Contact";
import Section05_Content from "@/components/templates/lawyer-portfolio-landing-page-alex/Section05_Content";
import Section06_Testimonials from "@/components/templates/lawyer-portfolio-landing-page-alex/Section06_Testimonials";
import Section07_Testimonials from "@/components/templates/lawyer-portfolio-landing-page-alex/Section07_Testimonials";
import Section08_Content from "@/components/templates/lawyer-portfolio-landing-page-alex/Section08_Content";
import Section09_Services from "@/components/templates/lawyer-portfolio-landing-page-alex/Section09_Services";
import Section10_Footer from "@/components/templates/lawyer-portfolio-landing-page-alex/Section10_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Services />
      <Section04_Contact />
      <Section05_Content />
      <Section06_Testimonials />
      <Section07_Testimonials />
      <Section08_Content />
      <Section09_Services />
      <Section10_Footer />
    </main>
  );
}

```

### Rules:
- Copy each file EXACTLY as provided
- Do NOT modify, refactor, or rename anything
- Do NOT change any Tailwind classes
- Do NOT add features or "improvements"
- Just create the 10 files and update page.tsx