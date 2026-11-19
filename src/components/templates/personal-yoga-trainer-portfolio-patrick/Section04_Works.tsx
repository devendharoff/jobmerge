// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_L({
  children: e,
  className: i = ""
}) {
  return <span className={`relative inline-block overflow-hidden leading-tight ${i}`}>{<span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[120%]">{e}</span>}{<span aria-hidden="true" className="absolute inset-0 inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -translate-y-[120%] group-hover:translate-y-0">{e}</span>}</span>;
}
function Comp_R({
  children: e,
  className: i = ""
}) {
  return <div className={`relative overflow-hidden flex items-center justify-center shrink-0 ${i}`}>{<div className="flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[120%]">{e}</div>}{<div aria-hidden="true" className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-[120%] group-hover:translate-y-0">{e}</div>}</div>;
}
let o = {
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
  c = {
    hidden: {
      opacity: 0,
      Comp_X: -26,
      filter: "blur(10px)",
      transition: {
        duration: .5,
        ease: [.16, 1, .3, 1]
      }
    },
    visible: {
      opacity: 1,
      Comp_X: 0,
      filter: "blur(0px)",
      transition: {
        duration: .65,
        ease: [.16, 1, .3, 1]
      }
    }
  };
function Comp_D({
  text: e,
  className: i = "",
  as: a = "span",
  delay: n = 0,
  style: Comp_L
}) {
  let Comp_R = e.split(" "),
    Comp_X = s.motion[a];
  return <Comp_X initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .25
  }} variants={o} custom={n} style={Comp_L} className={`inline-block ${i}`}>{Comp_R.map((e, i) => <span className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">{<span variants={c} className="inline-block will-change-[transform,opacity,filter]">{e}</span>}</span>)}</Comp_X>;
}
function Comp_X() {
  return <img src="https://cdn.jiro.build/Patrick/All%20SVG/title%20left%20icon.svg" alt="Title Left Icon" className="w-[22px] h-[18px] object-contain shrink-0" loading="eager" />;
}
function Comp_M({
  size: e = 18
}) {
  return <svg width={e} height={e} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M7 17L17 7M17 7H9M17 7V15" stroke="#10120E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_P() {
  return <svg className="w-[18px] h-[18px] text-[#10120E]/80" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">{<circle cx="9" cy="9" Comp_R="7.5" stroke="currentColor" strokeWidth="1.25" />}{<path d="M9 4.5V9L12 10.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />}</svg>;
}
function Comp_H() {
  return <svg className="w-[18px] h-[18px] text-[#10120E]/80" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">{<rect x="2.5" y="3.5" width="13" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.25" />}{<line x1="2.5" y1="7" x2="15.5" y2="7" stroke="currentColor" strokeWidth="1.25" />}{<line x1="6" y1="2" x2="6" y2="4.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />}{<line x1="12" y1="2" x2="12" y2="4.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />}</svg>;
}
function Comp_U() {
  return <svg className="w-[18px] h-[18px] text-[#10120E]/80" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">{<circle cx="9" cy="9" Comp_R="7" stroke="currentColor" strokeWidth="1.25" />}{<path d="M6 9.5L8 11.5L12 6.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_F() {
  return <svg className="w-[18px] h-[18px] text-[#D9665A] fill-[#D9665A]" viewBox="0 0 24 24">{<path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />}</svg>;
}
let g = [{
  id: "program-card-morning-flow",
  title: "Morning Flow",
  subtitle: "A warm, breath-led vinyasa to wake the body without shocking it. The class everyone starts with.",
  duration: "60 min",
  days: "120 days",
  level: "All Levels",
  features: ["Flexible scheduling", "Individual booking", "Beginner friendly"],
  image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80",
  rating: "4.9",
  members: "890+ Members",
  avatarCount: "9k+",
  rotation: 2,
  bg: "#E1E9E7",
  avatars: ["https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2002.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2003.png"]
}, {
  id: "program-card-vinyasa-core",
  title: "Vinyasa Core & Strength",
  subtitle: "Dynamic sequences combining power breath and stabilizing core asanas to build enduring stamina.",
  duration: "75 min",
  days: "90 days",
  level: "Intermediate",
  features: ["Dynamic breathwork", "Core alignment", "Strength progression"],
  image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
  rating: "4.95",
  members: "1.2k+ Members",
  avatarCount: "12k+",
  rotation: -3,
  bg: "#E6ECE8",
  avatars: ["https://cdn.jiro.build/Jahid/Extra/Img/avater%2004.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2005.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2006.png"]
}, {
  id: "program-card-yin-sound",
  title: "Deep Yin & Sound Bath",
  subtitle: "Slow, grounding floor postures held with therapeutic singing bowls to release deep fascia tension.",
  duration: "90 min",
  days: "60 days",
  level: "All Levels",
  features: ["Acoustic sound immersion", "Fascia release", "Calming tea ritual"],
  image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
  rating: "5.0",
  members: "650+ Members",
  avatarCount: "8k+",
  rotation: 3.5,
  bg: "#DFEAE6",
  avatars: ["https://cdn.jiro.build/Jahid/Extra/Img/avater%2007.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2008.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2009.png"]
}, {
  id: "program-card-pranayama",
  title: "Pranayama & Breathwork",
  subtitle: "Ancient breath control systems that regulate the nervous system, oxygenate tissue, and quiet mental turbulence.",
  duration: "45 min",
  days: "30 days",
  level: "Beginner Friendly",
  features: ["Diaphragm mastery", "Vagus nerve activation", "Guided audio logs"],
  image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=800&q=80",
  rating: "4.9",
  members: "940+ Members",
  avatarCount: "15k+",
  rotation: -2.5,
  bg: "#E7EEEB",
  avatars: ["https://cdn.jiro.build/Jahid/Extra/Img/avater%2010.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2011.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2012.png"]
}, {
  id: "program-card-restorative-nidra",
  title: "Restorative Meditation & Nidra",
  subtitle: "Effortless body relaxation and yogic sleep inducing delta brain waves for complete neural reset.",
  duration: "60 min",
  days: "180 days",
  level: "All Levels",
  features: ["Prop-supported poses", "Guided visual journey", "Neural reset routines"],
  image: "https://images.unsplash.com/photo-1552196563-552467389814?auto=format&fit=crop&w=800&q=80",
  rating: "4.98",
  members: "2.1k+ Members",
  avatarCount: "18k+",
  rotation: 2,
  bg: "#E2ECE9",
  avatars: ["https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2002.png", "https://cdn.jiro.build/Jahid/Extra/Img/avater%2003.png"]
}];
function Comp_V({
  card: e,
  index: i,
  progress: a
}) {
  let o = `0 ${10 + 8 * i}px ${30 + 12 * i}px rgba(16, 18, 14, ${.08 + .035 * i})`,
    c = .04 + (i - 1) * .24,
    Comp_X = framerMotion.useTransform(a, [c, c + .22], ["135%", "0%"]);
  return <div id={e.id} style={{
    y: 0 === i ? "0%" : Comp_X,
    rotate: `${e.rotation}deg`,
    boxShadow: o,
    zIndex: 10 + 10 * i,
    backgroundColor: e.bg
  }} className="absolute inset-0 w-full max-w-[1228px] mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[40px] p-4 sm:p-5 lg:p-[20px] grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-[60px] xl:gap-[96px] items-center origin-center transition-shadow duration-300 pointer-events-auto">{<div className="lg:col-span-6 flex flex-col justify-between items-start gap-6 sm:gap-8 lg:gap-[40px] xl:gap-[48px] p-3 sm:p-5 lg:py-[24px] xl:py-[32px] lg:pl-[36px] xl:pl-[40px] lg:pr-0">{<div className="flex flex-col items-start gap-4 sm:gap-5 w-full">{<div className="flex flex-col items-start gap-1 sm:gap-1.5 w-full">{<h3 className="font-['Almarai'] font-normal text-[28px] sm:text-[36px] lg:text-[42px] xl:text-[46px] leading-[120%] tracking-[-0.03em] text-[#10120E]">{<Comp_D text={e.title} delay={.1} />}</h3>}{<p className="font-['Almarai'] font-normal text-[15px] sm:text-[16px] lg:text-[17px] xl:text-[18px] leading-[140%] tracking-[-0.03em] text-[#10120E]/80 max-w-[420px]">{e.subtitle}</p>}</div>}{<div className="flex flex-wrap items-center gap-2 sm:gap-3">{<div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[10px] bg-[#10120E]/[0.06] text-[#10120E]/80 font-['Almarai'] font-normal text-[14px] sm:text-[16px] lg:text-[17px] leading-[140%] tracking-[-0.03em]">{<Comp_P />}{<span>{e.duration}</span>}</div>}{<div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[10px] bg-[#10120E]/[0.06] text-[#10120E]/80 font-['Almarai'] font-normal text-[14px] sm:text-[16px] lg:text-[17px] leading-[140%] tracking-[-0.03em]">{<Comp_H />}{<span>{e.days}</span>}</div>}{<div className="inline-flex items-center px-2.5 py-1 rounded-[10px] bg-[#10120E]/[0.06] text-[#10120E]/80 font-['Almarai'] font-normal text-[14px] sm:text-[16px] lg:text-[17px] leading-[140%] tracking-[-0.03em]">{<span>{e.level}</span>}</div>}</div>}{<div className="flex flex-col items-start gap-2.5 sm:gap-3 w-full pt-1">{e.features.map((e, i) => <div className="flex items-center gap-2.5">{<Comp_U />}{<span className="font-['Almarai'] font-normal text-[15px] sm:text-[16px] lg:text-[17px] leading-[140%] tracking-[-0.03em] text-[#10120E]/80">{e}</span>}</div>)}</div>}</div>}{<a href={`#${e.id}-detail`} whileHover={{
        boxShadow: "0 4px 14px rgba(16, 18, 14, 0.22)"
      }} whileTap={{
        scale: .98
      }} className="inline-flex items-center justify-center gap-3 bg-[#10120E] text-white pl-4 pr-1 py-1 rounded-full font-['Almarai'] font-normal text-[15px] sm:text-[17px] leading-[140%] tracking-[-0.03em] shadow-sm transition-all duration-300 group cursor-pointer">{<Comp_L>View Detail</Comp_L>}{<Comp_R className="w-[30px] h-[30px] rounded-full bg-[#E1E5A5] text-[#10120E]">{<Comp_M size={16} />}</Comp_R>}</a>}</div>}{<div className="lg:col-span-6 relative w-full h-[260px] sm:h-[340px] md:h-[380px] lg:h-[420px] xl:h-[457px] rounded-[22px] sm:rounded-[30px] overflow-hidden group">{<img src={e.image} alt={e.title} referrerPolicy="no-referrer" className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105" />}{<div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/25 pointer-events-none" />}{<div className="absolute top-4 left-4 sm:top-5 sm:left-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-[10px] bg-[#10120E]/45 backdrop-blur-md border border-white/20 text-white shadow-xs">{<Comp_F />}{<span className="font-['Almarai'] font-bold text-[14px] sm:text-[16px] lg:text-[17px] leading-[140%] tracking-[-0.03em] text-white">{e.rating} {<span className="font-normal text-white/90">({e.members})</span>}</span>}</div>}{<div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-6 flex items-center">{e.avatars.map((e, i) => <div style={{
          zIndex: 10 + i
        }} className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border-2 border-white overflow-hidden -mr-2.5 shadow-sm">{<img src={e} alt="Member" className="w-full h-full object-cover" />}</div>)}{<div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-[#E1E5A5] border-2 border-white flex items-center justify-center z-40 shadow-sm">{<span className="font-['Almarai'] font-extrabold text-[12px] sm:text-[14px] leading-[140%] tracking-[-0.03em] text-[#10120E]">{e.avatarCount}</span>}</div>}</div>}</div>}</div>;
}
export default function Section04_Works() {
  let e = React.useRef(null),
    {
      scrollYProgress: n
    } = framerMotion.useScroll({
      target: e,
      offset: ["start start", "end end"]
    });
  return <div id="programs" ref={e} className="relative w-full bg-[#FDFDFE] h-[350vh]">{<section style={{
      height: "100vh",
      minHeight: "100vh"
    }} className="sticky top-0 w-full bg-[#FDFDFE] text-[#10120E] font-['Almarai'] h-[100vh] min-h-[100vh] max-h-[100vh] flex flex-col justify-between py-6 sm:py-8 lg:py-10 px-5 sm:px-8 md:px-12 lg:px-[5.625vw] overflow-hidden">{<div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-4 sm:gap-6 shrink-0 z-20">{<div initial={{
          opacity: 0,
          Comp_X: -80
        }} whileInView={{
          opacity: 1,
          Comp_X: 0
        }} viewport={{
          once: !1,
          amount: .2
        }} transition={{
          duration: .7,
          ease: [.16, 1, .3, 1]
        }} className="flex flex-col items-start gap-2.5 sm:gap-3 max-w-[698px] lg:max-w-[760px]">{<div className="flex items-center gap-2.5">{<Comp_X />}{<span className="font-['Almarai'] font-normal text-[14px] sm:text-[15px] lg:text-[16px] leading-[140%] tracking-[-0.02em] uppercase text-[#10120E]/80">JOIN OUR PROGRAMS</span>}</div>}{<h2 className="font-['Almarai'] font-normal text-[28px] sm:text-[38px] md:text-[46px] lg:text-[58px] xl:text-[64px] leading-[115%] tracking-[-0.03em] text-[#10120E]">{<Comp_D text="Find the right yoga and wellness program" delay={.15} />}</h2>}</div>}{<a href="#classes" initial={{
          opacity: 0,
          Comp_X: 80
        }} whileInView={{
          opacity: 1,
          Comp_X: 0
        }} viewport={{
          once: !1,
          amount: .2
        }} transition={{
          duration: .7,
          ease: [.16, 1, .3, 1]
        }} whileHover={{
          boxShadow: "0 4px 14px rgba(16, 18, 14, 0.25)"
        }} whileTap={{
          scale: .98
        }} className="inline-flex items-center justify-center gap-[14px] bg-[#10120E] text-white pl-5 pr-1.5 py-1.5 rounded-full font-['Almarai'] font-normal text-[16px] lg:text-[19px] leading-[140%] tracking-[-0.03em] shadow-sm transition-all duration-300 group cursor-pointer shrink-0 mb-1">{<Comp_L>View All Classes</Comp_L>}{<Comp_R className="w-[36px] h-[36px] rounded-full bg-[#E1E5A5] text-[#10120E]">{<Comp_M size={18} />}</Comp_R>}</a>}</div>}{<div className="relative w-full max-w-[1228px] h-[480px] sm:h-[490px] lg:h-[500px] xl:h-[510px] mx-auto my-auto flex items-center justify-center z-10">{g.map((e, i) => <Comp_V card={e} index={i} progress={n} />)}</div>}</section>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
      `}</img>}</div>;
}