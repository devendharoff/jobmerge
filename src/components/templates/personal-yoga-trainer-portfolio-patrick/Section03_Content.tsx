// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = {
    hidden: {
      transition: {
        staggerChildren: .04,
        staggerDirection: -1
      }
    },
    visible: (e = 0) => ({
      transition: {
        delayChildren: e,
        staggerChildren: .045
      }
    })
  },
  a = {
    hidden: {
      opacity: 0,
      x: -26,
      filter: "blur(10px)",
      transition: {
        duration: .5,
        ease: [.16, 1, .3, 1]
      }
    },
    visible: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: {
        duration: .65,
        ease: [.16, 1, .3, 1]
      }
    }
  };
function Comp_N({
  text: e,
  className: Comp_L = "",
  as: r = "span",
  delay: o = 0,
  style: c
}) {
  let d = e.split(" "),
    x = i.motion[r];
  return <Comp_X initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .25
  }} variants={s} custom={o} style={c} className={`inline-block ${Comp_L}`}>{d.map((e, s) => <span className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">{<span variants={a} className="inline-block will-change-[transform,opacity,filter]">{e}</span>}</span>)}</Comp_X>;
}
function Comp_L() {
  return <img src="https://cdn.jiro.build/Patrick/All%20SVG/title%20left%20icon.svg" alt="Title Left Icon" className="w-[22px] h-[18px] object-contain shrink-0" loading="eager" />;
}
let r = {
    id: "inner-balance",
    title: "Inner Balance",
    description: "Learn to quiet the mind and find calm in everyday life.",
    icon: function () {
      return <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] lg:w-20 lg:h-20 flex items-center justify-center">{<div className="absolute inset-1 rounded-full bg-[#C2D6D1] transition-transform duration-500 group-hover:scale-110" />}{<svg className="relative z-10 w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 text-[#0D201A]" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">{<ellipse cx="32" cy="18" rx="8" ry="5" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" />}{<ellipse cx="32" cy="27" rx="12" ry="6" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" />}{<ellipse cx="32" cy="38" rx="16" ry="7.5" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" />}{<ellipse cx="32" cy="50" rx="20" ry="8.5" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" />}{<path d="M26 17c2-1 6-1 8 0" stroke="#0D201A" strokeWidth="1.5" strokeLinecap="round" />}{<path d="M24 26c4-1.5 10-1.5 14 0" stroke="#0D201A" strokeWidth="1.5" strokeLinecap="round" />}{<path d="M22 37c5-2 13-2 18 0" stroke="#0D201A" strokeWidth="1.5" strokeLinecap="round" />}</svg>}</div>;
    },
    position: "left-top",
    delay: .45
  },
  o = {
    id: "traditional-yoga",
    title: "Traditional Yoga",
    description: "Explore time-tested practices for a stronger and calmer you.",
    icon: function () {
      return <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] lg:w-20 lg:h-20 flex items-center justify-center">{<div className="absolute inset-1 rounded-full bg-[#C2D6D1] transition-transform duration-500 group-hover:scale-110" />}{<svg className="relative z-10 w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 text-[#0D201A]" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">{<circle cx="32" cy="18" r="5" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" />}{<path d="M32 23v4" stroke="#0D201A" strokeWidth="2.2" strokeLinecap="round" />}{<path d="M26 27c2 0 10 0 12 0l-1 15h-10l-1-15z" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" strokeLinejoin="round" />}{<path d="M16 48c2-5 7-6 16-6s14 1 16 6c-2 4-7 5-16 5s-14-1-16-5z" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" strokeLinejoin="round" />}{<path d="M25 28l-8 9c-1 1 0 3 2 3h4" stroke="#0D201A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}{<path d="M39 28l8 9c1 1 0 3-2 3h-4" stroke="#0D201A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>}</div>;
    },
    position: "right-top",
    delay: .58
  },
  c = {
    id: "sound-therapy",
    title: "Sound Therapy",
    description: "Use sound and breath to release tension and restore focus.",
    icon: function () {
      return <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] lg:w-20 lg:h-20 flex items-center justify-center">{<div className="absolute inset-1 rounded-full bg-[#C2D6D1] transition-transform duration-500 group-hover:scale-110" />}{<svg className="relative z-10 w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 text-[#0D201A]" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M12 28c-2 3-2 8 0 11" stroke="#0D201A" strokeWidth="2" strokeLinecap="round" />}{<path d="M8 24c-4 5-4 13 0 18" stroke="#0D201A" strokeWidth="2" strokeLinecap="round" />}{<path d="M52 28c2 3 2 8 0 11" stroke="#0D201A" strokeWidth="2" strokeLinecap="round" />}{<path d="M56 24c4 5 4 13 0 18" stroke="#0D201A" strokeWidth="2" strokeLinecap="round" />}{<ellipse cx="32" cy="31" rx="18" ry="4.5" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" />}{<path d="M14 31c0 14 8 22 18 22s18-8 18-22" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" />}{<path d="M23 16l-3 14c-.3 1.5 1 2.8 2.5 2.5l2-.5c1.3-.3 2-1.6 1.8-2.8L28 17c-.3-1.4-1.8-2.2-3-1.8l-2 .8z" fill="#0D201A" />}{<circle cx="24.5" cy="18" r="1.2" fill="#E1E9E7" />}{<line x1="22" y1="24" x2="26" y2="23" stroke="#E1E9E7" strokeWidth="1.2" />}</svg>}</div>;
    },
    position: "left-mid",
    delay: .71
  },
  d = {
    id: "mental-benefits",
    title: "Mental Benefits",
    description: "Build mindfulness, reduce stress and create a happier mind.",
    icon: function () {
      return <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] lg:w-20 lg:h-20 flex items-center justify-center">{<div className="absolute inset-1 rounded-full bg-[#C2D6D1] transition-transform duration-500 group-hover:scale-110" />}{<svg className="relative z-10 w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 text-[#0D201A]" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M22 49c0-4 1-8 4-11 2-2 3-5 3-9 0-7 6-13 13-13 3 0 6 1 8 3 3 3 4 7 4 11 0 5-3 8-3 10 1 3 2 6 2 9" stroke="#0D201A" strokeWidth="2.2" strokeLinecap="round" />}{<path d="M28 29c-3 0-6 1-8 4-2 3-2 8 0 11 2 3 5 4 8 4" stroke="#0D201A" strokeWidth="2" strokeLinecap="round" />}{<g transform="translate(35, 20) scale(0.65)">{<path d="M0 -8 C-3 -3, -3 4, 0 8 C3 4, 3 -3, 0 -8 Z" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.5" />}{<path d="M-2 4 C-8 2, -10 -3, -6 -6 C-3 -4, -1 1, -2 4 Z" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.5" />}{<path d="M2 4 C8 2, 10 -3, 6 -6 C3 -4, 1 1, 2 4 Z" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.5" />}</g>}</svg>}</div>;
    },
    position: "right-mid",
    delay: .84
  },
  x = {
    id: "improves-postures",
    title: "Improves Postures",
    description: "Build strength and alignment for a healthier body.",
    icon: function () {
      return <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] lg:w-20 lg:h-20 flex items-center justify-center">{<div className="absolute inset-1 rounded-full bg-[#C2D6D1] transition-transform duration-500 group-hover:scale-110" />}{<svg className="relative z-10 w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 text-[#0D201A]" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M20 16c4 6 3 13 1 18-3 6-3 12 1 18" stroke="#0D201A" strokeWidth="2.2" strokeLinecap="round" />}{<path d="M44 16c-4 6-3 13-1 18 3 6 3 12-1 18" stroke="#0D201A" strokeWidth="2.2" strokeLinecap="round" />}{<path d="M32 14c1 7-1 14 1 21-1 7 1 13 0 17" stroke="#0D201A" strokeWidth="2.2" strokeLinecap="round" />}{<circle cx="32" cy="17" r="1.8" fill="#0D201A" />}{<circle cx="32.5" cy="23" r="1.8" fill="#0D201A" />}{<circle cx="31.5" cy="29" r="1.8" fill="#0D201A" />}{<circle cx="32.5" cy="35" r="1.8" fill="#0D201A" />}{<circle cx="31.8" cy="41" r="1.8" fill="#0D201A" />}{<circle cx="32" cy="47" r="1.8" fill="#0D201A" />}</svg>}</div>;
    },
    position: "left-bot",
    delay: .97
  },
  m = {
    id: "yoga-requirements",
    title: "Yoga Requirements",
    description: "Get the right tools and habits to start and stay consistent.",
    icon: function () {
      return <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] lg:w-20 lg:h-20 flex items-center justify-center">{<div className="absolute inset-1 rounded-full bg-[#C2D6D1] transition-transform duration-500 group-hover:scale-110" />}{<svg className="relative z-10 w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 text-[#0D201A]" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">{<ellipse cx="24" cy="26" rx="7.5" ry="10" transform="rotate(-25 24 26)" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" />}{<path d="M25 22c2 1 3 4 2 6-1 2-4 3-6 2s-3-4-2-6c1-2 3-3 5-2" stroke="#0D201A" strokeWidth="1.8" strokeLinecap="round" />}{<path d="M21 34l22 10c2 1 4 0 5-1l7-10c1-1 0-3-1-4L31 19" fill="#E1E9E7" stroke="#0D201A" strokeWidth="2.2" strokeLinejoin="round" />}{<path d="M21 34l-2 3c-1 1 0 3 2 4l22 10c2 1 4 0 5-1l3-4" stroke="#0D201A" strokeWidth="2.2" />}</svg>}</div>;
    },
    position: "right-bot",
    delay: 1.1
  };
function Comp_P({
  item: e
}) {
  let s = e.icon;
  return <div id={`benefit-${e.id}`} initial={{
    opacity: 0,
    y: 28,
    scale: .96
  }} whileInView={{
    opacity: 1,
    y: 0,
    scale: 1
  }} viewport={{
    once: !0,
    margin: "-40px"
  }} transition={{
    duration: .85,
    delay: e.delay,
    ease: [.16, 1, .3, 1]
  }} whileHover={{
    y: -4
  }} className="group flex flex-col items-center text-center p-2 sm:p-3 w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[360px] xl:max-w-[400px] mx-auto transition-transform duration-300 cursor-default">{<div className="mb-3 sm:mb-3.5">{<Comp_S />}</div>}{<h3 style={{
      fontFamily: "Almarai",
      fontWeight: "bold"
    }} className="font-['Almarai'] font-bold text-[20px] sm:text-[22px] lg:text-[23px] xl:text-[25px] leading-[120%] tracking-[-0.02em] text-[#0D201A]">{e.title}</h3>}{<p className="font-['Almarai'] font-normal text-[15px] sm:text-[16px] lg:text-[17px] xl:text-[18px] leading-[145%] text-[#0D201A]/75 mt-2 max-w-[320px]">{e.description}</p>}</div>;
}
export default function Section03_Content() {
  return <section id="benefits" className="relative w-full bg-[#10120E] text-[#0D201A] overflow-hidden pt-14 sm:pt-18 lg:pt-20 pb-12 sm:pb-16 lg:pb-20 font-['Almarai']">{<div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">{<video src="https://cdn.jiro.build/Patrick/All%20Images/two%20person%20yoga.mp4" autoPlay={!0} loop={!0} muted={!0} playsInline={!0} preload="auto" className="w-full h-full object-cover object-bottom" />}</div>}{<div className="relative z-10 w-full px-5 sm:px-8 md:px-12 lg:px-[5.625vw] flex flex-col items-center">{<div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-4 sm:mb-6 lg:mb-2">{<div initial={{
          opacity: 0,
          y: -25
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !0,
          margin: "-40px"
        }} transition={{
          duration: .8,
          ease: [.16, 1, .3, 1],
          delay: .1
        }} className="flex items-center gap-2.5 mb-4 sm:mb-5">{<Comp_L />}{<span className="font-['Almarai'] font-normal text-[14px] sm:text-[15px] lg:text-[16px] leading-[140%] tracking-[-0.02em] uppercase text-[#0D201A]/80">PRACTICE & PROGRESS</span>}</div>}{<h2 style={{
          fontFamily: "Almarai",
          fontWeight: "normal",
          fontSize: "64px",
          width: "min(760px, 100%)",
          minHeight: "148px"
        }} className="font-normal font-['Almarai'] text-[40px] sm:text-[54px] md:text-[64px] max-w-[760px] leading-[115%] tracking-[-0.03em] text-[#0D201A] flex flex-col items-center justify-center text-center">{<Comp_N text="Lessons Learned" delay={.15} className="block text-center" />}{<Comp_N text="On The Mat" delay={.25} className="block text-center" />}</h2>}</div>}{<div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-2 xl:gap-6 items-stretch justify-center mt-0 pt-0">{<div className="lg:col-span-4 flex flex-col justify-between items-center gap-10 sm:gap-12 lg:gap-0 lg:py-4 xl:py-6 h-full">{<div className="w-full flex justify-center items-center lg:pt-2">{<Comp_P item={r} />}</div>}{<div className="w-full flex justify-center items-center lg:py-4">{<Comp_P item={c} />}</div>}{<div className="w-full flex justify-center items-center lg:pb-6">{<Comp_P item={x} />}</div>}</div>}{<div className="lg:col-span-4 hidden lg:flex flex-col items-center justify-end self-end order-first lg:order-none relative h-full min-h-[440px] xl:min-h-[520px] pointer-events-none" aria-hidden="true" />}{<div className="lg:col-span-4 flex flex-col justify-between items-center gap-10 sm:gap-12 lg:gap-0 lg:py-4 xl:py-6 h-full">{<div className="w-full flex justify-center items-center lg:pt-2">{<Comp_P item={o} />}</div>}{<div className="w-full flex justify-center items-center lg:py-4">{<Comp_P item={d} />}</div>}{<div className="w-full flex justify-center items-center lg:pb-6">{<Comp_P item={m} />}</div>}</div>}</div>}</div>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
      `}</img>}</section>;
}