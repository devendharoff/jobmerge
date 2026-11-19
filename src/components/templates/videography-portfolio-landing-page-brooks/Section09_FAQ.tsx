// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = [{
  id: "faq-1",
  question: "HOW DOES YOUR FILMING PROCESS WORK?",
  answer: "OUR FILMING PROCESS INCLUDES PRE-PRODUCTION PLANNING, ON-LOCATION SHOOTING WITH HIGH-END CINEMATIC EQUIPMENT, AND DETAILED POST-PRODUCTION EDITING, COLOR GRADING, AND SOUND DESIGN TO DELIVER A POLISHED FINAL FILM."
}, {
  id: "faq-2",
  question: "HOW LONG IS THE DELIVERY TIME?",
  answer: "MOST HIGHLIGHT FILMS AND SHORT-FORM VIDEOS ARE DELIVERED WITHIN 7–14 BUSINESS DAYS. LARGER COMMERCIAL PRODUCTIONS OR DOCUMENTARIES MAY REQUIRE 2–4 WEEKS, DEPENDING ON THE PROJECT'S COMPLEXITY."
}, {
  id: "faq-3",
  question: "DO YOU FILM INDOORS AND OUTDOORS?",
  answer: "YES, WE ARE FULLY EQUIPPED FOR BOTH INDOOR AND OUTDOOR FILMING WITH PROFESSIONAL LIGHTING, HIGH-END AUDIO GEAR, AND WEATHER-RESISTANT CINEMA RIGS TO ADAPT TO ANY ENVIRONMENT."
}, {
  id: "faq-4",
  question: "WHAT TYPES OF PROJECTS DO YOU FILM?",
  answer: "WE SPECIALIZE IN BRAND COMMERCIALS, DOCUMENTARIES, FEATURE FILMS, MUSIC VIDEOS, CORPORATE FILMS, AND HIGH-PROFILE EVENT COVERAGE WORLDWIDE."
}, {
  id: "faq-5",
  question: "IS EDITING INCLUDED IN EVERY PROJECT?",
  answer: "ABSOLUTELY. EVERY PROJECT INCLUDES FULL POST-PRODUCTION SERVICES INCLUDING COLOR GRADING, SOUND DESIGN, MUSIC LICENSING, AND REVISIONS TO GUARANTEE COMPLETE SATISFACTION."
}];
export default function Section09_FAQ() {
  let [e, l] = useState(1),
    o = useRef(null),
    x = framerMotion.useInView(o, {
      once: !1,
      amount: .1
    });
  return <section ref={o} id="faqs" className="w-full bg-[#EAE9DE] px-[24px] sm:px-[32px] md:px-[40px] xl:px-[48px] 2xl:px-[64px] pt-[48px] pb-[64px] font-['Geist',sans-serif] select-none text-[#0A0A0A]">{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap');
      `}</img>}{<div className="max-w-[1600px] mx-auto w-full flex flex-col justify-start items-start">{<div className="w-full flex flex-col justify-start items-start shrink-0">{<div className="overflow-hidden pb-[12px] sm:pb-[16px] md:pb-[20px] w-full">{<h2 initial={{
            y: "100%",
            opacity: 0
          }} animate={x ? {
            y: "0%",
            opacity: 1
          } : {
            y: "100%",
            opacity: 0
          }} transition={{
            duration: .85,
            ease: [.16, 1, .3, 1],
            delay: .1
          }} className="text-[#0A0A0A] font-['Libre_Franklin',sans-serif] text-[36px] sm:text-[56px] md:text-[76px] lg:text-[96px] xl:text-[112px] 2xl:text-[128px] font-bold leading-none tracking-[-1.5px] sm:tracking-[-2.5px] md:tracking-[-3.5px] xl:tracking-[-4.48px] uppercase select-none m-0 p-0">ANY QUESTIONS?</h2>}</div>}{<div className="relative w-full h-[1px] bg-[#0A0A0A] self-stretch">{<div initial={{
            scaleX: 0
          }} animate={x ? {
            scaleX: 1
          } : {
            scaleX: 0
          }} transition={{
            duration: .9,
            ease: [.16, 1, .3, 1],
            delay: .15
          }} style={{
            transformOrigin: "left center"
          }} className="absolute inset-0 bg-[#0A0A0A]" />}</div>}{<div className="mt-[16px] sm:mt-[20px] xl:mt-[24px] overflow-hidden w-full">{<p initial={{
            y: 25,
            opacity: 0
          }} animate={x ? {
            y: 0,
            opacity: 1
          } : {
            y: 25,
            opacity: 0
          }} transition={{
            duration: .85,
            ease: [.16, 1, .3, 1],
            delay: .35
          }} className="text-[rgba(10,10,10,0.50)] font-['Geist',sans-serif] text-[13px] sm:text-[15px] md:text-[17px] xl:text-[20px] font-medium leading-[160%] tracking-[-0.4px] xl:tracking-[-0.6px] uppercase max-w-[1068px] w-full m-0">PLANNING A VIDEO PROJECT COMES WITH QUESTIONS. HERE ARE CLEAR ANSWERS TO HELP YOU BOOK WITH CONFIDENCE AND UNDERSTAND THE ENTIRE FILMMAKING PROCESS.</p>}</div>}</div>}{<div className="mt-[48px] sm:mt-[64px] xl:mt-[80px] w-full flex flex-col lg:flex-row items-start lg:items-end justify-between gap-[32px] md:gap-[60px] xl:gap-[120px] 2xl:gap-[160px] min-[1600px]:gap-[180px]">{<div className="flex flex-col items-start gap-[32px] shrink-0">{<div className="w-[224px] h-[230px] shrink-0 bg-black overflow-hidden relative shadow-sm border border-black/10">{<video src="https://assets.mixkit.co/videos/preview/mixkit-cameraman-filming-a-scene-4034-large.mp4" autoPlay={!0} loop={!0} muted={!0} playsInline={!0} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />}</div>}{<a href="#contact" className="flex items-center gap-[12px] sm:gap-[16px] cursor-pointer group no-underline">{<span className="text-[#0A0A0A] font-['Geist',sans-serif] text-[18px] sm:text-[22px] xl:text-[24px] font-medium leading-[150%] tracking-[-0.5px] uppercase transition-opacity duration-300 group-hover:opacity-80">MORE QUESTIONS</span>}{<div className="w-[28px] h-[28px] xl:w-[36px] xl:h-[36px] shrink-0 relative flex items-center justify-center overflow-hidden">{<svg className="w-full h-full text-[#EB3F18] transition-transform duration-300 transform group-hover:translate-x-1.5" fill="none" stroke="currentColor" viewBox="0 0 36 20">{<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M1 10h32m-8-8l8 8-8 8" />}</svg>}</div>}</a>}</div>}{<div className="flex-1 w-full flex flex-col items-start gap-[0px]">{r.map((s, n) => {
            let r = e === n;
            return <div className="w-full flex flex-col">{<div className="w-full h-[1px] bg-[rgba(10,10,10,0.20)]" />}{<div className="py-[24px] sm:py-[28px] xl:py-[32px] w-full flex flex-col">{<button type="button" onClick={() => {
                  l(e === n ? null : n);
                }} className="w-full flex items-center justify-between gap-[32px] text-left bg-transparent border-none p-0 cursor-pointer group">{<h3 className="text-[#0A0A0A] font-['Libre_Franklin',sans-serif] text-[20px] sm:text-[26px] xl:text-[32px] font-bold leading-[120%] tracking-[-0.32px] uppercase m-0 p-0 transition-opacity duration-200 group-hover:opacity-80">{s.question}</h3>}{<div className={`w-[32px] h-[32px] sm:w-[36px] sm:h-[36px] shrink-0 flex items-center justify-center transition-colors duration-300 ${r ? "bg-[#EB3F18]" : "bg-[#000000]"}`}>{r ? <svg className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">{<path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />}</svg> : <svg className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">{<path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />}</svg>}</div>}</button>}{<AnimatePresence initial={!1}>{r && <div initial={{
                    height: 0,
                    opacity: 0
                  }} animate={{
                    height: "auto",
                    opacity: 1
                  }} exit={{
                    height: 0,
                    opacity: 0
                  }} transition={{
                    duration: .35,
                    ease: [.16, 1, .3, 1]
                  }} className="overflow-hidden">{<div className="pt-[14px]">{<p className="text-[rgba(10,10,10,0.70)] font-['Geist',sans-serif] text-[15px] sm:text-[17px] xl:text-[18px] font-medium leading-[150%] tracking-[-0.54px] uppercase max-w-[800px] w-full m-0">{s.answer}</p>}</div>}</div>}</AnimatePresence>}</div>}</div>;
          })}{<div className="w-full h-[1px] bg-[rgba(10,10,10,0.20)]" />}</div>}</div>}</div>}</section>;
}