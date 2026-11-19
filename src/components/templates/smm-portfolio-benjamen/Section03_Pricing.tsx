// @ts-nocheck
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
  let [e, n] = React.useState(1),
    [l, r] = React.useState(!1),
    [o, c] = React.useState(!1),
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