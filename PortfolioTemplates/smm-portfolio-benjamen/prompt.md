## Add Template: Smm Portfolio Benjamen

### File 1 of 11: /components/templates/smm-portfolio-benjamen/Section01_HeaderHero.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

let r = (...e) => e.filter(Boolean).join(" ");
  export default (function ({
    className: e
  }) {
    let [c, d] = useState("Home"),
      [x, m] = useState(!1),
      [p, h] = useState(null),
      [g, f] = useState(null),
      [u, b] = useState(!1),
      [j, v] = useState(!1),
      w = [{
        id: "home",
        label: "Home"
      }, {
        id: "about",
        label: "About me"
      }, {
        id: "expertise",
        label: "Expertise"
      }, {
        id: "featured",
        label: "Featured Work"
      }, {
        id: "case",
        label: "Case Studies"
      }, {
        id: "results",
        label: "Results"
      }, {
        id: "testimonials",
        label: "Testimonials"
      }, {
        id: "experience",
        label: "Experience"
      }, {
        id: "contact",
        label: "Contact"
      }],
      N = (e, a) => {
        if (d(a), "home" === e) return void window.scrollTo({
          top: 0,
          behavior: "smooth"
        });
        let t = e;
        "featured" === e && (t = "featured-work"), "case" === e && (t = "case-studies"), "showcase" === e && (t = "featured-work"), "contact" === e && (t = "contacts");
        let s = document.getElementById(t);
        if (s) {
          let e = s.getBoundingClientRect().top + window.scrollY + -20;
          window.scrollTo({
            top: e,
            behavior: "smooth"
          });
        }
      },
      y = [{
        name: "Facebook",
        url: "https://www.facebook.com",
        iconUrl: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/facebook.svg"
      }, {
        name: "Linkedin",
        url: "https://www.linkedin.com",
        iconUrl: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/linkedin.svg"
      }, {
        name: "Twitter",
        url: "https://twitter.com",
        iconUrl: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/twitter.svg"
      }, {
        name: "Youtube",
        url: "https://www.youtube.com",
        iconUrl: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/youtube.svg"
      }],
      k = ["https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/logo%2001.svg", "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/logo%2002.svg", "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/logo%2003.svg", "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/logo%2004.svg", "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/logo%2005.svg", "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/logo%2006.svg"],
      B = {
        hidden: {
          opacity: 0,
          y: 16
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: .6,
            ease: [.16, 1, .3, 1]
          }
        }
      };
    return <div className={r("relative w-full bg-white", e)}>{<style dangerouslySetInnerHTML={{
        __html: `
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Geist:wght@100..900&family=Inter:ital,wght@0,300..900;1,300..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');
        .font-shoulders { font-family: "Big Shoulders Display", sans-serif !important; }
        .font-geist { font-family: "Geist", sans-serif !important; }
        .font-sans { font-family: "Inter", sans-serif !important; }
        .font-mono { font-family: "JetBrains Mono", monospace !important; }
      `
      }} />}{<div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-0 lg:gap-[36px] bg-white">{<div className="flex lg:hidden w-full h-[72px] items-center justify-between border-b border-gray-100 px-2">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/Brand%20logo%20with%20name.svg" alt="Brand Logo" className="h-[36px] object-contain" />}{<button onClick={() => m(!x)} className="p-2 text-[#000000] focus:outline-none" aria-label="Toggle menu">{x ? <l.X className="h-6 w-6" /> : <i.Menu className="h-6 w-6" />}</button>}</div>}{<AnimatePresence>{x && <React.Fragment>{<motion.div initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} exit={{
              opacity: 0
            }} onClick={() => m(!1)} className="fixed inset-0 top-[72px] bg-black/10 backdrop-blur-md z-40 lg:hidden" />}{<motion.div initial={{
              height: 0,
              opacity: 0
            }} animate={{
              height: "auto",
              opacity: 1
            }} exit={{
              height: 0,
              opacity: 0
            }} transition={{
              duration: .3,
              ease: "easeInOut"
            }} className="absolute left-0 right-0 top-[72px] z-50 lg:hidden overflow-hidden border-b border-gray-100 bg-[#fafafa]/95 backdrop-blur-lg flex flex-col gap-6 p-6 shadow-xl">{<div className="flex flex-col gap-3">{w.map(e => <button onClick={() => {
                  N(e.id, e.label), m(!1);
                }} className={r("text-left py-1 text-base transition-colors duration-200", c === e.label ? "text-[#000000] font-semibold font-sans" : "text-gray-500 font-normal font-sans hover:text-[#000000]")}>{e.label}</button>)}</div>}{<div className="space-y-3 pt-4 border-t border-gray-200">{<div className="flex items-center justify-between">{<span className="text-xs font-medium text-gray-400 font-sans tracking-tight">Tools I Use</span>}{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/pen.svg" alt="Edit" className="w-[12px] h-[12px]" />}</div>}{<div className="flex items-center gap-3">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/canva.png" alt="Canva" className="w-[30px] h-[30px] grayscale" />}{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/notion.png" alt="Notion" className="w-[30px] h-[30px] object-contain" />}{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/blade.png" alt="Blade" className="w-[30px] h-[30px]" />}{<div className="w-[30px] h-[30px] rounded-full bg-[#000000] flex items-center justify-center text-[11px] font-semibold text-white">21+</div>}</div>}</div>}{<div className="space-y-3 pt-4 border-t border-gray-200">{<div className="flex items-center justify-between">{<span className="text-xs font-medium text-gray-400 font-sans tracking-tight">Connect With</span>}{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/pen.svg" alt="Edit" className="w-[12px] h-[12px]" />}</div>}{<div className="flex items-center gap-3">{y.map(e => {
                    let t = g === e.name || p === e.name;
                    return <a href={e.url} target="_blank" rel="noreferrer" onClick={() => {
                      f(e.name);
                    }} onMouseEnter={() => h(e.name)} onMouseLeave={() => h(null)} className="w-[30px] h-[30px] flex items-center justify-center transition-all duration-300 transform hover:scale-110 cursor-pointer">{<img src={e.iconUrl} alt={e.name} className={r("w-[30px] h-[30px] transition-all duration-300", t ? "opacity-100 grayscale-0 brightness-0" : "opacity-60 hover:opacity-100 hover:brightness-0")} />}</a>;
                  })}</div>}</div>}</motion.div>}</React.Fragment>}</AnimatePresence>}{<div className="hidden lg:flex w-[186px] flex-shrink-0 border-r border-[rgba(0,0,0,0.10)]" />}{<motion.div initial={{
          opacity: 0,
          x: -20
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: .7,
          ease: [.16, 1, .3, 1]
        }} className="hidden lg:flex fixed top-0 bottom-0 pt-[48px] pb-12 w-[186px] flex-col items-start gap-[16px] overflow-y-auto scrollbar-none z-40 border-r border-[rgba(0,0,0,0.10)] px-4" style={{
          left: "calc(max(64px, (100vw - 1440px) / 2 + 64px))"
        }}>{<div className="relative flex items-center justify-center w-[58px] h-[58px] rounded-full p-[1px] bg-gradient-to-tr from-[rgba(144,9,9,0.60)] to-[rgba(221,128,98,0.60)]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/Benjamen%20nav%20left%20img%2001.png" alt="Benjamen Cavalon" className="w-[56px] h-[56px] object-cover rounded-full border-2 border-white" referrerPolicy="no-referrer" />}</div>}{<p className="w-[144px] text-[14px] font-medium leading-normal tracking-[-0.14px] text-[#000000] font-sans">Social Media Marketing Manager</p>}{<div className="flex flex-col items-start gap-[-4px] self-stretch mt-1">{<span className="text-[32px] font-semibold leading-none tracking-[-1.28px] text-[#000000] font-sans">Benjamen</span>}{<span className="text-[32px] font-semibold leading-none tracking-[-1.28px] text-[#000000] font-sans">Cavalon</span>}</div>}{<div className="w-[144px] h-[1px] bg-[rgba(0,0,0,0.10)] my-1" />}{<div className="flex flex-col items-start gap-[12px] self-stretch select-none">{w.map(e => {
              let t = c === e.label;
              return <button onClick={() => N(e.id, e.label)} className={r("relative text-left transition-all duration-300 transform hover:translate-x-1 outline-none text-[18px] tracking-[-0.18px] uppercase-none", t ? "text-[#000000] font-semibold font-sans scale-102" : "text-[rgba(0,0,0,0.70)] font-normal font-sans hover:text-[#000000]")}>{e.label}{t && <motion.div layoutId="activeNavIndicator" className="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#000000]" />}</button>;
            })}</div>}{<div className="w-[144px] h-[1px] bg-[rgba(0,0,0,0.10)] my-1" />}{<div className="flex flex-col items-start gap-[12px] self-stretch">{<div className="flex items-center justify-between w-[144px] text-[#000000]">{<span className="text-[14px] font-medium tracking-[-0.14px] font-sans">Tools I Use</span>}{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/pen.svg" alt="Pen indicator" className="w-[12px] h-[12px] opacity-70" />}</div>}{<div className="flex items-center gap-[8px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/canva.png" alt="Canva Logo" className="w-[30px] h-[30px] object-contain rounded-full grayscale transition-all duration-200 hover:scale-105" />}{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/notion.png" alt="Notion Logo" className="w-[30px] h-[30px] object-contain transition-transform hover:scale-105 duration-200" />}{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/blade.png" alt="Blade Logo" className="w-[30px] h-[30px] transition-transform hover:scale-105 duration-200" />}{<div className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-[11px] font-semibold text-white transition-transform hover:scale-105 duration-200" style={{
                backgroundColor: "#000000"
              }}>21+</div>}</div>}</div>}{<div className="w-[144px] h-[1px] bg-[rgba(0,0,0,0.10)] my-1" />}{<div className="flex flex-col items-start gap-[12px] self-stretch">{<div className="flex items-center justify-between w-[144px] text-[#000000]">{<span className="text-[14px] font-medium tracking-[-0.14px] font-sans">Connect With</span>}{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/pen.svg" alt="Pen indicator" className="w-[12px] h-[12px] opacity-70" />}</div>}{<div className="flex items-center gap-[8px]">{y.map(e => {
                let t = g === e.name || p === e.name;
                return <a href={e.url} target="_blank" rel="noreferrer" onClick={() => {
                  f(e.name);
                }} onMouseEnter={() => h(e.name)} onMouseLeave={() => h(null)} className="w-[30px] h-[30px] flex items-center justify-center transition-all duration-300 transform hover:scale-110 cursor-pointer">{<img src={e.iconUrl} alt={e.name} className={r("w-[30px] h-[30px] transition-all duration-300", t ? "opacity-100 grayscale-0 brightness-0" : "opacity-60 hover:opacity-100 hover:brightness-0")} />}</a>;
              })}</div>}</div>}</motion.div>}{<motion.div variants={{
          hidden: {
            opacity: 0
          },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: .12,
              delayChildren: .1
            }
          }
        }} initial="hidden" animate="visible" className="flex flex-col items-start xl:w-[1090px] w-full pt-[120px] pb-[64px] gap-16 lg:gap-[86px] overflow-hidden">{<div className="flex flex-col xl:flex-row items-center gap-12 xl:gap-[24px] w-full">{<div className="flex flex-col items-start w-full xl:w-[533px] flex-shrink-0">{<motion.div variants={B} className="flex items-center h-[40px] gap-2 mb-[10px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/mouse%20pointer%20header.svg" alt="Greeting icon" className="w-[20px] h-[20px] select-none" />}{<span className="text-[18px] font-medium tracking-[-0.18px] text-[#000000] font-sans">Hey there. I'm</span>}</motion.div>}{<motion.div variants={B} className="flex flex-col items-start gap-0 xl:gap-[-8px] w-full mb-[2px]">{<h1 className="text-[72px] sm:text-[94px] font-extrabold leading-[0.9] tracking-[1.88px] text-[#000000] font-shoulders uppercase select-none">BENJAMEN</h1>}{<h1 className="text-[72px] sm:text-[94px] font-extrabold leading-[0.9] tracking-[1.88px] text-[#000000] font-shoulders uppercase select-none">CAVALON</h1>}</motion.div>}{<motion.p variants={B} className="w-full sm:w-[532px] text-[20px] font-medium leading-[150%] tracking-[-0.16px] text-[#000000] font-sans mb-[24px] mt-4">Helping brands grow through strategic content, audience engagement, and social media marketing.</motion.p>}{<motion.div variants={B} className="flex items-center gap-[8px] w-[190px] mb-[24px]">{<div className="relative flex h-2.5 w-2.5">{<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75" />}{<span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10b981]" />}</div>}{<span className="text-[14px] font-semibold tracking-[-0.112px] text-[#000000] font-sans">Available for new projects</span>}</motion.div>}{<motion.div variants={B} className="mb-[64px]">{<button onMouseEnter={() => b(!0)} onMouseLeave={() => {
                  b(!1), v(!1);
                }} onMouseDown={() => v(!0)} onMouseUp={() => v(!1)} className={r("flex items-center gap-[12px] px-6 py-4 rounded-full bg-[#000000] text-white font-medium text-[16px] tracking-[-0.128px] font-sans cursor-pointer transition-all duration-300", "shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] active:shadow-[0_2px_4px_rgba(0,0,0,0.02)]", "transform hover:-translate-y-[2px] active:translate-y-[1px]")}>{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[172px]">{<motion.span animate={{
                      y: j ? -20 : u ? -24 : 0,
                      rotateX: j ? -45 : u ? -90 : 0,
                      opacity: +!u
                    }} transition={{
                      duration: .35,
                      ease: [.16, 1, .3, 1]
                    }} className="inline-block origin-top whitespace-nowrap leading-none">Book a Discovery Call</motion.span>}{<motion.span initial={{
                      y: 24,
                      rotateX: 90,
                      opacity: 0
                    }} animate={{
                      y: j ? 0 : 24 * !u,
                      rotateX: j ? 0 : 90 * !u,
                      opacity: +!!u
                    }} transition={{
                      duration: .35,
                      ease: [.16, 1, .3, 1]
                    }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none">Book a Discovery Call</motion.span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<motion.img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" animate={{
                      x: j || u ? [0, 20, -20, 0] : 0,
                      y: j || u ? [0, -20, 20, 0] : 0,
                      opacity: u || j ? [1, 0, 0, 1] : 1
                    }} transition={{
                      duration: .45,
                      ease: [.16, 1, .3, 1]
                    }} className="w-[20px] h-[20px] absolute inset-0" />}</div>}</button>}</motion.div>}{<motion.div variants={B} className="flex flex-col items-start w-full sm:w-[420px] gap-[20px]">{<div className="w-full h-[1px] bg-[rgba(0,0,0,0.10)]" />}{<div className="flex items-center gap-[20px]">{<div className="flex items-center gap-[7px]">{[void 0, void 0, void 0, void 0, void 0].map((e, t) => <o.Star className="w-[18px] h-[18px] fill-[#eab308] stroke-[#eab308]" />)}</div>}{<span className="text-[16px] font-normal tracking-[-0.128px] text-[rgba(0,0,0,0.80)] font-sans">Rated by 25+ happy clients</span>}</div>}</motion.div>}</div>}{<motion.div variants={B} className="flex flex-col items-end w-full xl:w-[533px] gap-[32px] flex-shrink-0">{<div className="relative w-full overflow-hidden h-[340px] sm:h-[530px] group">{<video ref={e => {
                  e && (e.playbackRate = .75);
                }} src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/header%20right%20video.mp4" autoPlay={!0} loop={!0} muted={!0} playsInline={!0} className="w-full h-full object-cover transition-transform duration-700" />}{<div className="absolute inset-0 z-10 pointer-events-none shadow-[inset_0_0_24px_20px_#ffffff] sm:shadow-[inset_0_0_40px_32px_#ffffff]" />}{<div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none" />}{<div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none" />}{<div className="absolute top-0 bottom-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />}{<div className="absolute top-0 bottom-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />}</div>}{<div className="flex flex-col items-end w-full sm:w-[420px] gap-[20px]">{<div className="w-full h-[1px] bg-[rgba(0,0,0,0.10)]" />}{<div className="flex items-center gap-[12px]">{<div className="flex items-center -space-x-[6px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2001.png" alt="User avatar 1" className="w-[26px] h-[26px] rounded-full border border-white bg-slate-100 object-cover" referrerPolicy="no-referrer" />}{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2002.png" alt="User avatar 2" className="w-[26px] h-[26px] rounded-full border border-white bg-slate-100 object-cover" referrerPolicy="no-referrer" />}{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2003.png" alt="User avatar 3" className="w-[26px] h-[26px] rounded-full border border-white bg-slate-100 object-cover" referrerPolicy="no-referrer" />}{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2004.png" alt="User avatar 4" className="w-[26px] h-[26px] rounded-full border border-white bg-slate-100 object-cover" referrerPolicy="no-referrer" />}</div>}{<span className="text-[16px] font-normal tracking-[-0.128px] text-[rgba(0,0,0,0.80)] font-sans text-right">150K+ Followers Grown</span>}</div>}</div>}</motion.div>}</div>}{<motion.div variants={B} className="flex flex-col items-center w-full gap-[40px] mt-4">{<h2 className="w-full max-w-[452px] text-center text-[16px] font-medium leading-[150%] tracking-[-0.128px] text-[#000000] font-sans uppercase">DRIVING GROWTH THROUGH CONTENT, SOCIAL MEDIA STRATEGY, AND PERFORMANCE MARKETING.</h2>}{<div className="relative w-full overflow-hidden py-4">{<div className="absolute left-0 top-0 bottom-0 w-[80px] sm:w-[120px] bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />}{<div className="absolute right-0 top-0 bottom-0 w-[80px] sm:w-[120px] bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />}{<div className="flex w-max gap-[68px]">{<motion.div className="flex gap-[68px] items-center flex-nowrap" animate={{
                  x: [0, -680]
                }} transition={{
                  repeat: 1 / 0,
                  repeatType: "loop",
                  duration: 32,
                  ease: "linear"
                }}>{k.map((e, t) => <img src={e} alt={`Partner Logo ${t + 1}`} className="h-[32px] max-w-[120px] sm:max-w-[160px] object-contain opacity-40 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />)}{k.map((e, t) => <img src={e} alt={`Partner Logo Duplicate ${t + 1}`} className="h-[32px] max-w-[120px] sm:max-w-[160px] object-contain opacity-40 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />)}{k.map((e, t) => <img src={e} alt={`Partner Logo Triplicate ${t + 1}`} className="h-[32px] max-w-[120px] sm:max-w-[160px] object-contain opacity-40 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />)}</motion.div>}</div>}</div>}</motion.div>}</motion.div>}</div>}</div>;
  });
```

### File 2 of 11: /components/templates/smm-portfolio-benjamen/Section02_About.tsx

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
  c = {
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
  x = {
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
  let e = (0, a.useRef)(null),
    d = (0, a.useRef)(null),
    [p, m] = (0, a.useState)(!0),
    [f, h] = (0, a.useState)(!1),
    [g, u] = (0, a.useState)(!1),
    [b, w] = (0, a.useState)(!1),
    [v, j] = (0, a.useState)(!1),
    [y, N] = (0, a.useState)(!1),
    [k, A] = (0, a.useState)(0),
    [I, S] = (0, a.useState)(!1);
  (0, a.useEffect)(() => {
    let e = () => {
      m(window.innerWidth >= 1024);
    };
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []);
  let {
      scrollYProgress: E
    } = useScroll({
      target: d,
      offset: ["start end", "end start"]
    }),
    B = (0, n.useTransform)(E, [0, .25], [-70, 0]),
    M = (0, n.useTransform)(E, [0, .25], [.85, 1]),
    R = (0, n.useTransform)(E, [0, .22, .35, .55], [0, 1, 1, 0]),
    _ = (0, n.useTransform)(E, [0, .22], [0, 1]),
    F = (0, n.useTransform)(E, [.35, .65], [320, 0]),
    C = (0, n.useTransform)(E, [.35, .65], [16, 0]),
    T = (0, n.useTransform)(E, [.35, .65], [418, 1090]),
    L = (0, n.useTransform)(E, [.35, .65], [320, 740]),
    G = (0, n.useTransform)(E, [.35, .65], [16, 24]),
    J = (0, n.useTransform)(E, [.38, .58], [0, 1]);
  (0, a.useEffect)(() => E.onChange(e => {
    e > .35 && e < .85 ? N(!0) : N(!1);
  }), [E]);
  let V = (0, a.useRef)(null),
    D = (0, a.useRef)(null);
  return (0, a.useEffect)(() => {
    V.current && (y ? V.current.play().catch(() => {}) : V.current.pause());
  }, [y]), (0, a.useEffect)(() => {
    D.current && D.current.play().catch(() => {});
  }, []), <div ref={e} id="about" className="w-full bg-[#FFFFFF] relative overflow-hidden text-[#000000] selection:bg-neutral-100">{<style dangerouslySetInnerHTML={{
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
        }} className="w-full text-[28px] sm:text-[38px] lg:text-[48px] font-medium leading-[1.3] sm:leading-[1.25] lg:leading-[1.12] tracking-[-1.44px] font-geist text-[#000000] text-left">{<div className="float-left flex items-center gap-[12px] h-[28px] sm:h-[36px] lg:h-[40px] mr-[48px] sm:mr-[72px] select-none">{<div className="w-[12px] h-[12px] rounded-full bg-[rgba(0,0,0,0.15)] flex-shrink-0 animate-pulse" />}{<span className="text-[18px] sm:text-[24px] font-medium tracking-[-0.24px] font-geist leading-none text-[#000000]">About</span>}</div>}{r.map((e, a) => <span className="inline-block whitespace-nowrap mr-[0.25em]">{e.split("").map((e, a) => <span variants={c} className="inline-block">{e}</span>)}</span>)}</h2>}{<div initial="hidden" whileInView="visible" onViewportEnter={() => {
          if (I) return;
          S(!0);
          let e = 0,
            t = setInterval(() => {
              A(e += 1), e >= 78 && clearInterval(t);
            }, Math.floor(15.384615384615385));
        }} viewport={{
          once: !0,
          margin: "-100px"
        }} className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-[40px] w-full max-w-[940px]">{<span className="text-[110px] md:text-[148px] font-medium leading-none tracking-[2.96px] font-shoulders uppercase text-[#000000] select-none min-w-[200px] tabular-nums">{k}+</span>}{<p variants={x} className="max-w-[703px] w-full text-[18px] md:text-[24px] font-medium leading-normal tracking-[-0.24px] font-geist text-[rgba(0,0,0,0.80)]">Brands, startups, and personal brands have trusted my strategies to improve reach, engagement, and online visibility.</p>}</div>}{<div ref={d} className="w-full relative mt-4 select-none" style={{
          perspective: "1200px"
        }}>{p ? <div className="relative w-full flex flex-col items-end">{<div className="flex items-center justify-start h-[320px] w-full relative overflow-visible">{<div style={{
                width: F,
                opacity: R,
                marginRight: C,
                rotateX: B,
                scale: M,
                transformOrigin: "top center"
              }} className="h-[320px] rounded-[16px] bg-[#f5f5f7] overflow-hidden border border-neutral-100 flex-shrink-0">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/about%20me%2001.png" alt="Benjamen Cavalon profile mockup" className="w-full h-full object-cover" referrerPolicy="no-referrer" />}</div>}{<div style={{
                width: T,
                height: L,
                borderRadius: G,
                rotateX: B,
                scale: M,
                opacity: _,
                transformOrigin: "top center"
              }} className={l("relative overflow-hidden border border-neutral-100 flex-shrink-0 z-20 group transition-shadow duration-500", "bg-[#FAF9F6]")}>{<video ref={D} autoPlay={!0} muted={!0} loop={!0} playsInline={!0} className="absolute inset-0 w-full h-full object-cover z-0" src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/about%20me%2002.mp4" />}{<div style={{
                  opacity: J
                }} className="absolute inset-0 w-full h-full bg-[#000000] z-10">{<video ref={V} muted={!0} loop={!0} playsInline={!0} className="w-full h-full object-cover" src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/about%20me%2002.mp4" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 pointer-events-none" />}</div>}{<div style={{
                  opacity: J
                }} className="absolute inset-0 items-center justify-center flex z-30 pointer-events-none">{<button onMouseEnter={() => w(!0)} onMouseLeave={() => {
                    w(!1), j(!1);
                  }} onMouseDown={() => j(!0)} onMouseUp={() => j(!1)} className={l("pointer-events-auto flex items-center gap-[12px] px-6 py-4 rounded-full bg-white text-[#000000] font-medium text-[16px] tracking-[-0.128px] font-sans cursor-pointer transition-all duration-300", "shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_44px_rgba(0,0,0,0.18)] active:shadow-[0_4px_12px_rgba(0,0,0,0.06)]", "transform hover:-translate-y-[2px] active:translate-y-[1px]")}>{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[180px]">{<span animate={{
                        y: v ? -20 : b ? -24 : 0,
                        rotateX: v ? -45 : b ? -90 : 0,
                        opacity: +!b
                      }} transition={{
                        duration: .35,
                        ease: [.16, 1, .3, 1]
                      }} className="inline-block origin-top whitespace-nowrap leading-none">See Campaign Results</span>}{<span initial={{
                        y: 24,
                        rotateX: 90,
                        opacity: 0
                      }} animate={{
                        y: v ? 0 : 24 * !b,
                        rotateX: v ? 0 : 90 * !b,
                        opacity: +!!b
                      }} transition={{
                        duration: .35,
                        ease: [.16, 1, .3, 1]
                      }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none">See Campaign Results</span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" className="invert" animate={{
                        x: v || b ? [0, 20, -20, 0] : 0,
                        y: v || b ? [0, -20, 20, 0] : 0,
                        opacity: b || v ? [1, 0, 0, 1] : 1
                      }} transition={{
                        duration: .45,
                        ease: [.16, 1, .3, 1]
                      }} />}</div>}</button>}</div>}</div>}{<div style={{
                width: F,
                opacity: R,
                marginLeft: C,
                rotateX: B,
                scale: M,
                transformOrigin: "top center"
              }} className="h-[320px] rounded-[16px] bg-[#f5f5f7] overflow-hidden border border-neutral-100 flex-shrink-0">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/about%20me%2003.png" alt="Benjamen content planning desk" className="w-full h-full object-cover" referrerPolicy="no-referrer" />}</div>}</div>}{<div className="relative mt-6 mr-0 flex justify-end w-full">{<button onMouseEnter={() => h(!0)} onMouseLeave={() => {
                h(!1), u(!1);
              }} onMouseDown={() => u(!0)} onMouseUp={() => u(!1)} className={l("flex items-center gap-[12px] px-6 py-4 rounded-full bg-[#000000] text-white font-medium text-[16px] tracking-[-0.128px] font-sans cursor-pointer transition-all duration-300", "shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] active:shadow-[0_2px_4px_rgba(0,0,0,0.02)]", "transform hover:-translate-y-[2px] active:translate-y-[1px]")}>{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[124px]">{<span animate={{
                    y: g ? -20 : f ? -24 : 0,
                    rotateX: g ? -45 : f ? -90 : 0,
                    opacity: +!f
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="inline-block origin-top whitespace-nowrap leading-none">More About Me</span>}{<span initial={{
                    y: 24,
                    rotateX: 90,
                    opacity: 0
                  }} animate={{
                    y: g ? 0 : 24 * !f,
                    rotateX: g ? 0 : 90 * !f,
                    opacity: +!!f
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none">More About Me</span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" animate={{
                    x: g || f ? [0, 20, -20, 0] : 0,
                    y: g || f ? [0, -20, 20, 0] : 0,
                    opacity: f || g ? [1, 0, 0, 1] : 1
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
            }} className="relative w-full h-[320px] sm:h-[480px] rounded-[16px] overflow-hidden bg-black border border-neutral-200 shadow-lg group">{<video autoPlay={!0} muted={!0} loop={!0} playsInline={!0} className="w-full h-full object-cover" src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/about%20me%2002.mp4" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />}{<div className="absolute inset-0 items-center justify-center flex z-30">{<button onMouseEnter={() => w(!0)} onMouseLeave={() => w(!1)} className={l("flex items-center gap-[10px] px-5 py-3 rounded-full bg-white text-[#000000] font-medium text-[15px] font-sans active:scale-95 transition-transform duration-200 shadow-lg")}>{<span>See Campaign Results</span>}{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" className="w-[18px] h-[18px] invert" />}</button>}</div>}</div>}{<div className="flex w-full justify-center">{<button onMouseEnter={() => h(!0)} onMouseLeave={() => {
                h(!1), u(!1);
              }} onMouseDown={() => u(!0)} onMouseUp={() => u(!1)} className={l("flex items-center gap-[12px] px-6 py-4 rounded-full bg-[#000000] text-white font-medium text-[16px] font-sans h-[48px] cursor-pointer transition-all duration-300", "shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] active:shadow-[0_2px_4px_rgba(0,0,0,0.02)]", "transform hover:-translate-y-[2px] active:translate-y-[1px]")}>{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[120px]">{<span animate={{
                    y: g ? -20 : f ? -24 : 0,
                    rotateX: g ? -45 : f ? -90 : 0,
                    opacity: +!f
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="inline-block origin-top whitespace-nowrap leading-none">More About Me</span>}{<span initial={{
                    y: 24,
                    rotateX: 90,
                    opacity: 0
                  }} animate={{
                    y: g ? 0 : 24 * !f,
                    rotateX: g ? 0 : 90 * !f,
                    opacity: +!!f
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none text-center">More About Me</span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" animate={{
                    x: g || f ? [0, 20, -20, 0] : 0,
                    y: g || f ? [0, -20, 20, 0] : 0,
                    opacity: f || g ? [1, 0, 0, 1] : 1
                  }} transition={{
                    duration: .45,
                    ease: [.16, 1, .3, 1]
                  }} className="w-[20px] h-[20px] absolute inset-0" />}</div>}</button>}</div>}</div>}</div>}</div>}</div>}</div>;
}
```

### File 3 of 11: /components/templates/smm-portfolio-benjamen/Section03_Pricing.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = [{
  icon: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/card%20logo%2001.svg",
  image: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/card%20image%2001.png",
  title: "CONTENT STRATEGY",
  description: "Developing robust content blueprints that connect with audience values, establishing uniform voice, and designing multi-channel plans designed to turn visibility into real brand traction."
}, {
  icon: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/card%20logo%2002.svg",
  image: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/card%20image%2002.png",
  title: "AUDIENCE GROWTH",
  description: "Building engaged communities and increasing reach through platform-specific growth strategies and consistent audience engagement."
}, {
  icon: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/card%20logo%2003.svg",
  image: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/card%20image%2003.png",
  title: "SOCIAL MEDIA MANAGEMENT",
  description: "Managing custom high-frequency content calendars, multi-platform monitoring protocols, creative engagement systems, and daily tracking metrics to maximize digital visibility."
}, {
  icon: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/card%20logo%2004.svg",
  image: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/card%20image%2004.png",
  title: "PERFORMANCE MARKETING",
  description: "Optimizing overall advertising investments through data-driven audience segments, automated funnel tweaks, creative variant tests, and detailed revenue reporting systems."
}, {
  icon: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/card%20logo%2005.svg",
  image: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/card%20image%2005.png",
  title: "COMMUNITY BUILDING",
  description: "Nurturing highly collaborative client environments, designing organic group platforms, hosting interactive virtual events, and creating spaces where brand loyalists can thrive."
}, {
  icon: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/card%20logo%2006.svg",
  image: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/card%20image%2006.png",
  title: "CAMPAIGN EXECUTION",
  description: "Executing synchronized multi-channel digital campaigns from early-stage design sprints and creative scripting to live platform deployment and continuous analytical metrics."
}];
export default function Section03_Pricing() {
  let [e, n] = (0, a.useState)(1),
    [l, r] = (0, a.useState)(!1),
    [o, c] = (0, a.useState)(!1),
    x = {
      hidden: {
        opacity: 0,
        y: 40
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: .8,
          ease: [.16, 1, .3, 1]
        }
      }
    };
  return <section id="expertise" className="w-full bg-white py-0 select-none overflow-hidden flex flex-col items-center">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Geist:wght@100..900&family=Inter:ital,wght@0,300..900;1,300..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');
        .font-shoulders { font-family: "Big Shoulders Display", sans-serif !important; }
        .font-geist { font-family: "Geist", sans-serif !important; }
        .font-sans { font-family: "Inter", sans-serif !important; }
        .font-mono { font-family: "JetBrains Mono", monospace !important; }
      `
    }} />}{<div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-0 lg:gap-[36px]">{<div className="hidden lg:flex w-[186px] flex-shrink-0 border-r border-[rgba(0,0,0,0.10)]" />}{<div className="flex flex-col items-start xl:w-[1090px] w-full py-[96px] lg:py-[120px]">{<div className="flex flex-row justify-between items-end w-full mb-[48px] gap-4">{<h2 initial={{
            opacity: 0,
            x: -30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !0,
            margin: "-100px"
          }} transition={{
            duration: .8,
            ease: [.16, 1, .3, 1]
          }} className="text-[44px] sm:text-[54px] lg:text-[64px] font-extrabold leading-none tracking-[0.64px] font-shoulders uppercase text-black">Core Expertise</h2>}{<div initial={{
            opacity: 0,
            x: 30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !0,
            margin: "-100px"
          }} transition={{
            duration: .8,
            ease: [.16, 1, .3, 1]
          }} className="hidden sm:block">{<button onMouseEnter={() => r(!0)} onMouseLeave={() => {
              r(!1), c(!1);
            }} onMouseDown={() => c(!0)} onMouseUp={() => c(!1)} className="flex items-center gap-[12px] px-[24px] py-[12px] h-[48px] rounded-full bg-black text-white font-geist font-medium text-[16px] cursor-pointer transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] active:shadow-[0_2px_4px_rgba(0,0,0,0.02)] transform hover:-translate-y-[2px] active:translate-y-[1px]">{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[100px]">{<span animate={{
                  y: o ? -20 : l ? -24 : 0,
                  rotateX: o ? -45 : l ? -90 : 0,
                  opacity: +!l
                }} transition={{
                  duration: .35,
                  ease: [.16, 1, .3, 1]
                }} className="inline-block origin-top whitespace-nowrap leading-none">Explore More</span>}{<span initial={{
                  y: 24,
                  rotateX: 90,
                  opacity: 0
                }} animate={{
                  y: o ? 0 : 24 * !l,
                  rotateX: o ? 0 : 90 * !l,
                  opacity: +!!l
                }} transition={{
                  duration: .35,
                  ease: [.16, 1, .3, 1]
                }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none text-center">Explore More</span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" animate={{
                  x: o || l ? [0, 20, -20, 0] : 0,
                  y: o || l ? [0, -20, 20, 0] : 0,
                  opacity: l || o ? [1, 0, 0, 1] : 1
                }} transition={{
                  duration: .45,
                  ease: [.16, 1, .3, 1]
                }} className="w-[20px] h-[20px] absolute inset-0" />}</div>}</button>}</div>}</div>}{<div variants={{
          hidden: {
            opacity: 0
          },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: .12,
              delayChildren: .1
            }
          }
        }} initial="hidden" whileInView="visible" viewport={{
          once: !0,
          margin: "-80px"
        }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px] w-full">{s.map((a, s) => {
            let l = e === s;
            return <div variants={x} onMouseEnter={() => n(s)} className="relative h-[426px] w-full rounded-[16px] overflow-hidden cursor-pointer select-none border border-neutral-100 flex flex-col items-start p-[24px] z-10 bg-[#F4F4F4]" style={{
              boxShadow: l ? "0px 10px 30px rgba(0,0,0,0.06)" : "none"
            }}>{<div className="absolute inset-0 z-0 bg-black pointer-events-none" initial={{
                opacity: 0
              }} animate={{
                opacity: +!!l
              }} transition={{
                duration: 1.1,
                ease: [.16, 1, .3, 1]
              }} />}{<div className="absolute inset-0 z-0 pointer-events-none overflow-hidden" initial={{
                opacity: 0,
                scale: 1
              }} animate={{
                opacity: +!!l,
                scale: l ? 1.04 : 1
              }} transition={{
                duration: 1.3,
                ease: [.16, 1, .3, 1]
              }}>{<img src={a.image} alt={a.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />}{<div className="absolute inset-0 z-10" style={{
                  backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.40), rgba(0, 0, 0, 0.40))"
                }} />}</div>}{<div className="relative w-full z-10 flex flex-col items-start pointer-events-none">{<img src={a.icon} alt={`${a.title} logo`} className="w-[32px] h-[32px] object-contain" referrerPolicy="no-referrer" />}{<div className="h-[12px]" />}{<h3 className="w-[224px] h-[90px] font-shoulders font-extrabold text-[32px] leading-[140%] tracking-[0.32px] uppercase text-left break-words select-none" animate={{
                  color: l ? "#FFFFFF" : "#000000"
                }} transition={{
                  duration: .9,
                  ease: [.16, 1, .3, 1]
                }}>{a.title}</h3>}</div>}{<div className="relative w-full mt-[24px] z-10 pointer-events-none overflow-hidden rounded-[12px]" initial={!1} animate={{
                opacity: +!l,
                y: 10 * !!l
              }} transition={{
                duration: .9,
                ease: [.16, 1, .3, 1]
              }}>{<img src={a.image} alt={a.title} className="w-full h-[220px] object-cover rounded-[12px]" referrerPolicy="no-referrer" />}</div>}{<div className="absolute bottom-[24px] left-[24px] right-[24px] pointer-events-none overflow-hidden z-10">{<p initial={{
                  opacity: 0,
                  y: 50
                }} animate={{
                  opacity: +!!l,
                  y: 50 * !l
                }} transition={{
                  duration: 1.1,
                  ease: [.16, 1, .3, 1],
                  delay: .12 * !!l
                }} className="h-[108px] min-h-[108px] max-h-[108px] text-[18px] font-normal leading-[150%] tracking-[-0.144px] font-geist text-[#FFFFFF] text-left line-clamp-4 text-ellipsis text-balance self-stretch block">{a.description}</p>}</div>}</div>;
          })}</div>}{<div className="block sm:hidden w-full mt-[48px] text-center">{<button onMouseEnter={() => r(!0)} onMouseLeave={() => {
            r(!1), c(!1);
          }} onMouseDown={() => c(!0)} onMouseUp={() => c(!1)} className="w-full flex items-center justify-center gap-[12px] py-[16px] h-[52px] rounded-full bg-black text-white font-geist font-medium text-[16px] cursor-pointer transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] active:shadow-[0_2px_4px_rgba(0,0,0,0.02)] transform hover:-translate-y-[2px] active:translate-y-[1px]">{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[100px]">{<span animate={{
                y: o ? -20 : l ? -24 : 0,
                rotateX: o ? -45 : l ? -90 : 0,
                opacity: +!l
              }} transition={{
                duration: .35,
                ease: [.16, 1, .3, 1]
              }} className="inline-block origin-top whitespace-nowrap leading-none">Explore More</span>}{<span initial={{
                y: 24,
                rotateX: 90,
                opacity: 0
              }} animate={{
                y: o ? 0 : 24 * !l,
                rotateX: o ? 0 : 90 * !l,
                opacity: +!!l
              }} transition={{
                duration: .35,
                ease: [.16, 1, .3, 1]
              }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none text-center">Explore More</span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" animate={{
                x: o || l ? [0, 20, -20, 0] : 0,
                y: o || l ? [0, -20, 20, 0] : 0,
                opacity: l || o ? [1, 0, 0, 1] : 1
              }} transition={{
                duration: .45,
                ease: [.16, 1, .3, 1]
              }} className="w-[20px] h-[20px] absolute inset-0" />}</div>}</button>}</div>}</div>}</div>}</section>;
}
```

