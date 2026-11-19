// @ts-nocheck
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
  let [e, l] = React.useState(null),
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