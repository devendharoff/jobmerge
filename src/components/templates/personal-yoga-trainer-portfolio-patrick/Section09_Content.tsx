// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_S({
  children: e,
  className: i = ""
}) {
  return <span className={`relative inline-block overflow-hidden leading-tight ${i}`}>{<span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[120%]">{e}</span>}{<span aria-hidden="true" className="absolute inset-0 inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -translate-y-[120%] group-hover:translate-y-0">{e}</span>}</span>;
}
function Comp_A({
  children: e,
  className: i = ""
}) {
  return <div className={`relative overflow-hidden flex items-center justify-center shrink-0 ${i}`}>{<div className="flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[120%]">{e}</div>}{<div aria-hidden="true" className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-[120%] group-hover:translate-y-0">{e}</div>}</div>;
}
let n = {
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
  l = {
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
function Comp_R({
  text: e,
  className: Comp_S = "",
  as: Comp_A = "span",
  delay: Comp_O = 0,
  style: Comp_C
}) {
  let d = e.split(" "),
    x = i.motion[Comp_A];
  return <Comp_X initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .25
  }} variants={n} custom={Comp_O} style={Comp_C} className={`inline-block ${Comp_S}`}>{d.map((e, Comp_S) => <span className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">{<span variants={l} className="inline-block will-change-[transform,opacity,filter]">{e}</span>}</span>)}</Comp_X>;
}
function Comp_O() {
  return <img src="https://cdn.jiro.build/Patrick/All%20SVG/title%20left%20icon.svg" alt="Title Left Icon" className="w-[22px] h-[18px] object-contain shrink-0" loading="eager" />;
}
function Comp_C({
  size: e = 18
}) {
  return <svg width={e} height={e} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M7 17L17 7M17 7H9M17 7V15" stroke="#10120E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
let d = [{
  id: "blog-1",
  author: {
    name: "Arif Rahman",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png"
  },
  category: "Wellness",
  date: "18 Sep, 2026",
  image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=800&q=80",
  title: "How Yoga Helped Me Reduce Stress and Sleep Better",
  link: "#"
}, {
  id: "blog-2",
  author: {
    name: "Nayeem Hasan",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2004.png"
  },
  category: "Mindfulness",
  date: "12 Sep, 2026",
  image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80",
  title: "A Complete Beginner’s Guide to Yoga at Home",
  link: "#"
}, {
  id: "blog-3",
  author: {
    name: "Tanvir Ahmed",
    avatar: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2003.png"
  },
  category: "Flexibility",
  date: "08 Sep, 2026",
  image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
  title: "5 Simple Yoga Poses for a Healthier and Happier You",
  link: "#"
}];
export default function Section09_Content() {
  return <section id="blogs" className="relative w-full bg-[#E1E9E7] text-[#10120E] font-['Almarai'] py-20 sm:py-24 lg:py-28 px-5 sm:px-8 md:px-12 lg:px-[5.625vw] overflow-hidden">{<div className="w-full flex flex-col">{<div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-5 sm:gap-6">{<div className="flex flex-col items-start gap-2.5 sm:gap-3 max-w-[720px]">{<div initial={{
            opacity: 0,
            y: 16
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: !0
          }} transition={{
            duration: .5
          }} className="flex items-center gap-2.5">{<Comp_O />}{<span className="font-['Almarai'] font-normal text-[14px] sm:text-[15px] lg:text-[16px] leading-[140%] tracking-[-0.02em] uppercase text-[#10120E]/80">OUR BLOG</span>}</div>}{<h2 className="font-['Almarai'] font-normal text-[36px] sm:text-[46px] md:text-[54px] lg:text-[64px] leading-[112%] tracking-[-0.03em] text-[#10120E]">{<Comp_R text="Fresh from the journal" delay={.15} />}</h2>}</div>}{<Comp_A href="#articles" initial={{
          opacity: 0,
          scale: .95
        }} whileInView={{
          opacity: 1,
          scale: 1
        }} viewport={{
          once: !0
        }} whileHover={{
          boxShadow: "0 4px 14px rgba(16, 18, 14, 0.22)"
        }} whileTap={{
          scale: .98
        }} transition={{
          duration: .5
        }} className="inline-flex items-center justify-center gap-3.5 bg-[#10120E] text-white pl-6 pr-2 py-2 rounded-full font-['Almarai'] font-normal text-[15px] sm:text-[16px] lg:text-[17px] leading-[140%] tracking-[-0.02em] shadow-sm transition-all duration-300 group cursor-pointer shrink-0 md:mb-1">{<Comp_S>View all articles</Comp_S>}{<Comp_A className="w-[34px] h-[34px] sm:w-[36px] sm:h-[36px] rounded-full bg-[#E1E5A5] text-[#10120E]">{<Comp_C size={17} />}</Comp_A>}</Comp_A>}</div>}{<div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] mt-[48px] items-stretch">{d.map((e, Comp_S) => <div initial={{
          opacity: 0,
          y: 28
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !0
        }} transition={{
          duration: .6,
          delay: .1 * (Comp_S + 1)
        }} whileHover={{
          y: -6
        }} className="w-full bg-[#E1E9E7] hover:bg-[#FDFDFE] rounded-[20px] sm:rounded-[24px] p-0 flex flex-col justify-between shadow-xs hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-300 group cursor-pointer border border-[#10120E]/[0.12] hover:border-[#10120E]/20 overflow-hidden">{<div className="w-full px-5 sm:px-6 pt-5 pb-4 flex items-center justify-between gap-2">{<div className="flex items-center gap-2.5 min-w-0">{<img src={e.author.avatar} alt={e.author.name} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover shrink-0 border border-[#10120E]/10" loading="lazy" />}{<span className="font-['Almarai'] font-normal text-[14px] sm:text-[15px] text-[#10120E] truncate">{e.author.name}</span>}</div>}{<div className="flex items-center gap-1.5 text-[13px] sm:text-[14px] text-[#10120E]/70 font-['Almarai'] shrink-0">{<span className="font-normal">{e.category}</span>}{<span className="w-1 h-1 rounded-full bg-[#10120E]/60 inline-block mx-0.5" />}{<span className="font-normal">{e.date}</span>}</div>}</div>}{<div className="w-full aspect-[16/10] overflow-hidden relative rounded-none bg-[#E1E9E7]/40">{<img src={e.image} alt={e.title} referrerPolicy="no-referrer" className="w-full h-full object-cover object-center rounded-none transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-1.5" loading="lazy" />}</div>}{<div className="w-full px-5 sm:px-6 pt-4 pb-5 sm:pb-6">{<h3 className="font-['Almarai'] font-bold text-[18px] sm:text-[20px] lg:text-[21px] xl:text-[22px] leading-[135%] tracking-[-0.02em] text-[#10120E] transition-colors duration-200">{<Comp_R text={e.title} delay={.08} />}</h3>}</div>}</div>)}</div>}</div>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
      `}</img>}</section>;
}