### File 4 of 11: /components/templates/smm-portfolio-benjamen/Section04_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = [{
  id: "purely-plants",
  title: "PURELY PLANTS",
  year: "- 2026",
  description: "Plant Store",
  image: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/featured%20card%20img%2001.png"
}, {
  id: "decorly",
  title: "DECORLY",
  year: "- 2026",
  description: "Home Decor Brand",
  image: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/featured%20card%20img%2002.png"
}, {
  id: "wearify",
  title: "WEARIFY",
  year: "- 2025",
  description: "E-commerce Store",
  image: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/featured%20card%20img%2003.png"
}, {
  id: "outfitz",
  title: "OUTFITZ",
  year: "- 2025",
  description: "Fashion Brand",
  image: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/featured%20card%20img%2004.png"
}];
export default function Section04_Works() {
  let [e, n] = (0, a.useState)(!1),
    [l, r] = (0, a.useState)(!1),
    o = {
      hidden: {
        opacity: 0,
        y: 50
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: .8,
          ease: [.16, 1, .3, 1]
        }
      }
    },
    c = {
      initial: {
        scale: 1,
        rotate: 0
      },
      hover: {
        scale: 1.05,
        rotate: 2,
        transition: {
          duration: .6,
          ease: [.16, 1, .3, 1]
        }
      },
      tap: {
        scale: 1.08,
        rotate: 2,
        transition: {
          duration: .4,
          ease: [.16, 1, .3, 1]
        }
      }
    };
  return <section id="featured-work" className="w-full bg-[#FFFFFF] py-0 select-none overflow-hidden flex flex-col items-center">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Geist:wght@100..900&family=Inter:ital,wght@0,300..900;1,300..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');
        .font-shoulders { font-family: "Big Shoulders Display", sans-serif !important; }
        .font-geist { font-family: "Geist", sans-serif !important; }
        .font-sans { font-family: "Inter", sans-serif !important; }
        .font-mono { font-family: "JetBrains Mono", monospace !important; }
      `
    }} />}{<div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-0 lg:gap-[36px]">{<div id="featured-left-sidebar-spacer" className="hidden lg:flex w-[186px] flex-shrink-0 border-r border-[rgba(0,0,0,0.10)]" />}{<div id="featured-right-main-container" className="flex flex-col items-start xl:w-[1090px] w-full py-[96px] lg:py-[120px]">{<div id="featured-section-header" className="flex flex-row justify-between items-end w-full mb-[48px] gap-4">{<h2 initial={{
            opacity: 0,
            x: -30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !0,
            margin: "-100px"
          }} transition={{
            duration: .8,
            ease: [.16, 1, .3, 1]
          }} className="text-[44px] sm:text-[54px] lg:text-[64px] font-extrabold leading-none tracking-[0.64px] font-shoulders uppercase text-black">Featured Work</h2>}{<div initial={{
            opacity: 0,
            x: 30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !0,
            margin: "-100px"
          }} transition={{
            duration: .8,
            ease: [.16, 1, .3, 1]
          }} className="hidden sm:block">{<button id="featured-explore-btn-desktop" onMouseEnter={() => n(!0)} onMouseLeave={() => {
              n(!1), r(!1);
            }} onMouseDown={() => r(!0)} onMouseUp={() => r(!1)} className="flex items-center gap-[12px] px-[24px] py-[12px] h-[48px] rounded-full bg-black text-white font-sans font-medium text-[16px] cursor-pointer transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] active:shadow-[0_2px_4px_rgba(0,0,0,0.02)] transform hover:-translate-y-[2px] active:translate-y-[1px]">{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[100px]">{<span animate={{
                  y: l ? -20 : e ? -24 : 0,
                  rotateX: l ? -45 : e ? -90 : 0,
                  opacity: +!e
                }} transition={{
                  duration: .35,
                  ease: [.16, 1, .3, 1]
                }} className="inline-block origin-top whitespace-nowrap leading-none">Explore More</span>}{<span initial={{
                  y: 24,
                  rotateX: 90,
                  opacity: 0
                }} animate={{
                  y: l ? 0 : 24 * !e,
                  rotateX: l ? 0 : 90 * !e,
                  opacity: +!!e
                }} transition={{
                  duration: .35,
                  ease: [.16, 1, .3, 1]
                }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none text-center">Explore More</span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" animate={{
                  x: l || e ? [0, 20, -20, 0] : 0,
                  y: l || e ? [0, -20, 20, 0] : 0,
                  opacity: e || l ? [1, 0, 0, 1] : 1
                }} transition={{
                  duration: .45,
                  ease: [.16, 1, .3, 1]
                }} className="w-[20px] h-[20px] absolute inset-0" />}</div>}</button>}</div>}</div>}{<div id="featured-card-flow" variants={{
          hidden: {
            opacity: 0
          },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: .15,
              delayChildren: .1
            }
          }
        }} initial="hidden" whileInView="visible" viewport={{
          once: !0,
          margin: "-80px"
        }} className="flex flex-col items-start w-full gap-[48px]">{<div id="featured-row-1" className="flex flex-col sm:flex-row gap-[16px] w-full">{<div id="featured-card-purely-plants" variants={o} whileHover="hover" whileTap="tap" className="w-full sm:w-[calc(50%-8px)] xl:w-[537px] flex-shrink-0 flex flex-col items-start select-none group cursor-pointer">{<div className="relative w-full h-[280px] sm:h-[320px] md:h-[440px] overflow-hidden rounded-[20px]">{<img src={s[0].image} alt={s[0].title} className="w-full h-full object-cover" variants={c} initial="initial" referrerPolicy="no-referrer" />}</div>}{<div className="h-[24px]" />}{<div className="flex flex-col items-start w-full">{<h3 className="font-shoulders font-extrabold text-[32px] sm:text-[42px] leading-[140%] tracking-[0.42px] uppercase select-none flex flex-wrap items-baseline gap-[8px]">{<span className="text-black">{s[0].title}</span>}{<span className="text-[rgba(0,0,0,0.40)]">{s[0].year}</span>}</h3>}{<div className="h-[2px]" />}{<span className="text-[#000000] font-sans font-normal text-[16px] sm:text-[18px] leading-[150%] tracking-[-0.144px]">{s[0].description}</span>}</div>}</div>}{<div id="featured-card-decorly" variants={o} whileHover="hover" whileTap="tap" className="w-full sm:w-[calc(50%-8px)] xl:w-[537px] flex-shrink-0 flex flex-col items-start select-none group cursor-pointer mt-[48px] sm:mt-0">{<div className="relative w-full h-[240px] sm:h-[280px] md:h-[360px] overflow-hidden rounded-[20px]">{<img src={s[1].image} alt={s[1].title} className="w-full h-full object-cover" variants={c} initial="initial" referrerPolicy="no-referrer" />}</div>}{<div className="h-[24px]" />}{<div className="flex flex-col items-start w-full">{<h3 className="font-shoulders font-extrabold text-[32px] sm:text-[42px] leading-[140%] tracking-[0.42px] uppercase select-none flex flex-wrap items-baseline gap-[8px]">{<span className="text-black">{s[1].title}</span>}{<span className="text-[rgba(0,0,0,0.40)]">{s[1].year}</span>}</h3>}{<div className="h-[2px]" />}{<span className="text-[#000000] font-sans font-normal text-[16px] sm:text-[18px] leading-[150%] tracking-[-0.144px]">{s[1].description}</span>}</div>}</div>}</div>}{<div id="featured-row-2" className="flex flex-col sm:flex-row gap-[16px] w-full">{<div id="featured-card-wearify" variants={o} whileHover="hover" whileTap="tap" className="w-full sm:w-[calc(50%-8px)] xl:w-[537px] flex-shrink-0 flex flex-col items-start select-none group cursor-pointer">{<div className="relative w-full h-[240px] sm:h-[280px] md:h-[360px] overflow-hidden rounded-[20px]">{<img src={s[2].image} alt={s[2].title} className="w-full h-full object-cover" variants={c} initial="initial" referrerPolicy="no-referrer" />}</div>}{<div className="h-[24px]" />}{<div className="flex flex-col items-start w-full">{<h3 className="font-shoulders font-extrabold text-[32px] sm:text-[42px] leading-[140%] tracking-[0.42px] uppercase select-none flex flex-wrap items-baseline gap-[8px]">{<span className="text-black">{s[2].title}</span>}{<span className="text-[rgba(0,0,0,0.40)]">{s[2].year}</span>}</h3>}{<div className="h-[2px]" />}{<span className="text-[#000000] font-sans font-normal text-[16px] sm:text-[18px] leading-[150%] tracking-[-0.144px]">{s[2].description}</span>}</div>}</div>}{<div id="featured-card-outfitz" variants={o} whileHover="hover" whileTap="tap" className="w-full sm:w-[calc(50%-8px)] xl:w-[537px] flex-shrink-0 flex flex-col items-start select-none group cursor-pointer mt-[48px] sm:mt-0">{<div className="relative w-full h-[280px] sm:h-[320px] md:h-[440px] overflow-hidden rounded-[20px]">{<img src={s[3].image} alt={s[3].title} className="w-full h-full object-cover" variants={c} initial="initial" referrerPolicy="no-referrer" />}</div>}{<div className="h-[24px]" />}{<div className="flex flex-col items-start w-full">{<h3 className="font-shoulders font-extrabold text-[32px] sm:text-[42px] leading-[140%] tracking-[0.42px] uppercase select-none flex flex-wrap items-baseline gap-[8px]">{<span className="text-black">{s[3].title}</span>}{<span className="text-[rgba(0,0,0,0.40)]">{s[3].year}</span>}</h3>}{<div className="h-[2px]" />}{<span className="text-[#000000] font-sans font-normal text-[16px] sm:text-[18px] leading-[150%] tracking-[-0.144px]">{s[3].description}</span>}</div>}</div>}</div>}</div>}{<div id="featured-explore-btn-mobile" className="block sm:hidden w-full mt-[48px]">{<button onMouseEnter={() => n(!0)} onMouseLeave={() => {
            n(!1), r(!1);
          }} onMouseDown={() => r(!0)} onMouseUp={() => r(!1)} className="flex w-full items-center gap-[12px] justify-center text-white bg-black hover:bg-neutral-800 h-[48px] rounded-full font-sans font-medium text-[16px] cursor-pointer transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] active:shadow-[0_2px_4px_rgba(0,0,0,0.02)] transform hover:-translate-y-[2px] active:translate-y-[1px]">{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[100px]">{<span animate={{
                y: l ? -20 : e ? -24 : 0,
                rotateX: l ? -45 : e ? -90 : 0,
                opacity: +!e
              }} transition={{
                duration: .35,
                ease: [.16, 1, .3, 1]
              }} className="inline-block origin-top whitespace-nowrap leading-none">Explore More</span>}{<span initial={{
                y: 24,
                rotateX: 90,
                opacity: 0
              }} animate={{
                y: l ? 0 : 24 * !e,
                rotateX: l ? 0 : 90 * !e,
                opacity: +!!e
              }} transition={{
                duration: .35,
                ease: [.16, 1, .3, 1]
              }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none text-center">Explore More</span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" animate={{
                x: l || e ? [0, 20, -20, 0] : 0,
                y: l || e ? [0, -20, 20, 0] : 0,
                opacity: e || l ? [1, 0, 0, 1] : 1
              }} transition={{
                duration: .45,
                ease: [.16, 1, .3, 1]
              }} className="w-[20px] h-[20px] absolute inset-0" />}</div>}</button>}</div>}</div>}</div>}</section>;
}
```

