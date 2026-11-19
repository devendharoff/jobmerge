// @ts-nocheck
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