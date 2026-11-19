// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_R({
  children: e,
  className: i = ""
}) {
  return <span className={`relative inline-block overflow-hidden leading-tight ${i}`}>{<span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[120%]">{e}</span>}{<span aria-hidden="true" className="absolute inset-0 inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -translate-y-[120%] group-hover:translate-y-0">{e}</span>}</span>;
}
function Comp_O({
  children: e,
  className: i = ""
}) {
  return <div className={`relative overflow-hidden flex items-center justify-center shrink-0 ${i}`}>{<div className="flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[120%]">{e}</div>}{<div aria-hidden="true" className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-[120%] group-hover:translate-y-0">{e}</div>}</div>;
}
let c = {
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
  d = {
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
function Comp_X({
  text: e,
  className: i = "",
  as: a = "span",
  delay: n = 0,
  style: l
}) {
  let Comp_R = e.split(" "),
    Comp_O = s.motion[a];
  return <Comp_O initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .25
  }} variants={c} custom={n} style={l} className={`inline-block ${i}`}>{Comp_R.map((e, i) => <span className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">{<span variants={d} className="inline-block will-change-[transform,opacity,filter]">{e}</span>}</span>)}</Comp_O>;
}
function Comp_M() {
  return <img src="https://cdn.jiro.build/Patrick/All%20SVG/title%20left%20icon.svg" alt="Title Left Icon" className="w-[22px] h-[18px] object-contain shrink-0" loading="eager" />;
}
function Comp_P({
  className: e = "w-5 h-5"
}) {
  return <svg className={e} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">{<path d="M17.472 14.382C17.112 14.202 15.344 13.332 15.014 13.212C14.684 13.092 14.444 13.032 14.204 13.392C13.964 13.752 13.274 14.562 13.064 14.802C12.854 15.042 12.644 15.072 12.284 14.892C11.924 14.712 10.764 14.332 9.384 13.102C8.304 12.142 7.574 10.952 7.364 10.592C7.154 10.232 7.344 10.042 7.524 9.862C7.684 9.702 7.884 9.442 8.064 9.232C8.244 9.022 8.304 8.872 8.424 8.632C8.544 8.392 8.484 8.182 8.394 8.002C8.304 7.822 7.584 6.052 7.284 5.332C6.994 4.632 6.694 4.732 6.474 4.722C6.274 4.712 6.034 4.712 5.794 4.712C5.554 4.712 5.164 4.802 4.834 5.162C4.504 5.522 3.574 6.392 3.574 8.162C3.574 9.932 4.864 11.642 5.044 11.882C5.224 12.122 7.584 15.762 11.204 17.322C12.064 17.692 12.734 17.922 13.264 18.092C14.134 18.372 14.924 18.332 15.554 18.242C16.254 18.142 17.714 17.362 18.014 16.522C18.314 15.682 18.314 14.962 18.224 14.812C18.134 14.662 17.894 14.562 17.472 14.382ZM12.054 21.782C10.334 21.782 8.684 21.322 7.234 20.462L6.894 20.262L3.084 21.262L4.104 17.552L3.884 17.202C2.934 15.692 2.434 13.932 2.434 12.122C2.434 6.822 6.744 2.512 12.044 2.512C14.614 2.512 17.034 3.512 18.844 5.332C20.664 7.152 21.664 9.562 21.664 12.132C21.664 17.432 17.354 21.782 12.054 21.782Z" />}</svg>;
}
function Comp_H({
  size: e = 18
}) {
  return <svg width={e} height={e} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M7 17L17 7M17 7H9M17 7V15" stroke="#10120E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
export default function Section08_About() {
  let [e, c] = React.useState({
      name: "",
      email: "",
      classInterest: "",
      message: ""
    }),
    [d, u] = React.useState(!1);
  return <section id="contacts" className="relative w-full bg-[#FDFDFE] text-[#10120E] font-['Almarai'] py-[96px] px-5 sm:px-8 md:px-12 lg:px-[5.625vw] overflow-hidden">{<div className="w-full max-w-[1360px] mx-auto flex flex-col gap-12 sm:gap-14 lg:gap-16">{<div className="flex flex-col items-center text-center max-w-[590px] w-full mx-auto">{<div initial={{
          opacity: 0,
          y: 16
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: !0
        }} transition={{
          duration: .5
        }} className="flex items-center gap-2.5 mb-1">{<Comp_M />}{<span className="font-['Almarai'] font-normal text-[14px] sm:text-[15px] lg:text-[16px] leading-[140%] tracking-[-0.02em] uppercase text-[#10120E]/80">CONTACTS</span>}</div>}{<h2 className="font-['Almarai'] font-normal text-[40px] sm:text-[52px] md:text-[60px] lg:text-[68px] leading-[110%] tracking-[-0.03em] text-[#10120E]">{<Comp_X text="Get in touch" delay={.15} />}</h2>}{<Comp_P initial={{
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
        }} className="mt-2 font-['Almarai'] font-normal text-[16px] sm:text-[18px] lg:text-[20px] leading-[150%] text-[#10120E]/75 w-full max-w-[590px]">Have questions about our classes or ready to start your yoga journey? Reach out and we'll get back to you within 24 hours.</Comp_P>}{<div initial={{
          opacity: 0,
          scale: .95
        }} whileInView={{
          opacity: 1,
          scale: 1
        }} viewport={{
          once: !0
        }} transition={{
          duration: .5,
          delay: .3
        }} className="flex items-center justify-center gap-3.5 pt-4 sm:pt-5">{<a href="mailto:contact@zenflow.yoga" aria-label="Email Us" className="w-12 h-12 rounded-[14px] bg-[#E1E9E7] text-[#10120E] flex items-center justify-center hover:bg-[#d5dedb] hover:scale-105 active:scale-95 transition-all duration-200">{<Mail className="w-5 h-5 text-[#10120E]" strokeWidth={1.8} />}</a>}{<a href="https://wa.me/" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="w-12 h-12 rounded-[14px] bg-[#E1E9E7] text-[#10120E] flex items-center justify-center hover:bg-[#d5dedb] hover:scale-105 active:scale-95 transition-all duration-200">{<Comp_P className="w-5 h-5 text-[#10120E]" />}</a>}{<a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram" className="w-12 h-12 rounded-[14px] bg-[#E1E9E7] text-[#10120E] flex items-center justify-center hover:bg-[#d5dedb] hover:scale-105 active:scale-95 transition-all duration-200">{<Instagram className="w-5 h-5 text-[#10120E]" strokeWidth={1.8} />}</a>}</div>}</div>}{<div className="w-full h-fit grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch overflow-hidden">{<div initial={{
          opacity: 0,
          Comp_X: -80
        }} whileInView={{
          opacity: 1,
          Comp_X: 0
        }} viewport={{
          once: !1,
          amount: .2
        }} transition={{
          duration: .85,
          ease: [.16, 1, .3, 1]
        }} className="w-full h-full min-h-[420px] rounded-[24px] sm:rounded-[28px] overflow-hidden relative shadow-sm border border-[#10120E]/[0.08] flex">{<video initial={{
            opacity: 0,
            Comp_X: -50
          }} whileInView={{
            opacity: 1,
            Comp_X: 0
          }} viewport={{
            once: !1,
            amount: .2
          }} transition={{
            duration: .85,
            ease: [.16, 1, .3, 1]
          }} src="https://cdn.jiro.build/Patrick/All%20Images/one%20person%20yoga.mp4" autoPlay={!0} loop={!0} muted={!0} playsInline={!0} preload="auto" className="w-full h-full object-cover object-center flex-1" />}</div>}{<div initial={{
          opacity: 0,
          Comp_X: 80
        }} whileInView={{
          opacity: 1,
          Comp_X: 0
        }} viewport={{
          once: !1,
          amount: .2
        }} transition={{
          duration: .85,
          ease: [.16, 1, .3, 1]
        }} className="w-full h-full bg-[#E1E9E7] rounded-[24px] sm:rounded-[28px] p-6 sm:p-8 lg:p-10 xl:p-12 flex flex-col justify-between shadow-sm border border-[#10120E]/[0.06]">{<form onSubmit={e => {
            e.preventDefault(), u(!0), setTimeout(() => {
              u(!1), c({
                name: "",
                email: "",
                classInterest: "",
                message: ""
              });
            }, 4e3);
          }} className="w-full h-full flex flex-col justify-between gap-4 sm:gap-5 lg:gap-6">{<div className="flex flex-col gap-1.5 sm:gap-2">{<label htmlFor="contact-name" className="font-['Almarai'] font-medium text-[15px] sm:text-[16px] lg:text-[17px] 2xl:text-[18px] text-[#10120E]/90">Name</label>}{<input id="contact-name" type="text" required={!0} placeholder="Your name" value={e.name} onChange={t => c({
                ...e,
                name: t.target.value
              })} className="w-full bg-white text-[#10120E] placeholder-[#10120E]/40 rounded-[12px] sm:rounded-[14px] px-4 sm:px-5 py-3 sm:py-3.5 lg:py-4 2xl:py-4.5 text-[15px] sm:text-[16px] lg:text-[17px] 2xl:text-[18px] font-['Almarai'] outline-none border border-transparent focus:border-[#10120E]/30 transition-all duration-200 shadow-xs" />}</div>}{<div className="flex flex-col gap-1.5 sm:gap-2">{<label htmlFor="contact-email" className="font-['Almarai'] font-medium text-[15px] sm:text-[16px] lg:text-[17px] 2xl:text-[18px] text-[#10120E]/90">Email</label>}{<input id="contact-email" type="email" required={!0} placeholder="you@example.com" value={e.email} onChange={t => c({
                ...e,
                email: t.target.value
              })} className="w-full bg-white text-[#10120E] placeholder-[#10120E]/40 rounded-[12px] sm:rounded-[14px] px-4 sm:px-5 py-3 sm:py-3.5 lg:py-4 2xl:py-4.5 text-[15px] sm:text-[16px] lg:text-[17px] 2xl:text-[18px] font-['Almarai'] outline-none border border-transparent focus:border-[#10120E]/30 transition-all duration-200 shadow-xs" />}</div>}{<div className="flex flex-col gap-1.5 sm:gap-2 flex-1">{<label htmlFor="contact-message" className="font-['Almarai'] font-medium text-[15px] sm:text-[16px] lg:text-[17px] 2xl:text-[18px] text-[#10120E]/90">Message</label>}{<textarea id="contact-message" required={!0} placeholder="Your message..." value={e.message} onChange={t => c({
                ...e,
                message: t.target.value
              })} className="w-full flex-1 bg-white text-[#10120E] placeholder-[#10120E]/40 rounded-[12px] sm:rounded-[14px] p-4 sm:p-5 text-[15px] sm:text-[16px] lg:text-[17px] 2xl:text-[18px] font-['Almarai'] outline-none border border-transparent focus:border-[#10120E]/30 transition-all duration-200 resize-y shadow-xs min-h-[100px] lg:min-h-[120px]" />}</div>}{<div className="flex flex-col gap-1.5 sm:gap-2">{<label htmlFor="contact-class" className="font-['Almarai'] font-medium text-[15px] sm:text-[16px] lg:text-[17px] 2xl:text-[18px] text-[#10120E]/90">Which class are you interested in?</label>}{<div className="relative">{<select id="contact-class" value={e.classInterest} onChange={t => c({
                  ...e,
                  classInterest: t.target.value
                })} className="w-full bg-white text-[#10120E] rounded-[12px] sm:rounded-[14px] px-4 sm:px-5 py-3 sm:py-3.5 lg:py-4 2xl:py-4.5 text-[15px] sm:text-[16px] lg:text-[17px] 2xl:text-[18px] font-['Almarai'] outline-none border border-transparent focus:border-[#10120E]/30 transition-all duration-200 shadow-xs appearance-none cursor-pointer">{<option value="" disabled={!0} className="text-[#10120E]/40">Select a class...</option>}{<option value="vinyasa">Vinyasa Flow</option>}{<option value="hatha">Hatha Gentle</option>}{<option value="yin">Yin & Restorative Yoga</option>}{<option value="ashtanga">Ashtanga Intensive</option>}{<option value="pranayama">Pranayama & Meditation</option>}{<option value="private">Private 1-on-1 Sessions</option>}</select>}{<div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#10120E]/60">{<svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">{<path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />}</svg>}</div>}</div>}</div>}{<div className="pt-2">{<button type="submit" whileHover={{
                boxShadow: "0 4px 14px rgba(16, 18, 14, 0.22)"
              }} whileTap={{
                scale: .985
              }} className="w-full bg-[#10120E] text-white rounded-full py-2.5 sm:py-3 lg:py-3.5 pl-6 pr-2.5 flex items-center justify-between font-['Almarai'] font-normal text-[16px] sm:text-[17px] lg:text-[18px] shadow-sm transition-all duration-300 group cursor-pointer">{<div className="mx-auto pl-8">{<Comp_R>{d ? "Message Sent Successfully!" : "Send Message"}</Comp_R>}</div>}{<Comp_O className="w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-[#E1E5A5] text-[#10120E]">{<Comp_H size={18} />}</Comp_O>}</button>}</div>}{<AnimatePresence>{d && <Comp_P initial={{
                opacity: 0,
                y: -6
              }} animate={{
                opacity: 1,
                y: 0
              }} exit={{
                opacity: 0
              }} className="text-center text-[15px] text-[#10120E] font-medium pt-1">Thank you! We'll be in touch within 24 hours.</Comp_P>}</AnimatePresence>}</form>}</div>}</div>}</div>}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Inter+Tight:ital,wght@0,300..900;1,300..900&display=swap');
      `}</img>}</section>;
}