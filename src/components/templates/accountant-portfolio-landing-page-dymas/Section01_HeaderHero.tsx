// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=1000&auto=format&fit=crop&q=80",
  o = "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000&auto=format&fit=crop&q=80",
  c = "I help businesses stay financially clear, organized, and fully ready for long-term growth and success.",
  p = "I provide reliable accounting, bookkeeping, tax preparation, and financial reporting services with a strong focus on accuracy, clarity, and long-term financial organization.",
  d = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: .015,
        delayChildren: .1
      }
    }
  },
  x = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        duration: .04,
        ease: "linear"
      }
    }
  },
  m = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: .01,
        delayChildren: .1
      }
    }
  },
  u = {
    hidden: {
      opacity: 0,
      filter: "blur(8px)"
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        duration: .3,
        ease: [.16, 1, .3, 1]
      }
    }
  },
  f = (e, i, a = "inline-block whitespace-nowrap") => {
    let n = e.split(" ");
    return n.map((e, l) => <span className={a}>{Array.from(e).map((e, a) => <span variants={i} className="inline-block">{e}</span>)}{l < n.length - 1 && <span className="inline-block"> </span>}</span>);
  };
export default function Section01_HeaderHero() {
  let e = React.useRef(null),
    h = React.useRef(null),
    g = React.useRef(null),
    y = framerMotion.useInView(e, {
      amount: .1,
      margin: "-10% 0px -10% 0px"
    }),
    {
      scrollYProgress: w
    } = framerMotion.useScroll({
      target: e,
      offset: ["start end", "end start"]
    }),
    b = framerMotion.useTransform(w, [.1, .45], ["inset(0% 0% 98% 0%)", "inset(0% 0% 0% 0%)"]),
    E = framerMotion.useTransform(w, [.25, .6], ["inset(98% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]),
    v = framerMotion.useTransform(w, [.4, .75], ["inset(0% 50% 0% 50%)", "inset(0% 0% 0% 0%)"]);
  return Array.from(c), Array.from(p), <React.Fragment>{<script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Ethan Dymas",
        jobTitle: "Certified Public Accountant & Financial Advisor",
        worksFor: {
          "@type": "Organization",
          name: "Ethan Dymas Accounting"
        },
        description: "Ethan Dymas provides clear financial reporting, proactive tax strategy, and practical business advisory to help companies grow.",
        knowsAbout: ["Tax Planning", "Bookkeeping", "Financial Advising", "Corporate Accounting"]
      })
    }} />}{<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Inter+Tight:ital,wght@0,100..900;1,100..900&display=swap" />}{<section ref={e} id="about" className="relative w-full min-h-[1737px] bg-[#E7E7E7] text-[#E7E7E7] font-inter-tight flex justify-center items-start p-0 overflow-hidden selection:bg-[#E7E7E7] selection:text-[#1202E7]" style={{
      backgroundColor: "#E7E7E7"
    }}>{<div initial={{
        opacity: 0,
        y: 100
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        margin: "-50px"
      }} transition={{
        duration: .9,
        ease: [.16, 1, .3, 1]
      }} className="relative w-[calc(100%-16px)] sm:w-[calc(100%-32px)] md:w-[calc(100%-32px)] lg:w-[calc(100%-96px)] mx-auto min-h-[1737px] bg-[#1202E7] flex flex-col items-center justify-start px-4 sm:px-8 lg:px-[32px] py-[48px] lg:py-[64px] gap-[80px] lg:gap-[160px]" style={{
        backgroundColor: "#1202E7"
      }}>{<div ref={h} className="hidden lg:block relative w-full max-w-[1456px] 2xl:max-w-none h-[814px] shrink-0 select-none mx-auto">{<div className="relative w-full h-[814px] mx-auto">{<div style={{
              clipPath: b
            }} className="absolute left-0 top-0 w-[360.45px] h-[370px] overflow-hidden bg-[#1202E7]/20 z-10">{<img src={r} alt="Ethan Dymas Accountant Profile" referrerPolicy="no-referrer" className="w-full h-full object-cover object-center pointer-events-none" />}</div>}{<div initial={{
              opacity: 0,
              y: -40
            }} animate={y ? {
              opacity: 1,
              y: 0
            } : {
              opacity: 0,
              y: -40
            }} transition={{
              duration: .8,
              delay: .2
            }} className="absolute right-0 top-[10px] w-auto h-[117px] z-10 text-right">{<h2 className="font-big-shoulders font-semibold text-[110px] xl:text-[146px] leading-[110%] tracking-[-0.03em] uppercase text-[#E7E7E7] text-right">ABOUT ME</h2>}</div>}{<div className="absolute left-1/2 -translate-x-1/2 top-[316px] w-[810px] max-w-full h-[180px] z-20 text-center">{<p variants={d} initial="hidden" whileInView="visible" viewport={{
                margin: "-40px"
              }} className="font-inter-tight font-medium text-[36px] xl:text-[45.9px] leading-[130%] tracking-[-0.01em] text-[#E7E7E7] text-center">{f(c, x)}</p>}</div>}{<div style={{
              clipPath: E
            }} className="absolute right-0 lg:right-[10%] xl:right-0 top-[444px] w-[360.45px] h-[370px] overflow-hidden bg-[#1202E7]/20 z-10">{<img src={o} alt="Analyzing Financial Charts & Analytics" referrerPolicy="no-referrer" className="w-full h-full object-cover object-center pointer-events-none" />}</div>}</div>}</div>}{<div className="flex lg:hidden flex-col items-center w-full gap-8 pt-4">{<h2 initial={{
            opacity: 0,
            y: -30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            margin: "-30px"
          }} className="font-big-shoulders font-extrabold text-[64px] sm:text-[96px] leading-none uppercase tracking-tight text-[#E7E7E7] text-center">ABOUT ME</h2>}{<div className="w-full max-w-[360px] h-[320px] overflow-hidden border border-[#E7E7E7]/20">{<img src={r} alt="Ethan Dymas Accountant" referrerPolicy="no-referrer" className="w-full h-full object-cover" />}</div>}{<p variants={d} initial="hidden" whileInView="visible" viewport={{
            margin: "-30px"
          }} className="font-inter-tight font-medium text-[22px] sm:text-[32px] leading-[130%] text-[#E7E7E7] text-center max-w-[600px] my-2">{f(c, x)}</p>}{<div className="w-full max-w-[360px] h-[320px] overflow-hidden border border-[#E7E7E7]/20">{<img src={o} alt="Financial Charts" referrerPolicy="no-referrer" className="w-full h-full object-cover" />}</div>}</div>}{<div ref={g} className="w-full max-w-[1210px] flex flex-col items-center gap-[48px] lg:gap-[64px] my-auto">{<div className="w-full max-w-[469px] flex flex-col items-start gap-[24px]">{<div style={{
              clipPath: v
            }} className="w-full h-[254px] overflow-hidden bg-[#1202E7]/20 shrink-0">{<img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1000&auto=format&fit=crop&q=80" alt="Laptop with Accounting Worksheets" referrerPolicy="no-referrer" className="w-full h-full object-cover object-center pointer-events-none" />}</div>}{<p variants={m} initial="hidden" whileInView="visible" viewport={{
              margin: "-40px"
            }} className="w-full font-inter-tight font-normal text-[18px] sm:text-[20px] leading-[140%] tracking-[-0.01em] text-[#E7E7E7]/90 text-left">{f(p, u)}</p>}</div>}{<div className="w-full max-w-[1210px] flex flex-col sm:flex-row items-center justify-between gap-8 sm:gap-12 pt-4">{<div className="w-full sm:w-[220px] lg:w-[174px] flex flex-col items-center sm:items-start text-center sm:text-left gap-[16px] lg:gap-[24px]">{<div initial={{
                opacity: 0,
                y: -70,
                rotateX: -90
              }} whileInView={{
                opacity: 1,
                y: 0,
                rotateX: 0
              }} viewport={{
                margin: "-20px"
              }} transition={{
                duration: .85,
                delay: .1,
                type: "spring",
                stiffness: 80,
                damping: 14
              }} className="w-full font-big-shoulders font-bold text-[90px] sm:text-[110px] lg:text-[126px] leading-[110%] tracking-[-0.03em] uppercase text-[#E7E7E7]">15 +</div>}{<div initial={{
                opacity: 0
              }} whileInView={{
                opacity: 1
              }} transition={{
                duration: .6,
                delay: .3
              }} className="w-full font-inter-tight font-normal text-[18px] sm:text-[20px] leading-[140%] tracking-[-0.01em] text-[#E7E7E7]/90">Years of Accounting Experience</div>}</div>}{<div className="w-full sm:w-[240px] lg:w-[226px] flex flex-col items-center sm:items-end text-center sm:text-right gap-[16px] lg:gap-[24px]">{<div initial={{
                opacity: 0,
                y: 70,
                rotateX: 90
              }} whileInView={{
                opacity: 1,
                y: 0,
                rotateX: 0
              }} viewport={{
                margin: "-20px"
              }} transition={{
                duration: .85,
                delay: .2,
                type: "spring",
                stiffness: 80,
                damping: 14
              }} className="w-full font-big-shoulders font-bold text-[90px] sm:text-[110px] lg:text-[126px] leading-[110%] tracking-[-0.03em] uppercase text-[#E7E7E7] text-center sm:text-right">290+</div>}{<div initial={{
                opacity: 0
              }} whileInView={{
                opacity: 1
              }} transition={{
                duration: .6,
                delay: .4
              }} className="w-full font-inter-tight font-normal text-[18px] sm:text-[20px] leading-[140%] tracking-[-0.01em] text-[#E7E7E7]/90 text-center sm:text-right">Businesses & Clients Served</div>}</div>}</div>}</div>}</div>}</section>}</React.Fragment>;
}