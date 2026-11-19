// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useSyncExternalStore } from 'react';
import * as motionMod from 'motion/react';
const a = React;
const n = motionMod;
const o = motionMod;
const r = motionMod;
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
  let e = React.useRef(null),
    {
      scrollYProgress: c
    } = framerMotion.useScroll({
      target: e,
      offset: ["start 92%", "center 45%"]
    }),
    x = framerMotion.useTransform(c, [0, 1], [100, 0]),
    f = framerMotion.useTransform(x, e => `inset(0% 0% ${e}% 0%)`),
    m = framerMotion.useTransform(c, [0, .15, 1], [.1, .6, 1]);
  return <section className="jsx-f33ef652ea0d3543 relative w-full bg-[#0D0D0D] text-[#FBFBFB] py-[90px] overflow-hidden">{<style dangerouslySetInnerHTML={{ __html: `@import "https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}` }} />}{<div className="jsx-f33ef652ea0d3543 absolute top-1/3 left-10 w-[500px] h-[500px] bg-[#D3AF37]/[0.035] rounded-full blur-[150px] pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 relative z-10 w-full max-w-full px-6 md:px-12 lg:px-[90px]">{<div className="jsx-f33ef652ea0d3543 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16 sm:mb-20 md:mb-28">{<div className="jsx-f33ef652ea0d3543 lg:col-span-3 pt-2">{<div initial={{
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