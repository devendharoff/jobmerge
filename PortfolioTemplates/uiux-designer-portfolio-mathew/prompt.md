## Add Template: Uiux Designer Portfolio Mathew

### File 1 of 12: /components/templates/uiux-designer-portfolio-mathew/Section01_HeaderHero.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

function x(...e) {
    return (0, o.twMerge)((0, r.clsx)(e));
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
      `}</style>}{<AnimatePresence>{d && <motion.div initial={{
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
```

### File 2 of 12: /components/templates/uiux-designer-portfolio-mathew/Section02_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let l = (...e) => e.filter(Boolean).join(" "),
  r = "I help brands grow through strategic content, social media marketing, and audience engagement—creating systems that turn visibility into measurable growth.".split(" "),
  o = {
    hidden: {
      opacity: 1
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: .012,
        delayChildren: .15
      }
    }
  },
  x = {
    hidden: {
      opacity: 0,
      y: 15
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 24,
        stiffness: 150
      }
    }
  },
  c = {
    hidden: {
      opacity: 0,
      y: 30
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: .8,
        ease: [.16, 1, .3, 1],
        delay: .35
      }
    }
  };
export default function Section02_About() {
  let e = useRef(null),
    d = useRef(null),
    [m, p] = useState(!0),
    [f, h] = useState(!1),
    [u, g] = useState(!1),
    [y, w] = useState(!1),
    [v, j] = useState(!1),
    [b, N] = useState(!1),
    [F, B] = useState(0),
    [E, k] = useState(!1);
  useEffect(() => {
    let e = () => {
      p(window.innerWidth >= 1024);
    };
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []);
  let {
      scrollYProgress: S
    } = (0, n.useScroll)({
      target: d,
      offset: ["start end", "end start"]
    }),
    D = (0, a.useTransform)(S, [0, .25], [-70, 0]),
    A = (0, a.useTransform)(S, [0, .25], [.85, 1]),
    M = (0, a.useTransform)(S, [0, .22, .35, .55], [0, 1, 1, 0]),
    C = (0, a.useTransform)(S, [0, .22], [0, 1]),
    I = (0, a.useTransform)(S, [.35, .65], [320, 0]),
    T = (0, a.useTransform)(S, [.35, .65], [16, 0]),
    R = (0, a.useTransform)(S, [.35, .65], [418, 1090]),
    L = (0, a.useTransform)(S, [.35, .65], [320, 740]),
    P = (0, a.useTransform)(S, [.35, .65], [16, 24]),
    V = (0, a.useTransform)(S, [.38, .58], [0, 1]);
  useEffect(() => S.on("change", e => {
    e > .35 && e < .85 ? N(!0) : N(!1);
  }), [S]);
  let W = useRef(null);
  return useEffect(() => {
    W.current && (b ? W.current.play().catch(() => {}) : W.current.pause());
  }, [b]), <div ref={e} id="about" className="w-full bg-[#FFFFFF] relative overflow-hidden text-[#000000] selection:bg-neutral-100">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Geist:wght@100..900&family=Inter:ital,wght@0,300..900;1,300..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');
        .font-shoulders { font-family: "Big Shoulders Display", sans-serif !important; }
        .font-geist { font-family: "Geist", sans-serif !important; }
        .font-sans { font-family: "Inter", sans-serif !important; }
        .font-mono { font-family: "JetBrains Mono", monospace !important; }
      `
    }} />}{<div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-0 lg:gap-[36px]">{<div className="hidden lg:flex w-[186px] flex-shrink-0 border-r border-[rgba(0,0,0,0.10)]" />}{<div className="flex flex-col items-start xl:w-[1090px] w-full pb-[96px] gap-[64px] pt-8 lg:pt-[12px]">{<h2 variants={o} initial="hidden" whileInView="visible" viewport={{
          once: !0,
          margin: "-120px"
        }} className="w-full text-[28px] sm:text-[38px] lg:text-[48px] font-medium leading-[1.3] sm:leading-[1.25] lg:leading-[1.12] tracking-[-1.44px] font-geist text-[#000000] text-left">{<div className="float-left flex items-center gap-[12px] h-[28px] sm:h-[36px] lg:h-[40px] mr-[48px] sm:mr-[72px] select-none">{<div className="w-[12px] h-[12px] rounded-full bg-[rgba(0,0,0,0.15)] flex-shrink-0 animate-pulse" />}{<span className="text-[18px] sm:text-[24px] font-medium tracking-[-0.24px] font-geist leading-none text-[#000000]">About</span>}</div>}{r.map((e, s) => <span className="inline-block whitespace-nowrap mr-[0.25em]">{e.split("").map((e, s) => <span variants={x} className="inline-block">{e}</span>)}</span>)}</h2>}{<div initial="hidden" whileInView="visible" onViewportEnter={() => {
          if (E) return;
          k(!0);
          let e = 0,
            t = setInterval(() => {
              B(e += 1), e >= 78 && clearInterval(t);
            }, Math.floor(15.384615384615385));
        }} viewport={{
          once: !0,
          margin: "-100px"
        }} className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-[40px] w-full max-w-[940px]">{<span className="text-[110px] md:text-[148px] font-medium leading-none tracking-[2.96px] font-shoulders uppercase text-[#000000] select-none min-w-[200px] tabular-nums">{F}+</span>}{<p variants={c} className="max-w-[703px] w-full text-[18px] md:text-[24px] font-medium leading-normal tracking-[-0.24px] font-geist text-[rgba(0,0,0,0.80)]">Brands, startups, and personal brands have trusted my strategies to improve reach, engagement, and online visibility.</p>}</div>}{<div ref={d} className="w-full relative mt-4 select-none" style={{
          perspective: "1200px"
        }}>{m ? <div className="relative w-full flex flex-col items-end">{<div className="flex items-center justify-start h-[320px] w-full relative overflow-visible">{<div style={{
                width: I,
                opacity: M,
                marginRight: T,
                rotateX: D,
                scale: A,
                transformOrigin: "top center"
              }} className="h-[320px] rounded-[16px] bg-[#f5f5f7] overflow-hidden border border-neutral-100 flex-shrink-0">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/about%20me%2001.png" alt="Benjamen Cavalon profile mockup" className="w-full h-full object-cover" referrerPolicy="no-referrer" />}</div>}{<div style={{
                width: R,
                height: L,
                borderRadius: P,
                rotateX: D,
                scale: A,
                opacity: C,
                transformOrigin: "top center"
              }} className={l("relative overflow-hidden border border-neutral-100 flex-shrink-0 z-20 group transition-shadow duration-500", "bg-[#FAF9F6]")}>{<video autoPlay={!0} muted={!0} loop={!0} playsInline={!0} src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/about%20me%2002.mp4" className="absolute inset-0 w-full h-full object-cover z-0" />}{<div style={{
                  opacity: V
                }} className="absolute inset-0 w-full h-full bg-[#000000] z-10">{<video ref={W} muted={!0} loop={!0} playsInline={!0} className="w-full h-full object-cover" src="https://cdn.jiro.build/Landing%20Page/videos/Heade%20video%20optimized%20Final%20(7%20May%2026)%20.mp4" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 pointer-events-none" />}</div>}{<div style={{
                  opacity: V
                }} className="absolute inset-0 items-center justify-center flex z-30 pointer-events-none">{<button onMouseEnter={() => w(!0)} onMouseLeave={() => {
                    w(!1), j(!1);
                  }} onMouseDown={() => j(!0)} onMouseUp={() => j(!1)} className={l("pointer-events-auto flex items-center gap-[12px] px-6 py-4 rounded-full bg-white text-[#000000] font-medium text-[16px] tracking-[-0.128px] font-sans cursor-pointer transition-all duration-300", "shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_44px_rgba(0,0,0,0.18)] active:shadow-[0_4px_12px_rgba(0,0,0,0.06)]", "transform hover:-translate-y-[2px] active:translate-y-[1px]")}>{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[180px]">{<span animate={{
                        y: v ? -20 : y ? -24 : 0,
                        rotateX: v ? -45 : y ? -90 : 0,
                        opacity: +!y
                      }} transition={{
                        duration: .35,
                        ease: [.16, 1, .3, 1]
                      }} className="inline-block origin-top whitespace-nowrap leading-none">See Campaign Results</span>}{<span initial={{
                        y: 24,
                        rotateX: 90,
                        opacity: 0
                      }} animate={{
                        y: v ? 0 : 24 * !y,
                        rotateX: v ? 0 : 90 * !y,
                        opacity: +!!y
                      }} transition={{
                        duration: .35,
                        ease: [.16, 1, .3, 1]
                      }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none">See Campaign Results</span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" className="invert" animate={{
                        x: v || y ? [0, 20, -20, 0] : 0,
                        y: v || y ? [0, -20, 20, 0] : 0,
                        opacity: y || v ? [1, 0, 0, 1] : 1
                      }} transition={{
                        duration: .45,
                        ease: [.16, 1, .3, 1]
                      }} />}</div>}</button>}</div>}</div>}{<div style={{
                width: I,
                opacity: M,
                marginLeft: T,
                rotateX: D,
                scale: A,
                transformOrigin: "top center"
              }} className="h-[320px] rounded-[16px] bg-[#f5f5f7] overflow-hidden border border-neutral-100 flex-shrink-0">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/about%20me%2003.png" alt="Benjamen content planning desk" className="w-full h-full object-cover" referrerPolicy="no-referrer" />}</div>}</div>}{<div className="relative mt-6 mr-0 flex justify-end w-full">{<button onMouseEnter={() => h(!0)} onMouseLeave={() => {
                h(!1), g(!1);
              }} onMouseDown={() => g(!0)} onMouseUp={() => g(!1)} className={l("flex items-center gap-[12px] px-6 py-4 rounded-full bg-[#000000] text-white font-medium text-[16px] tracking-[-0.128px] font-sans cursor-pointer transition-all duration-300", "shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] active:shadow-[0_2px_4px_rgba(0,0,0,0.02)]", "transform hover:-translate-y-[2px] active:translate-y-[1px]")}>{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[124px]">{<span animate={{
                    y: u ? -20 : f ? -24 : 0,
                    rotateX: u ? -45 : f ? -90 : 0,
                    opacity: +!f
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="inline-block origin-top whitespace-nowrap leading-none">More About Me</span>}{<span initial={{
                    y: 24,
                    rotateX: 90,
                    opacity: 0
                  }} animate={{
                    y: u ? 0 : 24 * !f,
                    rotateX: u ? 0 : 90 * !f,
                    opacity: +!!f
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none">More About Me</span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" animate={{
                    x: u || f ? [0, 20, -20, 0] : 0,
                    y: u || f ? [0, -20, 20, 0] : 0,
                    opacity: f || u ? [1, 0, 0, 1] : 1
                  }} transition={{
                    duration: .45,
                    ease: [.16, 1, .3, 1]
                  }} className="w-[20px] h-[20px]" />}</div>}</button>}</div>}</div> : <div className="flex flex-col gap-8 w-full">{<div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">{<div initial={{
                opacity: 0,
                y: 30
              }} whileInView={{
                opacity: 1,
                y: 0
              }} viewport={{
                once: !0,
                margin: "-100px"
              }} transition={{
                duration: .6
              }} className="h-[300px] sm:h-[350px] w-full rounded-[16px] overflow-hidden border border-neutral-100 shadow-sm">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/about%20me%2001.png" alt="Benjamen representation grid" className="w-full h-full object-cover" referrerPolicy="no-referrer" />}</div>}{<div initial={{
                opacity: 0,
                y: 30
              }} whileInView={{
                opacity: 1,
                y: 0
              }} viewport={{
                once: !0,
                margin: "-100px"
              }} transition={{
                duration: .6
              }} className="h-[300px] sm:h-[350px] w-full rounded-[16px] overflow-hidden border border-neutral-100 shadow-sm">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/about%20me%2003.png" alt="Benjamen workspace layout" className="w-full h-full object-cover" referrerPolicy="no-referrer" />}</div>}</div>}{<div initial={{
              opacity: 0,
              scale: .95
            }} whileInView={{
              opacity: 1,
              scale: 1
            }} viewport={{
              once: !0
            }} transition={{
              duration: .7
            }} className="relative w-full h-[320px] sm:h-[480px] rounded-[16px] overflow-hidden bg-black border border-neutral-200 shadow-lg group">{<video autoPlay={!0} muted={!0} loop={!0} playsInline={!0} className="w-full h-full object-cover" src="https://cdn.jiro.build/Landing%20Page/videos/Heade%20video%20optimized%20Final%20(7%20May%2026)%20.mp4" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />}{<div className="absolute inset-0 items-center justify-center flex z-30">{<button onMouseEnter={() => w(!0)} onMouseLeave={() => w(!1)} className={l("flex items-center gap-[10px] px-5 py-3 rounded-full bg-white text-[#000000] font-medium text-[15px] font-sans active:scale-95 transition-transform duration-200 shadow-lg")}>{<span>See Campaign Results</span>}{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" className="w-[18px] h-[18px] invert" />}</button>}</div>}</div>}{<div className="flex w-full justify-center">{<button onMouseEnter={() => h(!0)} onMouseLeave={() => {
                h(!1), g(!1);
              }} onMouseDown={() => g(!0)} onMouseUp={() => g(!1)} className={l("flex items-center gap-[12px] px-6 py-4 rounded-full bg-[#000000] text-white font-medium text-[16px] font-sans h-[48px] cursor-pointer transition-all duration-300", "shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] active:shadow-[0_2px_4px_rgba(0,0,0,0.02)]", "transform hover:-translate-y-[2px] active:translate-y-[1px]")}>{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[120px]">{<span animate={{
                    y: u ? -20 : f ? -24 : 0,
                    rotateX: u ? -45 : f ? -90 : 0,
                    opacity: +!f
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="inline-block origin-top whitespace-nowrap leading-none">More About Me</span>}{<span initial={{
                    y: 24,
                    rotateX: 90,
                    opacity: 0
                  }} animate={{
                    y: u ? 0 : 24 * !f,
                    rotateX: u ? 0 : 90 * !f,
                    opacity: +!!f
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none text-center">More About Me</span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" animate={{
                    x: u || f ? [0, 20, -20, 0] : 0,
                    y: u || f ? [0, -20, 20, 0] : 0,
                    opacity: f || u ? [1, 0, 0, 1] : 1
                  }} transition={{
                    duration: .45,
                    ease: [.16, 1, .3, 1]
                  }} className="w-[20px] h-[20px] absolute inset-0" />}</div>}</button>}</div>}</div>}</div>}</div>}</div>}</div>;
}
```

### File 3 of 12: /components/templates/uiux-designer-portfolio-mathew/Section03_Content.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_X(...e) {
  return (0, o.twMerge)((0, r.clsx)(e));
}
function Comp_C({
  className: e,
  variant: s = "premium",
  showArrow: n = !0,
  children: a,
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
  return <button className={Comp_X("inline-flex items-center justify-center font-display font-semibold transition-all duration-200 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none text-white", {
    premium: "",
    primary: "bg-[#0B0B0D] border border-[#1b1b1f] hover:bg-[#121215] text-[#EFEFEF] rounded-full px-6 py-2.5",
    secondary: "bg-[#EFEFEF] hover:bg-[#dfdfdf] text-[#0B0B0D] rounded-full px-6 py-2.5",
    outline: "border border-[#27272a] hover:bg-[#18181b] text-[#EFEFEF] rounded-full px-6 py-2.5",
    ghost: "hover:bg-[#18181b] text-[#EFEFEF] rounded-full px-6 py-2.5"
  }[s], e)} style={"premium" === s ? r : void 0} variants={{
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
  }} initial="rest" whileHover="hover" whileTap="tap" {...l}>{"string" == typeof a ? <span className="inline-flex flex-row items-center font-display tracking-tight">{a.split("").map((e, s) => <span variants={{
        rest: {
          color: "#FFFFFF",
          y: 0
        },
        hover: {
          color: ["#FFFFFF", "#60A5FA", "#FFFFFF"],
          y: [0, -2, 0],
          transition: {
            duration: .5,
            delay: .035 * s,
            ease: "easeInOut"
          }
        }
      }} style={{
        display: "inline-block",
        whiteSpace: "pre"
      }}>{e}</span>)}</span> : a}{n && <div className="flex items-center justify-center w-[20px] h-[20px] shrink-0" variants={{
      rest: {
        rotate: 0,
        scale: 1,
        Comp_X: 0,
        y: 0
      },
      hover: {
        rotate: 45,
        scale: 1.18,
        Comp_X: 0,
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
      }}>{<line x1="7" y1="17" x2="17" y2="7" />}{<polyline points="7 7 17 7 17 17" />}</svg>}</div>}</button>;
}
let d = [{
  id: "exp-1",
  number: "01.",
  duration: "2024 - Present",
  title: "Senior UI/UX Designer",
  subheading: "at LuminUi",
  tags: ["Figma", "User Research", "Wireframes", "Prototyping"]
}, {
  id: "exp-2",
  number: "02.",
  duration: "2023 - Present",
  title: "Senior Web Developer",
  subheading: "at Yscale Studio",
  tags: ["React", "Next.js", "Tailwind CSS", "TypeScript"]
}, {
  id: "exp-3",
  number: "03.",
  duration: "2020 - 2021",
  title: "Jr. Product Designer",
  subheading: "at Usergency",
  tags: ["Adobe XD", "Design Systems", "User Flows", "UI Research"]
}];
```

### File 4 of 12: /components/templates/uiux-designer-portfolio-mathew/Section04_Services.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_R(...e) {
  return (0, l.twMerge)((0, a.clsx)(e));
}
let o = [{
    id: "service-1",
    number: "01.",
    title: "UI/UX Design",
    image: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/services%20mathew%20image%2001.png",
    text: "I design intuitive and user-focused interfaces that combine modern visuals with seamless user experience across digital products.",
    buttonText: "Learn More"
  }, {
    id: "service-2",
    number: "02.",
    title: "Web Design",
    image: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/services%20mathew%20image%2002.png",
    text: "I build responsive and highly converting websites with custom animations, elegant typography, and absolute visual precision.",
    buttonText: "Learn More"
  }, {
    id: "service-3",
    number: "03.",
    title: "Mobile App Design",
    image: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/services%20mathew%20image%2003.png",
    text: "I create stunning mobile application layouts for iOS and Android, focusing on finger-friendly touch targets and brand aesthetics.",
    buttonText: "Learn More"
  }, {
    id: "service-4",
    number: "04.",
    title: "Motion Design",
    image: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/services%20mathew%20image%2004.png",
    text: "I bring designs to life with micro-interactions, complex scrolling effects, and fluid user-driven animations.",
    buttonText: "Learn More"
  }, {
    id: "service-5",
    number: "05.",
    title: "Product Design",
    image: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/services%20mathew%20image%2005.png",
    text: "I collaborate from concept to prototype, crafting viable, attractive digital products that solve actual business challenges.",
    buttonText: "Learn More"
  }],
  x = ({
    text: e
  }) => {
    let [n, a] = useState(!1);
    return <div onMouseEnter={() => a(!0)} onMouseLeave={() => a(!1)} className="relative flex items-center gap-[10px] cursor-pointer select-none group/btn w-fit">{<span className="text-[#EFEFEF] font-montserrat text-[18px] font-medium leading-[160%] tracking-[-0.36px] relative" style={{
        fontFamily: "'Montserrat', sans-serif"
      }}>{e}{<span className="absolute bottom-[-2px] left-0 w-full h-[1.5px] bg-[#EFEFEF] transform origin-left transition-transform duration-300 scale-x-0 group-hover/btn:scale-x-100" />}</span>}{<div className="w-[14px] h-[14px] flex items-center justify-center shrink-0">{<img src="https://cdn.jiro.build/Jahid/Random/Mathew/All%20SVG/arrow-up-right.svg" alt="" className="w-[14px] h-[14px] brightness-0 invert" animate={n ? {
          x: 3,
          y: -3,
          rotate: 45
        } : {
          x: 0,
          y: 0,
          rotate: 0
        }} transition={{
          type: "spring",
          stiffness: 350,
          damping: 15
        }} referrerPolicy="no-referrer" />}</div>}</div>;
  };
```

### File 5 of 12: /components/templates/uiux-designer-portfolio-mathew/Section05_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_X(...e) {
  return (0, o.twMerge)((0, r.clsx)(e));
}
function Comp_C({
  className: e,
  variant: s = "premium",
  showArrow: n = !0,
  children: a,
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
  return <button className={Comp_X("inline-flex items-center justify-center font-display font-semibold transition-all duration-200 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none text-white", {
    premium: "",
    primary: "bg-[#0B0B0D] border border-[#1b1b1f] hover:bg-[#121215] text-[#EFEFEF] rounded-full px-6 py-2.5",
    secondary: "bg-[#EFEFEF] hover:bg-[#dfdfdf] text-[#0B0B0D] rounded-full px-6 py-2.5",
    outline: "border border-[#27272a] hover:bg-[#18181b] text-[#EFEFEF] rounded-full px-6 py-2.5",
    ghost: "hover:bg-[#18181b] text-[#EFEFEF] rounded-full px-6 py-2.5"
  }[s], e)} style={"premium" === s ? r : void 0} variants={{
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
  }} initial="rest" whileHover="hover" whileTap="tap" {...l}>{"string" == typeof a ? <span className="inline-flex flex-row items-center font-display tracking-tight">{a.split("").map((e, s) => <span variants={{
        rest: {
          color: "#FFFFFF",
          y: 0
        },
        hover: {
          color: ["#FFFFFF", "#60A5FA", "#FFFFFF"],
          y: [0, -2, 0],
          transition: {
            duration: .5,
            delay: .035 * s,
            ease: "easeInOut"
          }
        }
      }} style={{
        display: "inline-block",
        whiteSpace: "pre"
      }}>{e}</span>)}</span> : a}{n && <div className="flex items-center justify-center w-[20px] h-[20px] shrink-0" variants={{
      rest: {
        rotate: 0,
        scale: 1,
        Comp_X: 0,
        y: 0
      },
      hover: {
        rotate: 45,
        scale: 1.18,
        Comp_X: 0,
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
      }}>{<line x1="7" y1="17" x2="17" y2="7" />}{<polyline points="7 7 17 7 17 17" />}</svg>}</div>}</button>;
}
let d = [{
  id: "proj-1",
  title: "Flakestake Platform",
  tags: "REBRANDING",
  imgUrl: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/mathew%20Card%20image%2001.png",
  isLarge: !1
}, {
  id: "proj-2",
  title: "Zynto - Agency Website",
  tags: "WEBSITE",
  imgUrl: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/mathew%20Card%20image%2002.png",
  isLarge: !0
}, {
  id: "proj-3",
  title: "Apex Analytics Board",
  tags: "FINTECH",
  imgUrl: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/mathew%20Card%20image%2003.png",
  isLarge: !0
}, {
  id: "proj-4",
  title: "Aura Brand Identity",
  tags: "BRANDING",
  imgUrl: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/mathew%20Card%20image%2004.png",
  isLarge: !1
}, {
  id: "proj-5",
  title: "Flakestake Mobile App",
  tags: "APPLICATION",
  imgUrl: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/mathew%20Card%20image%2005.png",
  isLarge: !1
}, {
  id: "proj-6",
  title: "Zexi Digital Interface",
  tags: "DEVELOPMENT",
  imgUrl: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/mathew%20Card%20image%2006.png",
  isLarge: !0
}];
function Comp_M({
  title: e,
  tags: l
}) {
  let r = useRef(null),
    {
      scrollYProgress: o
    } = (0, n.useScroll)({
      target: r,
      offset: ["start end", "center center", "end start"]
    }),
    Comp_X = (0, a.useTransform)(o, [.08, .28, .72, .92], [.15, 1, 1, .15]),
    Comp_C = (0, a.useTransform)(o, [.08, .28, .72, .92], [24, 0, 0, -24]),
    d = (0, a.useTransform)(o, [.08, .28, .72, .92], ["blur(4px)", "blur(0px)", "blur(0px)", "blur(4px)"]),
    p = e.split("");
  return <div ref={r} style={{
    opacity: Comp_X,
    y: Comp_C,
    filter: d
  }} className="flex flex-col gap-[2px] items-start w-full transform-gpu">{<h3 className="text-[#0B0B0D] text-[22px] md:text-[28px] lg:text-[32px] font-semibold leading-[130%] tracking-[-0.44px] flex flex-wrap" style={{
      fontFamily: "Syne, sans-serif"
    }}>{p.map((e, s) => <span initial={{
        opacity: 0,
        filter: "blur(6px)",
        y: 4
      }} whileInView={{
        opacity: 1,
        filter: "blur(0px)",
        y: 0
      }} viewport={{
        once: !0,
        margin: "-20px"
      }} transition={{
        duration: .6,
        delay: .015 * s,
        ease: "easeOut"
      }} className="inline-block">{" " === e ? " " : e}</span>)}</h3>}{<span className="text-[#0B0B0D]/80 text-[14px] lg:text-[16px] font-medium leading-[160%] tracking-[-0.32px]" style={{
      fontFamily: "Montserrat, sans-serif"
    }}>{l}</span>}</div>;
}
```

### File 6 of 12: /components/templates/uiux-designer-portfolio-mathew/Section06_Marquee.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_X(...e) {
  return (0, o.twMerge)((0, r.clsx)(e));
}
function Comp_C({
  percentage: e,
  isActive: i
}) {
  let n = parseInt(e, 10) || 0,
    [a, l] = useState(n);
  return s.default.useEffect(() => {
    if (i) {
      let e;
      if (0 === n) return;
      let t = performance.now(),
        s = i => {
          let a = Math.min((i - t) / 1e3, 1);
          l(Math.floor((1 - Math.pow(1 - a, 3)) * (n - 0) + 0)), a < 1 ? e = requestAnimationFrame(s) : l(n);
        };
      return e = requestAnimationFrame(s), () => cancelAnimationFrame(e);
    }
    l(n);
  }, [i, n]), <span>{a}%</span>;
}
let d = [{
  id: "skill-1",
  name: "Figma",
  percentage: "98%"
}, {
  id: "skill-2",
  name: "Adobe XD",
  percentage: "72%"
}, {
  id: "skill-3",
  name: "Frammer",
  percentage: "94%"
}, {
  id: "skill-4",
  name: "Prototyping",
  percentage: "92%"
}, {
  id: "skill-5",
  name: "Wireframing",
  percentage: "89%"
}, {
  id: "skill-6",
  name: "Photoshop",
  percentage: "96%"
}];
```

### File 7 of 12: /components/templates/uiux-designer-portfolio-mathew/Section07_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_C(...e) {
  return (0, o.twMerge)((0, r.clsx)(e));
}
let d = [{
    id: "testi-1",
    name: "Sammi Sinno",
    title: "CEO, Telus",
    ratingValue: "5.0",
    activeStarsCount: 5,
    testimonialText: "The UI/UX quality exceeded our expectations. From wireframes to the final interface, everything felt intuitive, professional, and user-focused. Communicate was smooth and the entire process was highly organized and seamless throughout.",
    company: "telus",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80"
  }, {
    id: "testi-2",
    name: "Marcus Vance",
    title: "Creative Director, Stripe",
    ratingValue: "4.0",
    activeStarsCount: 4,
    testimonialText: "Working with Mathew was a transformative experience for our digital product. His attention to precise spacing, refined typography, and sleek transitions brought our vision to life. The team's productivity increased after adopting his layouts.",
    company: "stripe",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80"
  }, {
    id: "testi-3",
    name: "Elena Rostova",
    title: "Product Head, Nike",
    ratingValue: "5.0",
    activeStarsCount: 5,
    testimonialText: "Matthew delivers absolute craftsmanship. Every pixel has a purpose, and the visual hierarchy is pristine. He has a unique talent for blending minimalist aesthetics with high performance. We look forward to partnering on future brand sprints.",
    company: "nike",
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&h=120&q=80"
  }, {
    id: "testi-4",
    name: "David Chen",
    title: "VP of Engineering, Google",
    ratingValue: "5.0",
    activeStarsCount: 5,
    testimonialText: "He possesses a rare combination of pure visual taste and clean, modular frontend engineering capability. The interactive elements are exceptionally polished, fast, responsive, and easy to maintain. Truly outstanding design craftsmanship.",
    company: "google",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&h=120&q=80"
  }, {
    id: "testi-5",
    name: "Sarah Jenkins",
    title: "Design Partner, Meta",
    ratingValue: "4.0",
    activeStarsCount: 4,
    testimonialText: "The layout consistency, micro-animations, and typographic pairing are world-class. He took complex dashboard parameters and streamlined them into a simplified, highly engaging workspace module. Our user metrics grew substantially post-launch.",
    company: "meta",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80"
  }, {
    id: "testi-6",
    name: "Amara Okoro",
    title: "Lead Curator, Vellum",
    ratingValue: "5.0",
    activeStarsCount: 5,
    testimonialText: "An incredibly detailed and comprehensive design toolkit. The execution of the motion mechanics in section transitions is incredibly sleek, keeping users completely engaged. He holds a standard of excellence that is rare nowadays.",
    company: "vellum",
    avatarUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&h=120&q=80"
  }],
  m = d.slice(0, 3),
  p = d.slice(3, 6);
function Comp_F({
  company: e,
  isActive: s
}) {
  let i = s ? "#EFEFEF" : "#0B0B0D";
  switch (e.toLowerCase()) {
    case "telus":
      return <svg width="120" height="32" viewBox="0 0 120 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 transition-colors duration-300">{<path d="M5 25C12 25 18 18 15 10C12 4 4 10 8 18C10 22 15 20 18 15" stroke={i} strokeWidth="1.6" strokeLinecap="round" opacity={s ? .95 : .7} />}{<text x="26" y="21" fontFamily="Montserrat, sans-serif" fontWeight="700" fontSize="15" letterSpacing="2" fill={i}>TELUS</text>}</svg>;
    case "stripe":
      return <svg width="100" height="32" viewBox="0 0 100 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 transition-colors duration-300">{<text x="5" y="22" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="18" fontStyle="italic" letterSpacing="-0.5" fill={i}>stripe</text>}</svg>;
    case "nike":
      return <svg width="70" height="32" viewBox="0 0 60 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 transition-colors duration-300">{<path d="M5 14C10 14 18 18 35 11C45 7 50 6 54 6C42 12 18 24 5 14Z" fill={i} />}</svg>;
    case "google":
      return <svg width="100" height="32" viewBox="0 0 100 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 transition-colors duration-300">{<text x="5" y="21" fontFamily="Montserrat, sans-serif" fontWeight="700" fontSize="16" letterSpacing="-0.5" fill={i}>Google</text>}</svg>;
    case "meta":
      return <svg width="90" height="32" viewBox="0 0 90 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 transition-colors duration-300">{<path d="M12 16C12 11 16 8 20 8C24 8 26 12 28 16C30 20 32 24 36 24C40 24 44 21 44 16C44 11 40 8 36 8C32 8 30 12 28 16C26 20 24 24 20 24C16 24 12 21 12 16Z" stroke={i} strokeWidth="2.5" fill="none" />}{<text x="50" y="21" fontFamily="Montserrat, sans-serif" fontWeight="700" fontSize="14" fill={i}>Meta</text>}</svg>;
    case "vellum":
      return <svg width="100" height="32" viewBox="0 0 100 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 transition-colors duration-300">{<text x="5" y="21" fontFamily="Courier New, monospace" fontWeight="bold" fontSize="16" letterSpacing="1" fill={i}>VELLUM</text>}</svg>;
    default:
      return null;
  }
}
function Comp_H({
  fillColor: e,
  className: s
}) {
  return <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" className={s}>{<path d="M1 20.7264C1 18.8731 1.30465 17.1086 1.91396 15.433C2.52327 13.732 3.3103 12.158 4.27504 10.7109C5.23977 9.23836 6.30607 7.9055 7.47391 6.71227C8.66714 5.51904 9.82229 4.50353 10.9394 3.66573C12.0818 2.80254 13.1227 2.14245 14.0621 1.68547C15.0268 1.22849 15.7757 1 16.3089 1C16.6643 1 16.842 1.12694 16.842 1.38082C16.842 1.73625 16.512 2.15515 15.8519 2.63752C15.2172 3.0945 14.4556 3.7165 13.567 4.50353C13.0339 4.96051 12.5007 5.49365 11.9676 6.10296C11.4344 6.68688 10.9647 7.32158 10.5585 8.00705C10.1523 8.69252 9.82229 9.42877 9.56841 10.2158C9.31453 10.9774 9.18759 11.7518 9.18759 12.5388C9.18759 13.6305 9.41608 14.5952 9.87306 15.433C10.3554 16.2708 10.8759 17.0959 11.4344 17.9083C12.0183 18.6953 12.5388 19.5078 12.9958 20.3456C13.4781 21.1834 13.7193 22.1481 13.7193 23.2398C13.7193 25.1946 13.1608 26.6925 12.0437 27.7334C10.952 28.7743 9.54302 29.2948 7.81664 29.2948C6.90268 29.2948 6.03949 29.1551 5.22708 28.8759C4.41467 28.5966 3.69111 28.1269 3.05642 27.4669C2.42172 26.7814 1.91396 25.8928 1.53315 24.8011C1.17772 23.7094 1 22.3512 1 20.7264ZM16.842 18.6319C16.842 17.1594 17.0197 15.7757 17.3752 14.481C17.7306 13.1862 18.1876 11.9929 18.7461 10.9013C19.3047 9.80959 19.9267 8.84485 20.6121 8.00705C21.323 7.14386 22.0085 6.42031 22.6685 5.83639C23.3286 5.22708 23.9379 4.7701 24.4965 4.46544C25.0804 4.1354 25.5247 3.97038 25.8293 3.97038C26.1848 3.97038 26.3625 4.1481 26.3625 4.50353C26.3625 4.80818 26.1721 5.16361 25.7913 5.56982C25.4358 5.97602 25.0296 6.45839 24.5726 7.01692C24.1157 7.55007 23.6968 8.19746 23.3159 8.9591C22.9605 9.69534 22.7828 10.5585 22.7828 11.5487C22.7828 12.5642 23.0494 13.4147 23.5825 14.1001C24.141 14.7856 24.7377 15.4457 25.3724 16.0804C26.0324 16.6897 26.6291 17.3371 27.1622 18.0226C27.7207 18.708 28 19.5585 28 20.574C28 21.158 27.8858 21.7546 27.6573 22.3639C27.4542 22.9478 27.1368 23.481 26.7052 23.9633C26.299 24.4457 25.7786 24.8392 25.1439 25.1439C24.5346 25.4231 23.8237 25.5628 23.0113 25.5628C22.0465 25.5628 21.1834 25.385 20.4217 25.0296C19.6601 24.6742 19.0127 24.1918 18.4795 23.5825C17.9464 22.9732 17.5402 22.2496 17.2609 21.4118C16.9817 20.5487 16.842 19.622 16.842 18.6319Z" fill={e} />}</svg>;
}
function Comp_U({
  card: e,
  isHovered: s,
  onHover: i,
  onLeave: n
}) {
  return <div id={`card-${e.id}`} onMouseEnter={i} onMouseLeave={n} className={Comp_C("testimonial-card select-none flex flex-col cursor-pointer transition-all duration-300 transform-gpu", "w-[305px] sm:w-[480px] md:w-[600px] lg:w-[644px] p-5 sm:p-6 md:p-8 flex-shrink-0 outline-none select-none", s ? "bg-[#0B0B0D] border-[1px] border-[#0B0B0D] text-[#EFEFEF]" : "bg-[#FFF] border-[1px] border-[#0B0B0D]/10 text-[#0B0B0D]")} style={{
    boxShadow: s ? "0 20px 40px rgba(11,11,13,0.15)" : "none"
  }}>{<div className="flex justify-between items-center w-full">{<Comp_H fillColor={s ? "rgba(239, 239, 239, 0.80)" : "#D9D9D9"} className="w-5 h-5 sm:w-6 sm:h-6 md:w-[30px] md:h-[30px] transition-all duration-300" />}{<div className="flex items-center gap-1.5 sm:gap-2 md:gap-3">{<span className="font-bold text-[16px] sm:text-[20px] md:text-[24px] leading-none tracking-tight transition-colors duration-300" style={{
          fontFamily: "Montserrat, sans-serif"
        }}>{e.ratingValue}</span>}{<div className="flex items-center gap-0.5 sm:gap-1 bh-stars">{(() => {
            let i = [];
            for (let n = 1; n <= 5; n++) {
              let a = "#F3C730";
              n > e.activeStarsCount && (a = s ? "#727273" : "#D9D9D9"), i.push(<Star fill={a} stroke={a} className="w-3.5 h-3.5 sm:w-[15px] sm:h-[15px] md:w-5 md:h-5 transition-colors duration-300" />);
            }
            return i;
          })()}</div>}</div>}</div>}{<p className={Comp_C("w-full text-left font-normal leading-[140%] tracking-tight self-stretch text-ellipsis overflow-hidden mt-[24px] transition-colors duration-300", "text-[15px] sm:text-[16px] md:text-[20px] lg:text-[22px]", s ? "text-[#EFEFEF]" : "text-[#0B0B0D]")} style={{
      fontFamily: "Syne, sans-serif",
      display: "-webkit-box",
      WebkitLineClamp: "5",
      WebkitBoxOrient: "vertical"
    }}>“{e.testimonialText}”</p>}{<div className={Comp_C("h-[1px] w-full mt-[48px] transition-colors duration-300")} style={{
      backgroundColor: s ? "rgba(239, 239, 239, 0.15)" : "rgba(11, 11, 13, 0.10)"
    }} />}{<div className="flex justify-between items-center w-full py-1 mt-[24px]">{<div className="flex items-center gap-3 sm:gap-4">{<div className="w-[38px] h-[38px] sm:w-[48px] sm:h-[48px] md:w-[60px] md:h-[60px] overflow-hidden flex-shrink-0 bg-neutral-200">{<img src={e.avatarUrl} alt={e.name} className={Comp_C("w-full h-full object-cover transition-all duration-500", s ? "grayscale-0 scale-105" : "grayscale contrast-[1.05]")} referrerPolicy="no-referrer" />}</div>}{<div className="flex flex-col gap-0.5 sm:gap-1 items-start">{<span className="font-semibold text-[13px] sm:text-[15px] md:text-[18px] leading-tight transition-colors duration-300" style={{
            fontFamily: "Montserrat, sans-serif"
          }}>{e.name}</span>}{<span className={Comp_C("text-[11px] sm:text-[12px] md:text-[14px] font-normal leading-tight transition-all duration-300", s ? "text-[#EFEFEF]/80" : "text-[#0B0B0D]/80")} style={{
            fontFamily: "Montserrat, sans-serif"
          }}>{e.title}</span>}</div>}</div>}{<div className="hidden sm:flex items-center ml-4">{<Comp_F company={e.company} isActive={s} />}</div>}</div>}</div>;
}
```

### File 8 of 12: /components/templates/uiux-designer-portfolio-mathew/Section08_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_X(...e) {
  return (0, o.twMerge)((0, r.clsx)(e));
}
let c = [{
  id: "award-1",
  title: "Best UI Experience",
  subheading: "by AWWWARDS",
  year: "2024"
}, {
  id: "award-2",
  title: "Top Web Design Project",
  subheading: "by CSS Design Awards",
  year: "2023"
}, {
  id: "award-3",
  title: "Creative Design Recognition",
  subheading: "by Behance Curated",
  year: "2024"
}, {
  id: "award-4",
  title: "UI/UX Excellence Award",
  subheading: "by FWA (Favourite Website Awards)",
  year: "2022"
}];
```

### File 9 of 12: /components/templates/uiux-designer-portfolio-mathew/Section09_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_C(...e) {
  return (0, x.twMerge)((0, o.clsx)(e));
}
let d = [{
  id: "price-1",
  title: "Landing Pages",
  subheading: "Perfect for small business and startups.",
  urgencyDays: "4-6 days",
  monthlyPrice: "499",
  annualPrice: "399",
  billedAs: "Project",
  features: [{
    text: "1 Landing Page",
    included: !0
  }, {
    text: "Design and Development",
    included: !0
  }, {
    text: "Responsive Layout",
    included: !0
  }, {
    text: "Access Design Resources",
    included: !0
  }, {
    text: "Projects Management",
    included: !1
  }, {
    text: "Pause or Cancel Anytime",
    included: !1
  }, {
    text: "Email Support",
    included: !1
  }]
}, {
  id: "price-2",
  title: "Full Website",
  subheading: "Advanced tools for growing teams.",
  urgencyDays: "2 - 3 weeks",
  monthlyPrice: "1299",
  annualPrice: "1099",
  billedAs: "Project",
  features: [{
    text: "3-5 Pages Website",
    included: !0
  }, {
    text: "Design and Development",
    included: !0
  }, {
    text: "15-20 Days Delivery",
    included: !0
  }, {
    text: "Access Design Resources",
    included: !0
  }, {
    text: "Full Projects Management",
    included: !0
  }, {
    text: "Pause or Cancel Anytime",
    included: !0
  }, {
    text: "Email Support 24/7",
    included: !0
  }]
}];
```

### File 10 of 12: /components/templates/uiux-designer-portfolio-mathew/Section10_Footer.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_R(...e) {
  return (0, l.twMerge)((0, a.clsx)(e));
}
function Comp_O({
  className: e,
  variant: s = "premium",
  showArrow: n = !0,
  children: a,
  ...l
}) {
  let x = {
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
  return <button className={Comp_R("inline-flex items-center justify-center font-display font-semibold transition-all duration-200 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none text-white", {
    premium: "",
    primary: "bg-[#0B0B0D] border border-[#1b1b1f] hover:bg-[#121215] text-[#EFEFEF] rounded-full px-6 py-2.5",
    secondary: "bg-[#EFEFEF] hover:bg-[#dfdfdf] text-[#0B0B0D] rounded-full px-6 py-2.5",
    outline: "border border-[#27272a] hover:bg-[#18181b] text-[#EFEFEF] rounded-full px-6 py-2.5",
    ghost: "hover:bg-[#18181b] text-[#EFEFEF] rounded-full px-6 py-2.5"
  }[s], e)} style={"premium" === s ? x : void 0} variants={{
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
  }} initial="rest" whileHover="hover" whileTap="tap" {...l}>{"string" == typeof a ? <span className="inline-flex flex-row items-center font-display tracking-tight">{a.split("").map((e, s) => <span variants={{
        rest: {
          color: "#FFFFFF",
          y: 0
        },
        hover: {
          color: ["#FFFFFF", "#60A5FA", "#FFFFFF"],
          y: [0, -2, 0],
          transition: {
            duration: .5,
            delay: .035 * s,
            ease: "easeInOut"
          }
        }
      }} style={{
        display: "inline-block",
        whiteSpace: "pre"
      }}>{e}</span>)}</span> : a}{n && <div className="flex items-center justify-center w-[20px] h-[20px] shrink-0" variants={{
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
      }}>{<line x1="7" y1="17" x2="17" y2="7" />}{<polyline points="7 7 17 7 17 17" />}</svg>}</div>}</button>;
}
let x = [{
  id: "faq-1",
  question: "What Services Do You Offer?",
  answer: "Blending creativity and functionality, I design user-focused digital products and responsive websites that not only look stunning but also deliver."
}, {
  id: "faq-2",
  question: "Can You Update My Existing Website?",
  answer: "Yes, I can audit your current website and redesign/rebuild it to improve user experience, SEO, performance, and modern visual branding."
}, {
  id: "faq-3",
  question: "Will My Website Be Mobile-Friendly?",
  answer: "Absolutely. Every single layout I design is native responsive, meaning it automatically aligns beautifully to any screen size (mobile, tablet, desktop)."
}, {
  id: "faq-4",
  question: "How Much Does A New Website Cost?",
  answer: "Pricing varies based on your design/scope needs. Landing pages start at $499, and comprehensive multi-page websites start at $1299."
}, {
  id: "faq-5",
  question: "How Fast Can You Deliver?",
  answer: "Typically development takes around 4-6 days for landing pages, and 2-3 weeks for full custom-coded websites, maintaining the absolute highest standard."
}];
```