### File 5 of 11: /components/templates/smm-portfolio-benjamen/Section05_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

let s = [{
    id: "purely-plants",
    title: "PURELY PLANTS",
    year: "- 2026",
    description: "Plant Store",
    image: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/featured%20card%20img%2001.png"
  }, {
    id: "decorly",
    title: "DECORLY",
    year: "- 2026",
    description: "Home Decor Brand",
    image: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/featured%20card%20img%2002.png"
  }, {
    id: "wearify",
    title: "WEARIFY",
    year: "- 2025",
    description: "E-commerce Store",
    image: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/featured%20card%20img%2003.png"
  }, {
    id: "outfitz",
    title: "OUTFITZ",
    year: "- 2025",
    description: "Fashion Brand",
    image: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/featured%20card%20img%2004.png"
  }];
  export default (function () {
    let [e, l] = useState(!1),
      [n, r] = useState(!1),
      o = {
        hidden: {
          opacity: 0,
          y: 50
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: .8,
            ease: [.16, 1, .3, 1]
          }
        }
      },
      x = {
        initial: {
          scale: 1,
          rotate: 0
        },
        hover: {
          scale: 1.05,
          rotate: 2,
          transition: {
            duration: .6,
            ease: [.16, 1, .3, 1]
          }
        },
        tap: {
          scale: 1.08,
          rotate: 2,
          transition: {
            duration: .4,
            ease: [.16, 1, .3, 1]
          }
        }
      };
    return <section id="featured-work" className="w-full bg-[#FFFFFF] py-0 select-none overflow-hidden flex flex-col items-center">{<style dangerouslySetInnerHTML={{
        __html: `
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Geist:wght@100..900&family=Inter:ital,wght@0,300..900;1,300..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');
        .font-shoulders { font-family: "Big Shoulders Display", sans-serif !important; }
        .font-geist { font-family: "Geist", sans-serif !important; }
        .font-sans { font-family: "Inter", sans-serif !important; }
        .font-mono { font-family: "JetBrains Mono", monospace !important; }
      `
      }} />}{<div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-0 lg:gap-[36px]">{<div id="featured-left-sidebar-spacer" className="hidden lg:flex w-[186px] flex-shrink-0 border-r border-[rgba(0,0,0,0.10)]" />}{<div id="featured-right-main-container" className="flex flex-col items-start xl:w-[1090px] w-full py-[96px] lg:py-[120px]">{<div id="featured-section-header" className="flex flex-row justify-between items-end w-full mb-[48px] gap-4">{<motion.h2 initial={{
              opacity: 0,
              x: -30
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: !0,
              margin: "-100px"
            }} transition={{
              duration: .8,
              ease: [.16, 1, .3, 1]
            }} className="text-[44px] sm:text-[54px] lg:text-[64px] font-extrabold leading-none tracking-[0.64px] font-shoulders uppercase text-black">Featured Work</motion.h2>}{<motion.div initial={{
              opacity: 0,
              x: 30
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: !0,
              margin: "-100px"
            }} transition={{
              duration: .8,
              ease: [.16, 1, .3, 1]
            }} className="hidden sm:block">{<button id="featured-explore-btn-desktop" onMouseEnter={() => l(!0)} onMouseLeave={() => {
                l(!1), r(!1);
              }} onMouseDown={() => r(!0)} onMouseUp={() => r(!1)} className="flex items-center gap-[12px] px-[24px] py-[12px] h-[48px] rounded-full bg-black text-white font-sans font-medium text-[16px] cursor-pointer transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] active:shadow-[0_2px_4px_rgba(0,0,0,0.02)] transform hover:-translate-y-[2px] active:translate-y-[1px]">{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[100px]">{<motion.span animate={{
                    y: n ? -20 : e ? -24 : 0,
                    rotateX: n ? -45 : e ? -90 : 0,
                    opacity: +!e
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="inline-block origin-top whitespace-nowrap leading-none">Explore More</motion.span>}{<motion.span initial={{
                    y: 24,
                    rotateX: 90,
                    opacity: 0
                  }} animate={{
                    y: n ? 0 : 24 * !e,
                    rotateX: n ? 0 : 90 * !e,
                    opacity: +!!e
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none text-center">Explore More</motion.span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<motion.img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" animate={{
                    x: n || e ? [0, 20, -20, 0] : 0,
                    y: n || e ? [0, -20, 20, 0] : 0,
                    opacity: e || n ? [1, 0, 0, 1] : 1
                  }} transition={{
                    duration: .45,
                    ease: [.16, 1, .3, 1]
                  }} className="w-[20px] h-[20px] absolute inset-0" />}</div>}</button>}</motion.div>}</div>}{<motion.div id="featured-card-flow" variants={{
            hidden: {
              opacity: 0
            },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: .15,
                delayChildren: .1
              }
            }
          }} initial="hidden" whileInView="visible" viewport={{
            once: !0,
            margin: "-80px"
          }} className="flex flex-col items-start w-full gap-[48px]">{<div id="featured-row-1" className="flex flex-col sm:flex-row gap-[16px] w-full">{<motion.div id="featured-card-purely-plants" variants={o} whileHover="hover" whileTap="tap" className="w-full sm:w-[calc(50%-8px)] xl:w-[537px] flex-shrink-0 flex flex-col items-start select-none group cursor-pointer">{<div className="relative w-full h-[280px] sm:h-[320px] md:h-[440px] overflow-hidden rounded-[20px]">{<motion.img src={s[0].image} alt={s[0].title} className="w-full h-full object-cover" variants={x} initial="initial" referrerPolicy="no-referrer" />}</div>}{<div className="h-[24px]" />}{<div className="flex flex-col items-start w-full">{<h3 className="font-shoulders font-extrabold text-[32px] sm:text-[42px] leading-[140%] tracking-[0.42px] uppercase select-none flex flex-wrap items-baseline gap-[8px]">{<span className="text-black">{s[0].title}</span>}{<span className="text-[rgba(0,0,0,0.40)]">{s[0].year}</span>}</h3>}{<div className="h-[2px]" />}{<span className="text-[#000000] font-sans font-normal text-[16px] sm:text-[18px] leading-[150%] tracking-[-0.144px]">{s[0].description}</span>}</div>}</motion.div>}{<motion.div id="featured-card-decorly" variants={o} whileHover="hover" whileTap="tap" className="w-full sm:w-[calc(50%-8px)] xl:w-[537px] flex-shrink-0 flex flex-col items-start select-none group cursor-pointer mt-[48px] sm:mt-0">{<div className="relative w-full h-[240px] sm:h-[280px] md:h-[360px] overflow-hidden rounded-[20px]">{<motion.img src={s[1].image} alt={s[1].title} className="w-full h-full object-cover" variants={x} initial="initial" referrerPolicy="no-referrer" />}</div>}{<div className="h-[24px]" />}{<div className="flex flex-col items-start w-full">{<h3 className="font-shoulders font-extrabold text-[32px] sm:text-[42px] leading-[140%] tracking-[0.42px] uppercase select-none flex flex-wrap items-baseline gap-[8px]">{<span className="text-black">{s[1].title}</span>}{<span className="text-[rgba(0,0,0,0.40)]">{s[1].year}</span>}</h3>}{<div className="h-[2px]" />}{<span className="text-[#000000] font-sans font-normal text-[16px] sm:text-[18px] leading-[150%] tracking-[-0.144px]">{s[1].description}</span>}</div>}</motion.div>}</div>}{<div id="featured-row-2" className="flex flex-col sm:flex-row gap-[16px] w-full">{<motion.div id="featured-card-wearify" variants={o} whileHover="hover" whileTap="tap" className="w-full sm:w-[calc(50%-8px)] xl:w-[537px] flex-shrink-0 flex flex-col items-start select-none group cursor-pointer">{<div className="relative w-full h-[240px] sm:h-[280px] md:h-[360px] overflow-hidden rounded-[20px]">{<motion.img src={s[2].image} alt={s[2].title} className="w-full h-full object-cover" variants={x} initial="initial" referrerPolicy="no-referrer" />}</div>}{<div className="h-[24px]" />}{<div className="flex flex-col items-start w-full">{<h3 className="font-shoulders font-extrabold text-[32px] sm:text-[42px] leading-[140%] tracking-[0.42px] uppercase select-none flex flex-wrap items-baseline gap-[8px]">{<span className="text-black">{s[2].title}</span>}{<span className="text-[rgba(0,0,0,0.40)]">{s[2].year}</span>}</h3>}{<div className="h-[2px]" />}{<span className="text-[#000000] font-sans font-normal text-[16px] sm:text-[18px] leading-[150%] tracking-[-0.144px]">{s[2].description}</span>}</div>}</motion.div>}{<motion.div id="featured-card-outfitz" variants={o} whileHover="hover" whileTap="tap" className="w-full sm:w-[calc(50%-8px)] xl:w-[537px] flex-shrink-0 flex flex-col items-start select-none group cursor-pointer mt-[48px] sm:mt-0">{<div className="relative w-full h-[280px] sm:h-[320px] md:h-[440px] overflow-hidden rounded-[20px]">{<motion.img src={s[3].image} alt={s[3].title} className="w-full h-full object-cover" variants={x} initial="initial" referrerPolicy="no-referrer" />}</div>}{<div className="h-[24px]" />}{<div className="flex flex-col items-start w-full">{<h3 className="font-shoulders font-extrabold text-[32px] sm:text-[42px] leading-[140%] tracking-[0.42px] uppercase select-none flex flex-wrap items-baseline gap-[8px]">{<span className="text-black">{s[3].title}</span>}{<span className="text-[rgba(0,0,0,0.40)]">{s[3].year}</span>}</h3>}{<div className="h-[2px]" />}{<span className="text-[#000000] font-sans font-normal text-[16px] sm:text-[18px] leading-[150%] tracking-[-0.144px]">{s[3].description}</span>}</div>}</motion.div>}</div>}</motion.div>}{<div id="featured-explore-btn-mobile" className="block sm:hidden w-full mt-[48px]">{<button onMouseEnter={() => l(!0)} onMouseLeave={() => {
              l(!1), r(!1);
            }} onMouseDown={() => r(!0)} onMouseUp={() => r(!1)} className="flex w-full items-center gap-[12px] justify-center text-white bg-black hover:bg-neutral-800 h-[48px] rounded-full font-sans font-medium text-[16px] cursor-pointer transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] active:shadow-[0_2px_4px_rgba(0,0,0,0.02)] transform hover:-translate-y-[2px] active:translate-y-[1px]">{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[100px]">{<motion.span animate={{
                  y: n ? -20 : e ? -24 : 0,
                  rotateX: n ? -45 : e ? -90 : 0,
                  opacity: +!e
                }} transition={{
                  duration: .35,
                  ease: [.16, 1, .3, 1]
                }} className="inline-block origin-top whitespace-nowrap leading-none">Explore More</motion.span>}{<motion.span initial={{
                  y: 24,
                  rotateX: 90,
                  opacity: 0
                }} animate={{
                  y: n ? 0 : 24 * !e,
                  rotateX: n ? 0 : 90 * !e,
                  opacity: +!!e
                }} transition={{
                  duration: .35,
                  ease: [.16, 1, .3, 1]
                }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none text-center">Explore More</motion.span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<motion.img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" animate={{
                  x: n || e ? [0, 20, -20, 0] : 0,
                  y: n || e ? [0, -20, 20, 0] : 0,
                  opacity: e || n ? [1, 0, 0, 1] : 1
                }} transition={{
                  duration: .45,
                  ease: [.16, 1, .3, 1]
                }} className="w-[20px] h-[20px] absolute inset-0" />}</div>}</button>}</div>}</div>}</div>}</section>;
  });
