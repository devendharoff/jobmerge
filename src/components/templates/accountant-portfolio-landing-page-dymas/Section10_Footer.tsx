// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let a = [{
    id: "E",
    char: "E",
    url: "https://cdn.jiro.build/Dymas/All%20SVG/E.svg",
    width: 112.54,
    height: 344.71
  }, {
    id: "T",
    char: "T",
    url: "https://cdn.jiro.build/Dymas/All%20SVG/T.svg",
    width: 132.81,
    height: 494
  }, {
    id: "H",
    char: "H",
    url: "https://cdn.jiro.build/Dymas/All%20SVG/H.svg",
    width: 129.77,
    height: 494
  }, {
    id: "A1",
    char: "A",
    url: "https://cdn.jiro.build/Dymas/All%20SVG/A.svg",
    width: 148.02,
    height: 344.71
  }, {
    id: "N",
    char: "N",
    url: "https://cdn.jiro.build/Dymas/All%20SVG/N.svg",
    width: 149.04,
    height: 344.71
  }],
  n = [{
    id: "D",
    char: "D",
    url: "https://cdn.jiro.build/Dymas/All%20SVG/D.svg",
    width: 131.8,
    height: 344.71
  }, {
    id: "Y",
    char: "Y",
    url: "https://cdn.jiro.build/Dymas/All%20SVG/Y.svg",
    width: 104.43,
    height: 494
  }, {
    id: "M",
    char: "M",
    url: "https://cdn.jiro.build/Dymas/All%20SVG/M.svg",
    width: 210.88,
    height: 494
  }, {
    id: "A2",
    char: "A",
    url: "https://cdn.jiro.build/Dymas/All%20SVG/A.svg",
    width: 148.02,
    height: 344.71
  }, {
    id: "S",
    char: "S",
    url: "https://cdn.jiro.build/Dymas/All%20SVG/S.svg",
    width: 133.83,
    height: 344.71
  }];
