// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
export default function Section11_Footer() {
  let [e, s] = React.useState("Home"),
    n = "BENJAMEN".split(""),
    l = "CAVALON".split(""),
    r = {
      hidden: {
        opacity: 0
      },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: .03
        }
      }
    },
    o = {
      hidden: {
        opacity: 0,
        y: 40,
        scale: .9
      },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
          type: "spring",
          damping: 18,
          stiffness: 120
        }
      }
    },
    c = {
      hidden: {
        opacity: 0,
        y: 24
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: .8,
          ease: [.16, 1, .3, 1]
        }
      }
    };
  return <footer id="footer" className="w-full bg-[#FFFFFF] py-0 select-none overflow-hidden flex flex-col items-center">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Geist:wght@100..900&family=Inter:ital,wght@0,300..900;1,300..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');
        .font-shoulders { font-family: "Big Shoulders Display", sans-serif !important; }
        .font-geist { font-family: "Geist", sans-serif !important; }
        .font-sans { font-family: "Inter", sans-serif !important; }
        .font-mono { font-family: "JetBrains Mono", monospace !important; }
      `
    }} />}{<div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-0 lg:gap-[36px]">{<div className="hidden lg:flex w-[186px] flex-shrink-0 border-r border-[rgba(0,0,0,0.10)]" />}{<div className="flex flex-col items-center xl:w-[1090px] w-full pt-[64px] pb-6 gap-[36px]">{<div initial="hidden" whileInView="visible" viewport={{
          once: !1,
          amount: .1
        }} variants={c} className="flex flex-wrap justify-center items-center gap-[16px] sm:gap-[32px] w-full">{[{
            id: "home",
            label: "Home"
          }, {
            id: "about",
            label: "About me"
          }, {
            id: "expertise",
            label: "Expertise"
          }, {
            id: "results",
            label: "Results"
          }, {
            id: "contacts",
            label: "Contact"
          }].map(a => {
            let n = e === a.label;
            return <button onClick={() => {
              var e;
              let t;
              return e = a.id, s(a.label), void ((t = document.getElementById(e)) && t.scrollIntoView({
                behavior: "smooth"
              }));
            }} className={((...e) => e.filter(Boolean).join(" "))("text-center font-sans transition-all duration-300 cursor-pointer relative py-1", "text-[16px] sm:text-[18px] tracking-[-0.18px] leading-none", n ? "text-black font-semibold font-geist" : "text-black/70 font-normal font-geist hover:text-black")}>{a.label}{n && <div layoutId="activeFooterUnderline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-black rounded-full" transition={{
                type: "spring",
                stiffness: 380,
                damping: 30
              }} />}</button>;
          })}</div>}{<div id="footer-big-text-container" className="w-full relative flex flex-col items-center justify-center py-0">{<div initial="hidden" whileInView="visible" viewport={{
            once: !1,
            amount: .05
          }} variants={r} className="hidden md:flex relative flex-row items-center justify-center text-black/50 font-extrabold uppercase font-shoulders select-none w-full gap-[16px] xl:gap-[24px]" style={{
            fontFamily: '"Big Shoulders Display", sans-serif'
          }}>{<div className="flex text-[10vw] xl:text-[154px] tracking-[-0.1vw] xl:tracking-[-1.54px] leading-none">{n.map((e, a) => <span variants={o} className="inline-block">{e}</span>)}</div>}{<div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center">{<div initial={{
                scale: .8,
                opacity: 0
              }} whileInView={{
                scale: 1,
                opacity: 1
              }} viewport={{
                once: !1,
                amount: .1
              }} transition={{
                type: "spring",
                damping: 20,
                stiffness: 140,
                delay: .25
              }} className="inline-flex p-[10px_16px] justify-center items-center gap-[10px] rounded-[8px] border-2 border-black/10 bg-white shadow-[0_6px_24px_0_rgba(0,0,0,0.10)] transition-transform duration-300 hover:scale-105 active:scale-95 text-black whitespace-nowrap" style={{
                fontSize: "16px",
                letterSpacing: "normal",
                textTransform: "none"
              }}>{<span className="text-black/70 text-center font-sans font-medium text-[16px] tracking-[-0.128px] leading-[150%]">Created by</span>}{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/jibo%20build%20logo.svg" alt="Jiro Build Logo" className="w-[20px] h-[20px] object-contain flex-shrink-0" referrerPolicy="no-referrer" />}{<a href="https://jiro.build/" target="_blank" rel="noopener noreferrer" className="text-black text-center font-sans font-semibold text-[16px] tracking-[-0.128px] leading-[150%] relative group">Jiro.Build{<span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-black scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />}</a>}</div>}</div>}{<div className="flex text-[10vw] xl:text-[154px] tracking-[-0.1vw] xl:tracking-[-1.54px] leading-none">{l.map((e, a) => <span variants={o} className="inline-block">{e}</span>)}</div>}</div>}{<div initial="hidden" whileInView="visible" viewport={{
            once: !1,
            amount: .05
          }} variants={r} className="flex md:hidden flex-col items-center justify-center text-black/50 font-extrabold uppercase font-shoulders select-none w-full gap-[8px]" style={{
            fontFamily: '"Big Shoulders Display", sans-serif'
          }}>{<div className="flex justify-center w-full text-[17.5vw] sm:text-[13vw] tracking-[-0.03em] leading-[90%] font-black">{n.map((e, a) => <span variants={o} className="inline-block">{e}</span>)}</div>}{<div className="relative z-15 my-2">{<div initial={{
                scale: .8,
                opacity: 0
              }} whileInView={{
                scale: 1,
                opacity: 1
              }} viewport={{
                once: !1,
                amount: .1
              }} transition={{
                type: "spring",
                damping: 20,
                stiffness: 140,
                delay: .1
              }} className="inline-flex p-[10px_16px] justify-center items-center gap-[10px] rounded-[8px] border-2 border-black/10 bg-white shadow-[0_6px_24px_0_rgba(0,0,0,0.10)] text-black">{<span className="text-black/70 text-center font-sans font-medium text-[14px] sm:text-[16px] tracking-[-0.128px] leading-[150%]">Created by</span>}{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/jibo%20build%20logo.svg" alt="Jiro Build Logo" className="w-[20px] h-[20px] object-contain flex-shrink-0" referrerPolicy="no-referrer" />}{<a href="https://jiro.build/" target="_blank" rel="noopener noreferrer" className="text-black text-center font-sans font-semibold text-[14px] sm:text-[16px] tracking-[-0.128px] leading-[150%] relative group">Jiro.Build{<span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-black scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />}</a>}</div>}</div>}{<div className="flex justify-center w-full text-[20vw] sm:text-[15vw] tracking-[-0.03em] leading-[90%] font-black">{l.map((e, a) => <span variants={o} className="inline-block">{e}</span>)}</div>}</div>}</div>}{<div initial="hidden" whileInView="visible" viewport={{
          once: !1,
          amount: .1
        }} variants={c} className="w-full flex flex-col md:flex-row justify-between items-center py-[20px] gap-5 border-t border-black/10 mt-2">{<span className="text-black/70 font-sans text-[14px] sm:text-[16px] font-normal tracking-[-0.16px] leading-normal text-center md:text-left select-text">© 2026 Benjamen. All rights reserved.</span>}{<div className="flex items-center gap-6 md:gap-[16px] select-none">{<a href="#changelog" className="text-black/70 hover:text-black font-sans text-[14px] sm:text-[16px] font-normal tracking-[-0.16px] leading-normal transition-colors duration-200">Changelog</a>}{<span className="text-black/20 text-[14px]">|</span>}{<a href="#privacy" className="text-black/70 hover:text-black font-sans text-[14px] sm:text-[16px] font-normal tracking-[-0.16px] leading-normal transition-colors duration-200">Privacy Policy</a>}</div>}</div>}</div>}</div>}</footer>;
}