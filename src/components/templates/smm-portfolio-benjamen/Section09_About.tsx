// @ts-nocheck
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
  let [e, x] = React.useState(""),
    [d, p] = React.useState(""),
    [m, f] = React.useState(""),
    [h, g] = React.useState("Social Media Marketing"),
    [u, b] = React.useState(""),
    [w, v] = React.useState(!1),
    [j, y] = React.useState(!1),
    [N, k] = React.useState(!1);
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