### File 11 of 12: /components/templates/uiux-designer-portfolio-mathew/Section11_Footer.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_R({
  name: e,
  url: a
}) {
  let [l, o] = useState(!1);
  return <a href={a} target="_blank" rel="noopener noreferrer" onMouseEnter={() => o(!0)} onMouseLeave={() => o(!1)} className="inline-flex items-center relative py-1 focus:outline-none select-none cursor-pointer group">{<div className="flex items-center gap-[6px]">{<span className="text-[#EFEFEF] text-[18px] sm:text-[24px] font-medium leading-[140%] transition-colors duration-300 group-hover:text-white relative pb-[2px]" style={{
        fontFamily: "'Syne', sans-serif"
      }}>{e}{<span className="absolute bottom-0 left-0 w-full h-[1px] bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />}</span>}{<div className="w-4 h-4 flex items-center justify-center overflow-hidden relative">{<AnimatePresence mode="wait">{<img src={l ? "https://cdn.jiro.build/Jahid/Random/Mathew/All%20SVG/CTA%20arrow-up%20mathew.svg" : "https://cdn.jiro.build/Jahid/Random/Mathew/All%20SVG/CTA%20arrow%20mathew.svg"} animate={{
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1
          }} initial={{
            opacity: 0,
            x: l ? -8 : 8,
            y: l ? 8 : -8,
            scale: .82
          }} exit={{
            opacity: 0,
            x: l ? 8 : -8,
            y: l ? -8 : 8,
            scale: .82
          }} transition={{
            duration: .22,
            ease: [.16, 1, .3, 1]
          }} className="w-4 h-4 object-contain brightness-100 min-w-[16px] min-h-[16px]" referrerPolicy="no-referrer" alt="" />}</AnimatePresence>}</div>}</div>}</a>;
}
```

### File 12 of 12: /components/templates/uiux-designer-portfolio-mathew/Section12_Footer.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

export default (function ({
    className: e
  }) {
    let a = "Alexander";
    return <footer id="footer" className={function (...e) {
      return (0, l.twMerge)((0, s.clsx)(e));
    }("w-full bg-[#0B0B0D] overflow-hidden select-none relative pt-[80px] sm:pt-[100px] md:pt-[120px] pb-[32px] px-4 sm:px-8 md:px-[64px] border-t border-[#39393A] flex flex-col items-center gap-[48px] sm:gap-[60px]", e)}>{<style dangerouslySetInnerHTML={{
        __html: `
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
      `
      }} />}{<style dangerouslySetInnerHTML={{
        __html: `
            .footer-stroke-text {
              color: #0C0C0E;
              -webkit-text-stroke-color: #454545;
              -webkit-text-stroke-width: 4px;
              font-family: 'Syne', sans-serif;
              paint-order: stroke fill;
            }
          `
      }} />}{<div className="w-full max-w-[1312px] mx-auto flex flex-col items-center gap-[48px] sm:gap-[60px]">{<div className="w-full flex flex-col items-center justify-center -gap-[5px] sm:-gap-[10px] select-none">{<h2 className="footer-stroke-text font-extrabold text-center leading-[110%] tracking-[-1.56px] select-none w-full max-w-[1312px] text-[38px] xs:text-[50px] sm:text-[68px] md:text-[84px] lg:text-[124px] xl:text-[156px] whitespace-nowrap" style={{
            fontStyle: "normal"
          }}>{a.split("").map((e, s) => <motion.span initial={{
              opacity: 0,
              y: 30
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: !0,
              margin: "-50px"
            }} transition={{
              duration: .8,
              delay: .04 * s,
              ease: [.16, 1, .3, 1]
            }} className="inline-block">{e}</motion.span>)}</h2>}{<h2 className="footer-stroke-text font-extrabold text-center leading-[110%] tracking-[-1.56px] select-none w-full max-w-[1088px] text-[38px] xs:text-[50px] sm:text-[68px] md:text-[84px] lg:text-[124px] xl:text-[156px] whitespace-nowrap" style={{
            fontStyle: "normal"
          }}>{"Mathew".split("").map((e, s) => <motion.span initial={{
              opacity: 0,
              y: 30
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: !0,
              margin: "-50px"
            }} transition={{
              duration: .8,
              delay: (a.length + s) * .04,
              ease: [.16, 1, .3, 1]
            }} className="inline-block">{e}</motion.span>)}</h2>}</div>}{<div className="w-full flex flex-col items-center self-stretch gap-[32px]">{<motion.div initial={{
            scaleX: 0
          }} whileInView={{
            scaleX: 1
          }} viewport={{
            once: !0
          }} transition={{
            duration: 1,
            ease: [.16, 1, .3, 1]
          }} className="w-full h-[1px] bg-[#39393A]" />}{<div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 md:px-6">{<p className="text-[#A5A5A5] text-[14px] sm:text-[16px] font-medium leading-[160%] text-center md:text-left select-none" style={{
              fontFamily: "'Montserrat', sans-serif",
              fontStyle: "normal"
            }}>© 2026 Alexander Mathew</p>}{<p className="text-[#A5A5A5] text-[14px] sm:text-[16px] font-normal leading-[160%] text-center md:text-right select-none flex items-center justify-center gap-[6px]" style={{
              fontFamily: "'Montserrat', sans-serif",
              fontStyle: "normal"
            }}>{<span>Made by</span>}{<a href="https://jiro.build/" target="_blank" rel="noopener noreferrer" className="text-[#EFEFEF] font-semibold hover:text-white transition-colors duration-300 relative py-[1px] group">Jiro.Build{<span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#EFEFEF] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />}</a>}</p>}</div>}</div>}</div>}</footer>;
  });
```

