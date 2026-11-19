// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "With over 15 years of experience in accounting and financial management, I've helped businesses simplify their finances, reduce tax liabilities, and make smarter financial decisions. My work has been featured in various business platforms and trusted by clients across different industries.",
  o = [{
    id: "role",
    label: "Role",
    value: "Senior Accountant & Advisor",
    type: "role"
  }, {
    id: "company",
    label: "Company",
    value: "Williams & Co. Financial Group",
    type: "company"
  }, {
    id: "industry",
    label: "Industry",
    value: "Finance, Real Estate, E-commerce",
    type: "industry"
  }, {
    id: "responsibilities",
    label: "Key Responsibilities",
    value: "Tax Planning, Financial Reporting, Bookkeeping, Business Advisory",
    type: "responsibilities"
  }, {
    id: "duration",
    label: "Duration",
    value: "Jan 2010 – Present",
    type: "duration"
  }, {
    id: "location",
    label: "Location",
    value: "New York, USA (Remote & On-site)",
    type: "location"
  }, {
    id: "clients",
    label: "Clients",
    value: "250+ Businesses & Individuals",
    type: "clients"
  }],
  c = {
    pathLength: [.15, 1, 1, .15],
    strokeOpacity: [.75, 1, 1, .75],
    fillOpacity: [.05, .4, .4, .05]
  };
