// @ts-nocheck
"use client";

import { clsx } from 'clsx';

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_R(...e) {
  return clsx(clsx(e));
}
function Comp_O({
  className: e,
  variant: s = "premium",
  showArrow: n = !0,
  children: a,
  ...l
}) {
  let x = {
    display: "flex",
    padding: "12px 26px",
    justifyContent: "center",
    alignItems: "center",
    gap: "12px",
    width: "max-content",
    borderRadius: "1000px",
    border: "1px solid #0B0B0D",
    background: "linear-gradient(180deg, #F3F3F3 0%, #0B0B0D 17.44%)",
    boxShadow: `
      0 2.289px 4.119px -2.5px rgba(61, 61, 61, 0.64), 
      0 10px 18px -3.75px rgba(61, 61, 61, 0.25), 
      0 0.707px 0.707px -0.583px rgba(11, 11, 13, 0.35), 
      0 1.807px 1.807px -1.167px rgba(11, 11, 13, 0.34), 
      0 3.622px 3.622px -1.75px rgba(11, 11, 13, 0.33), 
      0 6.866px 6.866px -2.333px rgba(11, 11, 13, 0.30), 
      0 13.647px 13.647px -2.917px rgba(11, 11, 13, 0.26), 
      0 30px 30px -3.5px rgba(11, 11, 13, 0.15)
    `
  };
  return <button className={Comp_R("inline-flex items-center justify-center font-display font-semibold transition-all duration-200 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none text-white", {
    premium: "",
    primary: "bg-[#0B0B0D] border border-[#1b1b1f] hover:bg-[#121215] text-[#EFEFEF] rounded-full px-6 py-2.5",
    secondary: "bg-[#EFEFEF] hover:bg-[#dfdfdf] text-[#0B0B0D] rounded-full px-6 py-2.5",
    outline: "border border-[#27272a] hover:bg-[#18181b] text-[#EFEFEF] rounded-full px-6 py-2.5",
    ghost: "hover:bg-[#18181b] text-[#EFEFEF] rounded-full px-6 py-2.5"
  }[s], e)} style={"premium" === s ? x : void 0} variants={{
    rest: {
      scale: 1
    },
    hover: {
      scale: 1,
      transition: {
        duration: .2,
        ease: "easeOut"
      }
    },
    tap: {
      scale: .985
    }
  }} initial="rest" whileHover="hover" whileTap="tap" {...l}>{"string" == typeof a ? <span className="inline-flex flex-row items-center font-display tracking-tight">{a.split("").map((e, s) => <span variants={{
        rest: {
          color: "#FFFFFF",
          y: 0
        },
        hover: {
          color: ["#FFFFFF", "#60A5FA", "#FFFFFF"],
          y: [0, -2, 0],
          transition: {
            duration: .5,
            delay: .035 * s,
            ease: "easeInOut"
          }
        }
      }} style={{
        display: "inline-block",
        whiteSpace: "pre"
      }}>{e}</span>)}</span> : a}{n && <div className="flex items-center justify-center w-[20px] h-[20px] shrink-0" variants={{
      rest: {
        rotate: 0,
        scale: 1,
        x: 0,
        y: 0
      },
      hover: {
        rotate: 45,
        scale: 1.18,
        x: 0,
        y: 0,
        transition: {
          type: "spring",
          stiffness: 300,
          damping: 15
        }
      },
      tap: {
        scale: .95
      }
    }}>{<img src="https://cdn.jiro.build/Jahid/Random/Mathew/All%20SVG/arrow-up-right.svg" className="w-[20px] h-[20px]" alt="" onError={e => {
        e.currentTarget.style.display = "none";
        let t = e.currentTarget.parentElement?.querySelector("svg");
        t && (t.style.display = "block");
      }} referrerPolicy="no-referrer" />}{<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{
        display: "none"
      }}>{<line x1="7" y1="17" x2="17" y2="7" />}{<polyline points="7 7 17 7 17 17" />}</svg>}</div>}</button>;
}
let x = [{
  id: "faq-1",
  question: "What Services Do You Offer?",
  answer: "Blending creativity and functionality, I design user-focused digital products and responsive websites that not only look stunning but also deliver."
}, {
  id: "faq-2",
  question: "Can You Update My Existing Website?",
  answer: "Yes, I can audit your current website and redesign/rebuild it to improve user experience, SEO, performance, and modern visual branding."
}, {
  id: "faq-3",
  question: "Will My Website Be Mobile-Friendly?",
  answer: "Absolutely. Every single layout I design is native responsive, meaning it automatically aligns beautifully to any screen size (mobile, tablet, desktop)."
}, {
  id: "faq-4",
  question: "How Much Does A New Website Cost?",
  answer: "Pricing varies based on your design/scope needs. Landing pages start at $499, and comprehensive multi-page websites start at $1299."
}, {
  id: "faq-5",
  question: "How Fast Can You Deliver?",
  answer: "Typically development takes around 4-6 days for landing pages, and 2-3 weeks for full custom-coded websites, maintaining the absolute highest standard."
}];

export default Comp_O;
