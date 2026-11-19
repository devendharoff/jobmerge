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
function Comp_X({
  size: e = 18,
  strokeColor: i = "#10120E"
}) {
  return <svg width={e} height={e} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M7 17L17 7M17 7H9M17 7V15" stroke={i} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_M({
  className: e = "w-4 h-4"
}) {
  return <svg className={e} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">{<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />}</svg>;
}
function Comp_P({
  className: e = "w-4 h-4"
}) {
  return <svg className={e} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">{<path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />}</svg>;
}
function Comp_H({
  className: e = "w-4 h-4"
}) {
  return <svg className={e} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">{<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />}</svg>;
}
function Comp_U({
  className: e = "w-4 h-4"
}) {
  return <svg className={e} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">{<path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.65 1.65 0 1 0 0-3.3 1.65 1.65 0 0 0 0 3.3m1.4 9.74V10.13H5.06v8.37z" />}</svg>;
}
function Comp_F({
  className: e = "w-4 h-4"
}) {
  return <svg className={e} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">{<path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" />}</svg>;
}
export default function Section11_Footer() {
  let [e, o] = React.useState(""),
    [c, g] = React.useState(!1);
  return <footer id="footer" className="relative w-full bg-[#10120E] text-[#ECF4F3] font-['Almarai'] overflow-hidden pt-12 sm:pt-14 lg:pt-16 pb-[24px] flex flex-col justify-between lg:min-h-screen lg:h-screen">{<div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">{<img src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80" alt="Yoga Meditation Background" referrerPolicy="no-referrer" className="w-full h-full object-cover object-center filter brightness-[0.4] contrast-[1.1] opacity-25" />}{<div className="absolute inset-0 bg-gradient-to-t from-[#10120E] via-[#10120E]/75 to-[#10120E]" />}{<div className="absolute inset-0 bg-radial from-transparent via-[#10120E]/50 to-[#10120E]" />}</div>}{<div className="relative z-10 w-full px-5 sm:px-8 md:px-12 lg:px-[5.625vw]">{<div className="w-full flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-8 xl:gap-12 pb-8 sm:pb-12 lg:pb-14 xl:pb-16">{<div className="flex flex-col items-start shrink-0">{<h2 style={{
            width: "360px"
          }} className="font-['Almarai'] font-normal text-[36px] sm:text-[44px] lg:text-[46px] xl:text-[50px] leading-[112%] tracking-[-0.03em] text-white">{<Comp_D text="Yoga for a" delay={.1} className="block text-white" />}{<Comp_D text="happier," delay={.18} className="inline-block text-white" />} {<Comp_D text="healthier you." delay={.26} className="inline-block text-[#E1E5A5]" />}</h2>}{<Comp_P initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: !0
          }} transition={{
            duration: .6,
            delay: .1
          }} className="mt-5 font-['Almarai'] font-normal text-[15px] sm:text-[16px] lg:text-[17px] leading-[150%] text-white/70 max-w-[360px]">Personalized yoga training to help you move better and live a calmer life.</Comp_P>}{<div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: !0
          }} transition={{
            duration: .6,
            delay: .2
          }} className="mt-8">{<a href="#classes" whileHover={{
              boxShadow: "0 4px 14px rgba(225, 229, 165, 0.35)"
            }} whileTap={{
              scale: .98
            }} className="inline-flex items-center gap-3 bg-[#E1E5A5] text-[#10120E] pl-6 pr-2 py-1.5 rounded-full font-['Almarai'] font-medium text-[15px] sm:text-[16px] shadow-sm transition-all duration-300 group cursor-pointer">{<Comp_L>Join a Class</Comp_L>}{<Comp_R className="w-8 h-8 rounded-full bg-[#10120E] text-[#E1E5A5]">{<Comp_X size={16} strokeColor="#E1E5A5" />}</Comp_R>}</a>}</div>}</div>}{<div style={{
          width: "580px"
        }} className="flex flex-col sm:flex-row items-start justify-between gap-8 lg:gap-10">{<div style={{
            width: "280px"
          }} className="flex flex-col shrink-0">{<span style={{
              fontWeight: "bold"
            }} className="font-['Almarai'] font-bold text-[14px] uppercase tracking-[0.08em] text-white/60 mb-5">QUICK LINKS</span>}{<div className="flex items-start justify-between gap-8 sm:gap-10 text-[17px] sm:text-[18px] leading-[140%] text-white/80">{<div style={{
                width: "160px"
              }} className="flex flex-col gap-3.5 shrink-0">{<a href="#privacy" className="hover:text-[#E1E5A5] transition-colors whitespace-nowrap">Privacy Policy</a>}{<a href="#refund" className="hover:text-[#E1E5A5] transition-colors whitespace-nowrap">Refund Policy</a>}{<a href="#terms" className="hover:text-[#E1E5A5] transition-colors whitespace-nowrap">Terms & Condition</a>}</div>}{<div style={{
                width: "80px"
              }} className="flex flex-col gap-3.5 shrink-0">{<a href="#blogs" className="hover:text-[#E1E5A5] transition-colors whitespace-nowrap">Blog</a>}{<a href="#contacts" className="hover:text-[#E1E5A5] transition-colors whitespace-nowrap">Contact</a>}</div>}</div>}</div>}{<div style={{
            width: "240px"
          }} className="flex flex-col gap-6 shrink-0">{<div className="text-left">{<span style={{
                fontWeight: "bold",
                textAlign: "left"
              }} className="font-['Almarai'] font-bold text-[14px] uppercase tracking-[0.08em] text-white/60 mb-4 block text-left">GET IN TOUCH</span>}{<div className="flex flex-col gap-3.5 text-[17px] sm:text-[18px] text-white/85">{<a href="tel:+88012345" className="flex items-center gap-2.5 hover:text-[#E1E5A5] transition-colors group">{<Phone className="w-4 h-4 text-[#E1E5A5] shrink-0" />}{<span>+880 12345</span>}</a>}{<a href="mailto:hello@patrickdear.com" className="flex items-center gap-2.5 hover:text-[#E1E5A5] transition-colors group">{<Mail className="w-4 h-4 text-[#E1E5A5] shrink-0" />}{<span>hello@patrickdear.com</span>}</a>}</div>}</div>}{<div className="pt-2">{<span className="font-['Almarai'] font-normal text-[14px] uppercase tracking-[0.08em] text-white/60 mb-2.5 block">OFFICE</span>}{<p className="text-[17px] sm:text-[18px] leading-[150%] text-white/80">123 Madison{<br />}Street, New York, USA</p>}</div>}</div>}</div>}{<div style={{
          width: "320px"
        }} className="flex flex-col items-start shrink-0">{<div className="flex items-center gap-2.5 sm:gap-3 mb-7">{<a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter / X" className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-[#E1E5A5] text-[#E1E5A5] hover:text-[#10120E] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 group">{<Comp_M className="w-[17px] h-[17px] transition-colors duration-200" />}</a>}{<a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-[#E1E5A5] text-[#E1E5A5] hover:text-[#10120E] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 group">{<Comp_P className="w-[17px] h-[17px] transition-colors duration-200" />}</a>}{<a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-[#E1E5A5] text-[#E1E5A5] hover:text-[#10120E] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 group">{<Comp_H className="w-[17px] h-[17px] transition-colors duration-200" />}</a>}{<a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-[#E1E5A5] text-[#E1E5A5] hover:text-[#10120E] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 group">{<Comp_U className="w-[17px] h-[17px] transition-colors duration-200" />}</a>}{<a href="https://slack.com" target="_blank" rel="noopener noreferrer" aria-label="Slack" className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-[#E1E5A5] text-[#E1E5A5] hover:text-[#10120E] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 group">{<Comp_F className="w-[17px] h-[17px] transition-colors duration-200" />}</a>}</div>}{<div className="w-full flex flex-col">{<h4 style={{
              fontSize: "20px",
              fontWeight: "bold"
            }} className="font-['Almarai'] text-white">Subscribe to the Newsletter</h4>}{<p style={{
              fontSize: "16px"
            }} className="mt-1 leading-[140%] text-white/65">Get yoga tips, wellness advice and exclusive updates straight to your inbox.</p>}{<form onSubmit={t => {
              t.preventDefault(), e.trim() && (g(!0), setTimeout(() => {
                g(!1), o("");
              }, 3500));
            }} className="mt-4 w-full bg-white rounded-full p-1 pl-4 flex items-center justify-between border border-transparent focus-within:border-[#E1E5A5] transition-all shadow-sm">{<input type="email" required={!0} placeholder="Your email" value={e} onChange={e => o(e.target.value)} className="w-full bg-transparent text-[#10120E] placeholder-[#10120E]/50 text-[14px] sm:text-[15px] outline-none font-['Almarai'] py-1.5" />}{<button type="submit" className="group relative overflow-hidden bg-[#10120E] hover:bg-[#E1E5A5] text-white hover:text-[#10120E] px-5 sm:px-6 py-2 rounded-full text-[13px] sm:text-[14px] font-medium transition-all duration-300 shrink-0 cursor-pointer shadow-none hover:shadow-[0_4px_12px_rgba(0,0,0,0.18)]">{<Comp_L>{c ? "Joined!" : "Subscribe"}</Comp_L>}</button>}</form>}{<p style={{
              fontSize: "14px"
            }} className="mt-2 text-white/50">By submitting, you agree to our Privacy Policy.</p>}</div>}</div>}</div>}</div>}{<div initial={{
      opacity: 0,
      y: 60
    }} whileInView={{
      opacity: 1,
      y: 0
    }} viewport={{
      once: !1,
      amount: .15
    }} transition={{
      duration: .85,
      ease: [.16, 1, .3, 1]
    }} className="relative z-10 w-full px-4 sm:px-6 md:px-8 lg:px-[5.625vw] overflow-hidden mt-auto flex items-end justify-center pb-2 sm:pb-3 lg:pb-4">{<h1 style={{
        backgroundImage: "linear-gradient(180deg, rgba(144, 158, 131, 0.48) 0%, rgba(86, 96, 76, 0.28) 45%, rgba(32, 38, 28, 0.12) 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent"
      }} className="font-['Inter_Tight',sans-serif] font-normal text-[22vw] sm:text-[13.8vw] md:text-[14.2vw] lg:text-[14.6vw] xl:text-[14.9vw] leading-[82%] sm:leading-[78%] tracking-[-0.04em] uppercase w-full flex flex-col sm:flex-row items-center justify-between sm:gap-x-4 md:gap-x-6 lg:gap-x-8">{<span className="block w-full sm:w-auto text-center sm:text-left shrink-0">PATRICK</span>}{<span className="block w-full sm:w-auto text-center sm:text-right shrink-0">DEAR</span>}</h1>}</div>}{<div initial={{
      opacity: 0,
      y: 40
    }} whileInView={{
      opacity: 1,
      y: 0
    }} viewport={{
      once: !1,
      amount: .15
    }} transition={{
      duration: .75,
      delay: .1,
      ease: [.16, 1, .3, 1]
    }} className="relative z-20 w-full px-5 sm:px-8 md:px-12 lg:px-[5.625vw] pt-2 sm:pt-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px] sm:text-[15px] lg:text-[16px] text-white/60">{<p>© 2026 Patrick Dear. All rights reserved.</p>}{<div className="flex items-center gap-4 sm:gap-6 text-white/60">{<a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>}{<span>•</span>}{<a href="#terms" className="hover:text-white transition-colors">Terms of Use</a>}{<span>•</span>}{<a href="#cookies" className="hover:text-white transition-colors">Cookies Policy</a>}</div>}</div>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
      `}</img>}</footer>;
}