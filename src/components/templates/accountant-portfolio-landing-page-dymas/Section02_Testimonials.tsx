// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = [{
  id: "001",
  number: "#001",
  title: "BOOKKEEPING & ACCOUNTING",
  headline: "Accurate books for a stronger business.",
  description: "Professional accounting and financial solutions tailored to help businesses stay compliant, profitable, and prepared for what's next.",
  imgUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&auto=format&fit=crop&q=80",
  checklist: ["Bookkeeping & accounting", "Tax planning & filing", "Financial reporting", "Business consultation", "Payroll management"]
}, {
  id: "002",
  number: "#002",
  title: "TAX PLANNING & FILING",
  headline: "Smarter tax planning for bigger opportunities.",
  description: "Strategic tax solutions designed to minimize liabilities, maximize write-offs, and ensure 100% legal compliance year-round.",
  imgUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop&q=80",
  checklist: ["Personal & corporate tax filing", "IRS audit protection & representation", "Multi-state tax compliance", "Strategic tax deduction review", "Quarterly estimated tax strategy"]
}, {
  id: "003",
  number: "#003",
  title: "FINANCIAL REPORTING",
  headline: "Insights that turn numbers into growth.",
  description: "Comprehensive P&L statements, cash flow analytics, and custom financial modeling to drive confident executive decisions.",
  imgUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80",
  checklist: ["Profit & Loss (P&L) statements", "Cash flow forecasting & tracking", "Custom executive KPI dashboards", "Balance sheet reconciliation", "Investor-ready reporting packages"]
}, {
  id: "004",
  number: "#004",
  title: "BUSINESS CONSULTATION",
  headline: "Ongoing support to keep you ahead.",
  description: "Direct financial advisory to optimize profit margins, restructure debt, and streamline business operations for sustainable scaling.",
  imgUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=80",
  checklist: ["Profit margin & markup analysis", "Cashflow bottleneck optimization", "Business entity structuring (LLC/S-Corp)", "Budgeting & expense control", "M&A and exit valuation advisory"]
}, {
  id: "005",
  number: "#005",
  title: "AUDIT & COMPLIANCE",
  headline: "Get audit and rule help to ensure compliance.",
  description: "Rigorous internal audits, risk assessments, and regulatory compliance checks to safeguard your company from costly penalties.",
  imgUrl: "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=800&auto=format&fit=crop&q=80",
  checklist: ["Internal financial control audits", "Regulatory & GAAP compliance checks", "Fraud prevention & internal safeguards", "Bank & lender audit preparation", "Payroll tax compliance verification"]
}];
export default function Section02_Testimonials() {
  let [e, o] = React.useState("001"),
    [c, p] = React.useState(!1),
    d = React.useRef({});
  return React.useEffect(() => {
    let t = () => {
      let t = window.innerHeight / 2,
        i = e,
        s = 1 / 0;
      r.forEach(e => {
        let a = d.current[e.id];
        if (a) {
          let n = a.getBoundingClientRect(),
            l = Math.abs(t - (n.top + n.height / 2));
          l < s && (s = l, i = e.id);
        }
      }), i !== e && s < 350 && o(i);
    };
    return window.addEventListener("scroll", t, {
      passive: !0
    }), () => window.removeEventListener("scroll", t);
  }, [e]), <React.Fragment>{<script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Accounting & Financial Services by Ethan Dymas",
        description: "Comprehensive accounting services including bookkeeping, tax preparation, tax planning, payroll, and business advisory.",
        itemListElement: r.map((e, t) => ({
          "@type": "ListItem",
          position: t + 1,
          item: {
            "@type": "Service",
            name: e.title,
            description: e.description,
            provider: {
              "@type": "AccountingService",
              name: "Ethan Dymas Accounting"
            }
          }
        }))
      })
    }} />}{<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Inter+Tight:ital,wght@0,100..900;1,100..900&display=swap" />}{<section id="services" className="relative w-full min-h-[2116px] bg-[#E7E7E7] text-[#1202E7] font-inter-tight flex justify-center items-start p-0 overflow-hidden selection:bg-[#E7E7E7] selection:text-[#1202E7]" style={{
      backgroundColor: "#E7E7E7"
    }}>{<div className="relative w-[calc(100%-16px)] sm:w-[calc(100%-32px)] md:w-[calc(100%-32px)] lg:w-[calc(100%-96px)] mx-auto min-h-[2116px] bg-[#1202E7] flex flex-col items-center justify-start px-4 sm:px-8 lg:px-[32px] pt-[48px] pb-[96px] gap-[48px] lg:gap-[84px]" style={{
        backgroundColor: "#1202E7"
      }}>{<div className="w-full max-w-[1333px] flex flex-col md:flex-row items-start lg:items-center justify-between gap-8 lg:gap-[48px]">{<div initial={{
            opacity: 0,
            x: -40
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            margin: "-40px"
          }} transition={{
            duration: .8,
            ease: [.16, 1, .3, 1]
          }} className="w-[280px] sm:w-[284px] h-[320px] sm:h-[370px] overflow-hidden bg-[#1202E7]/20 shrink-0">{<img src="https://images.unsplash.com/photo-1556157382-97eda2d62296?w=800&auto=format&fit=crop&q=80" alt="Ethan Dymas Services Header" referrerPolicy="no-referrer" className="w-full h-full object-cover object-center pointer-events-none" />}</div>}{<div className="w-full lg:w-[1001px] flex flex-col justify-between items-start gap-6 lg:gap-[160px]">{<span initial={{
              opacity: 0,
              y: -10
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              margin: "-20px"
            }} className="font-inter-tight font-semibold text-[20px] sm:text-[24px] leading-[130%] tracking-[-0.01em] uppercase text-[#E7E7E7]">MY SERVICES</span>}{<h2 initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              margin: "-20px"
            }} transition={{
              duration: .8,
              delay: .1
            }} className="font-big-shoulders font-bold text-[42px] sm:text-[60px] lg:text-[70px] leading-[110%] tracking-[-0.03em] uppercase text-[#E7E7E7]">Clear numbers, smarter decisions – built for your business growth.</h2>}</div>}</div>}{<div className="w-full max-w-[1456px] 2xl:max-w-none flex flex-col items-start gap-[16px]">{r.map(i => {
            let a = e === i.id;
            return <div ref={e => {
              d.current[i.id] = e;
            }} onClick={() => o(i.id)} className="w-full cursor-pointer transition-all duration-300">{<div layout={!0} transition={{
                duration: .5,
                ease: [.16, 1, .3, 1]
              }} className="w-full bg-[#E7E7E7] text-[#1202E7] p-6 sm:p-8 lg:p-[32px] flex flex-col gap-[32px] overflow-hidden">{a ? <div initial={{
                  opacity: 0
                }} animate={{
                  opacity: 1
                }} exit={{
                  opacity: 0
                }} transition={{
                  duration: .4
                }} className="w-full flex flex-col gap-[32px]">{<div className="w-full flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 lg:gap-[64px]">{<div className="w-full lg:w-[346px] h-[280px] lg:h-[400px] overflow-hidden bg-[#1202E7]/10 shrink-0">{<img src={i.imgUrl} alt={i.title} referrerPolicy="no-referrer" className="w-full h-full object-cover object-center pointer-events-none" />}</div>}{<div className="w-full lg:w-[469px] flex flex-col items-start justify-between gap-[36px] lg:gap-[48px]">{<p className="font-inter-tight font-normal text-[18px] sm:text-[22px] leading-[140%] tracking-[-0.01em] text-[#1202E7]">{i.description}</p>}{<div className="w-full flex flex-col items-start gap-[12px] sm:gap-[16px]">{i.checklist.map((e, i) => <div className="flex items-center gap-[12px] text-[#1202E7]/80">{<div className="w-[20px] h-[20px] flex items-center justify-center shrink-0">{<TrendingUp size={18} className="text-[#1202E7]" />}</div>}{<span className="font-inter-tight font-medium text-[16px] sm:text-[18px] leading-[140%] tracking-[-0.01em] text-[#1202E7]/80">{e}</span>}</div>)}</div>}{<div onClick={e => {
                        e.stopPropagation(), p(!0);
                      }} className="shrink-0">{<TypingCTA text="START A PROJECT" theme="blue" />}</div>}</div>}</div>}{<div className="w-full h-[2px] bg-[#1101E7]/10" />}{<div className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">{<h3 className="w-full sm:max-w-[520px] font-big-shoulders font-bold text-[36px] sm:text-[48px] lg:text-[60px] leading-[110%] tracking-[-0.03em] text-[#1202E7]">{i.headline}</h3>}{<div className="flex flex-col items-start sm:items-end text-left sm:text-right gap-[8px]">{<span className="font-big-shoulders font-extrabold text-[28px] sm:text-[32px] leading-[110%] uppercase text-[#1202E7]">{i.number}</span>}{<span className="font-inter-tight font-semibold text-[20px] sm:text-[24px] leading-[130%] tracking-[-0.01em] uppercase text-[#1202E7]">{i.title}</span>}</div>}</div>}</div> : <div className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 py-2">{<h3 className="w-full sm:max-w-[520px] font-big-shoulders font-bold text-[36px] sm:text-[48px] lg:text-[60px] leading-[110%] tracking-[-0.03em] text-[#1202E7]">{i.headline}</h3>}{<div className="flex flex-col items-start sm:items-end text-left sm:text-right gap-[8px]">{<span className="font-big-shoulders font-extrabold text-[28px] sm:text-[32px] leading-[110%] uppercase text-[#1202E7]">{i.number}</span>}{<span className="font-inter-tight font-semibold text-[20px] sm:text-[24px] leading-[130%] tracking-[-0.01em] uppercase text-[#1202E7]">{i.title}</span>}</div>}</div>}</div>}</div>;
          })}</div>}</div>}</section>}{<AnimatePresence>{c && <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">{<div initial={{
          scale: .95,
          opacity: 0
        }} animate={{
          scale: 1,
          opacity: 1
        }} exit={{
          scale: .95,
          opacity: 0
        }} className="relative w-full max-w-lg bg-[#E7E7E7] text-[#1202E7] p-6 sm:p-8 font-inter-tight border-2 border-[#1202E7]">{<button onClick={() => p(!1)} className="absolute top-4 right-4 p-1.5 border border-[#1202E7]">✕</button>}{<h3 className="font-big-shoulders text-3xl font-extrabold uppercase mb-2">START A PROJECT</h3>}{<p className="text-sm font-medium uppercase text-[#1202E7]/80 mb-6">Consultation with Ethan Dymas · Financial Services</p>}{<form onSubmit={e => {
            e.preventDefault(), alert("Thank you! Ethan Dymas will review your request."), p(!1);
          }} className="flex flex-col gap-4 text-xs font-semibold uppercase">{<div>{<label className="block mb-1">Your Name *</label>}{<input type="text" required={!0} placeholder="John Smith" className="w-full p-3 bg-white border border-[#1202E7] text-[#1202E7] focus:outline-none" />}</div>}{<div>{<label className="block mb-1">Email Address *</label>}{<input type="email" required={!0} placeholder="john@company.com" className="w-full p-3 bg-white border border-[#1202E7] text-[#1202E7] focus:outline-none" />}</div>}{<div>{<label className="block mb-1">Message *</label>}{<textarea rows={3} required={!0} placeholder="Describe your accounting or tax requirements..." className="w-full p-3 bg-white border border-[#1202E7] text-[#1202E7] focus:outline-none" />}</div>}{<button type="submit" className="mt-2 w-full py-3.5 bg-[#1202E7] text-[#E7E7E7] font-big-shoulders text-xl font-bold uppercase tracking-wider">SUBMIT INQUIRY ↗</button>}</form>}</div>}</div>}</AnimatePresence>}</React.Fragment>;
}