function Comp_P({
  type: e,
  index: i
}) {
  let a = {
    duration: 3,
    delay: .45 * i,
    repeat: 1 / 0,
    repeatDelay: .5,
    ease: "easeInOut"
  };
  switch (e) {
    case "role":
      return <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#E7E7E7] stroke-current stroke-[2] fill-[#E7E7E7] overflow-visible">{<rect x="2" y="7" width="20" height="14" rx="2" ry="2" animate={c} transition={a} />}{<path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" animate={c} transition={a} />}</svg>;
    case "company":
      return <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#E7E7E7] stroke-current stroke-[2] fill-[#E7E7E7] overflow-visible">{<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" animate={c} transition={a} />}{<path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" animate={c} transition={a} />}{<path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" animate={c} transition={a} />}{<path d="M10 6h4M10 10h4M10 14h4M10 18h4" animate={c} transition={a} />}</svg>;
    case "industry":
      return <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#E7E7E7] stroke-current stroke-[2] fill-[#E7E7E7] overflow-visible">{<rect x="3" y="3" width="7" height="7" rx="1" animate={c} transition={a} />}{<rect x="14" y="3" width="7" height="7" rx="1" animate={c} transition={a} />}{<rect x="14" y="14" width="7" height="7" rx="1" animate={c} transition={a} />}{<rect x="3" y="14" width="7" height="7" rx="1" animate={c} transition={a} />}</svg>;
    case "responsibilities":
      return <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#E7E7E7] stroke-current stroke-[2] fill-[#E7E7E7] overflow-visible">{<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" animate={c} transition={a} />}{<path d="M14 2v4a2 2 0 0 0 2 2h4" animate={c} transition={a} />}{<path d="M10 9H8M16 13H8M16 17H8" animate={c} transition={a} />}</svg>;
    case "duration":
      return <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#E7E7E7] stroke-current stroke-[2] fill-[#E7E7E7] overflow-visible">{<rect x="3" y="4" width="18" height="18" rx="2" animate={c} transition={a} />}{<path d="M16 2v4M8 2v4M3 10h18" animate={c} transition={a} />}</svg>;
    case "location":
      return <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#E7E7E7] stroke-current stroke-[2] fill-[#E7E7E7] overflow-visible">{<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" animate={c} transition={a} />}{<circle cx="12" cy="10" r="3" animate={c} transition={a} />}</svg>;
    case "clients":
      return <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#E7E7E7] stroke-current stroke-[2] fill-[#E7E7E7] overflow-visible">{<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" animate={c} transition={a} />}{<circle cx="9" cy="7" r="4" animate={c} transition={a} />}{<path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" animate={c} transition={a} />}</svg>;
  }
}
function Comp_D({
  char: e,
  index: i,
  totalChars: a,
  scrollYProgress: l
}) {
  let r = i / a * .85,
    o = Math.min(r + .08, 1),
    c = framerMotion.useTransform(l, [r, o], [.2, 1]);
  return <span style={{
    opacity: c
  }} className="inline">{e}</span>;
}
function Comp_X({
  word: e,
  wordStartIndex: i,
  totalChars: s,
  scrollYProgress: a
}) {
  return <span className="inline-block whitespace-nowrap">{Array.from(e).map((e, n) => {
      let l = i + n;
      return <Comp_D char={e} index={l} totalChars={s} scrollYProgress={a} />;
    })}</span>;
}
export default function Section03_Works() {
  let e = React.useRef(null),
    {
      scrollYProgress: n
    } = framerMotion.useScroll({
      target: e,
      offset: ["start 75%", "center 25%"]
    }),
    c = r.split(" "),
    Comp_D = r.length;
  return <React.Fragment>{<script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Occupation",
        name: "Certified Public Accountant",
        description: "Over 8+ years of accounting and financial experience serving corporations, startups, and private clients.",
        occupationalCategory: "13-2011.00",
        skills: ["Tax Strategy", "Audit & Compliance", "Corporate Finance", "Bookkeeping Automation"]
      })
    }} />}{<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Inter+Tight:ital,wght@0,100..900;1,100..900&display=swap" />}{<section ref={e} id="experience" className="relative w-full min-h-[1434px] bg-[#E7E7E7] text-[#1202E7] font-inter-tight flex justify-center items-start p-0 overflow-hidden selection:bg-[#1202E7] selection:text-[#E7E7E7]" style={{
      backgroundColor: "#E7E7E7"
    }}>{<div className="relative w-[calc(100%-16px)] sm:w-[calc(100%-32px)] md:w-[calc(100%-32px)] lg:w-[calc(100%-96px)] max-w-[1520px] 2xl:max-w-none mx-auto min-h-[1434px] flex flex-col items-center justify-start py-[64px] sm:py-[96px] pb-[72px] gap-[56px] sm:gap-[76px]">{<div className="w-full max-w-[1170px] text-center shrink-0 px-2 sm:px-4">{<h2 className="font-big-shoulders font-semibold text-[36px] sm:text-[52px] lg:text-[64px] leading-[120%] tracking-[-0.03em] text-[#1202E7] text-center">{c.map((e, s) => {
              let a = c.slice(0, s).reduce((e, t) => e + t.length + 1, 0);
              return <React.Fragment>{<Comp_X word={e} wordStartIndex={a} totalChars={Comp_D} scrollYProgress={n} />}{s < c.length - 1 && " "}</React.Fragment>;
            })}</h2>}</div>}{<div initial={{
          opacity: 0,
          y: 100
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          margin: "-60px"
        }} transition={{
          duration: .9,
          ease: [.16, 1, .3, 1]
        }} className="w-full max-w-[680px] lg:max-w-[780px] bg-[#1202E7] text-[#E7E7E7] p-6 sm:p-8 lg:p-[40px] flex flex-col gap-6 shadow-2xl relative z-10">{<div className="w-full flex flex-col">{o.map((e, i) => <div initial={{
              opacity: 0,
              filter: "blur(8px)",
              Comp_X: -20
            }} whileInView={{
              opacity: 1,
              filter: "blur(0px)",
              Comp_X: 0
            }} viewport={{
              margin: "-40px"
            }} transition={{
              duration: .6,
              delay: .08 * i,
              ease: [.16, 1, .3, 1]
            }} className="w-full flex flex-row items-center justify-between py-4 sm:py-[20px] border-b border-[#E7E7E7]/20 gap-4">{<div className="flex items-center gap-3 sm:gap-4 shrink-0">{<div className="w-6 h-6 flex items-center justify-center text-[#E7E7E7] shrink-0">{<Comp_P type={e.type} index={i} />}</div>}{<span className="font-big-shoulders font-semibold text-[20px] sm:text-[24px] text-[#E7E7E7] tracking-[0.02em] uppercase">{e.label}</span>}</div>}{<span className="font-inter-tight font-normal text-[15px] sm:text-[17px] text-[#E7E7E7]/90 text-right tracking-[-0.01em] max-w-[320px] sm:max-w-[420px] leading-[140%]">{e.value}</span>}</div>)}</div>}{<div initial={{
            opacity: 0,
            filter: "blur(8px)",
            y: 20
          }} whileInView={{
            opacity: 1,
            filter: "blur(0px)",
            y: 0
          }} viewport={{
            margin: "-20px"
          }} transition={{
            duration: .6,
            delay: .08 * o.length,
            ease: [.16, 1, .3, 1]
          }} className="pt-2 w-full">{<TypingCTA text="VIEW FULL EXPERIENCE" theme="white" />}</div>}</div>}</div>}</section>}</React.Fragment>;
}