### Install Dependencies:
(no external dependencies required)

### Update /app/page.tsx:

Replace the contents of /app/page.tsx with:

```tsx
"use client";

import Section01_HeaderHero from "@/components/templates/uiux-designer-portfolio-mathew/Section01_HeaderHero";
import Section02_About from "@/components/templates/uiux-designer-portfolio-mathew/Section02_About";
import Section03_Content from "@/components/templates/uiux-designer-portfolio-mathew/Section03_Content";
import Section04_Services from "@/components/templates/uiux-designer-portfolio-mathew/Section04_Services";
import Section05_Works from "@/components/templates/uiux-designer-portfolio-mathew/Section05_Works";
import Section06_Marquee from "@/components/templates/uiux-designer-portfolio-mathew/Section06_Marquee";
import Section07_Testimonials from "@/components/templates/uiux-designer-portfolio-mathew/Section07_Testimonials";
import Section08_Works from "@/components/templates/uiux-designer-portfolio-mathew/Section08_Works";
import Section09_Works from "@/components/templates/uiux-designer-portfolio-mathew/Section09_Works";
import Section10_Footer from "@/components/templates/uiux-designer-portfolio-mathew/Section10_Footer";
import Section11_Footer from "@/components/templates/uiux-designer-portfolio-mathew/Section11_Footer";
import Section12_Footer from "@/components/templates/uiux-designer-portfolio-mathew/Section12_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Content />
      <Section04_Services />
      <Section05_Works />
      <Section06_Marquee />
      <Section07_Testimonials />
      <Section08_Works />
      <Section09_Works />
      <Section10_Footer />
      <Section11_Footer />
      <Section12_Footer />
    </main>
  );
}

```

### Rules:
- Copy each file EXACTLY as provided
- Do NOT modify, refactor, or rename anything
- Do NOT change any Tailwind classes
- Do NOT add features or "improvements"
- Just create the 12 files and update page.tsx