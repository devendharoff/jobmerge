// @ts-nocheck
"use client";

import { clsx } from 'clsx';

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_X(...e) {
  return clsx(clsx(e));
}
function Comp_C({
  className: e,
  variant: s = "premium",
  showArrow: n = !0,
  children: a,
  ...l
}) {
  let r = {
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
  return <button className={Comp_X("inline-flex items-center justify-center font-display font-semibold transition-all duration-200 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none text-white", {
    premium: "",
    primary: "bg-[#0B0B0D] border border-[#1b1b1f] hover:bg-[#121215] text-[#EFEFEF] rounded-full px-6 py-2.5",
    secondary: "bg-[#EFEFEF] hover:bg-[#dfdfdf] text-[#0B0B0D] rounded-full px-6 py-2.5",
    outline: "border border-[#27272a] hover:bg-[#18181b] text-[#EFEFEF] rounded-full px-6 py-2.5",
    ghost: "hover:bg-[#18181b] text-[#EFEFEF] rounded-full px-6 py-2.5"
  }[s], e)} style={"premium" === s ? r : void 0} variants={{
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
        Comp_X: 0,
        y: 0
      },
      hover: {
        rotate: 45,
        scale: 1.18,
        Comp_X: 0,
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
let d = [{
  id: "proj-1",
  title: "Flakestake Platform",
  tags: "REBRANDING",
  imgUrl: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/mathew%20Card%20image%2001.png",
  isLarge: !1
}, {
  id: "proj-2",
  title: "Zynto - Agency Website",
  tags: "WEBSITE",
  imgUrl: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/mathew%20Card%20image%2002.png",
  isLarge: !0
}, {
  id: "proj-3",
  title: "Apex Analytics Board",
  tags: "FINTECH",
  imgUrl: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/mathew%20Card%20image%2003.png",
  isLarge: !0
}, {
  id: "proj-4",
  title: "Aura Brand Identity",
  tags: "BRANDING",
  imgUrl: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/mathew%20Card%20image%2004.png",
  isLarge: !1
}, {
  id: "proj-5",
  title: "Flakestake Mobile App",
  tags: "APPLICATION",
  imgUrl: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/mathew%20Card%20image%2005.png",
  isLarge: !1
}, {
  id: "proj-6",
  title: "Zexi Digital Interface",
  tags: "DEVELOPMENT",
  imgUrl: "https://cdn.jiro.build/Jahid/Random/Mathew/All%20Images/mathew%20Card%20image%2006.png",
  isLarge: !0
}];
function Comp_M({
  title: e,
  tags: l
}) {
  let r = useRef(null),
    {
      scrollYProgress: o
    } = framerMotion.useScroll({
      target: r,
      offset: ["start end", "center center", "end start"]
    }),
    Comp_X = framerMotion.useTransform(o, [.08, .28, .72, .92], [.15, 1, 1, .15]),
    Comp_C = framerMotion.useTransform(o, [.08, .28, .72, .92], [24, 0, 0, -24]),
    d = framerMotion.useTransform(o, [.08, .28, .72, .92], ["blur(4px)", "blur(0px)", "blur(0px)", "blur(4px)"]),
    p = e.split("");
  return <div ref={r} style={{
    opacity: Comp_X,
    y: Comp_C,
    filter: d
  }} className="flex flex-col gap-[2px] items-start w-full transform-gpu">{<h3 className="text-[#0B0B0D] text-[22px] md:text-[28px] lg:text-[32px] font-semibold leading-[130%] tracking-[-0.44px] flex flex-wrap" style={{
      fontFamily: "Syne, sans-serif"
    }}>{p.map((e, s) => <span initial={{
        opacity: 0,
        filter: "blur(6px)",
        y: 4
      }} whileInView={{
        opacity: 1,
        filter: "blur(0px)",
        y: 0
      }} viewport={{
        once: !0,
        margin: "-20px"
      }} transition={{
        duration: .6,
        delay: .015 * s,
        ease: "easeOut"
      }} className="inline-block">{" " === e ? " " : e}</span>)}</h3>}{<span className="text-[#0B0B0D]/80 text-[14px] lg:text-[16px] font-medium leading-[160%] tracking-[-0.32px]" style={{
      fontFamily: "Montserrat, sans-serif"
    }}>{l}</span>}</div>;
}

export default Comp_M;