export default function Section10_Footer() {
  let [e, l] = React.useState({}),
    r = e => {
      l(t => ({
        ...t,
        [e]: !0
      }));
    };
  return <React.Fragment>{<script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Contact Ethan Dymas Accountant",
        description: "Book a consultation or reach out to Ethan Dymas for accounting, bookkeeping, and tax services.",
        mainEntity: {
          "@type": "AccountingService",
          name: "Ethan Dymas Accounting",
          email: "ethan.dymas@accountant.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "New York",
            addressRegion: "NY",
            addressCountry: "US"
          }
        }
      })
    }} />}{<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Inter+Tight:ital,wght@0,100..900;1,100..900&display=swap" />}{<section id="contact" className="w-full bg-[#E7E7E7] text-[#1202E7] flex flex-col items-center p-0 overflow-hidden">{<div className="relative w-[calc(100%-16px)] sm:w-[calc(100%-32px)] md:w-[calc(100%-32px)] lg:w-[calc(100%-96px)] max-w-[1520px] 2xl:max-w-none mx-auto flex flex-col items-start p-0">{<div className="w-full bg-[#1202E7] text-[#E7E7E7] px-6 sm:px-12 md:px-[32px] pt-[80px] sm:pt-[110px] lg:pt-[140px] pb-[60px] lg:pb-[96px] flex flex-col justify-between gap-[64px] lg:gap-[96px] rounded-none">{<div className="flex flex-col items-start gap-4 sm:gap-6 lg:gap-[32px] max-w-[900px]">{<h2 className="font-big-shoulders font-semibold text-[52px] sm:text-[90px] lg:text-[146px] leading-[110%] tracking-[-0.03em] uppercase text-[#E7E7E7] m-0">LET'S TALK TO ME</h2>}{<p className="font-big-shoulders font-semibold text-[32px] sm:text-[50px] lg:text-[70px] leading-[110%] tracking-[-0.03em] text-[#E7E7E7] m-0">about your finances.</p>}</div>}{<div className="w-full max-w-[1456px] flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 lg:gap-[42px]">{<div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 lg:gap-[42px]">{<a href="mailto:ethan.dymas@accountant.com" className="bg-[#E3E3E3] text-[#1202E7] hover:bg-white transition-colors duration-300 font-big-shoulders font-bold text-[24px] sm:text-[32px] uppercase leading-[110%] tracking-[-0.03em] px-[32px] py-[18px] h-[62px] inline-flex items-center justify-center shrink-0">Book a Consultation</a>}{<a href="mailto:ethan.dymas@accountant.com" className="font-big-shoulders font-bold text-[20px] sm:text-[24px] leading-[110%] tracking-[-0.03em] underline text-[#E7E7E7] hover:text-white transition-colors duration-200">ethan.dymas@accountant.com</a>}</div>}{<div className="font-inter-tight font-normal text-[18px] sm:text-[20px] leading-[140%] tracking-[-0.01em] text-[#E7E7E7]/90">[ REPLY WITHIN 24H ]</div>}</div>}</div>}{<div style={{
          paddingTop: "0px",
          marginTop: "-4px",
          paddingBottom: "32px"
        }} className="w-full max-w-none mx-auto bg-transparent flex flex-col items-center gap-[48px] lg:gap-[64px] px-4 sm:px-8 lg:px-[32px]">{<div style={{
            paddingTop: "0px",
            marginTop: "0px",
            paddingBottom: "0px"
          }} className="w-full max-w-none overflow-x-auto no-scrollbar p-0 m-0 px-4 sm:px-8 lg:px-[32px]">{<div className="relative w-full h-[240px] sm:h-[360px] lg:h-[494px] flex flex-row justify-between items-start select-none">{<div className="relative w-[46.72%] h-full flex flex-row items-start gap-[2px]">{a.map((i, a) => <div initial={{
                  y: -120,
                  opacity: 0
                }} whileInView={{
                  y: 0,
                  opacity: 1
                }} viewport={{
                  once: !0,
                  amount: .2
                }} transition={{
                  duration: .85,
                  delay: .08 * a,
                  type: "spring",
                  stiffness: 85,
                  damping: 15
                }} style={{
                  width: `calc((100% - 8px) * ${i.width / 672.18})`,
                  height: 494 === i.height ? "100%" : "69.78%"
                }} className="relative shrink-0 flex items-start">{e[`footer-${i.id}`] ? <div className="w-full h-full bg-[#1202E7] text-[#E7E7E7] font-big-shoulders font-extrabold flex items-center justify-center text-[160px]">{i.char}</div> : <img src={i.url} alt={i.char} onError={() => r(`footer-${i.id}`)} className="w-full h-full object-fill pointer-events-none" />}</div>)}</div>}{<div className="relative w-[50.62%] h-full flex flex-row items-start gap-[2px]">{n.map((i, n) => <div initial={{
                  y: -120,
                  opacity: 0
                }} whileInView={{
                  y: 0,
                  opacity: 1
                }} viewport={{
                  once: !0,
                  amount: .2
                }} transition={{
                  duration: .85,
                  delay: (a.length + n) * .08,
                  type: "spring",
                  stiffness: 85,
                  damping: 15
                }} style={{
                  width: `calc((100% - 8px) * ${i.width / 728.96})`,
                  height: 494 === i.height ? "100%" : "69.78%"
                }} className="relative shrink-0 flex items-start">{e[`footer-${i.id}`] ? <div className="w-full h-full bg-[#1202E7] text-[#E7E7E7] font-big-shoulders font-extrabold flex items-center justify-center text-[160px]">{i.char}</div> : <img src={i.url} alt={i.char} onError={() => r(`footer-${i.id}`)} className="w-full h-full object-fill pointer-events-none" />}</div>)}</div>}</div>}</div>}{<div className="w-full max-w-none flex flex-col md:flex-row justify-between items-center gap-6 pt-4 px-4 sm:px-8 lg:px-[32px]">{<nav className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">{<a href="#header" className="font-big-shoulders font-bold text-[28px] sm:text-[32px] leading-[110%] tracking-[-0.03em] text-[#1202E7] hover:opacity-80 transition-opacity">Home</a>}{<a href="#about" className="font-big-shoulders font-bold text-[28px] sm:text-[32px] leading-[110%] tracking-[-0.03em] text-[#1202E7] hover:opacity-80 transition-opacity">About</a>}{<a href="#services" className="font-big-shoulders font-bold text-[28px] sm:text-[32px] leading-[110%] tracking-[-0.03em] text-[#1202E7] hover:opacity-80 transition-opacity">Services</a>}{<a href="#testimonials" className="font-big-shoulders font-bold text-[28px] sm:text-[32px] leading-[110%] tracking-[-0.03em] text-[#1202E7] hover:opacity-80 transition-opacity">Testimonials</a>}{<a href="#contact" className="font-big-shoulders font-bold text-[28px] sm:text-[32px] leading-[110%] tracking-[-0.03em] text-[#1202E7] hover:opacity-80 transition-opacity">Contact</a>}</nav>}{<button onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: "smooth"
              });
            }} type="button" className="group flex flex-row items-center gap-3 cursor-pointer focus:outline-none">{<span className="font-big-shoulders font-bold text-[28px] sm:text-[32px] leading-[110%] tracking-[-0.03em] text-[#1202E7]">BACK TO TOP</span>}{<div className="w-[32px] h-[32px] flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1">{<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">{<path d="M16 26V6M16 6L6 16M16 6L26 16" stroke="#1202E7" strokeWidth="3.5" strokeLinecap="square" strokeLinejoin="round" />}</svg>}</div>}</button>}</div>}{<div className="w-full max-w-none pt-6 border-t border-[#1202E7] flex flex-col md:flex-row justify-between items-center gap-4 px-4 sm:px-8 lg:px-[32px]">{<div className="font-inter-tight font-medium text-[16px] sm:text-[18px] leading-[120%] text-[#1202E7]">Copyright © Ethan Dymas</div>}{<div className="flex flex-row items-center justify-center gap-2.5">{<a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="w-[22px] h-[22px] bg-[#1202E7] rounded-[5px] flex items-center justify-center border border-[#01070B]/10 hover:opacity-85 transition-opacity">{<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#E7E7E7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">{<path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />}</svg>}</a>}{<a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="w-[22px] h-[22px] bg-transparent rounded-[5px] flex items-center justify-center border border-[#01070B]/10 hover:bg-[#1202E7]/10 transition-colors">{<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1202E7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">{<rect x="2" y="2" width="20" height="20" rx="5" ry="5" />}{<path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />}{<line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />}</svg>}</a>}{<a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="w-[22px] h-[22px] bg-transparent rounded-[5px] flex items-center justify-center border border-[#01070B]/10 hover:bg-[#1202E7]/10 transition-colors">{<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1202E7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">{<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />}</svg>}</a>}{<a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-[22px] h-[22px] bg-transparent rounded-[5px] flex items-center justify-center border border-[#01070B]/10 hover:bg-[#1202E7]/10 transition-colors">{<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1202E7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">{<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />}{<rect x="2" y="9" width="4" height="12" />}{<circle cx="4" cy="4" r="2" />}</svg>}</a>}</div>}{<div className="font-inter-tight font-medium text-[16px] sm:text-[18px] leading-[120%] text-[#1202E7]">Build by Jiro.build</div>}</div>}</div>}</div>}</section>}</React.Fragment>;
}