// @ts-nocheck
"use client";

import { clsx } from 'clsx';

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

function x(...e) {
    return clsx(clsx(e));
  }
  function c({
    className: e,
    variant: a = "premium",
    showArrow: i = !0,
    children: n,
    ...l
  }) {
    let r = {
      display: "flex",
      padding: "12px 26px",
      justifyContent: "center",
      alignItems: "center",
      gap: "12px",
      width: "max-content",
      borderRadius: "1000px",
      border: "1px solid #0B0B0D",
      background: "linear-gradient(180deg, #F3F3F3 0%, #0B0B0D 17.44%)",
      boxShadow: `
      0 2.289px 4.119px -2.5px rgba(61, 61, 61, 0.64), 
      0 10px 18px -3.75px rgba(61, 61, 61, 0.25), 
      0 0.707px 0.707px -0.583px rgba(11, 11, 13, 0.35), 
      0 1.807px 1.807px -1.167px rgba(11, 11, 13, 0.34), 
      0 3.622px 3.622px -1.75px rgba(11, 11, 13, 0.33), 
      0 6.866px 6.866px -2.333px rgba(11, 11, 13, 0.30), 
      0 13.647px 13.647px -2.917px rgba(11, 11, 13, 0.26), 
      0 30px 30px -3.5px rgba(11, 11, 13, 0.15)
    `
    };
    return <motion.button className={x("inline-flex items-center justify-center font-display font-semibold transition-all duration-200 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none text-white", {
      premium: "",
      primary: "bg-[#0B0B0D] border border-[#1b1b1f] hover:bg-[#121215] text-[#EFEFEF] rounded-full px-6 py-2.5",
      secondary: "bg-[#EFEFEF] hover:bg-[#dfdfdf] text-[#0B0B0D] rounded-full px-6 py-2.5",
      outline: "border border-[#27272a] hover:bg-[#18181b] text-[#EFEFEF] rounded-full px-6 py-2.5",
      ghost: "hover:bg-[#18181b] text-[#EFEFEF] rounded-full px-6 py-2.5"
    }[a], e)} style={"premium" === a ? r : void 0} variants={{
      rest: {
        scale: 1
      },
      hover: {
        scale: 1,
        transition: {
          duration: .2,
          ease: "easeOut"
        }
      },
      tap: {
        scale: .985
      }
    }} initial="rest" whileHover="hover" whileTap="tap" {...l}>{"string" == typeof n ? <span className="inline-flex flex-row items-center font-display tracking-tight">{n.split("").map((e, a) => <motion.span variants={{
          rest: {
            color: "#FFFFFF",
            y: 0
          },
          hover: {
            color: ["#FFFFFF", "#60A5FA", "#FFFFFF"],
            y: [0, -2, 0],
            transition: {
              duration: .5,
              delay: .035 * a,
              ease: "easeInOut"
            }
          }
        }} style={{
          display: "inline-block",
          whiteSpace: "pre"
        }}>{e}</motion.span>)}</span> : n}{i && <motion.div className="flex items-center justify-center w-[20px] h-[20px] shrink-0" variants={{
        rest: {
          rotate: 0,
          scale: 1,
          x: 0,
          y: 0
        },
        hover: {
          rotate: 45,
          scale: 1.18,
          x: 0,
          y: 0,
          transition: {
            type: "spring",
            stiffness: 300,
            damping: 15
          }
        },
        tap: {
          scale: .95
        }
      }}>{<img src="https://cdn.jiro.build/Jahid/Random/Mathew/All%20SVG/arrow-up-right.svg" className="w-[20px] h-[20px]" alt="" onError={e => {
          e.currentTarget.style.display = "none";
          let t = e.currentTarget.parentElement?.querySelector("svg");
          t && (t.style.display = "block");
        }} referrerPolicy="no-referrer" />}{<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{
          display: "none"
        }}>{<line x1="7" y1="17" x2="17" y2="7" />}{<polyline points="7 7 17 7 17 17" />}</svg>}</motion.div>}</motion.button>;
  }
  function m() {
    let [e, s] = useState(""),
      i = "Loading...";
    return useEffect(() => {
      let e = 0,
        t = setInterval(() => {
          s(i.slice(0, e + 1)), ++e > i.length && (e = 0);
        }, 180);
      return () => clearInterval(t);
    }, []), <span className="inline-block relative">{e}{<span className="inline-block w-[4px] h-[32px] sm:h-[56px] md:h-[72px] bg-[#EFEFEF] ml-1 align-middle animate-pulse" />}</span>;
  }
  export default (function ({
    className: e
  }) {
    let [r, o] = useState(!1),
      [d, p] = useState(!0);
    useEffect(() => {
      let e = setTimeout(() => {
        p(!1);
      }, 1800);
      return () => clearTimeout(e);
    }, []);
    let f = ["https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop&sat=-100", "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop&sat=-100", "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop&sat=-100"];
    return <div className={x("w-full relative select-none", e)} style={{
      backgroundColor: "#EFEFEF"
    }}>{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&family=Syne:wght@400..800&family=Radio+Canada+Big:wght@400;500;600;700&family=Dancing+Script:wght@700&display=swap');
        
        .font-sans, .font-montserrat {
          font-family: 'Montserrat', sans-serif !important;
        }
        .font-display, .font-syne, .font-heading {
          font-family: 'Syne', sans-serif !important;
        }
        .font-radio {
          font-family: 'Radio Canada Big', sans-serif !important;
        }
        .font-dancing {
          font-family: 'Dancing Script', cursive !important;
        }

        .outer-stroke-mathew {
          text-align: center !important;
          font-family: 'Syne', sans-serif !important;
          font-style: normal !important;
          font-weight: 800 !important;
          line-height: 120% !important;
          letter-spacing: -1.56px !important;
          color: #0B0B0D !important;
          -webkit-text-fill-color: #0B0B0D !important;
          -webkit-text-stroke-color: #EFEFEF !important;
          paint-order: stroke fill !important;
        }
        @media (max-width: 639px) {
          .outer-stroke-mathew {
            -webkit-text-stroke-width: 3px !important;
          }
        }
        @media (min-width: 640px) and (max-width: 767px) {
          .outer-stroke-mathew {
            -webkit-text-stroke-width: 4px !important;
          }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .outer-stroke-mathew {
            -webkit-text-stroke-width: 6px !important;
          }
        }
        @media (min-width: 1024px) {
          .outer-stroke-mathew {
            -webkit-text-stroke-width: 8px !important;
          }
        }
      `}</img>}{<AnimatePresence>{d && <motion.div initial={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} transition={{
          duration: .5,
          ease: "easeInOut"
        }} className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#0B0B0D]">{<div className="inline-flex justify-center items-center gap-[10px] border-[4px] border-[rgba(151,150,150,0.60)] rounded-[4px] shadow-[0_0_200px_0_rgba(255,255,255,0.04)] px-[40px] py-[32px] sm:px-[80px] sm:py-[48px] md:px-[140px] md:py-[64px] transition-all max-w-[90%] sm:max-w-none text-center" style={{
            background: "linear-gradient(270deg, #161616 0%, #262626 100%)"
          }}>{<h2 className="text-[#EFEFEF] text-center font-semibold tracking-[-0.8px] leading-[130%] select-none font-syne text-[32px] sm:text-[54px] md:text-[80px]" style={{
              fontStyle: "normal"
            }}>{<m />}</h2>}</div>}</motion.div>}</AnimatePresence>}{<div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 md:px-[64px] pb-8 relative overflow-hidden flex flex-col min-h-screen">{<nav className="w-full max-w-[1312px] mx-auto py-[22px] flex items-center justify-between z-50">{<div className="h-[34px] flex items-center">{<img src="https://cdn.jiro.build/Jahid/Random/Mathew/All%20SVG/Brand%20Logo%20with%20Name.svg" className="h-[34px] w-auto block select-none" alt="Mathew Logo" referrerPolicy="no-referrer" />}</div>}{<div className="hidden sm:block text-center text-[#0B0B0D] font-montserrat font-semibold text-lg hover:opacity-80 transition-opacity">Based in London</div>}{<button onClick={() => o(!0)} className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm select-none cursor-pointer transition-all duration-300 hover:scale-110 active:scale-95 z-50 origin-center" title="Open Menu" style={{
            border: "1px solid rgba(11, 11, 13, 0.05)"
          }}>{<l.Menu className="w-5 h-5 text-[#0B0B0D]" strokeWidth={2.2} />}</button>}</nav>}{<AnimatePresence>{r && <motion.div initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} exit={{
            opacity: 0
          }} transition={{
            duration: .3
          }} className="fixed inset-0 z-50 flex justify-end" style={{
            backgroundColor: "rgba(11, 11, 13, 0.65)",
            backdropFilter: "blur(8px)"
          }}>{<div className="absolute inset-0" onClick={() => o(!1)} />}{<motion.div initial={{
              x: "100%"
            }} animate={{
              x: 0
            }} exit={{
              x: "100%"
            }} transition={{
              type: "spring",
              damping: 25,
              stiffness: 180
            }} className="w-full sm:w-[480px] h-full shadow-2xl relative flex flex-col justify-between p-8 sm:p-12 z-10" style={{
              backgroundColor: "#0B0B0D"
            }}>{<div className="flex items-center justify-between border-b pb-6" style={{
                borderColor: "#1A1A1E"
              }}>{<img src="https://cdn.jiro.build/Jahid/Random/Mathew/All%20SVG/Brand%20Logo%20with%20Name.svg" className="h-7 w-auto filter invert brightness-200" alt="Mathew Logo" />}{<button onClick={() => o(!1)} className="w-10 h-10 rounded-full bg-[#1c1c1f] hover:bg-[#27272a] transition-all flex items-center justify-center cursor-pointer" title="Close Menu">{<n.X className="w-5 h-5 text-white" />}</button>}</div>}{<div className="flex flex-col gap-6 py-10">{<span className="text-xs uppercase font-semibold font-syne tracking-widest text-[#71717a]">M-Navigation</span>}{[{
                  name: "Home",
                  href: "#home"
                }, {
                  name: "Work",
                  href: "#work"
                }, {
                  name: "Services",
                  href: "#services"
                }, {
                  name: "About",
                  href: "#about"
                }, {
                  name: "Contact",
                  href: "#contact"
                }].map((e, a) => <motion.a href={e.href} onClick={() => o(!1)} initial={{
                  opacity: 0,
                  x: 20
                }} animate={{
                  opacity: 1,
                  x: 0
                }} transition={{
                  delay: .08 * a
                }} className="font-display font-bold text-3xl sm:text-4xl text-[#EFEFEF] hover:text-white transition-all flex items-center justify-between group py-2">{<span className="group-hover:translate-x-2 transition-transform duration-300">{e.name}</span>}{<span className="text-[18px] opacity-0 group-hover:opacity-100 transition-opacity font-mono font-medium text-blue-400">// 0{a + 1}</span>}</motion.a>)}</div>}{<div className="border-t pt-6 flex flex-col gap-4 text-xs font-montserrat text-[#71717a]" style={{
                borderColor: "#1A1A1E"
              }}>{<p>Alexander Mathew © 2026. All Rights Reserved.</p>}{<div className="flex gap-4">{<a href="#instagram" className="hover:text-[#EFEFEF]">Instagram</a>}{<a href="#linkedin" className="hover:text-[#EFEFEF]">LinkedIn</a>}{<a href="#twitter" className="hover:text-[#EFEFEF]">Twitter</a>}</div>}</div>}</motion.div>}</motion.div>}</AnimatePresence>}{<div className="flex-1 w-full max-w-[1312px] mx-auto mt-0 pt-12 md:pt-12 relative flex flex-col justify-between">{<div className="relative w-full z-10 flex flex-col items-center">{<div className="relative w-full text-center">{<div className="text-center tracking-tight flex flex-col items-center w-full select-none">{<motion.h1 initial={{
                  opacity: 0,
                  y: 120
                }} animate={d ? {
                  opacity: 0,
                  y: 120
                } : {
                  opacity: 1,
                  y: 0
                }} transition={{
                  duration: 1.2,
                  ease: [.16, 1, .3, 1],
                  delay: .1
                }} className="text-[42px] sm:text-[68px] md:text-[84px] lg:text-[124px] xl:text-[156px] select-none text-[#0B0B0D] text-center" style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontStyle: "normal",
                  lineHeight: "120%",
                  letterSpacing: "-1.56px"
                }}>Alexander</motion.h1>}{<motion.h1 initial={{
                  opacity: 0,
                  y: 120
                }} animate={d ? {
                  opacity: 0,
                  y: 120
                } : {
                  opacity: 1,
                  y: 0
                }} transition={{
                  duration: 1.2,
                  ease: [.16, 1, .3, 1],
                  delay: .3
                }} className="text-[42px] sm:text-[68px] md:text-[84px] lg:text-[124px] xl:text-[156px] mt-[-10px] sm:mt-[-16px] md:mt-[-22px] lg:mt-[-28px] xl:mt-[-32px] select-none text-[#0B0B0D] text-center" style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontStyle: "normal",
                  lineHeight: "120%",
                  letterSpacing: "-1.56px"
                }}>Mathew</motion.h1>}</div>}{<div className="hidden lg:flex absolute top-[20px] sm:top-[40px] md:top-[60px] lg:top-[70px] left-1/2 -translate-x-1/2 w-full max-w-[813px] pointer-events-none select-none z-20 items-end justify-center">{<motion.div initial={{
                  clipPath: "inset(100% 0% 0% 0%)",
                  y: 100
                }} animate={d ? {
                  clipPath: "inset(100% 0% 0% 0%)",
                  y: 100
                } : {
                  clipPath: "inset(0% 0% 0% 0%)",
                  y: 0
                }} transition={{
                  duration: 1.6,
                  ease: [.16, 1, .3, 1],
                  delay: .35
                }} className="w-full overflow-hidden flex items-end justify-center">{<img src="https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/Alexander%20mathew%20hero%20img.png" className="w-full h-auto object-contain max-h-[850px] aspect-[22/23]" style={{
                    pointerEvents: "none"
                  }} alt="Alexander Mathew" referrerPolicy="no-referrer" />}</motion.div>}</div>}{<div className="absolute inset-0 z-30 pointer-events-none select-none flex flex-col items-center">{<h1 className="text-[42px] sm:text-[68px] md:text-[84px] lg:text-[124px] xl:text-[156px] text-transparent select-none opacity-0" style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontStyle: "normal",
                  lineHeight: "120%",
                  letterSpacing: "-1.56px"
                }}>Alexander</h1>}{<motion.h1 initial={{
                  opacity: 0,
                  y: 120
                }} animate={d ? {
                  opacity: 0,
                  y: 120
                } : {
                  opacity: 1,
                  y: 0
                }} transition={{
                  duration: 1.2,
                  ease: [.16, 1, .3, 1],
                  delay: .3
                }} className="outer-stroke-mathew text-[42px] sm:text-[68px] md:text-[84px] lg:text-[124px] xl:text-[156px] mt-[-10px] sm:mt-[-16px] md:mt-[-22px] lg:mt-[-28px] xl:mt-[-32px] select-none text-center">Mathew</motion.h1>}</div>}</div>}</div>}{<div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[340px] sm:max-w-[580px] md:max-w-[720px] pointer-events-none select-none z-20 flex items-end justify-center lg:hidden">{<motion.div initial={{
              clipPath: "inset(100% 0% 0% 0%)",
              y: 60
            }} animate={d ? {
              clipPath: "inset(100% 0% 0% 0%)",
              y: 60
            } : {
              clipPath: "inset(0% 0% 0% 0%)",
              y: 0
            }} transition={{
              duration: 1.6,
              ease: [.16, 1, .3, 1],
              delay: .35
            }} className="w-full overflow-hidden flex items-end justify-center">{<img src="https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/Alexander%20mathew%20hero%20img.png" className="w-full h-auto object-contain max-h-[380px] sm:max-h-[500px] md:max-h-[580px] aspect-[22/23]" style={{
                pointerEvents: "none"
              }} alt="Alexander Mathew" referrerPolicy="no-referrer" />}</motion.div>}</div>}{<div className="flex md:hidden flex-col items-center w-full z-30 flex-1">{<div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 mt-[24px] text-center px-4">{<span className="text-[#0B0B0D] font-montserrat text-[15.5px] font-semibold tracking-[-0.02em]">Brand Identity</span>}{<span className="text-[#0B0B0D]/30 text-xs">•</span>}{<span className="text-[#0B0B0D] font-montserrat text-[15.5px] font-semibold tracking-[-0.02em]">UI/UX Design</span>}{<span className="text-[#0B0B0D]/30 text-xs">•</span>}{<span className="text-[#0B0B0D] font-montserrat text-[15.5px] font-semibold tracking-[-0.02em]">Web-designer</span>}</div>}{<div className="flex flex-col items-center gap-3 text-center mt-[48px]">{<div className="flex items-center space-x-[-10px]">{f.map(e => <img src={e} alt="Happy Client Profile" className="w-[36px] h-[36px] rounded-full object-cover border-2 shadow-sm" style={{
                  borderColor: "#EFEFEF"
                }} referrerPolicy="no-referrer" />)}</div>}{<p className="font-montserrat text-[14.5px] tracking-wide text-[#0B0B0D]/70 font-normal leading-[140%] max-w-[280px]">Trusted by over {<strong className="text-[#0B0B0D] font-bold">1200+ happy clients</strong>}</p>}</div>}{<div className="mt-auto w-full flex justify-center pb-[32px] pt-8 z-30">{<c variant="premium" showArrow={!0} className="w-full max-w-[280px] py-3.5 text-sm font-medium">Get In Touch Today</c>}</div>}</div>}{<div className="hidden md:flex w-full relative z-30 flex-col md:flex-row items-stretch justify-between mt-auto pt-10 md:pt-16 gap-10 md:gap-4">{<div className="flex flex-col items-start gap-12 md:gap-[150px] w-full max-w-[340px] md:max-w-[272px]">{<c variant="premium" showArrow={!0} className="">Get In Touch Today</c>}{<div className="flex flex-col items-start gap-4">{<div className="flex items-center space-x-[-12px] sm:space-x-[-8px]">{f.map((e, a) => <img src={e} alt="Happy Client Profile" className="w-[36px] h-[36px] sm:w-[44px] sm:h-[44px] rounded-full object-cover border-2 shadow-sm select-none" style={{
                    borderColor: "#EFEFEF",
                    zIndex: 10 + a
                  }} referrerPolicy="no-referrer" />)}</div>}{<motion.p initial={{
                  opacity: 0,
                  y: 20
                }} animate={d ? {
                  opacity: 0,
                  y: 20
                } : {
                  opacity: 1,
                  y: 0
                }} transition={{
                  duration: .8,
                  ease: "easeOut",
                  delay: .6
                }} className="font-montserrat text-sm sm:text-base tracking-wide text-[#0B0B0D]/70 font-normal leading-[140%] text-left">Trusted by over {<strong className="text-[#0B0B0D] font-semibold">1200+ happy clients</strong>} across residential and commercial proects</motion.p>}</div>}</div>}{<div className="hidden md:flex absolute right-[240px] bottom-[110px] items-center justify-center select-none pointer-events-none z-40">{<motion.div animate={{
                rotate: 360
              }} transition={{
                repeat: 1 / 0,
                duration: 25,
                ease: "linear"
              }} className="w-[120px] h-[120px] lg:w-[150px] lg:h-[150px] flex items-center justify-center">{<img src="https://cdn.jiro.build/Jahid/Random/Mathew/All%20SVG/rounded%20text%20svg.svg" className="w-full h-full object-contain" alt="Available for work status" referrerPolicy="no-referrer" />}</motion.div>}</div>}{<div className="flex flex-col items-start md:items-start gap-4 select-none w-full max-w-[220px] md:self-end pt-4 md:pt-0">{<div className="flex flex-col items-start gap-2 text-left">{<motion.span initial={{
                  opacity: 0,
                  x: -25
                }} animate={d ? {
                  opacity: 0,
                  x: -25
                } : {
                  opacity: 1,
                  x: 0
                }} transition={{
                  duration: .6,
                  ease: "easeOut",
                  delay: .5
                }} className="text-[#0B0B0D] font-montserrat text-lg sm:text-lg lg:text-xl font-semibold leading-[160%] tracking-[-0.02em] hover:translate-x-1.5 transition-transform duration-300 cursor-default inline-block">Brand Identity</motion.span>}{<motion.span initial={{
                  opacity: 0,
                  x: -25
                }} animate={d ? {
                  opacity: 0,
                  x: -25
                } : {
                  opacity: 1,
                  x: 0
                }} transition={{
                  duration: .6,
                  ease: "easeOut",
                  delay: .65
                }} className="text-[#0B0B0D] font-montserrat text-lg sm:text-lg lg:text-xl font-semibold leading-[160%] tracking-[-0.02em] hover:translate-x-1.5 transition-transform duration-300 cursor-default inline-block">UI/UX Design</motion.span>}{<motion.span initial={{
                  opacity: 0,
                  x: -25
                }} animate={d ? {
                  opacity: 0,
                  x: -25
                } : {
                  opacity: 1,
                  x: 0
                }} transition={{
                  duration: .6,
                  ease: "easeOut",
                  delay: .8
                }} className="text-[#0B0B0D] font-montserrat text-lg sm:text-lg lg:text-xl font-semibold leading-[160%] tracking-[-0.02em] hover:translate-x-1.5 transition-transform duration-300 cursor-default inline-block">Web-designer</motion.span>}</div>}</div>}</div>}</div>}</div>}</div>;
  });