```

### File 6 of 11: /components/templates/smm-portfolio-benjamen/Section06_Marquee.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let n = [{
    id: "instagram",
    targetNum: 10,
    suffix: "M+",
    heading: "Total Reach Generated",
    subheading: "Helping brands expand visibility through strategic content, community engagement, and social media growth.",
    bottomText: "Instagram",
    defaultPercent: 93
  }, {
    id: "followers",
    targetNum: 179,
    suffix: "K+",
    heading: "Followers Grown",
    subheading: "Building engaged audiences through platform-specific growth strategies and consistent content execution.",
    bottomText: "Audience Growth",
    defaultPercent: 55
  }, {
    id: "campaigns",
    targetNum: 200,
    suffix: "+",
    heading: "Campaigns Managed",
    subheading: "Delivering measurable results through content marketing, paid campaigns, and performance tracking.",
    bottomText: "Campaigns",
    defaultPercent: 18
  }],
  l = "Track performance, measure engagement, and uncover growth opportunities through data-driven social media insights and audience behavior analysis.".split(" "),
  r = {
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
  o = {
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
  c = ({
    item: e
  }) => {
    var n;
    let l = (0, a.useRef)(null),
      r = useInView(l, {
        once: !1,
        amount: .2
      }),
      [o, c] = (0, a.useState)(!1),
      [x, d] = (0, a.useState)(0),
      p = r ? o ? 100 : e.defaultPercent : 0;
    (0, a.useEffect)(() => {
      let t;
      if (!r) return void d(0);
      let a = e.targetNum,
        i = performance.now(),
        s = e => {
          let n = Math.min((e - i) / 1200, 1);
          d(Math.floor(n * (2 - n) * a)), n < 1 ? t = requestAnimationFrame(s) : d(a);
        };
      return t = requestAnimationFrame(s), () => cancelAnimationFrame(t);
    }, [r, o, e.targetNum]);
    let m = "instagram" === (n = e.id) ? 0 : "followers" === n ? 145 : 195 * ("campaigns" === n);
    return <div ref={l} onMouseEnter={() => c(!0)} onMouseLeave={() => c(!1)} className="relative w-full max-w-[352px] lg:max-w-none lg:flex-1 h-[540px] rounded-[28px] border border-[rgba(0,0,0,0.08)] bg-[#F5F5F5] overflow-hidden cursor-pointer select-none transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.04)]">{<div className="absolute inset-0 w-full h-full p-6 sm:p-[32px] overflow-hidden pointer-events-none flex flex-col justify-start text-left z-10 transition-colors duration-500">{<div style={{
          marginTop: `${m}px`
        }} className="flex flex-col justify-start text-left w-full">{<div className="font-shoulders text-[72px] sm:text-[88px] font-medium leading-none tracking-[1.76px] uppercase text-[#000000]">{x}{e.suffix}</div>}{<div className="h-[10px]" />}{<h3 className="font-geist text-[20px] sm:text-[22px] font-semibold leading-[1.5] tracking-[-0.176px] text-[#000000]">{e.heading}</h3>}{<div className="h-[10px]" />}{<p className="font-geist text-[15px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.128px] max-w-[304px] text-[#525252]">{e.subheading}</p>}</div>}{<div className="flex-1 min-h-[20px]" />}{<div className="font-geist text-[20px] sm:text-[22px] font-semibold leading-[1.5] tracking-[-0.176px] text-[#171717]">{e.bottomText}</div>}</div>}{<div animate={{
        height: `${p}%`
      }} transition={{
        type: "spring",
        damping: 35,
        stiffness: 25,
        mass: 1.8
      }} className="absolute bottom-0 left-0 right-0 w-full overflow-visible z-20 pointer-events-none">{<div className="absolute inset-0 bg-black pointer-events-none" />}{<div className="absolute top-0 left-0 right-0 h-[32px] overflow-visible pointer-events-none -translate-y-[96%]">{<svg viewBox="0 0 240 28" className="absolute left-0 w-[200%] h-full fill-black animate-wave-1" preserveAspectRatio="none">{<path d="M0,15 Q30,5 60,15 T120,15 Q150,5 180,15 T240,15 L240,28 L0,28 Z" />}</svg>}{<svg viewBox="0 0 240 28" className="absolute left-0 w-[200%] h-full fill-black opacity-35 animate-wave-2" preserveAspectRatio="none">{<path d="M0,15 Q30,25 60,15 T120,15 Q150,25 180,15 T240,15 L240,28 L0,28 Z" />}</svg>}</div>}</div>}{<div animate={{
        height: `${p}%`
      }} transition={{
        type: "spring",
        damping: 35,
        stiffness: 25,
        mass: 1.8
      }} className="absolute bottom-0 left-0 right-0 w-full overflow-hidden z-30 pointer-events-none">{<div className="absolute bottom-0 left-0 w-full h-[540px] p-6 sm:p-[32px] overflow-hidden pointer-events-none flex flex-col justify-start text-left text-white">{<div style={{
            marginTop: `${m}px`
          }} className="flex flex-col justify-start text-left w-full text-white">{<div className="font-shoulders text-[72px] sm:text-[88px] font-medium leading-none tracking-[1.76px] uppercase">{x}{e.suffix}</div>}{<div className="h-[10px]" />}{<h3 className="font-geist text-[20px] sm:text-[22px] font-semibold leading-[1.5] tracking-[-0.176px]">{e.heading}</h3>}{<div className="h-[10px]" />}{<p className="font-geist text-[15px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.128px] max-w-[304px] text-zinc-300">{e.subheading}</p>}</div>}{<div className="flex-1 min-h-[20px]" />}{<div className="font-geist text-[20px] sm:text-[22px] font-semibold leading-[1.5] tracking-[-0.176px]">{e.bottomText}</div>}</div>}</div>}</div>;
  };
export default function Section06_Marquee() {
  let e = (0, a.useRef)(null);
  return <div ref={e} id="results" className="w-full bg-[#FFFFFF] relative overflow-hidden text-[#000000] selection:bg-neutral-100">{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Geist:wght@100..900&family=Inter:ital,wght@0,300..900;1,300..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');
        .font-shoulders { font-family: "Big Shoulders Display", sans-serif !important; }
        .font-geist { font-family: "Geist", sans-serif !important; }
        .font-sans { font-family: "Inter", sans-serif !important; }
        .font-mono { font-family: "JetBrains Mono", monospace !important; }

        @keyframes wave-move-left {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes wave-move-right {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .animate-wave-1 {
          animation: wave-move-left 6s linear infinite;
        }
        .animate-wave-2 {
          animation: wave-move-right 9s linear infinite;
        }
      `}</style>}{<div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-0 lg:gap-[36px]">{<div className="hidden lg:flex w-[186px] flex-shrink-0 border-r border-[rgba(0,0,0,0.10)]" />}{<div className="flex flex-col items-start xl:w-[1090px] w-full pb-[120px] gap-[64px] pt-12 lg:pt-[48px]">{<h2 variants={r} initial="hidden" whileInView="visible" viewport={{
          once: !0,
          margin: "-120px"
        }} className="w-full text-[28px] sm:text-[38px] lg:text-[48px] font-medium leading-[1.3] sm:leading-[1.25] lg:leading-[1.12] tracking-[-1.44px] font-geist text-[#000000] text-left">{<div className="float-left flex items-center gap-[12px] h-[28px] sm:h-[36px] lg:h-[40px] mr-[48px] sm:mr-[72px] select-none">{<div className="w-[12px] h-[12px] rounded-full bg-[rgba(0,0,0,0.15)] flex-shrink-0 animate-pulse" />}{<span className="text-[18px] sm:text-[24px] font-medium tracking-[-0.24px] font-geist leading-none text-[#000000]">Result & Metrics</span>}</div>}{l.map((e, a) => <span className="inline-block whitespace-nowrap mr-[0.25em]">{e.split("").map((e, a) => <span variants={o} className="inline-block">{e}</span>)}</span>)}</h2>}{<div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between w-full lg:w-[1090px] gap-[24px] lg:gap-[16px] mx-auto lg:mx-0">{n.map(e => <Comp_C item={e} />)}</div>}</div>}</div>}</div>;
}
```

### File 7 of 11: /components/templates/smm-portfolio-benjamen/Section07_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let l = [{
  id: "01",
  name: "Jessica Martinez",
  title: "Founder, Bloom & Co.",
  avatar: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2001.png",
  text: "“YOUR SOCIAL MEDIA STRATEGY HELPED US REACH THE RIGHT AUDIENCE AND ACHIEVE CONSISTENT GROWTH. WE SAW A NOTICEABLE INCREASE IN ENGAGEMENT, BRAND AWARENESS, AND OVERALL PERFORMANCE. PROFESSIONAL, RELIABLE, AND HIGHLY RECOMMENDED.”",
  rating: 5
}, {
  id: "02",
  name: "David K.",
  title: "Marketing Director, Luxo",
  avatar: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2002.png",
  text: "“BENJAMEN DELIVERED EXCEPTIONAL RESULTS. OUR INSTAGRAM REACH GREW BY OVER 150K FOLLOWERS—IT FELT LIKE MAGIC. THE QUALITY OF AUDIENCE ENGAGEMENT, STRATEGIC BRAND POSITIONING, AND STEADY IDENTITY FOR OUR VISUAL GROWTH IS SUPERB.”",
  rating: 5
}, {
  id: "03",
  name: "Sophia Vance",
  title: "CEO, TrendHive",
  avatar: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2003.png",
  text: "“INVALUABLE EXPERTISE IN SOCIAL MEDIA GROWTH AND CONTENT PILLARS. CONVERTED OUR STRUGGLING FEED INTO A HIGH-PERFORMING LEAD GENERATION MACHINE, WITH STEADY BRAND IDENTITY AND PHENOMENAL ENGAGEMENT ACROSS ALL OF OUR CHANNELS.”",
  rating: 5
}, {
  id: "04",
  name: "Marcus Brody",
  title: "Founder, GymPeak",
  avatar: "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2004.png",
  text: "“HE IS PROFESSIONAL, AGILE, AND HIGHLY STRATEGIC. THE AUDIENCE GROWTH REACHED BEYOND ALL EXPECTATIONS, BOOSTING DIRECT CLIENT SIGNUPS BY 312% OVER TWO QUARTERS. HIGHLY RECOMMENDED TO ANY BRAND GROWING THEIR DIGITAL OUTREACH.”",
  rating: 5
}];
function Comp_R({
  text: e,
  activeKey: a
}) {
  let s = e.split(" "),
    n = 0;
  return <div id="testimonial-quote-staggered-text" className="text-black font-shoulders text-[24px] sm:text-[28px] lg:text-[32.011px] font-extrabold leading-[160%] tracking-[0.32px] uppercase select-none w-full h-auto lg:h-[205px] lg:overflow-hidden" style={{
    fontFamily: '"Big Shoulders Display", sans-serif'
  }}>{s.map((e, s) => {
      let l = e.split("");
      return <span className="inline-block whitespace-nowrap mr-2 sm:mr-[10px]">{l.map((e, l) => {
          let Comp_R = .004 * n;
          return n++, <span initial={{
            opacity: 0,
            scale: .94
          }} animate={{
            opacity: 1,
            scale: 1
          }} transition={{
            duration: .12,
            delay: Comp_R,
            ease: [.16, 1, .3, 1]
          }} className="inline-block">{e}</span>;
        })}</span>;
    })}</div>;
}
function Comp_O({
  id: e
}) {
  return <svg id={e} width="32" height="32" viewBox="0 0 24 24" fill="#FFC107" className="w-[24px] h-[24px] sm:w-[32px] sm:h-[32px] flex-shrink-0 transition-transform duration-300 hover:scale-110" xmlns="http://www.w3.org/2000/svg">{<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />}</svg>;
}
export default function Section07_Testimonials() {
  let [e, c] = (0, a.useState)(0),
    [x, d] = (0, a.useState)(null),
    [p, m] = (0, a.useState)(!1),
    [f, h] = (0, a.useState)(!1),
    g = () => {
      c(e => 0 === e ? l.length - 1 : e - 1);
    },
    u = () => {
      c(e => e === l.length - 1 ? 0 : e + 1);
    },
    b = l[e];
  return <section id="testimonials" className="w-full bg-[#FFFFFF] py-0 select-none overflow-hidden flex flex-col items-center">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Geist:wght@100..900&family=Inter:ital,wght@0,300..900;1,300..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');
        .font-shoulders { font-family: "Big Shoulders Display", sans-serif !important; }
        .font-geist { font-family: "Geist", sans-serif !important; }
        .font-sans { font-family: "Inter", sans-serif !important; }
        .font-mono { font-family: "JetBrains Mono", monospace !important; }
      `
    }} />}{<div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-0 lg:gap-[36px]">{<div id="testimonials-left-sidebar-spacer" className="hidden lg:flex w-[186px] flex-shrink-0 border-r border-[rgba(0,0,0,0.10)]" />}{<div id="testimonials-right-main-container" className="flex flex-col items-start xl:w-[1090px] w-full py-[96px] lg:py-[120px]">{<div id="testimonials-section-header" className="flex flex-row justify-between items-end w-full mb-[64px] gap-4">{<h2 initial={{
            opacity: 0,
            x: -30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !0,
            margin: "-100px"
          }} transition={{
            duration: .8,
            ease: [.16, 1, .3, 1]
          }} className="text-[44px] sm:text-[54px] lg:text-[64px] font-extrabold leading-none tracking-[0.64px] font-shoulders uppercase text-black" style={{
            fontFamily: '"Big Shoulders Display", sans-serif'
          }}>TESTIMONIALS</h2>}{<div initial={{
            opacity: 0,
            x: 30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !0,
            margin: "-100px"
          }} transition={{
            duration: .8,
            ease: [.16, 1, .3, 1]
          }} className="hidden sm:block">{<button id="testimonials-explore-btn-desktop" onMouseEnter={() => m(!0)} onMouseLeave={() => {
              m(!1), h(!1);
            }} onMouseDown={() => h(!0)} onMouseUp={() => h(!1)} className="flex items-center gap-[12px] px-6 py-4 rounded-full bg-[#000000] text-white font-medium text-[16px] tracking-[-0.128px] font-sans cursor-pointer transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] active:shadow-[0_2px_4px_rgba(0,0,0,0.02)] transform hover:-translate-y-[2px] active:translate-y-[1px] h-[52px]">{<div className="relative overflow-hidden h-[24px] flex items-center justify-center min-w-[124px]">{<span animate={{
                  y: f ? -20 : p ? -24 : 0,
                  rotateX: f ? -45 : p ? -90 : 0,
                  opacity: +!p
                }} transition={{
                  duration: .35,
                  ease: [.16, 1, .3, 1]
                }} className="inline-block origin-top whitespace-nowrap leading-none">Explore Reviews</span>}{<span initial={{
                  y: 24,
                  rotateX: 90,
                  opacity: 0
                }} animate={{
                  y: f ? 0 : 24 * !p,
                  rotateX: f ? 0 : 90 * !p,
                  opacity: +!!p
                }} transition={{
                  duration: .35,
                  ease: [.16, 1, .3, 1]
                }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none">Explore Reviews</span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" animate={{
                  x: f || p ? [0, 20, -20, 0] : 0,
                  y: f || p ? [0, -20, 20, 0] : 0,
                  opacity: p || f ? [1, 0, 0, 1] : 1
                }} transition={{
                  duration: .45,
                  ease: [.16, 1, .3, 1]
                }} className="w-[20px] h-[20px] absolute inset-0" />}</div>}</button>}</div>}</div>}{<div id="testimonials-card-container" initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !0,
          margin: "-100px"
        }} transition={{
          duration: .8,
          ease: [.16, 1, .3, 1]
        }} className="w-full xl:w-[1090px] bg-[#F5F5F5] rounded-[24px] p-6 sm:p-10 lg:p-[48px_56px] flex flex-col items-start gap-[40px] lg:gap-[48px] border border-black/[0.04] shadow-[0_20px_50px_rgba(0,0,0,0.02)]">{<div id="testimonials-card-top-row" className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 w-full lg:max-w-[978px]">{<div id="testimonial-avatar-and-names" className="flex items-center gap-5 sm:gap-[24px]">{<div className="relative flex-shrink-0 w-[64px] h-[64px] sm:w-[80px] sm:h-[80px] overflow-hidden rounded-full border-2 border-white shadow-sm bg-neutral-200">{<AnimatePresence mode="popLayout">{<img src={b.avatar} alt={b.name} initial={{
                    opacity: 0,
                    scale: .9
                  }} animate={{
                    opacity: 1,
                    scale: 1
                  }} exit={{
                    opacity: 0,
                    scale: 1.1
                  }} transition={{
                    duration: .45,
                    ease: [.16, 1, .3, 1]
                  }} className="w-full h-full object-cover" referrerPolicy="no-referrer" />}</AnimatePresence>}</div>}{<div className="flex flex-col items-start gap-[4px] sm:gap-[6px]">{<AnimatePresence mode="popLayout">{<span initial={{
                    opacity: 0,
                    y: 4
                  }} animate={{
                    opacity: 1,
                    y: 0
                  }} exit={{
                    opacity: 0,
                    y: -4
                  }} transition={{
                    duration: .45,
                    ease: [.16, 1, .3, 1]
                  }} className="text-black text-[20px] sm:text-[24px] font-semibold tracking-[-0.192px] leading-[150%] font-geist select-none">{b.name}</span>}</AnimatePresence>}{<AnimatePresence mode="popLayout">{<span initial={{
                    opacity: 0,
                    y: 4
                  }} animate={{
                    opacity: 1,
                    y: 0
                  }} exit={{
                    opacity: 0,
                    y: -4
                  }} transition={{
                    duration: .45,
                    ease: [.16, 1, .3, 1],
                    delay: .04
                  }} className="text-[rgba(0,0,0,0.80)] text-[15px] sm:text-[18px] font-normal tracking-[-0.144px] leading-[150%] font-geist select-none">{b.title}</span>}</AnimatePresence>}</div>}</div>}{<div id="testimonial-quote-icon-container" className="hidden sm:flex self-end sm:self-auto items-center justify-center w-[60px] h-[60px] sm:w-[80px] sm:h-[80px] opacity-90 select-none">{<img id="testimonial-quote-vector-icon" src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/Quite%20icon%20benjamen.svg" alt="Quote Icon" className="w-full h-full object-contain" referrerPolicy="no-referrer" />}</div>}</div>}{<div id="testimonials-card-middle-row" className="w-full">{<Comp_R text={b.text} activeKey={`text-${e}`} />}</div>}{<div id="testimonials-card-bottom-row" className="flex flex-col sm:flex-row justify-between sm:items-center items-start gap-6 w-full pt-[24px] border-t border-black/[0.05]">{<div id="testimonial-stars-rating-list" className="flex items-center gap-[6px] sm:gap-[8px]">{[...Array(b.rating)].map((a, i) => <Comp_O id={`star-rating-item-${i}`} />)}</div>}{<div id="testimonial-navigation-buttons-area" className="hidden sm:flex items-center gap-[12px] self-end sm:self-auto">{<button id="testimonial-prev-action-button" onClick={g} onMouseEnter={() => d("left")} onMouseLeave={() => d(null)} className="w-[48px] h-[48px] flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer border active:scale-95" style={{
                backgroundColor: "left" === x ? "#FFFFFF" : "transparent",
                borderColor: "left" === x ? "transparent" : "rgba(0, 0, 0, 0.10)",
                filter: "left" === x ? "drop-shadow(0px 3.7214px 9.30347px rgba(0, 0, 0, 0.10))" : "none"
              }} aria-label="Previous testimonial">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/review%20left%20icon.svg" alt="Left Arrow" className="w-[24px] h-[24px] transition-transform duration-300 transform group-hover:scale-105" style={{
                  opacity: "left" === x ? 1 : .6
                }} referrerPolicy="no-referrer" />}</button>}{<button id="testimonial-next-action-button" onClick={u} onMouseEnter={() => d("right")} onMouseLeave={() => d(null)} className="w-[48px] h-[48px] flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer border active:scale-95" style={{
                backgroundColor: "left" === x ? "transparent" : "#FFFFFF",
                borderColor: "left" === x ? "rgba(0, 0, 0, 0.10)" : "transparent",
                filter: "left" === x ? "none" : "drop-shadow(0px 3.7214px 9.30347px rgba(0, 0, 0, 0.10))"
              }} aria-label="Next testimonial">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/review%20right%20icon.svg" alt="Right Arrow" className="w-[24px] h-[24px]" style={{
                  opacity: "left" === x ? .6 : 1
                }} referrerPolicy="no-referrer" />}</button>}</div>}</div>}</div>}{<div id="testimonial-navigation-buttons-area-mobile" className="flex sm:hidden items-center justify-center gap-[12px] w-full mt-[32px]">{<button id="testimonial-prev-action-button-mobile" onClick={g} onMouseEnter={() => d("left")} onMouseLeave={() => d(null)} className="w-[48px] h-[48px] flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer border active:scale-95" style={{
            backgroundColor: "left" === x ? "#FFFFFF" : "transparent",
            borderColor: "left" === x ? "transparent" : "rgba(0, 0, 0, 0.10)",
            filter: "left" === x ? "drop-shadow(0px 3.7214px 9.30347px rgba(0, 0, 0, 0.10))" : "none"
          }} aria-label="Previous testimonial">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/review%20left%20icon.svg" alt="Left Arrow" className="w-[24px] h-[24px]" style={{
              opacity: "left" === x ? 1 : .6
            }} referrerPolicy="no-referrer" />}</button>}{<button id="testimonial-next-action-button-mobile" onClick={u} onMouseEnter={() => d("right")} onMouseLeave={() => d(null)} className="w-[48px] h-[48px] flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer border active:scale-95" style={{
            backgroundColor: "left" === x ? "transparent" : "#FFFFFF",
            borderColor: "left" === x ? "rgba(0, 0, 0, 0.10)" : "transparent",
            filter: "left" === x ? "none" : "drop-shadow(0px 3.7214px 9.30347px rgba(0, 0, 0, 0.10))"
          }} aria-label="Next testimonial">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/review%20right%20icon.svg" alt="Right Arrow" className="w-[24px] h-[24px]" style={{
              opacity: "left" === x ? .6 : 1
            }} referrerPolicy="no-referrer" />}</button>}</div>}{<div id="testimonials-brand-trust-banner" className="flex flex-col sm:flex-row items-center justify-center gap-[16px] w-full mt-[40px] select-none px-2">{<div id="testimonials-trust-avatars-overlap" className="flex items-center -space-x-1.5">{["https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2001.png", "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2002.png", "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2003.png", "https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/avater%20img%2004.png"].map((e, a) => <img id={`trust-avatar-${a}`} src={e} alt={`Trusted Industry Professional ${a + 1}`} className="w-[36px] h-[36px] rounded-full border-[1.5px] border-white object-cover bg-neutral-100 shadow-sm" referrerPolicy="no-referrer" />)}</div>}{<p id="testimonials-brand-trust-label" className="text-[16px] sm:text-[19px] lg:text-[22px] font-normal leading-[150%] tracking-[-0.176px] text-[rgba(0,0,0,0.60)] font-geist">Trusted by {<span className="text-black font-semibold">3.6k+</span>} brands across multiple industries.</p>}</div>}{<div id="testimonials-explore-btn-mobile" className="block sm:hidden w-full mt-[48px]">{<button className="flex w-full items-center gap-[10px] justify-center text-white bg-black hover:bg-neutral-800 transition-all font-sans font-medium text-[16px] py-[14px] h-[48px] rounded-full group cursor-pointer shadow-sm">{<span>Explore Reviews</span>}{<ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-[2px] group-hover:-translate-y-[2px]" />}</button>}</div>}</div>}</div>}</section>;
}
```

### File 8 of 11: /components/templates/smm-portfolio-benjamen/Section08_Content.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = [{
    role: "SOCIAL MEDIA MANAGER",
    agency: "BrandWave Agency",
    timeline: "2024 - Current"
  }, {
    role: "CONTENT STRATEGIST",
    agency: "Creative Pulse",
    timeline: "2023 - 2024"
  }, {
    role: "COMMUNITY MANAGER",
    agency: "SocialBuzz Studio",
    timeline: "2022 - 2023"
  }, {
    role: "SOCIAL MEDIA MANAGER",
    agency: "Various Clients",
    timeline: "2021 - 2022"
  }],
  n = ["Content Strategy", "Social Media", "Analytics", "Community Management"];
export default function Section08_Content() {
  let [e, l] = (0, a.useState)(null),
    r = {
      hidden: {
        opacity: 0,
        y: 20
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: .6,
          ease: [.16, 1, .3, 1]
        }
      }
    };
  return <section id="experience" className="w-full bg-white py-0 select-none overflow-hidden flex flex-col items-center">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Geist:wght@100..900&family=Inter:ital,wght@0,300..900;1,300..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');
        .font-shoulders { font-family: "Big Shoulders Display", sans-serif !important; }
        .font-geist { font-family: "Geist", sans-serif !important; }
        .font-sans { font-family: "Inter", sans-serif !important; }
        .font-mono { font-family: "JetBrains Mono", monospace !important; }
      `
    }} />}{<div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-0 lg:gap-[36px]">{<div className="hidden lg:flex w-[186px] flex-shrink-0 border-r border-[rgba(0,0,0,0.10)]" />}{<div className="flex flex-col items-start xl:w-[1090px] w-full py-[64px] lg:py-[96px]">{<div className="flex flex-row justify-between items-end w-full mb-[48px]">{<h2 initial={{
            opacity: 0,
            x: -30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !0,
            margin: "-100px"
          }} transition={{
            duration: .8,
            ease: [.16, 1, .3, 1]
          }} className="text-[44px] sm:text-[54px] lg:text-[64px] font-extrabold leading-none tracking-[0.64px] font-shoulders uppercase text-black">Skills & Expertise</h2>}</div>}{<div initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !0,
          margin: "-80px"
        }} transition={{
          duration: .8,
          ease: [.16, 1, .3, 1]
        }} className="relative w-full lg:w-[1090px] h-auto md:h-[390px] lg:h-[445px] rounded-[24px] border border-[#F4F4F4] bg-white p-[16px] sm:p-[20px] lg:p-[24px] flex flex-col md:block overflow-visible">{<div className="relative w-full lg:w-[1042px] h-[200px] md:h-[260px] lg:h-[320px] overflow-hidden rounded-[16px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/expertise%20cover%20img.png" alt="Expertise Cover Image" className="w-full h-full object-cover rounded-[16px] transition-transform duration-700 hover:scale-[1.02]" referrerPolicy="no-referrer" />}</div>}{<div className="absolute hidden md:flex items-center justify-center rounded-full p-[3px] lg:p-[4px] bg-gradient-to-tr from-[rgba(144,9,9,0.60)] to-[rgba(221,128,98,0.60)] shadow-[0_12px_36px_rgba(0,0,0,0.12)] md:left-[36px] lg:left-[48px] md:bottom-[20px] lg:bottom-[24px] md:w-[220px] md:h-[220px] lg:w-[290px] lg:h-[290px] z-20">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/Benjamen%20nav%20left%20img%2001.png" alt="Benjamen Cavalon Portrait" className="w-full h-full object-cover rounded-full border-[4px] lg:border-[8px] border-white shadow-inner" referrerPolicy="no-referrer" />}</div>}{<div className="mt-6 md:mt-0 md:absolute md:right-[24px] md:bottom-[24px] flex flex-wrap md:inline-flex items-center justify-center md:justify-end gap-[8px] z-10">{n.map((e, a) => <div className="flex px-[10px] py-[6px] md:px-[12px] md:py-[8px] justify-center items-center gap-[10px] rounded-[100px] bg-[#F5F5F5] border border-neutral-100/60 shadow-[0_2px_6px_rgba(0,0,0,0.02)]">{<span className="text-[#000000] text-center font-geist text-[14px] md:text-[15px] lg:text-[16px] font-medium leading-[150%] tracking-[-0.128px]">{e}</span>}</div>)}</div>}</div>}{<div className="h-[48px]" />}{<div variants={{
          hidden: {
            opacity: 0
          },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: .1
            }
          }
        }} initial="hidden" whileInView="visible" viewport={{
          once: !0,
          margin: "-60px"
        }} className="flex flex-col items-start gap-[16px] sm:gap-[20px] w-full lg:w-[1090px]">{s.map((e, a) => <div variants={r} onMouseEnter={() => l(a)} onMouseLeave={() => l(null)} className="flex flex-col md:flex-row w-full lg:w-[1090px] p-5 md:p-[20px_28px] lg:p-[24px_32px] items-start md:items-center gap-[12px] md:gap-[16px] rounded-[16px] bg-[#F5F5F5] cursor-pointer transition-all duration-300 relative overflow-hidden group shadow-[0_2px_8px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.04)]">{<div className="absolute inset-0 bg-neutral-200/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />}{<div className="w-full md:w-[320px] lg:w-[532px] flex-shrink-0 z-10">{<h3 className="text-[#000000] font-shoulders text-[22px] md:text-[23px] lg:text-[32px] font-extrabold leading-[140%] tracking-[0.32px] uppercase select-none group-hover:translate-x-1 transition-transform duration-300 md:whitespace-nowrap">{e.role}</h3>}</div>}{<div className="w-full md:w-[200px] lg:w-[334px] flex-shrink-0 z-10">{<p className="text-[16px] md:text-[17px] lg:text-[22px] font-semibold font-geist leading-[150%] tracking-[-0.176px] text-black/60 group-hover:text-black/80 transition-colors duration-300 select-none md:whitespace-nowrap">{e.agency}</p>}</div>}{<div className="w-full md:flex-1 md:text-right z-10 ml-0 md:ml-auto md:whitespace-nowrap">{<p className="text-[14px] md:text-[16px] lg:text-[18px] font-normal font-geist leading-[150%] tracking-[-0.144px] text-black select-none opacity-80 group-hover:opacity-100 transition-opacity duration-300">{e.timeline}</p>}</div>}</div>)}</div>}</div>}</div>}</section>;
}
```

### File 9 of 11: /components/templates/smm-portfolio-benjamen/Section09_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let n = (...e) => e.filter(Boolean).join(" "),
  l = {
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
  r = {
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
  o = {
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
        delay: .3
      }
    }
  },
  c = "Let’s create a social media strategy that connects with your audience, strengthens your brand, and delivers measurable growth.".split(" ");
export default function Section09_About() {
  let [e, x] = (0, a.useState)(""),
    [d, p] = (0, a.useState)(""),
    [m, f] = (0, a.useState)(""),
    [h, g] = (0, a.useState)("Social Media Marketing"),
    [u, b] = (0, a.useState)(""),
    [w, v] = (0, a.useState)(!1),
    [j, y] = (0, a.useState)(!1),
    [N, k] = (0, a.useState)(!1);
  return <section id="contacts" className="w-full bg-[#FFFFFF] py-0 select-none overflow-hidden flex flex-col items-center">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Geist:wght@100..900&family=Inter:ital,wght@0,300..900;1,300..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');
        .font-shoulders { font-family: "Big Shoulders Display", sans-serif !important; }
        .font-geist { font-family: "Geist", sans-serif !important; }
        .font-sans { font-family: "Inter", sans-serif !important; }
        .font-mono { font-family: "JetBrains Mono", monospace !important; }
      `
    }} />}{<div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-0 lg:gap-[36px]">{<div className="hidden lg:flex w-[186px] flex-shrink-0 border-r border-[rgba(0,0,0,0.10)]" />}{<div className="flex flex-col items-start xl:w-[1090px] w-full py-[96px] lg:py-[120px]">{<h2 variants={l} initial="hidden" whileInView="visible" viewport={{
          once: !0,
          margin: "-120px"
        }} className="w-full text-[28px] sm:text-[38px] lg:text-[48px] font-medium leading-[1.3] sm:leading-[1.25] lg:leading-[1.12] tracking-[-1.44px] font-geist text-[#ffffff] text-left relative">{<div className="float-left flex items-center gap-[12px] h-[28px] sm:h-[36px] lg:h-[40px] mr-[48px] sm:mr-[72px] select-none">{<div className="w-[12px] h-[12px] rounded-full bg-[rgba(0,0,0,0.15)] flex-shrink-0 animate-pulse" />}{<span className="text-[18px] sm:text-[24px] font-medium tracking-[-0.24px] font-geist leading-none text-[#000000]">Contacts</span>}</div>}{c.map((e, a) => <span className="inline-block whitespace-nowrap mr-[0.25em] text-[#000000]">{e.split("").map((e, a) => <span variants={r} className="inline-block">{e}</span>)}</span>)}</h2>}{<div variants={o} initial="hidden" whileInView="visible" viewport={{
          once: !0,
          margin: "-100px"
        }} className="w-full xl:w-[1090px] p-2 sm:p-[16px] border border-black/[0.10] rounded-[32px] mt-[64px]">{<form onSubmit={t => {
            t.preventDefault(), alert(`Thank you, ${e || "there"}! Your project strategic message has been simulated successfully.`);
          }} className="w-full bg-[#F7F7F7] rounded-[16px] p-6 sm:p-12 lg:p-[48px] flex flex-col items-center gap-[48px] overflow-visible">{<div className="flex flex-col gap-[32px] w-full max-w-[962px]">{<div className="flex flex-col md:flex-row items-center gap-[24px] w-full">{<div className="flex flex-col items-start gap-[16px] w-full md:max-w-[469px] flex-1">{<label className="text-black text-[18px] sm:text-[24px] font-medium tracking-[-0.24px] font-geist leading-normal align-self-stretch select-none">Full Name</label>}{<input type="text" placeholder="Md Jahid Hasan" value={e} onChange={e => x(e.target.value)} className={n("w-full px-4 py-3 sm:px-[24px] sm:py-[20px] rounded-[12px] border bg-white focus:outline-none transition-all duration-200", "border-black/[0.20] focus:border-black/[0.40]", e.length > 0 ? "text-black font-medium text-[15px] sm:text-[18px] tracking-[-0.18px] leading-[160%]" : "text-black/60 font-normal text-[15px] sm:text-[18px] tracking-[-0.18px] leading-[160%] placeholder:text-black/60")} />}</div>}{<div className="flex flex-col items-start gap-[16px] w-full md:max-w-[469px] flex-1">{<label className="text-black text-[18px] sm:text-[24px] font-medium tracking-[-0.24px] font-geist leading-normal align-self-stretch select-none">Email Address</label>}{<input type="email" placeholder="benjamen@support.com" value={d} onChange={e => p(e.target.value)} className={n("w-full px-4 py-3 sm:px-[24px] sm:py-[20px] rounded-[12px] border bg-white focus:outline-none transition-all duration-200", "border-black/[0.20] focus:border-black/[0.40]", d.length > 0 ? "text-black font-medium text-[15px] sm:text-[18px] tracking-[-0.18px] leading-[160%]" : "text-black/60 font-normal text-[15px] sm:text-[18px] tracking-[-0.18px] leading-[160%] placeholder:text-black/60")} required={!0} />}</div>}</div>}{<div className="flex flex-col items-start gap-[16px] w-full">{<label className="text-black text-[18px] sm:text-[24px] font-medium tracking-[-0.24px] font-geist leading-normal align-self-stretch select-none">Website (optional)</label>}{<input type="url" placeholder="https://jiro.build/" value={m} onChange={e => f(e.target.value)} className={n("w-full px-4 py-3 sm:px-[24px] sm:py-[20px] rounded-[12px] border bg-white focus:outline-none transition-all duration-200", "border-black/[0.20] focus:border-black/[0.40]", m.length > 0 ? "text-black font-medium text-[15px] sm:text-[18px] tracking-[-0.18px] leading-[160%]" : "text-black/60 font-normal text-[15px] sm:text-[18px] tracking-[-0.18px] leading-[160%] placeholder:text-black/60")} />}</div>}{<div className="flex flex-col items-start gap-[16px] w-full relative">{<label className="text-black text-[18px] sm:text-[24px] font-medium tracking-[-0.24px] font-geist leading-normal align-self-stretch select-none">What are you interested in?</label>}{<div onClick={() => k(!N)} className="w-full flex items-center justify-between px-4 py-3 sm:px-[24px] sm:py-[20px] rounded-[12px] border bg-white border-black/[0.20] cursor-pointer">{<span className="text-black font-medium text-[15px] sm:text-[18px] tracking-[-0.18px] leading-[160%]">{h}</span>}{<ChevronDown className={n("w-5 h-5 text-black/60 transition-transform duration-200", N && "rotate-180")} />}</div>}{N && <React.Fragment>{<div className="fixed inset-0 z-40" onClick={() => k(!1)} />}{<div className="absolute top-[100%] left-0 right-0 mt-2 bg-white border border-black/[0.10] rounded-[12px] shadow-lg py-2 z-50">{["Social Media Marketing", "Content Strategy & Production", "Paid Traffic & SMM Campaigns", "Audience Growth & Brand Positioning", "Full-Suite Social Management"].map(e => <div onClick={() => {
                      g(e), k(!1);
                    }} className={n("px-[24px] py-[12px] hover:bg-neutral-50 cursor-pointer text-[16px] font-sans transition-all duration-200 text-left", h === e ? "font-semibold text-black bg-neutral-100" : "text-neutral-700")}>{e}</div>)}</div>}</React.Fragment>}</div>}{<div className="flex flex-col items-start gap-[16px] w-full">{<label className="text-black text-[18px] sm:text-[24px] font-medium tracking-[-0.24px] font-geist leading-normal align-self-stretch select-none">Tell me about your project</label>}{<textarea placeholder="Share your goals, challenges, and any details about your project..." value={u} onChange={e => b(e.target.value)} className={n("w-full h-[220px] px-4 py-3 sm:px-[24px] sm:py-[20px] rounded-[12px] border bg-white focus:outline-none transition-all duration-200 resize-none", "border-black/[0.20] focus:border-black/[0.40]", u.length > 0 ? "text-black font-medium text-[15px] sm:text-[18px] tracking-[-0.18px] leading-[160%]" : "text-black/60 font-normal text-[15px] sm:text-[18px] tracking-[-0.18px] leading-[160%] placeholder:text-black/60")} />}</div>}</div>}{<div className="w-full max-w-[962px] self-stretch">{<button type="submit" onMouseEnter={() => v(!0)} onMouseLeave={() => {
                v(!1), y(!1);
              }} onMouseDown={() => y(!0)} onMouseUp={() => y(!1)} className={n("flex px-6 py-4 sm:px-[40px] sm:py-[22px] justify-center items-center gap-[24px] align-self-stretch w-full rounded-full bg-black text-white cursor-pointer select-none transition-all duration-300", "shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_44px_rgba(0,0,0,0.18)] hover:bg-neutral-800", "transform hover:-translate-y-[2px] active:translate-y-[1px]")}>{<div className="relative overflow-hidden h-[24px] sm:h-[33px] flex items-center justify-center min-w-[150px] sm:min-w-[200px]">{<span animate={{
                    y: j ? -24 : w ? -33 : 0,
                    rotateX: j ? -45 : w ? -90 : 0,
                    opacity: +!w
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="inline-block origin-top whitespace-nowrap leading-none text-white font-sans font-medium sm:font-semibold text-[16px] sm:text-[22px] tracking-[-0.128px] sm:tracking-[-0.176px]">Send Your Message</span>}{<span initial={{
                    y: 33,
                    rotateX: 90,
                    opacity: 0
                  }} animate={{
                    y: j ? 0 : 33 * !w,
                    rotateX: j ? 0 : 90 * !w,
                    opacity: +!!w
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="absolute inline-block origin-bottom left-0 right-0 whitespace-nowrap leading-none text-center text-white font-sans font-medium sm:font-semibold text-[16px] sm:text-[22px] tracking-[-0.128px] sm:tracking-[-0.176px]">Send Your Message</span>}</div>}{<div className="relative overflow-hidden w-[20px] h-[20px] sm:w-[28px] sm:h-[28px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow up-right" animate={{
                    x: j || w ? [0, 24, -24, 0] : 0,
                    y: j || w ? [0, -24, 24, 0] : 0,
                    opacity: w || j ? [1, 0, 0, 1] : 1
                  }} transition={{
                    duration: .45,
                    ease: [.16, 1, .3, 1]
                  }} className="w-[20px] h-[20px] sm:w-[28px] sm:h-[28px]" />}</div>}</button>}</div>}{<div className="flex flex-col md:flex-row justify-between items-center w-full max-w-[962px] gap-6 mt-0">{<div className="flex flex-col sm:flex-row items-center gap-[32px]">{<div className="relative flex items-center justify-center w-[84px] h-[84px] rounded-full p-[1.5px] bg-gradient-to-tr from-[rgba(144,9,9,0.60)] to-[rgba(221,128,98,0.60)]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/Benjamen%20nav%20left%20img%2001.png" alt="Benjamen Cavalon Avatar" className="w-[80px] h-[80px] object-cover rounded-full border-2 border-white" referrerPolicy="no-referrer" />}</div>}{<div className="flex flex-col items-center sm:items-start gap-[10px] select-all">{<span className="text-black text-[18px] sm:text-[24px] font-semibold sm:font-medium tracking-[-0.24px] leading-normal font-sans">hello@benjamencavalon.com</span>}{<span className="text-black/60 text-[14px] sm:text-[18px] font-normal tracking-[-0.18px] leading-[160%] font-sans select-none">I typically reply within 24 hrs</span>}</div>}</div>}{<div className="flex items-center gap-[10px] px-[16px] py-[10px] pl-[14px] rounded-[6px] border border-black/[0.10] bg-white shadow-[0_4px_20px_0_rgba(0,0,0,0.10)] select-none">{<div className="relative flex h-[10px] w-[10px]">{<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75" />}{<span className="relative inline-flex rounded-full h-[10px] w-[10px] bg-[#10b981]" />}</div>}{<span className="text-black font-semibold text-[16px] tracking-[-0.128px] leading-none uppercase" style={{
                  fontFamily: '"Big Shoulders Display", sans-serif'
                }}>AVAILABLE</span>}</div>}</div>}</form>}</div>}</div>}</div>}</section>;
}
```

### File 10 of 11: /components/templates/smm-portfolio-benjamen/Section10_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = {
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
  n = {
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
  l = {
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
        delay: .3
      }
    }
  },
  r = "Ready to supercharge your social reach and forge real, lasting brand connections with your target audience?".split(" ");
export default function Section10_Works() {
  let [e, o] = (0, a.useState)(!1),
    [c, x] = (0, a.useState)(!1);
  return <section id="cta" className="w-full bg-[#FFFFFF] py-0 select-none overflow-hidden flex flex-col items-center">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Geist:wght@100..900&family=Inter:ital,wght@0,300..900;1,300..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');
        .font-shoulders { font-family: "Big Shoulders Display", sans-serif !important; }
        .font-geist { font-family: "Geist", sans-serif !important; }
        .font-sans { font-family: "Inter", sans-serif !important; }
        .font-mono { font-family: "JetBrains Mono", monospace !important; }
      `
    }} />}{<div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-0 lg:gap-[36px]">{<div className="hidden lg:flex w-[186px] flex-shrink-0 border-r border-[rgba(0,0,0,0.10)]" />}{<div className="flex flex-col items-start xl:w-[1090px] w-full py-[96px] lg:py-[120px]">{<h2 variants={s} initial="hidden" whileInView="visible" viewport={{
          once: !0,
          margin: "-120px"
        }} className="w-full text-[28px] sm:text-[38px] lg:text-[48px] font-medium leading-[1.3] sm:leading-[1.25] lg:leading-[1.12] tracking-[-1.44px] font-geist text-left relative">{<div className="float-left flex items-center gap-[12px] h-[28px] sm:h-[36px] lg:h-[40px] mr-[48px] sm:mr-[72px] select-none">{<div className="w-[12px] h-[12px] rounded-full bg-[rgba(0,0,0,0.15)] flex-shrink-0 animate-pulse" />}{<span className="text-[18px] sm:text-[24px] font-medium tracking-[-0.24px] font-geist leading-none text-[#000000]">CTA</span>}</div>}{r.map((e, a) => <span className="inline-block whitespace-nowrap mr-[0.25em] text-[#000000]">{e.split("").map((e, a) => <span variants={n} className="inline-block">{e}</span>)}</span>)}</h2>}{<div variants={l} initial="hidden" whileInView="visible" viewport={{
          once: !0,
          margin: "-100px"
        }} className="w-full xl:w-[1090px] p-2 sm:p-[16px] border border-black/[0.10] rounded-[32px] mt-[48px]">{<div id="cta-cards-row" className="w-full flex flex-col md:flex-row items-stretch gap-[16px]">{<div id="cta-left-card" onMouseEnter={() => o(!0)} onMouseLeave={() => {
              o(!1), x(!1);
            }} onMouseDown={() => x(!0)} onMouseUp={() => x(!1)} className="relative flex-1 min-h-[440px] rounded-[24px] overflow-hidden bg-black p-6 sm:p-8 lg:p-[32px] flex flex-col justify-end group cursor-pointer">{<div className="absolute inset-0 transition-transform duration-700 ease-[0.16,1,0.3,1] pointer-events-none" style={{
                backgroundImage: "url('https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/CTA%20left%20card%20BG.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                transform: c ? "scale(1.08)" : e ? "scale(1.04)" : "scale(1)"
              }} />}{<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />}{<div className="relative z-10 w-full flex flex-row items-end justify-between gap-4 mt-auto">{<div className="flex flex-col items-start max-w-[300px] select-none">{<span className="text-white font-extrabold text-[40px] sm:text-[52px] lg:text-[64px] leading-none uppercase tracking-[0.64px]" style={{
                    fontFamily: '"Big Shoulders Display", sans-serif'
                  }}>Let's Grow</span>}{<span className="text-white/90 font-extrabold text-[32px] sm:text-[42px] lg:text-[52px] leading-[130%] sm:leading-[140%] uppercase tracking-[0.52px] mt-1" style={{
                    fontFamily: '"Big Shoulders Display", sans-serif'
                  }}>Your Brand</span>}{<span className="text-white/80 font-extrabold text-[26px] sm:text-[34px] lg:text-[42px] leading-[130%] sm:leading-[140%] uppercase tracking-[0.42px] mt-1 flex items-center" style={{
                    fontFamily: '"Big Shoulders Display", sans-serif'
                  }}>Together{<span className="text-white animate-pulse font-extrabold ml-[3px]">.</span>}</span>}</div>}{<div className="flex-shrink-0">{<div className="w-[56px] h-[56px] rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:scale-105 active:scale-95">{<div className="relative overflow-hidden w-[28px] h-[28px] sm:w-[32px] sm:h-[32px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow Up Right" animate={{
                        x: e ? [0, 24, -24, 0] : 0,
                        y: e ? [0, -24, 24, 0] : 0,
                        opacity: e ? [1, 0, 0, 1] : 1
                      }} transition={{
                        duration: .45,
                        ease: [.16, 1, .3, 1]
                      }} className="w-[28px] h-[28px] sm:w-[32px] sm:h-[32px] brightness-0 invert group-hover:invert-0 transition-all duration-300" referrerPolicy="no-referrer" />}</div>}</div>}</div>}</div>}</div>}{<div id="cta-right-card" className="flex-1 min-h-[440px] p-6 sm:p-8 lg:p-[32px] rounded-[24px] bg-[#F4F4F4] flex flex-col justify-between gap-[36px] items-start">{<div className="flex flex-col items-start self-stretch w-full select-none">{<span className="text-black/60 font-extrabold text-[28px] sm:text-[36px] lg:text-[42px] leading-[130%] sm:leading-[140%] uppercase tracking-[0.42px]" style={{
                  fontFamily: '"Big Shoulders Display", sans-serif'
                }}>Why Work</span>}{<span className="text-black font-extrabold text-[40px] sm:text-[52px] lg:text-[64px] leading-none uppercase tracking-[0.64px] mt-1" style={{
                  fontFamily: '"Big Shoulders Display", sans-serif'
                }}>With Me?</span>}</div>}{<div id="cta-tags-row" className="w-full flex flex-wrap gap-[12px] md:gap-[10px] items-center content-center max-w-[473px]">{["Strategic Approach", "Creative Content", "Data Driven", "Audience Engagement", "Growth Focused", "Results That Matter", "Easy to Work With", "100% SEO Optimized", "Consistent & Reliable"].map((e, a) => <div className={((...e) => e.filter(Boolean).join(" "))("flex px-3 py-2 sm:px-[12px] sm:py-[8px] justify-center items-center rounded-[8px] bg-white text-black font-geist select-none border border-black/5 cursor-default transition-all duration-300", "hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] hover:-translate-y-[1px] active:translate-y-0")}>{<span className="text-center font-medium text-[14px] sm:text-[16px] tracking-[-0.128px] text-black">{e}</span>}</div>)}</div>}</div>}</div>}</div>}</div>}</div>}</section>;
}
```

### File 11 of 11: /components/templates/smm-portfolio-benjamen/Section11_Footer.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
export default function Section11_Footer() {
  let [e, s] = (0, a.useState)("Home"),
    n = "BENJAMEN".split(""),
    l = "CAVALON".split(""),
    r = {
      hidden: {
        opacity: 0
      },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: .03
        }
      }
    },
    o = {
      hidden: {
        opacity: 0,
        y: 40,
        scale: .9
      },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
          type: "spring",
          damping: 18,
          stiffness: 120
        }
      }
    },
    c = {
      hidden: {
        opacity: 0,
        y: 24
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: .8,
          ease: [.16, 1, .3, 1]
        }
      }
    };
  return <footer id="footer" className="w-full bg-[#FFFFFF] py-0 select-none overflow-hidden flex flex-col items-center">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Geist:wght@100..900&family=Inter:ital,wght@0,300..900;1,300..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');
        .font-shoulders { font-family: "Big Shoulders Display", sans-serif !important; }
        .font-geist { font-family: "Geist", sans-serif !important; }
        .font-sans { font-family: "Inter", sans-serif !important; }
        .font-mono { font-family: "JetBrains Mono", monospace !important; }
      `
    }} />}{<div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-0 lg:gap-[36px]">{<div className="hidden lg:flex w-[186px] flex-shrink-0 border-r border-[rgba(0,0,0,0.10)]" />}{<div className="flex flex-col items-center xl:w-[1090px] w-full pt-[64px] pb-6 gap-[36px]">{<div initial="hidden" whileInView="visible" viewport={{
          once: !1,
          amount: .1
        }} variants={c} className="flex flex-wrap justify-center items-center gap-[16px] sm:gap-[32px] w-full">{[{
            id: "home",
            label: "Home"
          }, {
            id: "about",
            label: "About me"
          }, {
            id: "expertise",
            label: "Expertise"
          }, {
            id: "results",
            label: "Results"
          }, {
            id: "contacts",
            label: "Contact"
          }].map(a => {
            let n = e === a.label;
            return <button onClick={() => {
              var e;
              let t;
              return e = a.id, s(a.label), void ((t = document.getElementById(e)) && t.scrollIntoView({
                behavior: "smooth"
              }));
            }} className={((...e) => e.filter(Boolean).join(" "))("text-center font-sans transition-all duration-300 cursor-pointer relative py-1", "text-[16px] sm:text-[18px] tracking-[-0.18px] leading-none", n ? "text-black font-semibold font-geist" : "text-black/70 font-normal font-geist hover:text-black")}>{a.label}{n && <div layoutId="activeFooterUnderline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-black rounded-full" transition={{
                type: "spring",
                stiffness: 380,
                damping: 30
              }} />}</button>;
          })}</div>}{<div id="footer-big-text-container" className="w-full relative flex flex-col items-center justify-center py-0">{<div initial="hidden" whileInView="visible" viewport={{
            once: !1,
            amount: .05
          }} variants={r} className="hidden md:flex relative flex-row items-center justify-center text-black/50 font-extrabold uppercase font-shoulders select-none w-full gap-[16px] xl:gap-[24px]" style={{
            fontFamily: '"Big Shoulders Display", sans-serif'
          }}>{<div className="flex text-[10vw] xl:text-[154px] tracking-[-0.1vw] xl:tracking-[-1.54px] leading-none">{n.map((e, a) => <span variants={o} className="inline-block">{e}</span>)}</div>}{<div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center">{<div initial={{
                scale: .8,
                opacity: 0
              }} whileInView={{
                scale: 1,
                opacity: 1
              }} viewport={{
                once: !1,
                amount: .1
              }} transition={{
                type: "spring",
                damping: 20,
                stiffness: 140,
                delay: .25
              }} className="inline-flex p-[10px_16px] justify-center items-center gap-[10px] rounded-[8px] border-2 border-black/10 bg-white shadow-[0_6px_24px_0_rgba(0,0,0,0.10)] transition-transform duration-300 hover:scale-105 active:scale-95 text-black whitespace-nowrap" style={{
                fontSize: "16px",
                letterSpacing: "normal",
                textTransform: "none"
              }}>{<span className="text-black/70 text-center font-sans font-medium text-[16px] tracking-[-0.128px] leading-[150%]">Created by</span>}{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/jibo%20build%20logo.svg" alt="Jiro Build Logo" className="w-[20px] h-[20px] object-contain flex-shrink-0" referrerPolicy="no-referrer" />}{<a href="https://jiro.build/" target="_blank" rel="noopener noreferrer" className="text-black text-center font-sans font-semibold text-[16px] tracking-[-0.128px] leading-[150%] relative group">Jiro.Build{<span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-black scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />}</a>}</div>}</div>}{<div className="flex text-[10vw] xl:text-[154px] tracking-[-0.1vw] xl:tracking-[-1.54px] leading-none">{l.map((e, a) => <span variants={o} className="inline-block">{e}</span>)}</div>}</div>}{<div initial="hidden" whileInView="visible" viewport={{
            once: !1,
            amount: .05
          }} variants={r} className="flex md:hidden flex-col items-center justify-center text-black/50 font-extrabold uppercase font-shoulders select-none w-full gap-[8px]" style={{
            fontFamily: '"Big Shoulders Display", sans-serif'
          }}>{<div className="flex justify-center w-full text-[17.5vw] sm:text-[13vw] tracking-[-0.03em] leading-[90%] font-black">{n.map((e, a) => <span variants={o} className="inline-block">{e}</span>)}</div>}{<div className="relative z-15 my-2">{<div initial={{
                scale: .8,
                opacity: 0
              }} whileInView={{
                scale: 1,
                opacity: 1
              }} viewport={{
                once: !1,
                amount: .1
              }} transition={{
                type: "spring",
                damping: 20,
                stiffness: 140,
                delay: .1
              }} className="inline-flex p-[10px_16px] justify-center items-center gap-[10px] rounded-[8px] border-2 border-black/10 bg-white shadow-[0_6px_24px_0_rgba(0,0,0,0.10)] text-black">{<span className="text-black/70 text-center font-sans font-medium text-[14px] sm:text-[16px] tracking-[-0.128px] leading-[150%]">Created by</span>}{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/jibo%20build%20logo.svg" alt="Jiro Build Logo" className="w-[20px] h-[20px] object-contain flex-shrink-0" referrerPolicy="no-referrer" />}{<a href="https://jiro.build/" target="_blank" rel="noopener noreferrer" className="text-black text-center font-sans font-semibold text-[14px] sm:text-[16px] tracking-[-0.128px] leading-[150%] relative group">Jiro.Build{<span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-black scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />}</a>}</div>}</div>}{<div className="flex justify-center w-full text-[20vw] sm:text-[15vw] tracking-[-0.03em] leading-[90%] font-black">{l.map((e, a) => <span variants={o} className="inline-block">{e}</span>)}</div>}</div>}</div>}{<div initial="hidden" whileInView="visible" viewport={{
          once: !1,
          amount: .1
        }} variants={c} className="w-full flex flex-col md:flex-row justify-between items-center py-[20px] gap-5 border-t border-black/10 mt-2">{<span className="text-black/70 font-sans text-[14px] sm:text-[16px] font-normal tracking-[-0.16px] leading-normal text-center md:text-left select-text">© 2026 Benjamen. All rights reserved.</span>}{<div className="flex items-center gap-6 md:gap-[16px] select-none">{<a href="#changelog" className="text-black/70 hover:text-black font-sans text-[14px] sm:text-[16px] font-normal tracking-[-0.16px] leading-normal transition-colors duration-200">Changelog</a>}{<span className="text-black/20 text-[14px]">|</span>}{<a href="#privacy" className="text-black/70 hover:text-black font-sans text-[14px] sm:text-[16px] font-normal tracking-[-0.16px] leading-normal transition-colors duration-200">Privacy Policy</a>}</div>}</div>}</div>}</div>}</footer>;
}
```

### Install Dependencies:
(no external dependencies required)

### Update /app/page.tsx:

Replace the contents of /app/page.tsx with:

```tsx
"use client";

