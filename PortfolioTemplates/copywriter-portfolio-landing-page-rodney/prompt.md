## Add Template: Copywriter Portfolio Landing Page Rodney

### File 1 of 8: /components/templates/copywriter-portfolio-landing-page-rodney/Section01_HeaderHero.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

function p({
    className: e = "",
    size: s = 64
  }) {
    return <motion.div id="feather-quill-wrapper" className={`relative flex items-center justify-center ${e}`} style={{
      width: s,
      height: s
    }} whileHover={{
      rotate: [0, -6, 6, -3, 0],
      scale: 1.08,
      transition: {
        duration: .6,
        ease: "easeInOut"
      }
    }}>{<svg id="feather-quill-svg" width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#161F1C]" preserveAspectRatio="xMidYMid meet">{<path d="M53.6705 0.579342C54.7968 0.393779 57.3294 0.483009 58.1108 1.40002C59.1152 2.57905 58.989 5.52933 58.9458 7.0095C58.8922 9.25056 58.4273 11.4638 57.5723 13.5436C56.3702 16.41 55.1649 17.3715 52.095 17.7182C48.9882 18.0692 45.8636 18.8933 43.5309 21.0527C45.3577 21.0946 52.2843 20.4242 53.6031 21.4055C53.7241 21.4956 53.7441 21.5411 53.7462 21.6927C53.7556 22.2686 53.1393 23.1318 52.8386 23.596C50.9034 26.5713 44.3113 33.7254 41.0604 34.8047C40.1665 35.1015 39.2221 35.2737 38.2881 35.3958C36.8473 35.584 32.0252 35.6863 31.0881 36.7965C30.9746 36.9312 31.0177 36.9609 31.0334 37.1234C32.1241 38.1815 37.5372 38.1343 39.1663 38.3913C39.3335 38.4177 39.3041 38.4704 39.3798 38.6208C39.1821 39.4178 36.3036 42.3476 35.5905 43.0741C30.7989 47.9565 25.5099 48.0226 19.0325 47.968C18.1984 49.1332 17.3948 50.3647 16.597 51.5573C17.2041 52.1201 22.9762 56.3023 22.9161 56.57C22.2593 59.4995 19.596 60.1653 17.2695 58.0153C16.8199 57.5998 14.8778 56.3038 14.2448 55.8632C13.4195 57.141 10.0128 62.8824 9.17575 63.3033C8.73098 63.5215 8.21637 63.5596 7.74289 63.4104C7.43053 63.3105 7.08631 63.0995 6.95506 62.7908C6.48684 61.6906 10.1041 54.5767 10.7436 53.1628C9.03587 51.5306 6.99418 49.75 5.71225 47.7918C4.81514 46.4216 6.18447 43.5447 7.55148 42.9423C8.05809 42.9988 8.54493 43.7364 8.86455 44.1284C10.0112 45.5345 11.2031 46.8987 12.3966 48.2664C12.3875 49.0953 12.2605 50.4377 13.4072 50.4149C14.4649 49.8326 18.542 43.6009 19.5258 42.2039C24.9228 34.6686 30.4308 27.4182 36.7295 20.5637C38.9181 18.1825 41.1572 15.8471 43.4468 13.5596C44.4901 12.5199 47.2687 9.87991 48.0648 8.80852C46.7733 9.31622 44.6562 10.755 43.5288 11.6385C34.4126 18.7799 26.9192 27.9346 20.177 37.1948C19.3256 38.364 14.6516 45.3351 14.3036 45.575C14.2516 45.5356 14.1997 45.4963 14.1478 45.4569C10.7856 39.3049 12.156 32.1269 17.0925 27.1573C17.4023 28.2768 18.1018 30.64 19.0341 31.336C19.9524 31.3326 19.8934 28.3755 19.9786 27.6492C20.1081 26.6054 20.2942 25.5691 20.5362 24.5446C21.6005 20.1845 24.9418 16.7373 28.2601 13.8033C28.3074 15.721 28.2264 17.0809 29.3623 18.7009L29.3949 18.6691C31.3752 16.7233 30.8063 12.7301 32.8571 10.478C37.6813 5.18125 46.6619 1.29257 53.6705 0.579342Z" fill="currentColor" />}</svg>}</motion.div>;
  }
  let m = [{
    label: "Selected Works",
    count: "08",
    href: "#works"
  }, {
    label: "Copywriting Services",
    count: "04",
    href: "#services"
  }, {
    label: "The Manifesto",
    count: "01",
    href: "#manifesto"
  }, {
    label: "About Rodney",
    count: "02",
    href: "#about"
  }, {
    label: "Contact & Inquiries",
    count: "03",
    href: "#contact"
  }];
  function h({
    isOpen: e,
    onClose: s
  }) {
    return <AnimatePresence>{e && <div className="fixed inset-0 z-50 overflow-hidden">{<motion.div id="menu-backdrop" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} onClick={s} className="absolute inset-0 bg-[#161F1C]/75 backdrop-blur-md" />}{<motion.div id="menu-drawer-panel" initial={{
          x: "100%"
        }} animate={{
          x: 0
        }} exit={{
          x: "100%"
        }} transition={{
          duration: .45,
          ease: [.22, 1, .36, 1]
        }} className="absolute right-0 top-0 bottom-0 w-full max-w-lg bg-[#161F1C] text-[#F8F8EF] border-l border-[#F8F8EF]/15 p-6 md:p-10 flex flex-col justify-between shadow-2xl z-10">{<div className="flex items-center justify-between pb-6 border-b border-[#F8F8EF]/10">{<div className="flex items-center gap-2">{<span className="w-2.5 h-2.5 rounded-full bg-[#BAEB7E]" />}{<span className="font-oswald uppercase text-sm tracking-widest text-[#F8F8EF]/80">Navigation Directory</span>}</div>}{<button id="btn-close-menu" onClick={s} className="p-2 border border-[#F8F8EF]/20 rounded-md hover:bg-[#BAEB7E] hover:text-[#161F1C] transition-colors cursor-pointer" aria-label="Close menu">{<n.X className="w-5 h-5" />}</button>}</div>}{<div className="py-8 space-y-3">{m.map((e, i) => <motion.a id={`menu-item-${i}`} href={e.href} onClick={s} initial={{
              opacity: 0,
              x: 20
            }} animate={{
              opacity: 1,
              x: 0
            }} transition={{
              delay: .1 + .06 * i,
              duration: .35
            }} className="group flex items-center justify-between py-3 border-b border-[#F8F8EF]/10 hover:border-[#BAEB7E] transition-all">{<div className="flex items-baseline gap-3">{<span className="font-mono text-xs text-[#BAEB7E] opacity-70 group-hover:opacity-100">/{e.count}</span>}{<span className="font-oswald text-2xl md:text-3xl uppercase tracking-tight text-[#F8F8EF] group-hover:text-[#BAEB7E] group-hover:translate-x-2 transition-all">{e.label}</span>}</div>}{<c.ArrowUpRight className="w-5 h-5 text-[#F8F8EF]/40 group-hover:text-[#BAEB7E] group-hover:rotate-45 transition-all" />}</motion.a>)}</div>}{<div className="pt-6 border-t border-[#F8F8EF]/10 space-y-4">{<div className="flex items-center justify-between text-xs text-[#F8F8EF]/60 font-inter-tight">{<span>Location: New York / Remote</span>}{<span>{"Response Time: < 24h"}</span>}</div>}{<div className="p-4 bg-[#F8F8EF]/5 border border-[#F8F8EF]/10 rounded-md flex items-center justify-between">{<div>{<div className="text-xs uppercase font-oswald text-[#BAEB7E] tracking-wider mb-0.5">Direct Inquiry</div>}{<div className="font-mono text-xs text-[#F8F8EF]">rodney@moorecopy.com</div>}</div>}{<a href="mailto:rodney@moorecopy.com" className="px-3 py-1.5 bg-[#BAEB7E] text-[#161F1C] font-oswald text-xs uppercase tracking-wider rounded hover:bg-[#a5d769] transition-colors">Say Hello</a>}</div>}</div>}</motion.div>}</div>}</AnimatePresence>;
  }
  function u({
    isOpen: e,
    onClose: x
  }) {
    let [p, m] = useState(!1);
    return <AnimatePresence>{e && <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">{<motion.div id="availability-backdrop" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} onClick={x} className="absolute inset-0 bg-[#161F1C]/70 backdrop-blur-sm" />}{<motion.div id="availability-modal-card" initial={{
          opacity: 0,
          scale: .94,
          y: 20
        }} animate={{
          opacity: 1,
          scale: 1,
          y: 0
        }} exit={{
          opacity: 0,
          scale: .94,
          y: 20
        }} transition={{
          duration: .35,
          ease: [.22, 1, .36, 1]
        }} className="relative w-full max-w-lg bg-[#F8F8EF] text-[#161F1C] border border-[#161F1C] rounded-[8px] p-6 md:p-8 shadow-2xl z-10 overflow-hidden">{<div className="flex items-center justify-between pb-4 border-b border-[#161F1C]/15">{<div className="flex items-center gap-3">{<div className="relative w-8 h-8 rounded-full overflow-hidden border border-[#161F1C]/30 flex-shrink-0">{<style src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" alt="Rodney Moore Avatar" fill={!0} sizes="32px" className="object-cover" referrerPolicy="no-referrer" />}{<span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#BAEB7E] border-2 border-[#F8F8EF] rounded-full" />}</div>}{<div>{<h3 className="font-oswald text-xl uppercase tracking-tight text-[#161F1C]">Booking Status</h3>}{<div className="flex items-center gap-1.5 text-xs text-[#161F1C]/70 font-inter-tight">{<span className="inline-block w-2 h-2 rounded-full bg-[#BAEB7E] animate-pulse" />}Available for Q3 / Q4 projects</div>}</div>}</div>}{<button id="btn-close-availability" onClick={x} className="w-8 h-8 rounded-md border border-[#161F1C]/20 flex items-center justify-center hover:bg-[#161F1C] hover:text-[#F8F8EF] transition-colors cursor-pointer" aria-label="Close modal">{<n.X className="w-4 h-4" />}</button>}</div>}{<div className="py-5 space-y-4 font-inter-tight">{<p className="text-sm text-[#161F1C]/85 leading-relaxed">I am actively taking on select brand copy, conversion copywriting, launch campaigns, and product narrative engagements.</p>}{<div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">{<div className="p-3 bg-[#161F1C]/5 border border-[#161F1C]/10 rounded-md">{<div className="text-[#161F1C]/60 font-medium mb-1">Turnaround</div>}{<div className="font-semibold text-[#161F1C]">1–2 Weeks Sprints</div>}</div>}{<div className="p-3 bg-[#161F1C]/5 border border-[#161F1C]/10 rounded-md">{<div className="text-[#161F1C]/60 font-medium mb-1">Timezone</div>}{<div className="font-semibold text-[#161F1C]">EST / Global Remote</div>}</div>}</div>}{<div className="pt-2">{<div className="flex items-center justify-between p-3 bg-[#161F1C] text-[#F8F8EF] rounded-md">{<div className="flex items-center gap-2">{<o.Mail className="w-4 h-4 text-[#BAEB7E]" />}{<span className="font-mono text-xs text-[#F8F8EF]">rodney@moorecopy.com</span>}</div>}{<button id="btn-copy-email" onClick={() => {
                  navigator.clipboard.writeText("rodney@moorecopy.com"), m(!0), setTimeout(() => m(!1), 2e3);
                }} className="flex items-center gap-1 text-xs px-2.5 py-1 bg-[#BAEB7E] text-[#161F1C] font-oswald uppercase tracking-wider font-semibold rounded hover:bg-[#a6d86a] transition-all cursor-pointer">{p ? <React.Fragment>{<d.Check className="w-3.5 h-3.5" />}Copied</React.Fragment> : <React.Fragment>{<l.Copy className="w-3.5 h-3.5" />}Copy</React.Fragment>}</button>}</div>}</div>}</div>}{<div className="pt-3 border-t border-[#161F1C]/15 flex items-center justify-end gap-3">{<button id="btn-modal-dismiss" onClick={x} className="px-4 py-2 text-xs font-oswald uppercase tracking-wider text-[#161F1C]/70 hover:text-[#161F1C] transition-colors cursor-pointer">Close</button>}{<a id="btn-schedule-call" href="mailto:rodney@moorecopy.com?subject=Project%20Inquiry%20for%20Rodney%20Moore" className="flex items-center gap-1.5 px-4 py-2 bg-[#161F1C] text-[#F8F8EF] font-oswald uppercase text-xs tracking-wider rounded border border-[#161F1C] hover:bg-[#BAEB7E] hover:text-[#161F1C] transition-all">Start a Project{<c.ArrowUpRight className="w-3.5 h-3.5" />}</a>}</div>}</motion.div>}</div>}</AnimatePresence>;
  }
  function f({
    text: e = "RODNEY MOORE",
    speed: r = 90,
    initialDelay: i = 350
  }) {
    let [a, n] = useState(""),
      [o, l] = useState(!1);
    return useEffect(() => {
      let t,
        s = 0;
      return t = setTimeout(() => {
        let t = setInterval(() => {
          s < e.length ? (n(e.slice(0, s + 1)), s++) : (l(!0), clearInterval(t));
        }, r);
        return () => clearInterval(t);
      }, i), () => clearTimeout(t);
    }, [e, r, i]), <span className="inline-flex items-center justify-center">{<span>{a}</span>}{<span className={`inline-block w-[4px] sm:w-[5px] md:w-[6px] h-[0.82em] bg-[#161F1C] ml-1.5 md:ml-2 align-baseline transition-opacity duration-200 ${o ? "animate-pulse" : "opacity-100"}`} />}</span>;
  }
  let g = {
      hidden: {
        opacity: 0
      },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: .18,
          delayChildren: .1
        }
      },
      exit: {
        opacity: 0,
        transition: {
          staggerChildren: .08,
          staggerDirection: -1
        }
      }
    },
    b = {
      hidden: {
        opacity: 0,
        y: 28,
        filter: "blur(4px)"
      },
      visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
          duration: .85,
          ease: [.22, 1, .36, 1]
        }
      },
      exit: {
        opacity: 0,
        y: 15,
        filter: "blur(3px)",
        transition: {
          duration: .45,
          ease: "easeInOut"
        }
      }
    },
    w = {
      hidden: {
        opacity: 0,
        y: -16
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: .7,
          ease: [.22, 1, .36, 1]
        }
      },
      exit: {
        opacity: 0,
        y: -10,
        transition: {
          duration: .35
        }
      }
    };
  function v({
    onOpenMenu: e,
    onOpenAvailability: s,
    onDismiss: i
  }) {
    return <div id="header-1st-outer-container" className="relative flex flex-col items-center justify-center w-full h-[100dvh] bg-[#161F1C] p-[5px] box-border select-none shadow-[0_20px_50px_rgba(0,0,0,0.4)]">{<motion.div id="header-inner-container" initial="hidden" animate="visible" exit="exit" variants={g} className="relative flex flex-col items-center justify-center w-full h-full bg-[#F8F8EF] rounded-[10px] overflow-hidden grain-overlay">{<motion.nav id="header-navigation" variants={w} className="absolute top-[20px] sm:top-[24px] left-[16px] right-[16px] sm:left-[24px] sm:right-[24px] md:left-[32px] md:right-[32px] flex items-center justify-between z-20">{<motion.button id="btn-available-for-work" type="button" onClick={s} whileHover={{
            scale: 1.02,
            y: -1
          }} whileTap={{
            scale: .98
          }} className="box-border flex flex-row items-center h-[42px] px-[8px] sm:px-[12px] md:px-[16px] pl-[8px] gap-[8px] md:gap-[10px] bg-[#F8F8EF] border border-[#161F1C] rounded-[4px] cursor-pointer hover:bg-[#161F1C] hover:text-[#F8F8EF] group transition-colors duration-200" aria-label="Available for Work status">{<div className="relative w-[24px] h-[24px] rounded-[4px] overflow-hidden bg-[#161F1C]/10 flex-shrink-0">{<style src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80" alt="Rodney Moore" fill={!0} sizes="24px" className="object-cover rounded-[4px]" priority={!0} referrerPolicy="no-referrer" />}{<span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#BAEB7E] border border-[#161F1C]" />}</div>}{<span className="font-oswald font-medium text-[16px] sm:text-[18px] md:text-[22px] leading-none tracking-[-0.04em] text-[#161F1C] group-hover:text-[#F8F8EF] whitespace-nowrap uppercase">Available for Work</span>}</motion.button>}{<motion.button id="btn-menu-toggle" type="button" onClick={e} whileHover={{
            scale: 1.02,
            y: -1
          }} whileTap={{
            scale: .98
          }} className="box-border flex flex-row items-center h-[42px] px-[12px] md:px-[16px] pl-[12px] md:pl-[16px] gap-[8px] md:gap-[10px] bg-[#F8F8EF] border border-[#161F1C] rounded-[4px] cursor-pointer hover:bg-[#161F1C] hover:text-[#F8F8EF] group transition-colors duration-200" aria-label="Open Navigation Menu">{<span className="font-oswald font-medium text-[16px] sm:text-[18px] md:text-[22px] leading-none tracking-[-0.04em] text-[#161F1C] group-hover:text-[#F8F8EF] whitespace-nowrap uppercase">MENU</span>}{<div className="relative w-[24px] h-[24px] flex flex-col justify-center items-center gap-[4px] flex-shrink-0">{<span className="w-[18px] h-[2px] bg-[#161F1C] group-hover:bg-[#F8F8EF] rounded-full transition-colors duration-200" />}{<span className="w-[18px] h-[2px] bg-[#161F1C] group-hover:bg-[#F8F8EF] rounded-full transition-colors duration-200" />}{<span className="w-[18px] h-[2px] bg-[#161F1C] group-hover:bg-[#F8F8EF] rounded-full transition-colors duration-200" />}</div>}</motion.button>}</motion.nav>}{<div id="header-middle-content" className="relative flex flex-col items-center justify-center px-4 sm:px-6 w-full max-w-[900px] text-center z-10 my-auto">{<motion.div id="feather-quill-container" variants={b} className="mb-[14px] sm:mb-[16px] flex items-center justify-center cursor-pointer">{<p size={64} className="w-[48px] h-[48px] sm:w-[56px] sm:h-[56px] md:w-[64px] md:h-[64px]" />}</motion.div>}{<div className="flex flex-col items-center gap-[10px] sm:gap-[16px] md:gap-[20px] w-full">{<motion.h2 id="header-greeting" variants={b} className="font-inter-tight font-semibold text-[24px] sm:text-[32px] md:text-[40px] leading-[1.2] tracking-[-0.04em] text-[#161F1C]/80">Hi, I’m</motion.h2>}{<motion.h1 id="header-main-title" variants={b} className="font-oswald font-semibold uppercase text-[44px] sm:text-[60px] md:text-[76px] lg:text-[84px] leading-[1.05] tracking-[-0.04em] text-[#161F1C] select-text min-h-[1.1em] flex items-center justify-center">{<f text="RODNEY MOORE" speed={85} initialDelay={300} />}</motion.h1>}{<motion.p id="header-subheading" variants={b} className="font-inter-tight font-normal text-[15px] sm:text-[20px] md:text-[26px] lg:text-[28px] leading-[1.3] tracking-[-0.03em] text-[#161F1C]/80 max-w-[700px]">Copy Writer | Problem Solver | Storyteller | Storyteller</motion.p>}</div>}</div>}{<div onClick={i} role="button" tabIndex={0} aria-label="Scroll down" className="absolute bottom-4 sm:bottom-6 flex flex-col items-center gap-1 z-10 cursor-pointer opacity-70 hover:opacity-100 transition-all hover:scale-105">{<span className="font-oswald text-[11px] sm:text-xs uppercase tracking-widest text-[#161F1C]">Scroll down</span>}{<div className="w-[16px] h-[24px] rounded-full border border-[#161F1C] flex items-start justify-center p-1">{<motion.div animate={{
              y: [0, 6, 0]
            }} transition={{
              duration: 1.4,
              repeat: 1 / 0,
              ease: "easeInOut"
            }} className="w-1 h-1 rounded-full bg-[#161F1C]" />}</div>}</div>}</motion.div>}</div>;
  }
  let C = [{
    id: "letter-R-1",
    char: "R",
    leftPercent: 44.9,
    topPercent: 33,
    rotate: -34.8,
    delay: .05,
    bounceHeight: 520,
    blastAngle: -2.35,
    defaultDropRot: -240,
    dropDelay: .05
  }, {
    id: "letter-O-1",
    char: "O",
    leftPercent: 75.7,
    topPercent: 33,
    rotate: 106.2,
    delay: .12,
    bounceHeight: 580,
    blastAngle: -.78,
    defaultDropRot: 320,
    dropDelay: .22
  }, {
    id: "letter-D",
    char: "D",
    leftPercent: 64.4,
    topPercent: 37.6,
    rotate: -28.1,
    delay: .18,
    bounceHeight: 500,
    blastAngle: -1.35,
    defaultDropRot: 190,
    dropDelay: .12
  }, {
    id: "letter-N",
    char: "N",
    leftPercent: 75.6,
    topPercent: 46,
    rotate: 45.4,
    delay: .24,
    bounceHeight: 620,
    blastAngle: .25,
    defaultDropRot: -310,
    dropDelay: .3
  }, {
    id: "letter-E-1",
    char: "E",
    leftPercent: 56.6,
    topPercent: 61,
    rotate: 0,
    delay: .3,
    bounceHeight: 540,
    blastAngle: -1.95,
    defaultDropRot: 260,
    dropDelay: .16
  }, {
    id: "letter-Y",
    char: "Y",
    leftPercent: 41.3,
    topPercent: 62.5,
    rotate: -43.8,
    delay: .36,
    bounceHeight: 600,
    blastAngle: 2.8,
    defaultDropRot: -180,
    dropDelay: .08
  }, {
    id: "letter-M",
    char: "M",
    leftPercent: 66.5,
    topPercent: 65.3,
    rotate: 0,
    delay: .42,
    bounceHeight: 560,
    blastAngle: 1.45,
    defaultDropRot: 210,
    dropDelay: .35
  }, {
    id: "letter-O-2",
    char: "O",
    leftPercent: 77.1,
    topPercent: 69.8,
    rotate: 23.5,
    delay: .48,
    bounceHeight: 590,
    blastAngle: .72,
    defaultDropRot: 350,
    dropDelay: .26
  }, {
    id: "letter-R-2",
    char: "R",
    leftPercent: 60,
    topPercent: 76,
    rotate: -15,
    delay: .52,
    bounceHeight: 570,
    blastAngle: 1.85,
    defaultDropRot: -270,
    dropDelay: .4
  }, {
    id: "letter-E-2",
    char: "E",
    leftPercent: 51.2,
    topPercent: 88,
    rotate: 84.8,
    delay: .56,
    bounceHeight: 640,
    blastAngle: 2.1,
    defaultDropRot: 300,
    dropDelay: .46
  }];
  function y({
    letter: e,
    offset: i,
    blastState: a,
    onLetterClick: n
  }) {
    let [o, l] = useState(!1),
      d = 100 * e.delay % 20 - 10;
    return <motion.div id={`big-letter-${e.id}`} onClick={t => {
      t.stopPropagation(), n(t, e);
    }} initial={{
      y: -e.bounceHeight,
      x: d,
      opacity: 0,
      rotate: e.rotate - 140,
      scale: .7
    }} animate={o ? a ? {
      x: [0, a.blastX, a.reboundX, .45 * a.reboundX, 0, 0, 0],
      y: [0, a.blastY, a.reboundY, 0, -a.bounce1, 0, -a.bounce2, 0],
      rotate: [e.rotate, e.rotate + a.blastRotate, e.rotate + .85 * a.blastRotate, e.rotate + a.dropRotate, e.rotate + a.dropRotate + 22, e.rotate, e.rotate + 8, e.rotate],
      scale: [1, 1.28, 1.15, .88, 1.12, .94, 1.04, 1],
      opacity: 1
    } : {
      x: i.x,
      y: i.y,
      rotate: e.rotate + i.rotate,
      scale: 1,
      opacity: 1
    } : {
      y: [-e.bounceHeight, 0, -90, 0, -35, 0, -12, 0],
      opacity: 1,
      rotate: [e.rotate - 140, e.rotate + 18, e.rotate - 6, e.rotate],
      scale: [.7, 1.05, .96, 1]
    }} onAnimationComplete={() => {
      o || l(!0);
    }} transition={o ? a ? {
      duration: 2.3,
      times: [0, .14, .25, .62, .74, .84, .93, 1],
      ease: "easeInOut",
      delay: a.dropDelay
    } : {
      type: "spring",
      stiffness: 90,
      damping: 10,
      mass: .9
    } : {
      duration: 1.6,
      times: [0, .45, .65, .8, .9, .95, .98, 1],
      ease: "easeOut",
      delay: e.delay
    }} drag={!0} dragConstraints={{
      left: -100,
      right: 100,
      top: -100,
      bottom: 100
    }} dragElastic={.4} whileHover={{
      scale: 1.15,
      cursor: "pointer",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 15
      }
    }} whileTap={{
      scale: .95
    }} whileDrag={{
      scale: 1.25,
      cursor: "grabbing",
      zIndex: 50
    }} className="absolute font-oswald font-bold text-[#161F1C] select-none leading-none will-change-transform cursor-pointer" style={{
      left: `${e.leftPercent}%`,
      top: `${e.topPercent}%`,
      fontSize: "clamp(70px, 12vw, 220px)",
      transformOrigin: "center center"
    }}>{e.char}</motion.div>;
  }
  function j() {
    let e = useRef(null),
      [r, i] = useState({}),
      [a, n] = useState({}),
      o = useRef(0),
      l = (t, s) => {
        if (!e.current) return;
        let r = e.current.getBoundingClientRect();
        o.current += 1;
        let i = o.current,
          a = {};
        C.forEach((e, n) => {
          let o = e.leftPercent / 100 * r.width,
            l = e.topPercent / 100 * r.height,
            d = o - t,
            c = l - s,
            x = Math.hypot(d, c),
            p = Math.atan2(c, d);
          x < 20 && (p = e.blastAngle);
          let m = Math.max(260, 380 - .2 * x),
            h = Math.cos(p) * m,
            u = Math.sin(p) * m,
            f = -o + 20,
            g = r.width - o - 20,
            b = -l + 20,
            w = r.height - l - 20,
            v = h,
            C = u;
          h <= f ? (h = f, v = f + 35) : h >= g ? (h = g, v = g - 35) : v = .88 * h, u <= b ? (u = b, C = b + 35) : u >= w ? (u = w, C = w - 30) : C = .88 * u;
          let y = e.defaultDropRot;
          a[e.id] = {
            id: i,
            blastX: h,
            blastY: u,
            reboundX: v,
            reboundY: C,
            blastRotate: (d >= 0 ? 1 : -1) * (180 + n % 4 * 60),
            dropRotate: y,
            bounce1: 45 + n % 3 * 16,
            bounce2: 14 + n % 2 * 8,
            dropDelay: e.dropDelay
          };
        }), n(a), setTimeout(() => {
          n(e => e[C[0].id]?.id === i ? {} : e);
        }, 2850);
      },
      d = (t, s) => {
        if (!e.current) return;
        let r = e.current.getBoundingClientRect();
        l(s.leftPercent / 100 * r.width, s.topPercent / 100 * r.height);
      };
    return <div ref={e} id="big-letters-container" onClick={t => {
      if (!e.current) return;
      let s = e.current.getBoundingClientRect();
      l(t.clientX - s.left, t.clientY - s.top);
    }} onMouseMove={t => {
      if (!e.current || Object.keys(a).length > 0) return;
      let s = e.current.getBoundingClientRect(),
        r = t.clientX - s.left,
        n = t.clientY - s.top,
        o = {};
      C.forEach(e => {
        let t = e.leftPercent / 100 * s.width,
          i = e.topPercent / 100 * s.height,
          a = t - r,
          l = i - n,
          d = Math.hypot(a, l);
        if (d < 190 && d > 0) {
          let t = (1 - d / 190) * 70,
            s = Math.atan2(l, a),
            r = Math.cos(s) * t,
            i = Math.sin(s) * t;
          o[e.id] = {
            x: r,
            y: i,
            rotate: (a > 0 ? 1 : -1) * t * .5
          };
        } else o[e.id] = {
          x: 0,
          y: 0,
          rotate: 0
        };
      }), i(o);
    }} onMouseLeave={() => {
      i({});
    }} className="absolute inset-0 pointer-events-auto overflow-hidden cursor-pointer">{C.map(e => <y letter={e} offset={r[e.id] || {
        x: 0,
        y: 0,
        rotate: 0
      }} blastState={a[e.id] || null} onLetterClick={d} />)}</div>;
  }
  function F({
    onOpenMenu: e,
    onOpenAvailability: i
  }) {
    let [n, o] = useState("schedule"),
      [l, d] = useState("16:20"),
      [c, x] = useState("24 Jul 2026"),
      [p, m] = useState(null),
      [h, u] = useState({
        0: 0,
        1: 0,
        2: 0,
        3: 0
      }),
      [f, g] = useState(null),
      b = useRef(null),
      w = useMemo(() => [{
        id: 0,
        tag: "FEATURED IN",
        brand: "HubSpot",
        desc: "High-converting lead generation pages & brand voice guides.",
        durationSeconds: 247,
        displayTotal: "4:07",
        audioText: "Case study for HubSpot: Crafting high-converting lead generation landing pages, user onboarding sequences, and global brand voice guides.",
        audioUrl: "https://actions.google.com/sounds/v1/speech/commercial_announcement.ogg",
        icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[24px] h-[24px] sm:w-[28px] sm:h-[28px] text-[#161F1C]">{<path d="M12 4C10.5 2.2 7.8 2.2 6.3 3.7C4.8 5.2 4.8 7.9 6.6 9.4C4.8 10.9 4.8 13.6 6.3 15.1C7.8 16.6 10.5 16.6 12 14.8C13.5 16.6 16.2 16.6 17.7 15.1C19.2 13.6 19.2 10.9 17.4 9.4C19.2 7.9 19.2 5.2 17.7 3.7C16.2 2.2 13.5 2.2 12 4Z" stroke="#161F1C" strokeWidth="2.4" strokeLinejoin="round" />}</svg>,
        logo: <div className="flex items-center justify-center gap-1.5 py-2">{<span className="font-oswald font-bold text-[34px] sm:text-[40px] tracking-[-0.04em] text-[#161F1C]">HubSp</span>}{<svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[24px] h-[24px] sm:w-[28px] sm:h-[28px] text-[#161F1C] -mt-1">{<circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2.8" />}{<circle cx="12" cy="2.5" r="2.2" fill="currentColor" />}{<circle cx="21" cy="7.5" r="2.2" fill="currentColor" />}{<line x1="12" y1="4.5" x2="12" y2="7" stroke="currentColor" strokeWidth="2.5" />}{<line x1="16" y1="10" x2="19.5" y2="8" stroke="currentColor" strokeWidth="2.5" />}</svg>}{<span className="font-oswald font-bold text-[34px] sm:text-[40px] tracking-[-0.04em] text-[#161F1C]">t</span>}</div>
      }, {
        id: 1,
        tag: "WORKED WITH",
        brand: "Canva",
        desc: "Product-led storytelling and global creator campaign messaging.",
        durationSeconds: 312,
        displayTotal: "5:12",
        audioText: "Case study for Canva: Product-led storytelling, empowering creators worldwide with localized product launches and creator campaign messaging.",
        audioUrl: "https://actions.google.com/sounds/v1/speech/crowd_talking_indoor.ogg",
        icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[24px] h-[24px] sm:w-[28px] sm:h-[28px]">{<circle cx="14" cy="14" r="12" fill="#161F1C" />}{<circle cx="14" cy="12" r="5.5" fill="#F8F8EF" />}{<circle cx="14" cy="12" r="2.6" fill="#161F1C" />}</svg>,
        logo: <div className="flex items-center justify-center py-2">{<svg width="110" height="42" viewBox="0 0 110 42" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-[36px] sm:h-[44px] w-auto">{<path d="M24.2 32.5C18.6 32.5 13.9 29.5 11.2 24.8C8.6 20 8.7 14.2 11.5 9.2C14.4 4.1 19.5 1 25.4 1C30 1 34.2 3.2 36.7 7L32.2 10.1C30.4 7.5 27.9 6 25.4 6C21.6 6 18 8.3 15.8 11.7C13.6 15.1 13.6 19.3 15.3 22.7C17 26 20.3 27.8 24.2 27.8C27.2 27.8 30.5 26.2 32.7 23.8L35.8 26.9C32.7 30.6 28.5 32.5 24.2 32.5Z" fill="#161F1C" />}{<path d="M44.2 32.2L40.1 32.2L47.1 12.8L53 12.8L58.4 32.2L53.9 32.2L52.6 27.5L45.5 27.5L44.2 32.2ZM46.4 23.8L51.8 23.8L49.2 15.4L46.4 23.8Z" fill="#161F1C" />}{<path d="M61 32.2L61 17L65.5 17L65.5 19.5C67.2 17.5 69.8 16.2 72.7 16.2C77.7 16.2 81 19.8 81 25L81 32.2L76.5 32.2L76.5 25.4C76.5 22 74.3 20 71.1 20C68.1 20 65.5 22.3 65.5 25.8L65.5 32.2L61 32.2Z" fill="#161F1C" />}{<path d="M84.2 17L89.2 17L93.8 29.5L98.5 17L103.5 17L96.4 32.2L91.4 32.2L84.2 17Z" fill="#161F1C" />}{<path d="M109.8 32.5C105.2 32.5 101.8 29.1 101.8 24.5C101.8 19.8 105.5 16.2 110.2 16.2C114 16.2 116.8 18.2 118 21.2L113.8 22.8C113 21 111.7 20 110.1 20C107.6 20 106 22 106 24.5C106 27 107.6 28.8 110.1 28.8C111.7 28.8 113.2 27.5 114.2 26L118 28.2C116.4 31 113.4 32.5 109.8 32.5Z" fill="#161F1C" />}</svg>}</div>
      }, {
        id: 2,
        tag: "WRITING FOR",
        brand: "Shopify",
        desc: "Merchant case studies and enterprise commerce pitch decks.",
        durationSeconds: 225,
        displayTotal: "3:45",
        audioText: "Case study for Shopify: Highlighting merchant journeys, high-growth enterprise commerce pitch decks, and ecosystem conversion copy.",
        audioUrl: "https://actions.google.com/sounds/v1/speech/announcement_chime.ogg",
        icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[24px] h-[24px] sm:w-[28px] sm:h-[28px]">{<path d="M14 14C14 8 19 4 23 6C25 10 21 14 14 14ZM14 14C20 14 24 19 22 23C18 25 14 21 14 14ZM14 14C14 20 9 24 5 22C3 18 7 14 14 14ZM14 14C8 14 4 9 6 5C10 3 14 7 14 14Z" fill="#161F1C" />}</svg>,
        logo: <div className="flex items-center justify-center gap-2.5 py-2">{<svg width="34" height="38" viewBox="0 0 34 38" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[28px] h-[32px] sm:w-[32px] sm:h-[36px] text-[#161F1C]">{<path d="M28.4 8.2L24.5 7.1C24.4 7.1 24.3 7 24.3 6.9L22.6 1.8C22.3 0.8 21.2 0.3 20.2 0.6C20 0.7 19.8 0.8 19.6 1L16.2 4.4L28.4 8.2Z" fill="#161F1C" />}{<path d="M16.2 4.4L12.8 1C12.1 0.3 11 0.1 10.1 0.6C9.8 0.8 9.6 1 9.4 1.3L7.7 6.9C7.7 7 7.6 7.1 7.5 7.1L3.6 8.2C2.5 8.5 1.8 9.5 2 10.6L6 34.5C6.1 35.4 6.9 36.1 7.8 36.1H24.2C25.1 36.1 25.9 35.4 26 34.5L30 10.6C30.2 9.5 29.5 8.5 28.4 8.2Z" fill="#161F1C" />}{<path d="M19 14.5C18.4 14.2 17.5 14 16.5 14C14.2 14 13 15.2 13 16.8C13 19.8 18.8 19.5 18.8 23.8C18.8 26.2 16.8 27.8 14.2 27.8C12.5 27.8 11.2 27.2 10.5 26.6L11.2 24.2C11.8 24.8 13 25.4 14.2 25.4C16 25.4 16.8 24.5 16.8 23.4C16.8 20.4 11 20.6 11 16.5C11 14.2 12.8 11.8 16.5 11.8C17.8 11.8 18.8 12.2 19.4 12.6L19 14.5Z" fill="#F8F8EF" />}</svg>}{<span className="font-inter-tight font-extrabold text-[28px] sm:text-[34px] tracking-[-0.04em] text-[#161F1C]">shopify</span>}</div>
      }, {
        id: 3,
        tag: "TRUSTED BY",
        brand: "Stripe",
        desc: "Developer onboarding copy and payment ecosystem stories.",
        durationSeconds: 380,
        displayTotal: "6:20",
        audioText: "Case study for Stripe: Transforming complex global payments infrastructure into crystal-clear developer documentation and brand copy.",
        audioUrl: "https://actions.google.com/sounds/v1/ambient/office_ambience.ogg",
        icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[24px] h-[24px] sm:w-[28px] sm:h-[28px]">{<circle cx="14" cy="7" r="5" fill="#161F1C" />}{<circle cx="14" cy="21" r="5" fill="#161F1C" />}{<circle cx="7" cy="14" r="5" fill="#161F1C" />}{<circle cx="21" cy="14" r="5" fill="#161F1C" />}{<circle cx="14" cy="14" r="3.5" fill="#F8F8EF" />}</svg>,
        logo: <div className="flex items-center justify-center py-2">{<span className="font-inter-tight font-black text-[34px] sm:text-[42px] tracking-[-0.06em] text-[#161F1C] lowercase">stripe</span>}</div>
      }], []),
      v = () => {
        "speechSynthesis" in window && window.speechSynthesis.cancel(), b.current && (b.current.pause(), b.current.currentTime = 0);
      },
      C = (e, t) => {
        b.current || (b.current = new Audio()), b.current.src = e, b.current.play().catch(() => {}), b.current.onended = () => {
          m(null), u(e => ({
            ...e,
            [t]: 0
          }));
        };
      };
    return useEffect(() => {
      if (null === p) return;
      let e = w[p],
        t = setInterval(() => {
          u(t => {
            let s = (t[p] || 0) + 1;
            return s >= e.durationSeconds ? (v(), m(null), {
              ...t,
              [p]: 0
            }) : {
              ...t,
              [p]: s
            };
          });
        }, 1e3);
      return () => clearInterval(t);
    }, [p, w]), useEffect(() => () => {
      v();
    }, []), useEffect(() => {
      let e = () => {
        let e = new Date(),
          t = String(e.getHours()).padStart(2, "0"),
          s = String(e.getMinutes()).padStart(2, "0"),
          r = String(e.getSeconds()).padStart(2, "0");
        d(`${t}:${s}:${r}`);
        let i = e.getDate(),
          a = e.toLocaleString("en-US", {
            month: "short"
          }),
          n = e.getFullYear();
        x(`${i} ${a} ${n}`);
      };
      e();
      let t = setInterval(e, 1e3);
      return () => clearInterval(t);
    }, []), <div id="header-2nd-viewport-container" className="relative flex flex-col justify-between w-full h-[100dvh] bg-[#161F1C] p-[5px] box-border text-[#161F1C] select-none overflow-y-auto lg:overflow-hidden">{<div id="header-2nd-top-container" className="w-full grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] gap-[5px] flex-grow">{<motion.div id="header-2nd-left-card" initial={{
          opacity: 0,
          x: -80
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: !1,
          amount: .15
        }} transition={{
          duration: .9,
          ease: [.22, 1, .36, 1]
        }} className="relative flex flex-col justify-between bg-[#F8F8EF] rounded-[16px] p-5 sm:p-7 md:p-[28px] lg:p-[32px] overflow-hidden order-2 lg:order-1">{<div id="frame-205-nav-row" className="flex items-center justify-between w-full pb-4 sm:pb-6 md:pb-8">{<div id="frame-205-avatar-block" onClick={i} className="flex items-center gap-[12px] sm:gap-[14px] cursor-pointer group">{<div className="relative w-[44px] h-[44px] sm:w-[52px] sm:h-[52px] rounded-[4px] overflow-hidden bg-[#161F1C] flex-shrink-0 border border-[#161F1C]/20 group-hover:scale-105 transition-transform duration-200">{<style src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80" alt="Rodney Moore" fill={!0} sizes="52px" className="object-cover rounded-[4px]" priority={!0} referrerPolicy="no-referrer" />}{<span className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-[#BAEB7E] border border-[#161F1C]" />}</div>}{<div className="flex flex-col justify-center gap-[2px]">{<span className="font-oswald font-medium text-[18px] sm:text-[22px] leading-tight tracking-[-0.04em] text-[#161F1C] uppercase">Let’s work together</span>}{<span className="font-inter-tight font-normal text-[13px] sm:text-[16px] leading-none tracking-[-0.02em] text-[#161F1C]/80">Available for Work</span>}</div>}</div>}{<div id="frame-205-clock-block" className="flex flex-col items-end gap-[2px] text-right">{<span className="font-inter-tight font-normal text-[13px] sm:text-[16px] leading-none tracking-[-0.02em] text-[#161F1C]/80">{c}</span>}{<span className="font-oswald font-medium text-[22px] sm:text-[32px] leading-tight tracking-[-0.04em] text-[#161F1C]">{l}</span>}</div>}</div>}{<div id="frame-205-bottom-content" className="flex flex-col items-start gap-4 sm:gap-6 md:gap-8 mt-auto">{<div className="flex flex-col items-start gap-[12px] sm:gap-[20px] max-w-[626px]">{<h1 id="header-2nd-hero-title" className="font-oswald font-medium text-[36px] sm:text-[54px] md:text-[68px] lg:text-[76px] xl:text-[80px] leading-[1.05] tracking-[-0.04em] text-[#161F1C]">A Copywriter Who Brings Brands To Life</h1>}{<p id="header-2nd-hero-subtitle" className="font-inter-tight font-medium text-[15px] sm:text-[18px] md:text-[20px] lg:text-[22px] leading-[1.4] sm:leading-[1.5] tracking-[-0.01em] text-[#161F1C]/80 max-w-[595px]">Thoughtful copywriting and brand messaging, crafted with care for you and your people.</p>}</div>}{<div id="header-2nd-button-row" className="w-full grid grid-cols-1 sm:grid-cols-2 gap-[8px] pt-1">{<button id="btn-schedule-a-call" type="button" onClick={() => {
                o("schedule"), i();
              }} className={`box-border flex flex-col justify-end p-[14px] sm:p-[16px] pt-[28px] sm:pt-[36px] md:pt-[40px] h-[80px] sm:h-[90px] md:h-[100px] border border-[#161F1C] rounded-[12px] cursor-pointer transition-all duration-300 group ${"schedule" === n ? "bg-[#BAEB7E] shadow-sm" : "bg-transparent hover:bg-[#BAEB7E]/30"}`}>{<div className="flex items-center justify-between w-full pb-[8px] sm:pb-[10px] border-b-[1.5px] border-[#161F1C]">{<span className="font-oswald font-medium text-[20px] sm:text-[26px] md:text-[32px] leading-none tracking-[-0.04em] text-[#161F1C] uppercase">Schedule a Call</span>}{<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[18px] h-[18px] md:w-[22px] md:h-[22px] flex-shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200">{<path d="M5 17L17 5M17 5H7.5M17 5V14.5" stroke="#161F1C" strokeWidth="2.8" strokeLinecap="square" />}</svg>}</div>}</button>}{<button id="btn-view-portfolio" type="button" onClick={() => {
                o("portfolio");
                let e = document.getElementById("trusted-brands-grid");
                e && e.scrollIntoView({
                  behavior: "smooth"
                });
              }} className={`box-border flex flex-col justify-end p-[14px] sm:p-[16px] pt-[28px] sm:pt-[36px] md:pt-[40px] h-[80px] sm:h-[90px] md:h-[100px] border border-[#161F1C] rounded-[12px] cursor-pointer transition-all duration-300 group ${"portfolio" === n ? "bg-[#BAEB7E] shadow-sm" : "bg-transparent hover:bg-[#BAEB7E]/30"}`}>{<div className="flex items-center justify-between w-full pb-[8px] sm:pb-[10px] border-b-[1.5px] border-[#161F1C]">{<span className="font-oswald font-medium text-[20px] sm:text-[26px] md:text-[32px] leading-none tracking-[-0.04em] text-[#161F1C] uppercase">View Portfolio</span>}{<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[18px] h-[18px] md:w-[22px] md:h-[22px] flex-shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200">{<path d="M5 17L17 5M17 5H7.5M17 5V14.5" stroke="#161F1C" strokeWidth="2.8" strokeLinecap="square" />}</svg>}</div>}</button>}</div>}</div>}</motion.div>}{<motion.div id="header-2nd-right-card" initial={{
          opacity: 0,
          x: 80
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: !1,
          amount: .15
        }} transition={{
          duration: .9,
          delay: .1,
          ease: [.22, 1, .36, 1]
        }} className="relative flex flex-col justify-between bg-[#BAEB7E] rounded-[16px] min-h-[300px] lg:min-h-0 overflow-hidden p-5 sm:p-7 md:p-[28px] lg:p-[32px] order-1 lg:order-2">{<div className="flex justify-end w-full z-20">{<button id="btn-2nd-menu-toggle" type="button" onClick={e} className="box-border flex flex-row items-center h-[42px] px-[16px] pl-[16px] gap-[10px] bg-[#F8F8EF] border border-[#161F1C] rounded-[4px] cursor-pointer hover:bg-[#161F1C] hover:text-[#F8F8EF] group transition-colors duration-200 shadow-sm" aria-label="Open Navigation Menu">{<span className="font-oswald font-medium text-[18px] sm:text-[22px] leading-none tracking-[-0.04em] text-[#161F1C] group-hover:text-[#F8F8EF] uppercase">MENU</span>}{<div className="relative w-[24px] h-[24px] flex flex-col justify-center items-center gap-[4px] flex-shrink-0">{<span className="w-[18px] h-[2px] bg-[#161F1C] group-hover:bg-[#F8F8EF] rounded-full transition-colors duration-200" />}{<span className="w-[18px] h-[2px] bg-[#161F1C] group-hover:bg-[#F8F8EF] rounded-full transition-colors duration-200" />}{<span className="w-[18px] h-[2px] bg-[#161F1C] group-hover:bg-[#F8F8EF] rounded-full transition-colors duration-200" />}</div>}</button>}</div>}{<j />}{<div className="relative z-10 mt-auto pointer-events-none select-none">{<span id="year-2026-badge" className="font-oswald font-medium text-[22px] sm:text-[28px] md:text-[34px] leading-none tracking-[-0.03em] text-[#161F1C]/75">2026</span>}</div>}</motion.div>}</div>}{<div id="trusted-brands-grid" className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[5px] mt-[5px]">{w.map((e, s) => {
          var i;
          let a,
            n,
            o = p === s,
            l = f === s,
            d = s < 2;
          return <motion.div id={`trusted-brand-card-${s}`} initial={{
            opacity: 0,
            x: d ? -70 : 70
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !1,
            amount: .15
          }} transition={{
            duration: .85,
            delay: .15 * (s % 2 != 0),
            ease: [.22, 1, .36, 1]
          }} onMouseEnter={() => g(s)} onMouseLeave={() => g(e => e === s ? null : e)} className="relative w-full h-[220px] sm:h-[250px] lg:h-[260px] cursor-pointer rounded-[16px] overflow-hidden bg-[#F8F8EF] border border-[#161F1C]/10 shadow-sm">{<div className="absolute inset-0 w-full h-full p-5 sm:p-6 md:p-[20px_24px] lg:p-[24px_28px] flex flex-col justify-between overflow-hidden">{<div className="w-full">{<div className="flex items-center justify-between">{<span className="font-oswald font-medium text-[16px] sm:text-[18px] tracking-[-0.03em] text-[#161F1C] uppercase">{e.tag}</span>}{<motion.div animate={{
                    rotate: 360
                  }} transition={{
                    duration: 12,
                    repeat: 1 / 0,
                    ease: "linear"
                  }} className="flex items-center justify-center flex-shrink-0 origin-center">{e.icon}</motion.div>}</div>}{<div className="w-full h-[1px] bg-[#161F1C]/25 mt-[14px]" />}</div>}{<div className="flex items-center justify-center my-auto py-2">{e.logo}</div>}{<div className="w-full h-[6px]" />}</div>}{<motion.div initial={{
              x: "100%"
            }} animate={{
              x: l ? "0%" : "100%"
            }} transition={{
              duration: .4,
              ease: [.22, 1, .36, 1]
            }} className="absolute inset-0 w-full h-full bg-[#F2F9DA] p-5 sm:p-6 md:p-[20px_24px] lg:p-[24px_28px] border border-[#161F1C]/20 flex flex-col justify-between shadow-md z-10 overflow-hidden">{<div className="flex flex-col gap-[10px]">{<div className="flex items-center justify-between">{<span className="font-oswald font-medium text-[15px] sm:text-[17px] tracking-[-0.03em] text-[#161F1C] uppercase">{e.tag}</span>}{<span className="font-oswald font-semibold text-[18px] sm:text-[20px] text-[#161F1C]">{e.brand}</span>}</div>}{<div className="w-full h-[1px] bg-[#161F1C]/25" />}{<p className="font-inter-tight font-medium text-[14px] sm:text-[15px] leading-[1.3] text-[#161F1C]/80">{e.desc}</p>}</div>}{<div className="flex items-center gap-[10px] sm:gap-[12px] pt-2 mt-auto w-full" onClick={e => e.stopPropagation()}>{<button type="button" id={`btn-play-audio-${s}`} onClick={e => {
                  e.stopPropagation(), (e => {
                    if (p === e) {
                      v(), m(null);
                      return;
                    }
                    v(), m(e);
                    let t = w[e];
                    if ("speechSynthesis" in window) {
                      let s = new SpeechSynthesisUtterance(t.audioText);
                      s.rate = .96, s.pitch = 1;
                      let r = window.speechSynthesis.getVoices().find(e => e.lang.startsWith("en") && (e.name.includes("Natural") || e.name.includes("Google") || e.name.includes("Samantha") || e.name.includes("Daniel") || e.name.includes("English")));
                      r && (s.voice = r), s.onend = () => {
                        m(null), u(t => ({
                          ...t,
                          [e]: 0
                        }));
                      }, s.onerror = () => {
                        C(t.audioUrl, e);
                      }, window.speechSynthesis.speak(s);
                    } else C(t.audioUrl, e);
                  })(s);
                }} className="w-[38px] h-[38px] sm:w-[42px] sm:h-[42px] rounded-full bg-[#161F1C] flex items-center justify-center flex-shrink-0 hover:scale-105 active:scale-95 transition-transform duration-200 cursor-pointer shadow-sm" aria-label={o ? "Pause voice audio" : "Play voice audio"}>{o ? <div className="flex items-center gap-[3.5px]">{<span className="w-[3px] sm:w-[3.5px] h-[12px] sm:h-[14px] bg-[#BAEB7E] rounded-[2px]" />}{<span className="w-[3px] sm:w-[3.5px] h-[12px] sm:h-[14px] bg-[#BAEB7E] rounded-[2px]" />}</div> : <svg width="13" height="13" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-0.5">{<path d="M4 3L13 8L4 13V3Z" fill="#BAEB7E" />}</svg>}</button>}{<div className="flex flex-col gap-[5px] flex-grow">{<div className="flex items-center justify-between font-inter-tight font-medium text-[13px] sm:text-[14px] text-[#161F1C] leading-none">{<span>{(a = Math.floor((i = h[s] || 0) / 60), n = Math.floor(i % 60), `${a}:${n < 10 ? "0" : ""}${n}`)}</span>}{<span>{e.displayTotal}</span>}</div>}{<div className="relative w-full h-[5px] sm:h-[6px] bg-[#161F1C]/20 rounded-full overflow-hidden cursor-pointer" onClick={e => {
                    let t, r;
                    e.stopPropagation(), t = e.currentTarget.getBoundingClientRect(), r = Math.floor(Math.max(0, Math.min(1, (e.clientX - t.left) / t.width)) * w[s].durationSeconds), u(e => ({
                      ...e,
                      [s]: r
                    })), b.current && p === s && (b.current.currentTime = r);
                  }} title="Click to seek">{<div className="absolute left-0 top-0 bottom-0 bg-[#161F1C] rounded-full transition-all duration-150" style={{
                      width: `${Math.min(100, (h[s] || 0) / e.durationSeconds * 100)}%`
                    }} />}</div>}</div>}</div>}</motion.div>}</motion.div>;
        })}</div>}</div>;
  }
  export default (function () {
    let e = useRef(null),
      r = useRef(null),
      i = useRef(null),
      [a, n] = useState(!1),
      [o, l] = useState(!1),
      [d, c] = useState(!1),
      p = useRef(!1),
      m = useCallback(() => {
        d || p.current || (p.current = !0, r.current ? x.default.to(r.current, {
          scaleX: 0,
          scaleY: 0,
          yPercent: -100,
          opacity: 0,
          filter: "blur(10px)",
          transformOrigin: "50% 0%",
          duration: .85,
          ease: "power3.inOut",
          onComplete: () => {
            c(!0), p.current = !1;
          }
        }) : (c(!0), p.current = !1), i.current && x.default.fromTo(i.current, {
          scale: .94,
          opacity: .8
        }, {
          scale: 1,
          opacity: 1,
          duration: .85,
          ease: "power2.out"
        }));
      }, [d]);
    return useEffect(() => {
      if (d) return;
      let e = e => {
          e.deltaY > 5 && m();
        },
        t = () => {
          window.scrollY > 15 && m();
        },
        s = 0,
        r = e => {
          s = e.touches[0].clientY;
        },
        i = e => {
          let t = e.touches[0].clientY;
          s - t > 25 && m();
        };
      return window.addEventListener("wheel", e, {
        passive: !0
      }), window.addEventListener("scroll", t, {
        passive: !0
      }), window.addEventListener("touchstart", r, {
        passive: !0
      }), window.addEventListener("touchmove", i, {
        passive: !0
      }), () => {
        window.removeEventListener("wheel", e), window.removeEventListener("scroll", t), window.removeEventListener("touchstart", r), window.removeEventListener("touchmove", i);
      };
    }, [d, m]), <header id="header-pinned-section" ref={e} className="relative w-full min-h-[100dvh] bg-[#161F1C] [perspective:1400px]">{<style dangerouslySetInnerHTML={{
        __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Oswald:wght@400;500;600;700&display=swap');
        .font-oswald { font-family: 'Oswald', sans-serif; }
        .font-inter-tight { font-family: 'Inter Tight', sans-serif; }
      `
      }} />}{<div id="header-viewport-2" ref={i} className="w-full min-h-[100dvh] z-10 will-change-transform">{<F onOpenMenu={() => n(!0)} onOpenAvailability={() => l(!0)} />}</div>}{!d && <div id="header-viewport-1" ref={r} className="fixed inset-0 w-full h-[100dvh] z-30 will-change-transform [backface-visibility:hidden]" style={{
        transformOrigin: "50% 0%"
      }}>{<v onOpenMenu={() => n(!0)} onOpenAvailability={() => l(!0)} onDismiss={m} />}</div>}{<h isOpen={a} onClose={() => n(!1)} />}{<u isOpen={o} onClose={() => l(!1)} />}</header>;
  });
```

### File 2 of 8: /components/templates/copywriter-portfolio-landing-page-rodney/Section02_Works.tsx

```tsx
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
  let [e, d] = (0, i.useState)(l),
    [c, x] = (0, i.useState)(null),
    [p, m] = (0, i.useState)(null),
    [u, f] = (0, i.useState)(null),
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
```

### File 3 of 8: /components/templates/copywriter-portfolio-landing-page-rodney/Section03_Testimonials.tsx

```tsx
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
  let [e, o] = (0, i.useState)("step-02"),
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
```

### File 4 of 8: /components/templates/copywriter-portfolio-landing-page-rodney/Section04_Services.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let d = [{
  id: "srv-01",
  type: "icon-center",
  title: "Web Copywriting",
  subheading: "High-converting website copy that communicates your value clearly and turns visitors into customers.",
  iconName: "code-browser"
}, {
  id: "srv-02",
  type: "text-action",
  title: "Blog Writing",
  ctaText: "Leat’s write"
}, {
  id: "srv-03",
  type: "image",
  title: "Editorial & Story Desk",
  image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=85"
}, {
  id: "srv-04",
  type: "image",
  title: "Creative Brand Workspace",
  image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=85"
}, {
  id: "srv-05",
  type: "hover-active-combo",
  title: "Email Writing",
  subheading: "High-converting website copy that communicates your value clearly and turns visitors into customers.",
  ctaText: "Leat’s write",
  image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=85"
}, {
  id: "srv-06",
  type: "text-action",
  title: "Client Interviews",
  ctaText: "Leat’s write"
}, {
  id: "srv-07",
  type: "icon-center",
  title: "SEO Copywriting",
  subheading: "High-converting website copy that communicates your value clearly and turns visitors into customers.",
  iconName: "code-browser"
}, {
  id: "srv-08",
  type: "text-action",
  title: "Social Media Ads",
  ctaText: "Leat’s write"
}, {
  id: "srv-09",
  type: "image",
  title: "Focused Writing Session",
  image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=85"
}];
export default function Section04_Services() {
  let [e, c] = (0, i.useState)(d),
    [x, p] = (0, i.useState)("srv-05"),
    [m, u] = (0, i.useState)(null),
    [f, h] = (0, i.useState)(null),
    g = e => {
      h(e);
    },
    w = e => {
      e.preventDefault();
    },
    b = e => {
      f && f !== e && (c(t => {
        let i = t.findIndex(e => e.id === f),
          s = t.findIndex(t => t.id === e);
        if (-1 === i || -1 === s) return t;
        let a = [...t],
          [r] = a.splice(i, 1);
        return a.splice(s, 0, r), a;
      }), h(null));
    },
    y = e.slice(0, 3),
    v = e.slice(3, 6),
    j = e.slice(6),
    C = e => {
      let i = x === e.id,
        a = () => <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] flex-shrink-0">{<path d="M5 17L17 5M17 5H7.5M17 5V14.5" stroke="#161F1C" strokeWidth="2.8" strokeLinecap="square" />}</svg>;
      return "icon-center" === e.type ? <div className={`relative flex flex-col items-center justify-center text-center w-full h-full p-6 sm:p-8 md:p-[48px_32px] gap-6 rounded-[12px] transition-colors duration-300 ${i ? "bg-[#BAEB7E]" : "bg-[#F8F8EF]"}`}>{(0, t.jsx)(() => <div className="w-[64px] h-[64px] rounded-[12px] bg-[#161F1C] text-[#F8F8EF] flex flex-col justify-between p-2 shadow-sm flex-shrink-0">{<div className="flex items-center gap-1">{<div className="w-1.5 h-1.5 rounded-full bg-[#BAEB7E]" />}{<div className="w-1.5 h-1.5 rounded-full bg-[#F8F8EF]/40" />}{<div className="w-1.5 h-1.5 rounded-full bg-[#F8F8EF]/40" />}</div>}{<div className="flex items-center justify-center font-mono text-[18px] font-bold tracking-tighter text-[#BAEB7E]"></></div>}</div>, {})}{<div className="flex flex-col items-center gap-3 max-w-[420px]">{<h3 className="font-oswald font-medium text-[32px] sm:text-[38px] md:text-[40px] leading-[1.04] tracking-[-0.04em] text-[#161F1C]">{e.title}</h3>}{e.subheading && <p className="font-inter-tight font-normal text-[15px] sm:text-[17px] md:text-[18px] leading-[1.6] tracking-[-0.01em] text-[#161F1C]/80">{e.subheading}</p>}</div>}</div> : "text-action" === e.type ? <div className={`relative flex flex-col justify-between items-start w-full h-full p-6 sm:p-8 md:p-[32px] rounded-[12px] transition-colors duration-300 ${i ? "bg-[#BAEB7E]" : "bg-[#F8F8EF]"}`}>{<h3 className="font-oswald font-medium text-[32px] sm:text-[38px] md:text-[40px] leading-[1.04] tracking-[-0.04em] text-[#161F1C]">{e.title}</h3>}{<div className="flex items-center justify-between w-full pb-[8px] sm:pb-[10px] border-b-[1.5px] border-[#161F1C] mt-auto">{<span className="font-oswald font-medium text-[24px] sm:text-[28px] md:text-[32px] leading-none tracking-[-0.04em] text-[#161F1C]">{e.ctaText || "Leat’s write"}</span>}{<Comp_A />}</div>}</div> : "image" === e.type ? <div className="relative w-full h-full rounded-[12px] overflow-hidden bg-[#161F1C]">{e.image && <default src={e.image} alt={e.title} fill={!0} sizes="(max-width: 768px) 100vw, 33vw" className={`object-cover transition-all duration-300 ${i ? "grayscale-0" : "grayscale"}`} referrerPolicy="no-referrer" />}{<div className="absolute inset-0 bg-black/20" />}</div> : "hover-active-combo" === e.type ? <div className={`relative flex flex-col md:flex-row items-stretch w-full h-full rounded-[12px] overflow-hidden transition-colors duration-300 ${i ? "bg-[#BAEB7E]" : "bg-[#F8F8EF]"}`}>{<div className="flex flex-col justify-between items-start p-6 sm:p-8 md:p-[32px] flex-1 min-w-0">{<div className="flex flex-col gap-3">{<h3 className="font-oswald font-medium text-[32px] sm:text-[38px] md:text-[40px] leading-[1.04] tracking-[-0.04em] text-[#161F1C]">{e.title}</h3>}{e.subheading && <p className="font-inter-tight font-normal text-[15px] sm:text-[17px] md:text-[18px] leading-[1.6] tracking-[-0.01em] text-[#161F1C]/80 line-clamp-3">{e.subheading}</p>}</div>}{<div className="flex items-center justify-between w-full pb-[8px] sm:pb-[10px] border-b-[1.5px] border-[#161F1C] mt-6">{<span className="font-oswald font-medium text-[24px] sm:text-[28px] md:text-[32px] leading-none tracking-[-0.04em] text-[#161F1C]">{e.ctaText || "Leat’s write"}</span>}{<Comp_A />}</div>}</div>}{<div className="relative w-full md:w-[48%] h-[200px] md:h-full flex-shrink-0 bg-[#161F1C] overflow-hidden">{e.image && <default src={e.image} alt={e.title} fill={!0} sizes="350px" className={`object-cover transition-all duration-300 ${i ? "grayscale-0" : "grayscale"}`} referrerPolicy="no-referrer" />}</div>}</div> : null;
    };
  return <section id="services-container" className="relative flex flex-col items-start w-full bg-[#161F1C] p-[5px] box-border text-[#161F1C] select-none">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Oswald:wght@400;500;600;700&display=swap');
        .font-oswald { font-family: 'Oswald', sans-serif; }
        .font-inter-tight { font-family: 'Inter Tight', sans-serif; }
      `
    }} />}{<div id="services-top-row" className="flex flex-col lg:flex-row justify-between items-start lg:items-end w-full p-6 sm:p-8 md:p-[48px_32px] gap-8 lg:gap-[60px] xl:gap-[249px] bg-[#F2F9DA] rounded-[16px] box-border mb-[5px]">{<div id="services-frame-226" className="flex flex-col items-start gap-[16px] sm:gap-[24px] md:gap-[32px] w-full max-w-[450px]">{<span id="services-eyebrow" className="font-oswald font-medium text-[18px] sm:text-[21px] leading-[1.2] tracking-[-0.04em] text-[#161F1C] uppercase">My Services</span>}{<h2 id="services-heading" className="font-oswald font-medium text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] leading-[1.04] tracking-[-0.04em] text-[#161F1C]">Words that work for every brand.</h2>}</div>}{<div id="services-frame-227" className="flex flex-col justify-between items-start pt-2 lg:pt-[10px] gap-[20px] sm:gap-[28px] md:gap-[32px] w-full max-w-[502px]">{<p id="services-subheading" className="font-inter-tight font-medium text-[17px] sm:text-[19px] md:text-[22px] leading-[1.4] sm:leading-[1.6] tracking-[-0.01em] text-[#161F1C]/80">I provide professional copywriting services designed to connect with your audience for your brand.</p>}{<button id="btn-explore-my-works" type="button" onClick={() => u(e[0])} className="group flex flex-row justify-between items-center w-full pb-[8px] sm:pb-[10px] border-b-[1.5px] border-[#161F1C] cursor-pointer hover:opacity-80 transition-opacity">{<span className="font-oswald font-medium text-[24px] sm:text-[28px] md:text-[32px] leading-none tracking-[-0.04em] text-[#161F1C] uppercase">Explore my works</span>}{<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] flex-shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200">{<path d="M5 17L17 5M17 5H7.5M17 5V14.5" stroke="#161F1C" strokeWidth="2.8" strokeLinecap="square" />}</svg>}</button>}</div>}</div>}{<div id="services-grid-container" className="flex flex-col items-start w-full gap-[5px]">{<div id="services-row-1" className="flex flex-col md:flex-row items-stretch w-full gap-[5px] min-h-[340px]">{y.map((e, i) => {
          let s = "icon-center" === e.type || "hover-active-combo" === e.type;
          return <div initial={{
            opacity: 0,
            x: 0 === i ? -80 : 1 === i ? -30 : 80
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !1,
            amount: .15
          }} transition={{
            duration: .85,
            delay: .1 * i,
            ease: [.22, 1, .36, 1]
          }} draggable={!0} onDragStart={() => g(e.id)} onDragOver={w} onDrop={() => b(e.id)} onMouseEnter={() => p(e.id)} onClick={() => {
            p(e.id), u(e);
          }} className={`relative min-h-[300px] sm:min-h-[340px] cursor-pointer rounded-[12px] overflow-hidden transition-all duration-300 ${s ? "flex-[1.5]" : "flex-1"} ${f === e.id ? "opacity-40" : "opacity-100"}`}>{C(e)}</div>;
        })}</div>}{<div id="services-row-2" className="flex flex-col md:flex-row items-stretch w-full gap-[5px] min-h-[340px]">{v.map((e, i) => {
          let s = "icon-center" === e.type || "hover-active-combo" === e.type;
          return <div initial={{
            opacity: 0,
            x: 0 === i ? -80 : 1 === i ? -30 : 80
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !1,
            amount: .15
          }} transition={{
            duration: .85,
            delay: .1 * i,
            ease: [.22, 1, .36, 1]
          }} draggable={!0} onDragStart={() => g(e.id)} onDragOver={w} onDrop={() => b(e.id)} onMouseEnter={() => p(e.id)} onClick={() => {
            p(e.id), u(e);
          }} className={`relative min-h-[300px] sm:min-h-[340px] cursor-pointer rounded-[12px] overflow-hidden transition-all duration-300 ${s ? "flex-[1.5]" : "flex-1"} ${f === e.id ? "opacity-40" : "opacity-100"}`}>{C(e)}</div>;
        })}</div>}{<div id="services-row-3" className="flex flex-col md:flex-row items-stretch w-full gap-[5px] min-h-[340px]">{j.map((e, i) => {
          let s = "icon-center" === e.type || "hover-active-combo" === e.type;
          return <div initial={{
            opacity: 0,
            x: 0 === i ? -80 : 1 === i ? -30 : 80
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !1,
            amount: .15
          }} transition={{
            duration: .85,
            delay: .1 * i,
            ease: [.22, 1, .36, 1]
          }} draggable={!0} onDragStart={() => g(e.id)} onDragOver={w} onDrop={() => b(e.id)} onMouseEnter={() => p(e.id)} onClick={() => {
            p(e.id), u(e);
          }} className={`relative min-h-[300px] sm:min-h-[340px] cursor-pointer rounded-[12px] overflow-hidden transition-all duration-300 ${s ? "flex-[1.5]" : "flex-1"} ${f === e.id ? "opacity-40" : "opacity-100"}`}>{C(e)}</div>;
        })}</div>}</div>}{<AnimatePresence>{m && <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">{<div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} onClick={() => u(null)} className="fixed inset-0 bg-[#161F1C]/80 backdrop-blur-md" />}{<div initial={{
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
        }} className="relative w-full max-w-2xl bg-[#F8F8EF] text-[#161F1C] border border-[#161F1C] rounded-[16px] p-6 sm:p-8 shadow-2xl z-10 overflow-hidden">{<div className="flex items-start justify-between pb-6 border-b border-[#161F1C]/15">{<div>{<span className="text-xs uppercase font-oswald tracking-widest text-[#161F1C]/60">Service Details</span>}{<h3 className="font-oswald font-medium text-3xl sm:text-4xl text-[#161F1C] mt-1">{m.title}</h3>}</div>}{<button type="button" onClick={() => u(null)} className="p-2 rounded-md border border-[#161F1C]/20 hover:bg-[#161F1C] hover:text-[#F8F8EF] transition-colors cursor-pointer" aria-label="Close">{<X className="w-5 h-5" />}</button>}</div>}{<div className="py-6 space-y-4 font-inter-tight">{<p className="text-base sm:text-lg text-[#161F1C]/85 leading-relaxed">{m.subheading || "Elevate your brand presence with laser-focused conversion copy tailored specifically to your audience."}</p>}{<div className="p-4 bg-[#BAEB7E]/20 border border-[#161F1C]/15 rounded-lg flex items-center gap-3">{<Mail className="w-5 h-5 text-[#161F1C]" />}{<span className="text-sm text-[#161F1C] font-medium">Typical turnaround: 5–7 business days with revisions included.</span>}</div>}</div>}{<div className="pt-4 border-t border-[#161F1C]/15 flex items-center justify-between">{<button type="button" onClick={() => u(null)} className="px-4 py-2 font-oswald text-xs uppercase tracking-wider text-[#161F1C]/70 hover:text-[#161F1C]">Close</button>}{<a href={`mailto:rodney@moorecopy.com?subject=Booking%20Inquiry:%20${encodeURIComponent(m.title)}`} className="flex items-center gap-1.5 px-5 py-2.5 bg-[#BAEB7E] text-[#161F1C] font-oswald text-xs uppercase tracking-wider rounded font-medium hover:bg-[#a8df63] transition-colors">Start Project ({m.title}){<ExternalLink className="w-3.5 h-3.5" />}</a>}</div>}</div>}</div>}</AnimatePresence>}</section>;
}
```

### File 5 of 8: /components/templates/copywriter-portfolio-landing-page-rodney/Section05_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let l = [{
  id: "t-01",
  layout: "avatar-top",
  author: "Arif Hossain",
  role: "Founder, SaaSKit",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80",
  rating: 5,
  quote: '"Outstanding copy that captured our brand voice perfectly and turned visitors into customers. Highly recommend!"'
}, {
  id: "t-02",
  layout: "avatar-bottom",
  author: "Marcus Vance",
  role: "CMO, Apex Brand",
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80",
  rating: 5,
  quote: '"Elevated our conversions instantly by reshaping complex product benefits into crisp, memorable narratives!"'
}, {
  id: "t-03",
  layout: "avatar-top",
  author: "David Sterling",
  role: "Head of Growth, Bento",
  avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&auto=format&fit=crop&q=80",
  rating: 5,
  quote: '"Exceptional precision and strategic insight that transformed our cold email campaigns into revenue engines."'
}, {
  id: "t-04",
  layout: "avatar-bottom",
  author: "Elena Rostova",
  role: "Product Lead, Craftly",
  avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=160&auto=format&fit=crop&q=80",
  rating: 5,
  quote: '"Brilliant storytelling craft that immediately resonated with our audience and multiplied qualified leads."'
}, {
  id: "t-05",
  layout: "avatar-top",
  author: "Julian Chen",
  role: "Founder, CloudFlow",
  avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=160&auto=format&fit=crop&q=80",
  rating: 5,
  quote: '"Sharp, persuasive writing delivered ahead of schedule. Our landing page engagement surged remarkably fast!"'
}, {
  id: "t-06",
  layout: "avatar-bottom",
  author: "Sophia Morales",
  role: "Design Director, Studio",
  avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=160&auto=format&fit=crop&q=80",
  rating: 5,
  quote: '"Masterful execution of brand positioning. The words felt authentic, high-impact, and undeniably powerful."'
}, {
  id: "t-07",
  layout: "avatar-top",
  author: "Nathan Ray",
  role: "VP Marketing, Nexa",
  avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=160&auto=format&fit=crop&q=80",
  rating: 5,
  quote: '"A game-changer for our SaaS launch. Clear messaging that drove massive click-through rates effortlessly!"'
}, {
  id: "t-08",
  layout: "social-proof-stat",
  author: "Community",
  role: "Global Clients",
  avatar: "",
  rating: 4.9,
  quote: "I’ve completed 6.8k+ copywriting projects that deliver real results."
}];
export default function Section05_Testimonials() {
  let [e, d] = (0, i.useState)(l),
    [c, x] = (0, i.useState)("t-03"),
    [p, m] = (0, i.useState)(!1),
    [u, f] = (0, i.useState)(null),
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
    b = e.slice(0, 4),
    y = e.slice(4),
    v = ({
      size: e = 20
    }) => <svg width={e} height={e} viewBox="0 0 24 24" fill="#FF7723" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">{<path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />}</svg>,
    j = () => <div className="flex items-center gap-[6px]">{[0, 1, 2, 3, 4].map(e => <Comp_V size={18} />)}</div>,
    C = (e, i) => <div className={`flex flex-row items-center px-6 sm:px-8 py-5 gap-6 w-full h-[96px] rounded-[12px] transition-colors duration-300 ${i ? "bg-[#BAEB7E]" : "bg-[#F8F8EF]"}`}>{<div className="relative w-[56px] h-[56px] rounded-[6px] overflow-hidden bg-[#161F1C] flex-shrink-0 border border-[#161F1C]/15">{<default src={e.avatar} alt={e.author} fill={!0} sizes="56px" className="object-cover" referrerPolicy="no-referrer" />}</div>}{<div className="flex flex-col justify-center items-start gap-[2px]">{<span className="font-oswald font-medium text-[22px] sm:text-[24px] leading-[36px] tracking-[-0.04em] text-[#161F1C]">{e.author}</span>}{<span className="font-inter-tight font-normal text-[15px] sm:text-[16px] leading-[130%] tracking-[-0.01em] text-[#161F1C]/80">{e.role}</span>}</div>}</div>,
    F = (e, i, s) => {
      let a = () => <div className="flex flex-row items-center gap-[10px]">{<span className="font-oswald font-medium text-[24px] leading-[36px] tracking-[-0.04em] text-[#161F1C]">{e.rating.toFixed(1)}</span>}{<Comp_J />}</div>,
        r = () => <p className="font-oswald font-medium text-[22px] sm:text-[24px] leading-[36px] tracking-[-0.04em] text-[#161F1C] w-full text-left">{<span className="inline-block w-[3.5rem]" aria-hidden="true" />}{e.quote}</p>;
      return <div className={`flex flex-col justify-between items-start p-6 sm:p-8 w-full h-[361px] rounded-[12px] transition-colors duration-300 ${i ? "bg-[#BAEB7E]" : "bg-[#F8F8EF]"}`}>{"top" === s ? <React.Fragment>{<Comp_A />}{<Comp_R />}</React.Fragment> : <React.Fragment>{<Comp_R />}{<Comp_A />}</React.Fragment>}</div>;
    },
    N = (e, i) => {
      let r = c === e.id,
        n = i % 4 % 2 * .12,
        o = i % 4 < 2 ? -80 : 80;
      return "social-proof-stat" === e.layout ? <div initial={{
        opacity: 0,
        x: o
      }} whileInView={{
        opacity: 1,
        x: 0
      }} viewport={{
        once: !1,
        amount: .15
      }} transition={{
        duration: .85,
        delay: n,
        ease: [.22, 1, .36, 1]
      }} draggable={!0} onDragStart={() => h(e.id)} onDragOver={g} onDrop={() => w(e.id)} onMouseEnter={() => x(e.id)} className={`flex flex-col justify-between items-start p-6 sm:p-8 w-full h-[462px] rounded-[12px] cursor-pointer transition-all duration-300 ${r ? "bg-[#BAEB7E]" : "bg-[#F2F9DA]"} ${u === e.id ? "opacity-40 scale-[0.98]" : "opacity-100"}`}>{<div className="flex flex-row items-center gap-6 sm:gap-10 md:gap-12 w-full">{<div className="flex flex-row items-baseline gap-1">{<span className="font-oswald font-medium text-[56px] sm:text-[64px] leading-[104%] tracking-[-0.04em] text-[#161F1C]">4.9</span>}{<span className="font-oswald font-medium text-[22px] sm:text-[24px] leading-[36px] tracking-[-0.04em] text-[#161F1C]">/5</span>}</div>}{<p className="font-inter-tight font-medium text-[15px] sm:text-[16px] leading-[130%] tracking-[-0.01em] text-[#161F1C]/80 flex-1">I’ve completed 6.8k+ copywriting projects that deliver real results.</p>}</div>}{<div className="flex flex-col items-start gap-6 w-full mt-auto">{<div className="flex flex-row items-center gap-3 w-full">{<div className="flex items-center">{<div className="relative w-[48px] h-[48px] sm:w-[50px] sm:h-[50px] rounded-full overflow-hidden border-2 border-[#161F1C] z-30">{<default src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="client" fill={!0} className="object-cover" referrerPolicy="no-referrer" />}</div>}{<div className="relative w-[48px] h-[48px] sm:w-[50px] sm:h-[50px] rounded-full overflow-hidden border-2 border-[#161F1C] -ml-4 z-20">{<default src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="client" fill={!0} className="object-cover" referrerPolicy="no-referrer" />}</div>}{<div className="relative w-[48px] h-[48px] sm:w-[50px] sm:h-[50px] rounded-full bg-[#BAEB7E] border-2 border-[#161F1C] flex items-center justify-center -ml-4 z-10 font-oswald font-medium text-[18px] sm:text-[20px] leading-none text-[#161F1C]">5k+</div>}</div>}{<div className="flex flex-col items-start gap-1">{<div className="flex items-center gap-[4px]">{[0, 1, 2, 3, 4].map(e => <Comp_V size={16} />)}</div>}{<span className="font-inter-tight font-semibold text-[14px] sm:text-[16px] leading-[120%] tracking-[-0.02em] text-[#161F1C]">Trusted by clients worldwide</span>}</div>}</div>}{<button type="button" onClick={() => m(!0)} className="flex flex-row justify-between items-center w-full px-4 py-4 sm:py-[18px] bg-[#BAEB7E] border border-[#161F1C] rounded-[6px] hover:bg-[#aee668] transition-colors cursor-pointer group">{<span className="font-oswald font-medium text-[18px] sm:text-[20px] leading-none tracking-[-0.04em] text-[#161F1C]">Leave a review</span>}{<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 flex-shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">{<path d="M3.5 12.5L12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5" stroke="#161F1C" strokeWidth="2.2" strokeLinecap="square" />}</svg>}</button>}</div>}</div> : "avatar-top" === e.layout ? <div initial={{
        opacity: 0,
        x: o
      }} whileInView={{
        opacity: 1,
        x: 0
      }} viewport={{
        once: !1,
        amount: .15
      }} transition={{
        duration: .85,
        delay: n,
        ease: [.22, 1, .36, 1]
      }} draggable={!0} onDragStart={() => h(e.id)} onDragOver={g} onDrop={() => w(e.id)} onMouseEnter={() => x(e.id)} className={`flex flex-col items-start gap-[5px] w-full h-[462px] cursor-pointer ${u === e.id ? "opacity-40 scale-[0.98]" : "opacity-100"}`}>{C(e, r)}{F(e, r, "top")}</div> : <div initial={{
        opacity: 0,
        x: o
      }} whileInView={{
        opacity: 1,
        x: 0
      }} viewport={{
        once: !1,
        amount: .15
      }} transition={{
        duration: .85,
        delay: n,
        ease: [.22, 1, .36, 1]
      }} draggable={!0} onDragStart={() => h(e.id)} onDragOver={g} onDrop={() => w(e.id)} onMouseEnter={() => x(e.id)} className={`flex flex-col items-start gap-[5px] w-full h-[462px] cursor-pointer ${u === e.id ? "opacity-40 scale-[0.98]" : "opacity-100"}`}>{F(e, r, "bottom")}{C(e, r)}</div>;
    };
  return <section id="testimonials-section" className="relative flex flex-col items-start w-full bg-[#161F1C] p-[5px] box-border text-[#161F1C] select-none">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Oswald:wght@400;500;600;700&display=swap');
        .font-oswald { font-family: 'Oswald', sans-serif; }
        .font-inter-tight { font-family: 'Inter Tight', sans-serif; }
      `
    }} />}{<div id="testimonials-top-row" className="flex flex-col lg:flex-row justify-between items-start lg:items-end w-full p-6 sm:p-8 md:p-[48px_32px] gap-8 lg:gap-[60px] xl:gap-[249px] bg-[#F2F9DA] rounded-[16px] box-border mb-[5px]">{<div id="testimonials-frame-226" className="flex flex-col items-start gap-[16px] sm:gap-[24px] md:gap-[32px] w-full max-w-[530px]">{<span id="testimonials-eyebrow" className="font-oswald font-medium text-[18px] sm:text-[21px] leading-[1.2] tracking-[-0.04em] text-[#161F1C] uppercase">Testimonials</span>}{<h2 id="testimonials-heading" className="font-oswald font-medium text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] leading-[1.04] tracking-[-0.04em] text-[#161F1C]">Honest feedback from valued people</h2>}</div>}{<div id="testimonials-frame-227" className="flex flex-col justify-between items-start pt-2 lg:pt-[10px] gap-[20px] sm:gap-[28px] md:gap-[32px] w-full max-w-[502px]">{<p id="testimonials-subheading" className="font-inter-tight font-medium text-[17px] sm:text-[19px] md:text-[22px] leading-[1.4] sm:leading-[1.6] tracking-[-0.01em] text-[#161F1C]/80">See what satisfied clients say about my copywriting, attention to detail, and seamless collaboration.</p>}{<a id="btn-testimonials-cta" href="mailto:rodney@moorecopy.com?subject=Project%20Inquiry%20from%20Testimonials" className="group flex flex-row justify-between items-center w-full pb-[8px] sm:pb-[10px] border-b-[1.5px] border-[#161F1C] cursor-pointer hover:opacity-80 transition-opacity">{<span className="font-oswald font-medium text-[24px] sm:text-[28px] md:text-[32px] leading-none tracking-[-0.04em] text-[#161F1C] uppercase">Leat’s write</span>}{<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] flex-shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200">{<path d="M5 17L17 5M17 5H7.5M17 5V14.5" stroke="#161F1C" strokeWidth="2.8" strokeLinecap="square" />}</svg>}</a>}</div>}</div>}{<div id="testimonials-grid-container" className="flex flex-col items-start w-full gap-[5px]">{<div id="testimonials-row-1" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[5px] w-full items-stretch">{b.map((e, t) => N(e, t))}</div>}{<div id="testimonials-row-2" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[5px] w-full items-stretch">{y.map((e, t) => N(e, t + 4))}</div>}</div>}{<AnimatePresence>{p && <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">{<div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} onClick={() => m(!1)} className="fixed inset-0 bg-[#161F1C]/80 backdrop-blur-md" />}{<div initial={{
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
        }} className="relative w-full max-w-lg bg-[#F8F8EF] text-[#161F1C] border border-[#161F1C] rounded-[16px] p-6 sm:p-8 shadow-2xl z-10 overflow-hidden">{<div className="flex items-start justify-between pb-4 border-b border-[#161F1C]/15">{<div>{<span className="text-xs uppercase font-oswald tracking-widest text-[#161F1C]/60">Client Feedback</span>}{<h3 className="font-oswald font-medium text-3xl text-[#161F1C] mt-1">Leave a Review</h3>}</div>}{<button type="button" onClick={() => m(!1)} className="p-2 rounded-md border border-[#161F1C]/20 hover:bg-[#161F1C] hover:text-[#F8F8EF] transition-colors cursor-pointer">{<X className="w-5 h-5" />}</button>}</div>}{<div className="py-6 space-y-4 font-inter-tight">{<p className="text-sm text-[#161F1C]/80">Thank you for working together! Share your experience or feedback to help elevate upcoming projects.</p>}{<div className="flex items-center gap-1 py-2">{[1, 2, 3, 4, 5].map(e => <button type="button" className="p-1 text-[#FF7723] hover:scale-110 transition-transform cursor-pointer">{<svg width="24" height="24" viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6">{<path d="M10 1L12.7 6.8L19 7.6L14.3 12L15.6 18.2L10 15.1L4.4 18.2L5.7 12L1 7.6L7.3 6.8L10 1Z" />}</svg>}</button>)}</div>}</div>}{<div className="pt-4 border-t border-[#161F1C]/15 flex items-center justify-between">{<button type="button" onClick={() => m(!1)} className="px-4 py-2 font-oswald text-xs uppercase tracking-wider text-[#161F1C]/70">Cancel</button>}{<a href="mailto:rodney@moorecopy.com?subject=Client%20Review%20Submission" className="flex items-center gap-1.5 px-5 py-2.5 bg-[#BAEB7E] text-[#161F1C] font-oswald text-xs uppercase tracking-wider rounded font-medium hover:bg-[#a8df63] transition-colors">Submit Review{<ExternalLink className="w-3.5 h-3.5" />}</a>}</div>}</div>}</div>}</AnimatePresence>}</section>;
}
```

### File 6 of 8: /components/templates/copywriter-portfolio-landing-page-rodney/Section06_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let a = [{
  id: "award-01",
  source: "Copyfolio",
  title: "TOP COPYWRITER",
  organization: "Copyfolio Directory",
  year: "2025",
  statsLabel: "Top 1% Rated",
  percentage: "97%"
}, {
  id: "award-02",
  source: "The Copy Club",
  title: "FEATURED WRITER",
  organization: "The Copy Club",
  year: "2024",
  statsLabel: "Editor’s Choice",
  percentage: "92%"
}, {
  id: "award-03",
  source: "Clutch",
  title: "CLIENT CHOICE AWARD",
  organization: "Clutch.co",
  year: "2024",
  statsLabel: "Global Winner",
  percentage: "100%"
}, {
  id: "award-04",
  source: "Freelancer Awards",
  title: "EXCELLENCE IN COPYWRITING",
  organization: "Freelancer Awards 2025",
  year: "2025",
  statsLabel: "Gold Trophy",
  percentage: "89%"
}, {
  id: "award-05",
  source: "Upwork",
  title: "TOP RATED PLUS WRITER",
  organization: "Upwork",
  year: "2024-2025",
  statsLabel: "100% Success",
  percentage: "95%"
}];
export default function Section06_Works() {
  let [e, r] = (0, i.useState)("award-03");
  return <section id="awards-section" className="relative flex flex-col items-start w-full bg-[#161F1C] p-[5px] box-border text-[#161F1C] select-none">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Oswald:wght@400;500;600;700&display=swap');
        .font-oswald { font-family: 'Oswald', sans-serif; }
        .font-inter-tight { font-family: 'Inter Tight', sans-serif; }
      `
    }} />}{<div id="awards-top-row" initial={{
      opacity: 0,
      y: 30
    }} whileInView={{
      opacity: 1,
      y: 0
    }} viewport={{
      once: !1,
      amount: .2
    }} transition={{
      duration: .7,
      ease: [.22, 1, .36, 1]
    }} className="flex flex-col justify-center items-center w-full p-[32px_20px] sm:p-[40px_24px] md:p-[48px_32px] gap-[16px] sm:gap-[24px] md:gap-[32px] bg-[#F2F9DA] rounded-[16px] box-border mb-[5px] text-center">{<span id="awards-eyebrow" className="w-full font-oswald font-medium text-[18px] sm:text-[21px] leading-[31px] tracking-[-0.04em] text-[#161F1C] text-center uppercase">AWARDS</span>}{<h2 id="awards-heading" className="w-full font-oswald font-medium text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] leading-[1.04] tracking-[-0.04em] text-[#161F1C] text-center">Awards & Recognition</h2>}</div>}{<div id="awards-list-container" className="flex flex-col items-stretch w-full gap-[5px]">{a.map((i, a) => {
        let n = e === i.id;
        return <div initial={{
          opacity: 0,
          x: a % 2 == 0 ? -90 : 90
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: !1,
          amount: .15
        }} transition={{
          duration: .85,
          delay: .08 * a,
          ease: [.22, 1, .36, 1]
        }} onMouseEnter={() => r(i.id)} className="relative w-full cursor-pointer group">{n ? <div className="relative w-full flex flex-col items-center">{<div className="relative w-full flex flex-col items-center">{<div className="relative w-[96%] sm:w-[97%] md:w-[98%] h-[56px] sm:h-[68px] md:h-[78px] bg-[#BAEB7E] rounded-t-[10px] flex items-center justify-center overflow-hidden border-t border-x border-[#161F1C]/20 shadow-inner">{<div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none">{<span className="font-oswald font-black text-[70px] sm:text-[92px] md:text-[110px] text-[#161F1C] opacity-95 tracking-[-0.06em] scale-y-110 leading-none">{i.percentage || "100%"}</span>}</div>}{<div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/10 pointer-events-none" />}</div>}{<div className="relative w-full z-20">{<div className="absolute -top-[16px] left-0 w-[24px] sm:w-[32px] h-[16px] z-10" style={{
                  background: "linear-gradient(135deg, #a3d463 0%, #161F1C 100%)",
                  clipPath: "polygon(100% 0, 0 100%, 100% 100%)"
                }} />}{<div className="absolute -top-[16px] right-0 w-[24px] sm:w-[32px] h-[16px] z-10" style={{
                  background: "linear-gradient(225deg, #a3d463 0%, #161F1C 100%)",
                  clipPath: "polygon(0 0, 0 100%, 100% 100%)"
                }} />}{<div className="relative w-full h-[88px] sm:h-[96px] md:h-[104px] bg-[#F8F8EF] shadow-2xl flex flex-row items-center justify-between px-6 sm:px-12 md:px-16 rounded-[12px] border-b-2 border-[#BAEB7E]" style={{
                  clipPath: "polygon(0% 0%, 100% 0%, 98.5% 100%, 1.5% 100%)"
                }}>{<div className="flex items-center min-w-[120px] sm:min-w-[160px]">{<span className="font-inter-tight font-medium text-[16px] sm:text-[18px] text-[#161F1C] tracking-tight">{i.source}</span>}</div>}{<div className="flex-1 flex justify-center items-center text-center px-2">{<span className="font-oswald font-bold text-[22px] sm:text-[28px] md:text-[36px] text-[#161F1C] tracking-[-0.03em] uppercase leading-none">{i.title}</span>}</div>}{<div className="flex items-center justify-end min-w-[120px] sm:min-w-[160px]">{<span className="font-inter-tight italic font-normal text-[15px] sm:text-[17px] text-[#161F1C] text-right">{i.organization}</span>}</div>}</div>}</div>}</div>}</div> : <div className="flex flex-row items-center justify-between w-full h-[88px] sm:h-[96px] md:h-[104px] px-6 sm:px-12 md:px-16 bg-[#F8F8EF] rounded-[12px] border border-transparent hover:border-[#161F1C]/15 transition-all duration-300 shadow-sm">{<div className="flex items-center min-w-[120px] sm:min-w-[160px]">{<span className="font-inter-tight font-normal text-[15px] sm:text-[17px] md:text-[18px] text-[#161F1C]/80 tracking-tight">{i.source}</span>}</div>}{<div className="flex-1 flex justify-center items-center text-center px-2">{<span className="font-oswald font-medium text-[20px] sm:text-[26px] md:text-[32px] text-[#161F1C] tracking-[-0.03em] uppercase leading-none group-hover:tracking-wider transition-all duration-300">{i.title}</span>}</div>}{<div className="flex items-center justify-end min-w-[120px] sm:min-w-[160px]">{<span className="font-inter-tight font-normal text-[14px] sm:text-[16px] md:text-[17px] text-[#161F1C]/60 text-right">{i.organization}</span>}</div>}</div>}</div>;
      })}</div>}</section>;
}
```

### File 7 of 8: /components/templates/copywriter-portfolio-landing-page-rodney/Section07_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

let i = [{
    id: "award-01",
    source: "Copyfolio",
    title: "TOP COPYWRITER",
    organization: "Copyfolio Directory",
    year: "2025",
    statsLabel: "Top 1% Rated",
    percentage: "97%"
  }, {
    id: "award-02",
    source: "The Copy Club",
    title: "FEATURED WRITER",
    organization: "The Copy Club",
    year: "2024",
    statsLabel: "Editor’s Choice",
    percentage: "92%"
  }, {
    id: "award-03",
    source: "Clutch",
    title: "CLIENT CHOICE AWARD",
    organization: "Clutch.co",
    year: "2024",
    statsLabel: "Global Winner",
    percentage: "100%"
  }, {
    id: "award-04",
    source: "Freelancer Awards",
    title: "EXCELLENCE IN COPYWRITING",
    organization: "Freelancer Awards 2025",
    year: "2025",
    statsLabel: "Gold Trophy",
    percentage: "89%"
  }, {
    id: "award-05",
    source: "Upwork",
    title: "TOP RATED PLUS WRITER",
    organization: "Upwork",
    year: "2024-2025",
    statsLabel: "100% Success",
    percentage: "95%"
  }];
  export default (function () {
    let [e, n] = useState("award-03");
    return <section id="awards-section" className="relative flex flex-col items-start w-full bg-[#161F1C] p-[5px] box-border text-[#161F1C] select-none">{<style dangerouslySetInnerHTML={{
        __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Oswald:wght@400;500;600;700&display=swap');
        .font-oswald { font-family: 'Oswald', sans-serif; }
        .font-inter-tight { font-family: 'Inter Tight', sans-serif; }
      `
      }} />}{<motion.div id="awards-top-row" initial={{
        opacity: 0,
        y: 30
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: !1,
        amount: .2
      }} transition={{
        duration: .7,
        ease: [.22, 1, .36, 1]
      }} className="flex flex-col justify-center items-center w-full p-[32px_20px] sm:p-[40px_24px] md:p-[48px_32px] gap-[16px] sm:gap-[24px] md:gap-[32px] bg-[#F2F9DA] rounded-[16px] box-border mb-[5px] text-center">{<span id="awards-eyebrow" className="w-full font-oswald font-medium text-[18px] sm:text-[21px] leading-[31px] tracking-[-0.04em] text-[#161F1C] text-center uppercase">AWARDS</span>}{<h2 id="awards-heading" className="w-full font-oswald font-medium text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] leading-[1.04] tracking-[-0.04em] text-[#161F1C] text-center">Awards & Recognition</h2>}</motion.div>}{<div id="awards-list-container" className="flex flex-col items-stretch w-full gap-[5px]">{i.map((s, i) => {
          let r = e === s.id;
          return <motion.div initial={{
            opacity: 0,
            x: i % 2 == 0 ? -90 : 90
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !1,
            amount: .15
          }} transition={{
            duration: .85,
            delay: .08 * i,
            ease: [.22, 1, .36, 1]
          }} onMouseEnter={() => n(s.id)} className="relative w-full cursor-pointer group">{r ? <div className="relative w-full flex flex-col items-center">{<div className="relative w-full flex flex-col items-center">{<div className="relative w-[96%] sm:w-[97%] md:w-[98%] h-[56px] sm:h-[68px] md:h-[78px] bg-[#BAEB7E] rounded-t-[10px] flex items-center justify-center overflow-hidden border-t border-x border-[#161F1C]/20 shadow-inner">{<div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none">{<span className="font-oswald font-black text-[70px] sm:text-[92px] md:text-[110px] text-[#161F1C] opacity-95 tracking-[-0.06em] scale-y-110 leading-none">{s.percentage || "100%"}</span>}</div>}{<div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/10 pointer-events-none" />}</div>}{<div className="relative w-full z-20">{<div className="absolute -top-[16px] left-0 w-[24px] sm:w-[32px] h-[16px] z-10" style={{
                    background: "linear-gradient(135deg, #a3d463 0%, #161F1C 100%)",
                    clipPath: "polygon(100% 0, 0 100%, 100% 100%)"
                  }} />}{<div className="absolute -top-[16px] right-0 w-[24px] sm:w-[32px] h-[16px] z-10" style={{
                    background: "linear-gradient(225deg, #a3d463 0%, #161F1C 100%)",
                    clipPath: "polygon(0 0, 0 100%, 100% 100%)"
                  }} />}{<div className="relative w-full h-[88px] sm:h-[96px] md:h-[104px] bg-[#F8F8EF] shadow-2xl flex flex-row items-center justify-between px-6 sm:px-12 md:px-16 rounded-[12px] border-b-2 border-[#BAEB7E]" style={{
                    clipPath: "polygon(0% 0%, 100% 0%, 98.5% 100%, 1.5% 100%)"
                  }}>{<div className="flex items-center min-w-[120px] sm:min-w-[160px]">{<span className="font-inter-tight font-medium text-[16px] sm:text-[18px] text-[#161F1C] tracking-tight">{s.source}</span>}</div>}{<div className="flex-1 flex justify-center items-center text-center px-2">{<span className="font-oswald font-bold text-[22px] sm:text-[28px] md:text-[36px] text-[#161F1C] tracking-[-0.03em] uppercase leading-none">{s.title}</span>}</div>}{<div className="flex items-center justify-end min-w-[120px] sm:min-w-[160px]">{<span className="font-inter-tight italic font-normal text-[15px] sm:text-[17px] text-[#161F1C] text-right">{s.organization}</span>}</div>}</div>}</div>}</div>}</div> : <div className="flex flex-row items-center justify-between w-full h-[88px] sm:h-[96px] md:h-[104px] px-6 sm:px-12 md:px-16 bg-[#F8F8EF] rounded-[12px] border border-transparent hover:border-[#161F1C]/15 transition-all duration-300 shadow-sm">{<div className="flex items-center min-w-[120px] sm:min-w-[160px]">{<span className="font-inter-tight font-normal text-[15px] sm:text-[17px] md:text-[18px] text-[#161F1C]/80 tracking-tight">{s.source}</span>}</div>}{<div className="flex-1 flex justify-center items-center text-center px-2">{<span className="font-oswald font-medium text-[20px] sm:text-[26px] md:text-[32px] text-[#161F1C] tracking-[-0.03em] uppercase leading-none group-hover:tracking-wider transition-all duration-300">{s.title}</span>}</div>}{<div className="flex items-center justify-end min-w-[120px] sm:min-w-[160px]">{<span className="font-inter-tight font-normal text-[14px] sm:text-[16px] md:text-[17px] text-[#161F1C]/60 text-right">{s.organization}</span>}</div>}</div>}</motion.div>;
        })}</div>}</section>;
  });
```

### File 8 of 8: /components/templates/copywriter-portfolio-landing-page-rodney/Section08_Footer.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
export default function Section08_Footer() {
  let [e, r] = (0, i.useState)(!1),
    [n, o] = (0, i.useState)(!1),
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
```

### Install Dependencies:
(no external dependencies required)

### Update /app/page.tsx:

Replace the contents of /app/page.tsx with:

```tsx
"use client";

import Section01_HeaderHero from "@/components/templates/copywriter-portfolio-landing-page-rodney/Section01_HeaderHero";
import Section02_Works from "@/components/templates/copywriter-portfolio-landing-page-rodney/Section02_Works";
import Section03_Testimonials from "@/components/templates/copywriter-portfolio-landing-page-rodney/Section03_Testimonials";
import Section04_Services from "@/components/templates/copywriter-portfolio-landing-page-rodney/Section04_Services";
import Section05_Testimonials from "@/components/templates/copywriter-portfolio-landing-page-rodney/Section05_Testimonials";
import Section06_Works from "@/components/templates/copywriter-portfolio-landing-page-rodney/Section06_Works";
import Section07_About from "@/components/templates/copywriter-portfolio-landing-page-rodney/Section07_About";
import Section08_Footer from "@/components/templates/copywriter-portfolio-landing-page-rodney/Section08_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_Works />
      <Section03_Testimonials />
      <Section04_Services />
      <Section05_Testimonials />
      <Section06_Works />
      <Section07_About />
      <Section08_Footer />
    </main>
  );
}

```

### Rules:
- Copy each file EXACTLY as provided
- Do NOT modify, refactor, or rename anything
- Do NOT change any Tailwind classes
- Do NOT add features or "improvements"
- Just create the 8 files and update page.tsx