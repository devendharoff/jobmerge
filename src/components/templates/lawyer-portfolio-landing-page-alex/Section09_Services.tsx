// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useSyncExternalStore } from 'react';
import * as motionMod from 'motion/react';
const a = React;
const n = motionMod;
const o = motionMod;
const r = motionMod;
let p = ["Corporate & Business Law", "Litigation & Dispute Resolution", "Intellectual Property", "Real Estate & Transactions", "Asset Protection & Estate Planning", "Other Legal Services"];
function Comp_H({
  text: e,
  className: s = "",
  delay: a = 0,
  highlightWord: i = "",
  highlightClass: n = "text-[#D3AF37]"
}) {
  let o = e.split(" ");
  return <span initial="hidden" whileInView="visible" viewport={{
    once: !1,
    amount: .15
  }} variants={{
    hidden: {},
    visible: {
      transition: {
        staggerChildren: .025,
        delayChildren: a
      }
    }
  }} className={`inline-block ${s}`}>{o.map((e, s) => {
      let a = i && e.toLowerCase().includes(i.toLowerCase());
      return <span className={`inline-block whitespace-nowrap mr-[0.25em] ${a ? n : ""}`}>{Array.from(e).map((e, s) => <span variants={{
          hidden: {
            opacity: 0,
            filter: "blur(8px)",
            y: 6
          },
          visible: {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            transition: {
              duration: .45,
              ease: [.2, .65, .3, .9]
            }
          }
        }} className="inline-block">{e}</span>)}</span>;
    })}</span>;
}
export default function Section09_Services() {
  let e = React.useRef(null),
    u = framerMotion.useInView(e, {
      amount: .2,
      once: !1
    }),
    [g, j] = React.useState({
      fullName: "",
      email: "",
      phone: "",
      service: "",
      message: ""
    }),
    [b, w] = React.useState(!1),
    v = React.useRef(null);
  React.useEffect(() => {
    function e(e) {
      v.current && !v.current.contains(e.target) && w(!1);
    }
    return document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e);
  }, []);
  let [y, N] = React.useState(!1),
    [A, F] = React.useState(!1);
  return <section id="contact" ref={e} className="jsx-f33ef652ea0d3543 relative w-full bg-[#0A0A0A] text-[#FBFBFB] py-[90px] overflow-hidden">{<style dangerouslySetInnerHTML={{ __html: `@import "https://fonts.googleapis.com/css2?family=Antonio:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter+Tight:wght@400;500;600;700&display=swap";.font-antonio{font-family:Antonio,sans-serif!important}.font-inter-tight{font-family:Inter Tight,sans-serif!important}.font-cormorant{font-family:Cormorant Garamond,Georgia,serif!important}` }} />}{<div className="jsx-f33ef652ea0d3543 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[500px] bg-[#D3AF37]/[0.035] rounded-full blur-[200px] pointer-events-none" />}{<div className="jsx-f33ef652ea0d3543 relative z-10 w-full max-w-[1300px] mx-auto px-6 sm:px-10 lg:px-12">{<div animate={u ? {
        opacity: 1,
        y: 0,
        filter: "blur(0px)"
      } : {
        opacity: 0,
        y: 35,
        filter: "blur(14px)"
      }} transition={{
        duration: .85,
        ease: [.16, 1, .3, 1]
      }} className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">{<div className="jsx-f33ef652ea0d3543 lg:col-span-6 flex flex-col rounded-3xl overflow-hidden bg-[#0A0A0A]">{<div className="jsx-f33ef652ea0d3543 relative w-full h-[360px] sm:h-[430px] lg:h-[460px] overflow-hidden bg-[#0A0A0A]">{<default src="https://cdn.jiro.build/Alex/All%20Images/alex%20person%20img.png" alt="Alex Carter in a private consultation with a client" fill={!0} sizes="(max-width: 1024px) 100vw, 540px" className="object-cover object-center" priority={!0} referrerPolicy="no-referrer" />}{<div className="jsx-f33ef652ea0d3543 absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent pointer-events-none" />}</div>}{<div className="jsx-f33ef652ea0d3543 pt-3 pb-4 sm:pt-4 sm:pb-6 px-2 sm:px-4 bg-[#0A0A0A] mt-auto">{<div className="jsx-f33ef652ea0d3543 flex items-center justify-between gap-4">{<a href="tel:+12129405500" className="jsx-f33ef652ea0d3543 flex items-center gap-3 sm:gap-3.5 group/call transition-all">{<div className="jsx-f33ef652ea0d3543 w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#D3AF37] bg-transparent flex items-center justify-center text-[#D3AF37] shrink-0 transition-transform group-hover/call:scale-105">{<Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#E5BE4A]" />}</div>}{<div className="jsx-f33ef652ea0d3543">{<span className="jsx-f33ef652ea0d3543 block text-xs font-medium text-gray-400">Call me</span>}{<span className="jsx-f33ef652ea0d3543 text-sm sm:text-base font-semibold text-white group-hover/call:text-[#E5BE4A] transition-colors whitespace-nowrap">+1 (212) 940-5500</span>}</div>}</a>}{<div className="jsx-f33ef652ea0d3543 h-8 w-[1px] bg-white/15 shrink-0" />}{<a href="mailto:alex@carterlaw.com" className="jsx-f33ef652ea0d3543 flex items-center gap-3 sm:gap-3.5 group/mail transition-all">{<div className="jsx-f33ef652ea0d3543 w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#D3AF37] bg-transparent flex items-center justify-center text-[#D3AF37] shrink-0 transition-transform group-hover/mail:scale-105">{<Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#E5BE4A]" />}</div>}{<div className="jsx-f33ef652ea0d3543">{<span className="jsx-f33ef652ea0d3543 block text-xs font-medium text-gray-400">Email me</span>}{<span className="jsx-f33ef652ea0d3543 text-sm sm:text-base font-semibold text-white group-hover/mail:text-[#E5BE4A] transition-colors whitespace-nowrap">alex@carterlaw.com</span>}</div>}</a>}</div>}</div>}</div>}{<div className="jsx-f33ef652ea0d3543 lg:col-span-6 rounded-3xl bg-[#111111] border border-white/[0.08] p-6 sm:p-8 md:p-10 flex flex-col justify-center">{<div className="jsx-f33ef652ea0d3543 flex items-center justify-center gap-2 mb-4">{<span className="jsx-f33ef652ea0d3543 w-2 h-2 rounded-full bg-[#E5BE4A] shadow-[0_0_8px_#E5BE4A] animate-pulse" />}{<p className="jsx-f33ef652ea0d3543 text-xs sm:text-sm text-gray-300">Response guaranteed within {<span className="jsx-f33ef652ea0d3543 text-[#E5BE4A] font-semibold">1 business day</span>}</p>}</div>}{<h2 className="jsx-f33ef652ea0d3543 text-center font-['Antonio'] text-3xl sm:text-4xl md:text-[42px] uppercase tracking-tight font-bold leading-tight">{<Comp_H text="BOOK A CONSULTATION" highlightWord="CONSULTATION" highlightClass="text-transparent bg-clip-text bg-gradient-to-r from-[#FFF5D0] via-[#E5BE4A] to-[#D3AF37]" delay={.1} />}</h2>}{<p className="jsx-f33ef652ea0d3543 text-center text-xs sm:text-sm text-gray-400 mt-2 mb-7 max-w-md mx-auto leading-relaxed">Share your details and get expert legal guidance tailored to your situation.</p>}{y ? <div initial={{
            opacity: 0,
            scale: .95
          }} animate={{
            opacity: 1,
            scale: 1
          }} className="py-12 px-6 rounded-2xl bg-[#161616] border border-[#D3AF37]/30 text-center flex flex-col items-center justify-center my-auto">{<div className="jsx-f33ef652ea0d3543 w-14 h-14 rounded-full bg-[#D3AF37]/15 border border-[#D3AF37] flex items-center justify-center text-[#E5BE4A] mb-4">{<CheckCircle2 className="w-7 h-7" />}</div>}{<h3 className="jsx-f33ef652ea0d3543 font-['Antonio'] text-2xl uppercase tracking-tight text-white mb-2">CONSULTATION REQUEST RECEIVED</h3>}{<p className="jsx-f33ef652ea0d3543 text-gray-300 text-sm max-w-sm mb-6 leading-relaxed">Thank you, {<span className="jsx-f33ef652ea0d3543 text-[#E5BE4A] font-medium">{g.fullName || "there"}</span>}. Alex Carter and our executive legal team have received your inquiry and will reach out to you within 1 business day.</p>}{<button type="button" onClick={() => {
              N(!1), j({
                fullName: "",
                email: "",
                phone: "",
                service: "",
                message: ""
              });
            }} className="jsx-f33ef652ea0d3543 px-6 py-2.5 rounded-full border border-white/20 text-xs text-white uppercase tracking-wider hover:border-[#D3AF37] hover:text-[#D3AF37] transition-colors">Send Another Message</button>}</div> : <form onSubmit={e => {
            (e.preventDefault(), g.service) ? (F(!0), setTimeout(() => {
              F(!1), N(!0);
            }, 700)) : w(!0);
          }} className="jsx-f33ef652ea0d3543 space-y-4 sm:space-y-4.5">{<div className="jsx-f33ef652ea0d3543 grid grid-cols-1 sm:grid-cols-2 gap-4">{<div className="jsx-f33ef652ea0d3543">{<label className="jsx-f33ef652ea0d3543 block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">Full name{<span className="jsx-f33ef652ea0d3543 text-[#D3AF37] ml-0.5">*</span>}</label>}{<input type="text" required={!0} value={g.fullName} onChange={e => j({
                  ...g,
                  fullName: e.target.value
                })} placeholder="Enter your full name" className="jsx-f33ef652ea0d3543 w-full bg-[#181818] border border-white/[0.09] rounded-xl px-4 py-3 sm:py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#D3AF37] focus:ring-1 focus:ring-[#D3AF37] transition-all" />}</div>}{<div className="jsx-f33ef652ea0d3543">{<label className="jsx-f33ef652ea0d3543 block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">Email address{<span className="jsx-f33ef652ea0d3543 text-[#D3AF37] ml-0.5">*</span>}</label>}{<input type="email" required={!0} value={g.email} onChange={e => j({
                  ...g,
                  email: e.target.value
                })} placeholder="alex@carterlaw.com" className="jsx-f33ef652ea0d3543 w-full bg-[#181818] border border-white/[0.09] rounded-xl px-4 py-3 sm:py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#D3AF37] focus:ring-1 focus:ring-[#D3AF37] transition-all" />}</div>}</div>}{<div className="jsx-f33ef652ea0d3543">{<label className="jsx-f33ef652ea0d3543 block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">Phone number</label>}{<input type="tel" value={g.phone} onChange={e => j({
                ...g,
                phone: e.target.value
              })} placeholder="Your contact number" className="jsx-f33ef652ea0d3543 w-full bg-[#181818] border border-white/[0.09] rounded-xl px-4 py-3 sm:py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#D3AF37] focus:ring-1 focus:ring-[#D3AF37] transition-all" />}</div>}{<div ref={v} className="jsx-f33ef652ea0d3543 relative z-30">{<label className="jsx-f33ef652ea0d3543 block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">Service needed{<span className="jsx-f33ef652ea0d3543 text-[#D3AF37] ml-0.5">*</span>}</label>}{<button type="button" onClick={() => w(e => !e)} className={`jsx-f33ef652ea0d3543 w-full bg-[#181818] border rounded-xl px-4 py-3 sm:py-3.5 text-sm text-left flex items-center justify-between transition-all cursor-pointer ${b ? "border-[#D3AF37] ring-1 ring-[#D3AF37]" : "border-white/[0.09] hover:border-white/20"}`}>{<span className={"jsx-f33ef652ea0d3543 " + ((g.service ? "text-white" : "text-gray-500") || "")}>{g.service || "Select a Service"}</span>}{<ChevronDown className={`w-4 h-4 text-[#D3AF37] transition-transform duration-200 ${b ? "rotate-180" : ""}`} />}</button>}{<AnimatePresence>{b && <div initial={{
                  opacity: 0,
                  y: -6,
                  scale: .98
                }} animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1
                }} exit={{
                  opacity: 0,
                  y: -6,
                  scale: .98
                }} transition={{
                  duration: .18,
                  ease: "easeOut"
                }} className="absolute top-full left-0 right-0 mt-2 bg-[#161616] border border-[#D3AF37]/35 rounded-xl py-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.85)] z-50 overflow-hidden backdrop-blur-md">{p.map(e => {
                    let s = g.service === e;
                    return <button type="button" onClick={() => {
                      j(t => ({
                        ...t,
                        service: e
                      })), w(!1);
                    }} className={`jsx-f33ef652ea0d3543 w-full px-4 py-2.5 text-left text-sm flex items-center justify-between transition-colors cursor-pointer ${s ? "bg-[#D3AF37]/15 text-[#E5BE4A] font-medium" : "text-gray-300 hover:bg-white/[0.06] hover:text-white"}`}>{<span className="jsx-f33ef652ea0d3543">{e}</span>}{s && <Check className="w-4 h-4 text-[#D3AF37]" />}</button>;
                  })}</div>}</AnimatePresence>}</div>}{<div className="jsx-f33ef652ea0d3543">{<label className="jsx-f33ef652ea0d3543 block text-xs sm:text-sm font-medium text-gray-300 mb-1.5">Message</label>}{<textarea rows={4} value={g.message} onChange={e => j({
                ...g,
                message: e.target.value
              })} placeholder="Write your message here..." className="jsx-f33ef652ea0d3543 w-full bg-[#181818] border border-white/[0.09] rounded-xl px-4 py-3 sm:py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#D3AF37] focus:ring-1 focus:ring-[#D3AF37] transition-all resize-none" />}</div>}{<button type="submit" disabled={A} className="jsx-f33ef652ea0d3543 w-full group mt-2 bg-gradient-to-r from-[#F0CA57] via-[#E5BE4A] to-[#D3AF37] hover:from-[#FAD872] hover:via-[#F0CA57] hover:to-[#DEC04E] text-[#0A0A0A] font-semibold text-sm sm:text-base py-3.5 sm:py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_4px_24px_rgba(211,175,55,0.25)] hover:shadow-[0_6px_30px_rgba(211,175,55,0.4)] active:scale-[0.99] cursor-pointer">{<span className="jsx-f33ef652ea0d3543">{A ? "Sending inquiry..." : "Send message"}</span>}{<ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1" />}</button>}</form>}</div>}</div>}</div>}</section>;
}