import Section01_HeaderHero from "@/components/templates/smm-portfolio-benjamen/Section01_HeaderHero";
import Section02_About from "@/components/templates/smm-portfolio-benjamen/Section02_About";
import Section03_Pricing from "@/components/templates/smm-portfolio-benjamen/Section03_Pricing";
import Section04_Works from "@/components/templates/smm-portfolio-benjamen/Section04_Works";
import Section05_Works from "@/components/templates/smm-portfolio-benjamen/Section05_Works";
import Section06_Marquee from "@/components/templates/smm-portfolio-benjamen/Section06_Marquee";
import Section07_Testimonials from "@/components/templates/smm-portfolio-benjamen/Section07_Testimonials";
import Section08_Content from "@/components/templates/smm-portfolio-benjamen/Section08_Content";
import Section09_About from "@/components/templates/smm-portfolio-benjamen/Section09_About";
import Section10_Works from "@/components/templates/smm-portfolio-benjamen/Section10_Works";
import Section11_Footer from "@/components/templates/smm-portfolio-benjamen/Section11_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Pricing />
      <Section04_Works />
      <Section05_Works />
      <Section06_Marquee />
      <Section07_Testimonials />
      <Section08_Content />
      <Section09_About />
      <Section10_Works />
      <Section11_Footer />
    </main>
  );
}

```

### Rules:
- Copy each file EXACTLY as provided
- Do NOT modify, refactor, or rename anything
- Do NOT change any Tailwind classes
- Do NOT add features or "improvements"
- Just create the 11 files and update page.tsx