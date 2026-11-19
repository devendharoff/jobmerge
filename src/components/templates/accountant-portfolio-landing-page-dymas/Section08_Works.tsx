// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let l = ["Financial Statement Preparation", "Tax Planning & Filing", "Bookkeeping & Monthly Reconciliation"],
  r = ["Dedicated Monthly CFO Advisory", "Ongoing Tax Strategy & Audit Support", "Unlimited Financial Consultation"];
function Comp_O({
  text: e,
  planType: i,
  index: a
}) {
  let n = e.split("");
  return <span className="inline-flex flex-wrap">{n.map((e, n) => <span initial={{
      opacity: 0,
      x: -6
    }} animate={{
      opacity: 1,
      x: 0
    }} transition={{
      duration: .18,
      delay: .08 * a + .015 * n,
      ease: "easeOut"
    }} className="inline-block whitespace-pre">{" " === e ? " " : e}</span>)}</span>;
}
function Comp_C({
  value: e
}) {
  let i = e.split("");
  return <span className="inline-flex overflow-hidden relative">{<AnimatePresence mode="popLayout">{i.map((i, a) => <span initial={{
        y: "-100%",
        opacity: 0,
        rotateX: 75
      }} animate={{
        y: "0%",
        opacity: 1,
        rotateX: 0
      }} exit={{
        y: "100%",
        opacity: 0,
        rotateX: -75
      }} transition={{
        duration: .45,
        delay: .04 * a,
        ease: [.16, 1, .3, 1]
      }} className="inline-block" style={{
        perspective: 1e3
      }}>{i}</span>)}</AnimatePresence>}</span>;
}
export default function Section08_Works() {
  let [e, a] = React.useState("one-time"),
    [p, d] = React.useState(!1),
    x = "one-time" === e ? l : r;
  return <React.Fragment>{<script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "OfferCatalog",
        name: "Ethan Dymas Accounting Pricing Plans",
        itemListElement: [{
          "@type": "Offer",
          name: "One-Time Project Accounting",
          price: "500",
          priceCurrency: "USD",
          description: "Single-project financial cleanup, tax filing, or custom financial modeling."
        }, {
          "@type": "Offer",
          name: "Monthly Retainer Accounting",
          price: "1800",
          priceCurrency: "USD",
          description: "Ongoing monthly bookkeeping, advisory, tax strategy, and financial reporting."
        }]
      })
    }} />}{<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Inter+Tight:ital,wght@0,100..900;1,100..900&display=swap" />}{<section id="pricing" className="relative w-full min-h-[1006px] bg-[#E7E7E7] text-[#E7E7E7] font-inter-tight flex justify-center items-start p-0 overflow-hidden selection:bg-[#E7E7E7] selection:text-[#1202E7]" style={{
      backgroundColor: "#E7E7E7"
    }}>{<div className="relative w-[calc(100%-16px)] sm:w-[calc(100%-32px)] md:w-[calc(100%-32px)] lg:w-[calc(100%-96px)] max-w-[1520px] 2xl:max-w-none mx-auto min-h-[1006px] bg-[#1202E7] flex flex-col items-start justify-start px-4 sm:px-8 lg:px-[32px] py-[64px] lg:py-[96px] gap-[48px] lg:gap-[84px]" style={{
        backgroundColor: "#1202E7"
      }}>{<div className="w-full max-w-[1456px] 2xl:max-w-none flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 lg:gap-[48px]">{<div initial={{
            opacity: 0,
            x: -40
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            margin: "-60px"
          }} transition={{
            duration: .8,
            ease: [.16, 1, .3, 1]
          }} className="w-full sm:w-[284px] h-[320px] sm:h-[370px] shrink-0 overflow-hidden bg-[#D9D9D9] rounded-[2px] shadow-[0px_8px_32px_rgba(0,0,0,0.3)]">{<img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80" alt="Pricing Financial Advisory" referrerPolicy="no-referrer" className="w-full h-full object-cover object-center" />}</div>}{<div className="flex flex-col items-start lg:items-end gap-8 lg:gap-[84px] w-full lg:w-[601px]">{<h2 initial={{
              opacity: 0,
              x: 40
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              margin: "-60px"
            }} transition={{
              duration: .8,
              ease: [.16, 1, .3, 1]
            }} className="font-big-shoulders font-semibold text-[56px] sm:text-[96px] lg:text-[146px] leading-[110%] tracking-[-0.03em] uppercase text-[#E7E7E7] text-left lg:text-right">PRICING PLAN</h2>}{<div initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              margin: "-40px"
            }} transition={{
              duration: .6,
              delay: .2
            }} className="flex flex-row items-center p-0 border border-[#E7E7E7] w-full sm:w-[403px] h-[68px]">{<button onClick={() => a("one-time")} className={`flex-1 sm:w-[204px] h-[66px] flex items-center justify-center transition-colors duration-300 cursor-pointer ${"one-time" === e ? "bg-[#E3E3E3] text-[#1202E7]" : "bg-[#1202E7] text-[#E7E7E7] hover:bg-[#E7E7E7]/10"}`}>{<span className="font-big-shoulders font-bold text-[32px] sm:text-[42px] leading-[110%] tracking-[-0.03em] uppercase">ONE-TIME</span>}</button>}{<button onClick={() => a("monthly")} className={`flex-1 sm:w-[197px] h-[66px] flex items-center justify-center transition-colors duration-300 cursor-pointer ${"monthly" === e ? "bg-[#E3E3E3] text-[#1202E7]" : "bg-[#1202E7] text-[#E7E7E7] hover:bg-[#E7E7E7]/10"}`}>{<span className="font-big-shoulders font-bold text-[32px] sm:text-[42px] leading-[110%] tracking-[-0.03em] uppercase">MONTHLY</span>}</button>}</div>}</div>}</div>}{<div className="w-full max-w-[1456px] 2xl:max-w-none flex flex-col lg:flex-row items-stretch gap-6 lg:gap-[20px]">{<div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            margin: "-40px"
          }} transition={{
            duration: .8,
            ease: [.16, 1, .3, 1]
          }} className="w-full lg:w-[432px] min-h-[360px] bg-[#E3E3E3] text-[#1202E7] p-8 sm:p-10 rounded-[2px] flex flex-col justify-between items-start shrink-0">{<div className="flex flex-col gap-4">{<h3 className="font-big-shoulders font-bold text-[32px] sm:text-[36px] leading-[110%] tracking-[-0.03em] text-[#1202E7]">Need professional accounting support?</h3>}{<p className="font-inter-tight font-normal text-[15px] sm:text-[16px] leading-[140%] text-[#1202E7]/80">Get accurate bookkeeping, tax planning, and financial reporting that keep your business on track.</p>}</div>}{<div className="w-full flex flex-row justify-between items-center pt-6">{<span className="font-big-shoulders font-bold text-[48px] sm:text-[56px] leading-[110%] tracking-[-0.03em] text-[#1202E7]">+$399</span>}{<button onClick={() => d(!p)} aria-label="Toggle accounting addon" className={`w-[72px] h-[36px] rounded-full p-1 transition-colors duration-300 cursor-pointer ${p ? "bg-[#1202E7]" : "bg-[#1202E7]/40"}`}>{<div animate={{
                  x: 36 * !!p
                }} transition={{
                  type: "spring",
                  stiffness: 500,
                  damping: 30
                }} className="w-[28px] h-[28px] rounded-full bg-[#E3E3E3] shadow-md" />}</button>}</div>}</div>}{<div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            margin: "-40px"
          }} transition={{
            duration: .8,
            delay: .15,
            ease: [.16, 1, .3, 1]
          }} className="flex-1 w-full min-h-[360px] bg-[#E3E3E3] text-[#1202E7] p-8 sm:p-10 rounded-[2px] flex flex-col justify-between items-start">{<div className="w-full flex flex-col md:flex-row justify-between items-start md:items-start gap-8">{<div className="flex flex-row items-baseline gap-2">{<span className="font-big-shoulders font-bold text-[80px] sm:text-[110px] lg:text-[120px] leading-[100%] tracking-[-0.03em] text-[#1202E7]">{<Comp_C value={"one-time" === e ? "$500" : "$1,800"} />}</span>}{<span className="font-big-shoulders font-bold text-[28px] leading-[110%] text-[#1202E7]">{"one-time" === e ? "/project" : "/month"}</span>}</div>}{<div className="w-full md:w-[430px] flex flex-col gap-4">{<div className="flex flex-col gap-4">{x.map((i, s) => <div className="flex flex-row items-center gap-3">{<div className="w-[28px] h-[28px] rounded-full bg-[#1202E7] flex items-center justify-center text-[#E3E3E3] shrink-0">{<Plus className="w-[18px] h-[18px] stroke-[3]" />}</div>}{<span className="font-big-shoulders font-semibold text-[22px] sm:text-[26px] leading-[110%] tracking-[-0.02em] text-[#1202E7]">{<Comp_O text={i} planType={e} index={s} />}</span>}</div>)}</div>}</div>}</div>}{<div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pt-8 border-t border-[#1202E7]/15">{<div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-12 pb-1 border-b border-[#1202E7] w-full md:w-auto">{<span className="font-inter-tight font-medium text-[16px] text-[#1202E7]">Ongoing monthly support</span>}{<span className="font-big-shoulders font-bold text-[22px] leading-[110%] text-[#1202E7]">{"one-time" === e ? "3-7 business days" : "Continuous support"}</span>}</div>}{<div className="w-full md:w-[430px]">{<a href="#contact" className="w-full h-[58px] bg-[#1202E7] text-[#E7E7E7] hover:bg-[#1202E7]/90 transition-colors duration-300 rounded-[2px] flex items-center justify-center shrink-0 group cursor-pointer">{<span className="font-big-shoulders font-bold text-[28px] sm:text-[32px] leading-[110%] tracking-[-0.03em] uppercase">GET IN TOUCH</span>}</a>}</div>}</div>}</div>}</div>}</div>}</section>}</React.Fragment>;
}