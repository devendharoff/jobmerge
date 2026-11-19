// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
export default function Section05_Services() {
  let e = useRef(null),
    n = framerMotion.useInView(e, {
      once: !1,
      amount: .2
    }),
    [r, l] = useState(!1);
  return <section ref={e} className="w-full bg-[#EB3F18] px-[24px] sm:px-[32px] md:px-[40px] xl:px-[48px] 2xl:px-[64px] pt-[36px] sm:pt-[42px] md:pt-[48px] xl:pt-[64px] 2xl:pt-[72px] pb-0 overflow-hidden font-['Geist',sans-serif] select-none">{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap');
      `}</img>}{<div className="w-full flex flex-col justify-start items-start">{<div className="relative w-full pb-[12px] sm:pb-[16px] md:pb-[20px] flex justify-between items-end self-stretch">{<div className="overflow-hidden">{<h2 initial={{
            y: "100%",
            opacity: 0
          }} animate={n ? {
            y: "0%",
            opacity: 1
          } : {
            y: "100%",
            opacity: 0
          }} transition={{
            duration: .85,
            ease: [.16, 1, .3, 1],
            delay: .1
          }} className="text-[#0A0A0A] font-['Libre_Franklin',sans-serif] text-[36px] sm:text-[56px] md:text-[76px] lg:text-[96px] xl:text-[112px] 2xl:text-[128px] font-bold leading-none tracking-[-1.5px] sm:tracking-[-2.5px] md:tracking-[-3.5px] xl:tracking-[-4.48px] uppercase select-none m-0 p-0">MY SERVICES</h2>}</div>}{<a href="#services" initial={{
          opacity: 0,
          x: 40
        }} animate={n ? {
          opacity: 1,
          x: 0
        } : {
          opacity: 0,
          x: 40
        }} transition={{
          duration: .85,
          ease: [.16, 1, .3, 1],
          delay: .25
        }} onMouseEnter={() => l(!0)} onMouseLeave={() => l(!1)} className="flex items-center gap-[10px] sm:gap-[14px] xl:gap-[20px] pb-[6px] sm:pb-[12px] md:pb-[16px] xl:pb-[20px] cursor-pointer group shrink-0 no-underline">{<span className="text-[#0A0A0A] text-center font-['Geist',sans-serif] text-[18px] sm:text-[22px] md:text-[26px] xl:text-[32px] font-medium leading-[150%] tracking-[-0.5px] xl:tracking-[-0.96px] uppercase transition-opacity duration-300 group-hover:opacity-80">MORE</span>}{<div className="w-[24px] h-[24px] sm:w-[32px] sm:h-[32px] xl:w-[48px] xl:h-[48px] shrink-0 relative flex items-center justify-center overflow-hidden">{<img src="https://cdn.jiro.build/Nathaniel/All%20SVG/white%20arrow%20right.svg" alt="Arrow Right" className="w-full h-full object-contain transition-transform duration-300 transform group-hover:translate-x-1 sm:group-hover:translate-x-1.5" />}</div>}</a>}{<div initial={{
          scaleX: 0
        }} animate={n ? {
          scaleX: 1
        } : {
          scaleX: 0
        }} transition={{
          duration: .9,
          ease: [.16, 1, .3, 1],
          delay: .15
        }} style={{
          transformOrigin: "left center"
        }} className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0A0A0A]" />}</div>}{<div className="mt-[16px] sm:mt-[20px] xl:mt-[24px] overflow-hidden w-full">{<p initial={{
          y: 25,
          opacity: 0
        }} animate={n ? {
          y: 0,
          opacity: 1
        } : {
          y: 25,
          opacity: 0
        }} transition={{
          duration: .85,
          ease: [.16, 1, .3, 1],
          delay: .35
        }} className="text-[rgba(10,10,10,0.50)] font-['Geist',sans-serif] text-[13px] sm:text-[15px] md:text-[17px] xl:text-[20px] font-medium leading-[160%] tracking-[-0.4px] xl:tracking-[-0.6px] uppercase max-w-[1068px] w-full m-0">PROFESSIONAL VIDEOGRAPHY SERVICES FOCUSED ON CREATING CINEMATIC VISUALS THAT INSPIRE EMOTION, STRENGTHEN CONNECTIONS, AND LEAVE A LASTING IMPRESSION THROUGH EVERY FRAME.</p>}</div>}</div>}</section>;
}