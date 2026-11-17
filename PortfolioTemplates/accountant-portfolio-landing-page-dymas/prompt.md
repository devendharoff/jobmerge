## Add Template: Accountant Portfolio Landing Page Dymas

### File 1 of 10: /components/templates/accountant-portfolio-landing-page-dymas/Section01_HeaderHero.tsx

```tsx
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
  let e = (0, i.useRef)(null),
    h = (0, i.useRef)(null),
    g = (0, i.useRef)(null),
    y = (0, l.useInView)(e, {
      amount: .1,
      margin: "-10% 0px -10% 0px"
    }),
    {
      scrollYProgress: w
    } = (0, a.useScroll)({
      target: e,
      offset: ["start end", "end start"]
    }),
    b = (0, n.useTransform)(w, [.1, .45], ["inset(0% 0% 98% 0%)", "inset(0% 0% 0% 0%)"]),
    E = (0, n.useTransform)(w, [.25, .6], ["inset(98% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]),
    v = (0, n.useTransform)(w, [.4, .75], ["inset(0% 50% 0% 50%)", "inset(0% 0% 0% 0%)"]);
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
```

### File 2 of 10: /components/templates/accountant-portfolio-landing-page-dymas/Section02_Testimonials.tsx

```tsx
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
  let [e, o] = (0, i.useState)("001"),
    [c, p] = (0, i.useState)(!1),
    d = (0, i.useRef)({});
  return (0, i.useEffect)(() => {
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
```

### File 3 of 10: /components/templates/accountant-portfolio-landing-page-dymas/Section03_Works.tsx

```tsx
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
      return <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#E7E7E7] stroke-current stroke-[2] fill-[#E7E7E7] overflow-visible">{<rect Comp_X="2" y="7" width="20" height="14" rx="2" ry="2" animate={c} transition={a} />}{<path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" animate={c} transition={a} />}</svg>;
    case "company":
      return <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#E7E7E7] stroke-current stroke-[2] fill-[#E7E7E7] overflow-visible">{<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" animate={c} transition={a} />}{<path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" animate={c} transition={a} />}{<path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" animate={c} transition={a} />}{<path d="M10 6h4M10 10h4M10 14h4M10 18h4" animate={c} transition={a} />}</svg>;
    case "industry":
      return <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#E7E7E7] stroke-current stroke-[2] fill-[#E7E7E7] overflow-visible">{<rect Comp_X="3" y="3" width="7" height="7" rx="1" animate={c} transition={a} />}{<rect Comp_X="14" y="3" width="7" height="7" rx="1" animate={c} transition={a} />}{<rect Comp_X="14" y="14" width="7" height="7" rx="1" animate={c} transition={a} />}{<rect Comp_X="3" y="14" width="7" height="7" rx="1" animate={c} transition={a} />}</svg>;
    case "responsibilities":
      return <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#E7E7E7] stroke-current stroke-[2] fill-[#E7E7E7] overflow-visible">{<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" animate={c} transition={a} />}{<path d="M14 2v4a2 2 0 0 0 2 2h4" animate={c} transition={a} />}{<path d="M10 9H8M16 13H8M16 17H8" animate={c} transition={a} />}</svg>;
    case "duration":
      return <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#E7E7E7] stroke-current stroke-[2] fill-[#E7E7E7] overflow-visible">{<rect Comp_X="3" y="4" width="18" height="18" rx="2" animate={c} transition={a} />}{<path d="M16 2v4M8 2v4M3 10h18" animate={c} transition={a} />}</svg>;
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
    c = (0, n.useTransform)(l, [r, o], [.2, 1]);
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
  let e = (0, i.useRef)(null),
    {
      scrollYProgress: n
    } = (0, a.useScroll)({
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
```

### File 4 of 10: /components/templates/accountant-portfolio-landing-page-dymas/Section04_Pricing.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let l = [{
  number: "#001",
  title: "Clear Financial Reporting",
  description: "I turn complex financial data into clear reports that make business performance easier to understand and act on. I turn complex financial data into clear reports that."
}, {
  number: "#002",
  title: "Smart Tax Planning",
  description: "I plan ahead to reduce avoidable tax pressure, improve efficiency, and keep every filing organized and on track I plan ahead to reduce avoidable tax pressure."
}, {
  number: "#003",
  title: "Accurate Bookkeeping",
  description: "I keep records accurate and up to date so your numbers stay reliable, organized, and ready when you need them. I keep records accurate and up to date so your numbers."
}, {
  number: "#004",
  title: "Practical Business Advisory",
  description: "I connect the numbers to real business decisions, helping you manage cash flow, plan ahead, and grow with confidence manage cash flow, plan ahead, and grow with confidence."
}];
export default function Section04_Pricing() {
  let e = (0, i.useRef)(null),
    {
      scrollYProgress: r
    } = (0, a.useScroll)({
      target: e,
      offset: ["start start", "end end"]
    }),
    o = (0, n.useTransform)(r, [0, .12], [0, 1]),
    c = (0, n.useTransform)(r, [0, .12], [16, 0]),
    p = (0, n.useTransform)(c, e => `blur(${e}px)`),
    d = (0, n.useTransform)(r, [0, .12], [60, 0]),
    x = (0, n.useTransform)(r, [.02, .18], [-40, 0]),
    m = (0, n.useTransform)(r, [.02, .18], [0, 1]),
    u = (0, n.useTransform)(r, [.05, .22], [40, 0]),
    f = (0, n.useTransform)(r, [.05, .22], [0, 1]),
    h = (0, n.useTransform)(r, [.15, .3], ["100vh", "0px"]),
    g = (0, n.useTransform)(r, [.15, .25], [0, 1]),
    y = (0, n.useTransform)(r, [.3, .45], ["100vh", "0px"]),
    w = (0, n.useTransform)(r, [.3, .4], [0, 1]),
    b = (0, n.useTransform)(r, [.45, .6], ["100vh", "0px"]),
    E = (0, n.useTransform)(r, [.45, .55], [0, 1]),
    v = (0, n.useTransform)(r, [.6, .75], ["100vh", "0px"]),
    j = (0, n.useTransform)(r, [.6, .7], [0, 1]),
    N = [h, y, b, v],
    k = [g, w, E, j];
  return <React.Fragment>{<script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: "Ethan Dymas Accounting Process",
        description: "4-step approach to clear financial management, tax optimization, and sustainable business growth.",
        step: l.map((e, t) => ({
          "@type": "HowToStep",
          position: t + 1,
          name: e.title,
          text: e.description
        }))
      })
    }} />}{<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Inter+Tight:ital,wght@0,100..900;1,100..900&display=swap" />}{<div ref={e} id="process" className="relative w-full h-[350vh] bg-[#E7E7E7] text-[#1202E7] font-inter-tight">{<div className="sticky top-0 w-full h-screen overflow-hidden bg-[#E7E7E7] flex flex-col justify-between py-4 sm:py-8 lg:py-[40px]">{<div style={{
          opacity: o,
          filter: p,
          y: d
        }} className="relative w-[calc(100%-16px)] sm:w-[calc(100%-32px)] md:w-[calc(100%-32px)] lg:w-[calc(100%-96px)] max-w-[1520px] 2xl:max-w-none mx-auto h-full flex flex-col justify-between items-start isolation-isolate px-4 sm:px-8 lg:px-[32px]">{<div style={{
            x: x,
            opacity: m
          }} className="w-full max-w-[650px] shrink-0 pt-4 lg:pt-8 z-10">{<h2 className="font-big-shoulders font-semibold text-[64px] sm:text-[96px] lg:text-[146px] leading-[110%] tracking-[-0.03em] uppercase text-[#1202E7]">MY APPROACH</h2>}</div>}{<div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">{<div className="relative w-full max-w-[540px] h-[480px] flex items-center justify-center pointer-events-auto">{l.map((e, i) => <div style={{
                top: `${20 * i}px`,
                y: N[i],
                opacity: k[i],
                zIndex: 10 + i
              }} className="absolute inset-x-0 w-full h-[400px] bg-[#E7E7E7] border border-[#1101E7] flex flex-col justify-between shadow-2xl rounded-none">{<div className="w-full h-[64px] px-6 flex items-center gap-2 border-b border-[#1101E7] bg-[#E7E7E7]">{<div className="w-4 h-4 rounded-full bg-[#0809F6] shrink-0" />}{<div className="w-4 h-4 rounded-full bg-[#0809F6] shrink-0" />}</div>}{<div className="p-6 sm:p-8 flex flex-col gap-6 flex-1 justify-between bg-[#E7E7E7]">{<span className="font-big-shoulders font-extrabold text-[24px] leading-[110%] tracking-[-0.03em] uppercase text-[#1202E7]">{e.number}</span>}{<div className="flex flex-col gap-3">{<h3 className="font-big-shoulders font-bold text-[32px] sm:text-[40px] lg:text-[44px] leading-[110%] tracking-[-0.03em] text-[#1202E7]">{e.title}</h3>}{<p className="font-inter-tight font-normal text-[16px] sm:text-[18px] lg:text-[20px] leading-[150%] tracking-[-0.01em] text-[#1202E7]/90 line-clamp-3">{e.description}</p>}</div>}</div>}</div>)}</div>}</div>}{<div className="w-full flex justify-end items-center pb-4 lg:pb-8 z-10">{<p style={{
              x: u,
              opacity: f
            }} className="w-full max-w-[593px] font-big-shoulders font-semibold text-[28px] sm:text-[40px] lg:text-[52px] leading-[120%] tracking-[-0.03em] text-right text-[#1202E7]">I help businesses stay financially clear, organized, and prepared for sustainable growth.</p>}</div>}</div>}</div>}</div>}</React.Fragment>;
}
```

### File 5 of 10: /components/templates/accountant-portfolio-landing-page-dymas/Section05_Services.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let l = [{
  id: "chaos",
  title: "From Financial Chaos",
  subtitle: "Accounting, Tax & Advisory",
  imgUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80",
  fanImages: {
    left: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    center: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80",
    right: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80"
  }
}, {
  id: "tax",
  title: "$120K Tax Savings",
  subtitle: "Tax Strategy & Structuring",
  imgUrl: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=1200&q=80",
  fanImages: {
    left: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    center: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=800&q=80",
    right: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80"
  }
}, {
  id: "bookkeeping",
  title: "Streamlined Bookkeeping",
  subtitle: "Automated Bookkeeping",
  imgUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
  fanImages: {
    left: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    center: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    right: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80"
  }
}, {
  id: "accurate",
  title: "Accurate Financial Reporting",
  subtitle: "Audit & Compliance",
  imgUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  fanImages: {
    left: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80",
    center: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    right: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=800&q=80"
  }
}, {
  id: "planning",
  title: "Financial Planning",
  subtitle: "Strategic Growth Planning",
  imgUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
  fanImages: {
    left: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80",
    center: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    right: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=800&q=80"
  }
}, {
  id: "partnership",
  title: "Long-Term Partnership",
  subtitle: "CFO Services & Advisory",
  imgUrl: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
  fanImages: {
    left: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    center: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80",
    right: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
  }
}];
function Comp_R({
  item: e,
  isHovered: i
}) {
  return <div className="relative w-full h-full overflow-hidden bg-[#1202E7]/20 rounded-[2px] flex items-center justify-center">{<div animate={{
      opacity: +!i,
      scale: i ? .94 : 1
    }} transition={{
      duration: .45,
      ease: [.16, 1, .3, 1]
    }} className="absolute inset-0 w-full h-full overflow-hidden">{<img src={e.imgUrl} alt={e.title} referrerPolicy="no-referrer" className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105" />}{<div className="absolute inset-0 bg-[#1202E7]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />}</div>}{<div className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none overflow-hidden">{<div animate={{
        opacity: +!!i,
        rotate: i ? -12 : 0,
        x: i ? "-14%" : "0%",
        scale: i ? 1 : .85
      }} transition={{
        duration: .45,
        ease: [.16, 1, .3, 1]
      }} className="absolute top-[28px] w-[50%] h-[82%] overflow-hidden bg-[#D9D9D9] shadow-[0px_4px_24px_rgba(0,0,0,0.3)] origin-bottom-left z-10 rounded-[2px]">{<img src={e.fanImages.left} alt="Fan Left" referrerPolicy="no-referrer" className="w-full h-full object-cover object-center" />}</div>}{<div animate={{
        opacity: +!!i,
        rotate: 12 * !!i,
        x: i ? "14%" : "0%",
        scale: i ? 1 : .85
      }} transition={{
        duration: .45,
        ease: [.16, 1, .3, 1]
      }} className="absolute top-[28px] w-[50%] h-[82%] overflow-hidden bg-[#D9D9D9] shadow-[0px_4px_24px_rgba(0,0,0,0.3)] origin-bottom-right z-10 rounded-[2px]">{<img src={e.fanImages.right} alt="Fan Right" referrerPolicy="no-referrer" className="w-full h-full object-cover object-center" />}</div>}{<div animate={{
        opacity: +!!i,
        scale: i ? 1 : .9
      }} transition={{
        duration: .4,
        ease: [.16, 1, .3, 1]
      }} className="absolute top-[12px] w-[56%] h-[90%] overflow-hidden bg-[#1202E7]/20 shadow-[0px_8px_32px_rgba(0,0,0,0.35)] z-20 rounded-[2px]">{<img src={e.fanImages.center} alt={e.title} referrerPolicy="no-referrer" className="w-full h-full object-cover object-center" />}</div>}{<div animate={{
        opacity: +!!i,
        scale: i ? 1 : .5
      }} transition={{
        duration: .35,
        ease: [.16, 1, .3, 1]
      }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[64px] h-[64px] bg-[#1202E7] shadow-[0px_4px_28px_rgba(0,0,0,0.4)] rounded-full flex items-center justify-center z-30 border border-white/20">{<ArrowUpRight className="w-[34px] h-[34px] text-white stroke-[2.5]" />}</div>}</div>}</div>;
}
export default function Section05_Services() {
  let [e, a] = (0, i.useState)(null);
  return <React.Fragment>{<script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Client Case Studies & Financial Success Stories by Ethan Dymas",
        description: "Real client results showing tax optimization, revenue growth, and financial clarity.",
        itemListElement: l.map((e, t) => ({
          "@type": "ListItem",
          position: t + 1,
          item: {
            "@type": "CreativeWork",
            name: e.title,
            description: e.subtitle,
            image: e.imgUrl
          }
        }))
      })
    }} />}{<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Inter+Tight:ital,wght@0,100..900;1,100..900&display=swap" />}{<section id="case-studies" className="relative w-full min-h-[1800px] lg:min-h-[3730px] bg-[#E7E7E7] text-[#E7E7E7] font-inter-tight flex justify-center items-start p-0 overflow-hidden selection:bg-[#E7E7E7] selection:text-[#1202E7]" style={{
      backgroundColor: "#E7E7E7"
    }}>{<div className="relative w-[calc(100%-16px)] sm:w-[calc(100%-32px)] md:w-[calc(100%-32px)] lg:w-[calc(100%-96px)] mx-auto min-h-[1800px] lg:min-h-[3730px] bg-[#1202E7] flex flex-col items-end justify-start px-4 sm:px-8 lg:px-[32px] py-[64px] lg:py-[140px] gap-[48px] lg:gap-[96px]" style={{
        backgroundColor: "#1202E7"
      }}>{<div initial={{
          opacity: 0,
          x: 80
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          margin: "-60px"
        }} transition={{
          duration: .8,
          ease: [.16, 1, .3, 1]
        }} className="w-full text-right shrink-0">{<h2 className="font-big-shoulders font-semibold text-[56px] sm:text-[96px] lg:text-[146px] leading-[110%] tracking-[-0.03em] uppercase text-[#E7E7E7] text-right">CASE – STUDIES</h2>}</div>}{<div className="hidden lg:block relative w-full max-w-[1456px] h-[3237px] mx-auto">{<div initial={{
            opacity: .3,
            scale: .95,
            filter: "blur(12px)",
            y: 40
          }} whileInView={{
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            y: 0
          }} viewport={{
            margin: "-50px"
          }} transition={{
            duration: .8,
            ease: [.16, 1, .3, 1]
          }} onMouseEnter={() => a(l[0].id)} onMouseLeave={() => a(null)} className={`absolute left-0 top-0 w-[610px] flex flex-col gap-6 cursor-pointer group transition-all duration-500 ${e === l[0].id ? "z-30" : "z-10"}`}>{<div className="w-[610px] h-[530px]">{<Comp_R item={l[0]} isHovered={e === l[0].id} />}</div>}{<div className="w-full flex flex-row justify-between items-center h-[35px]">{<h3 className="font-big-shoulders font-semibold text-[32px] leading-[110%] tracking-[-0.03em] text-[#E7E7E7]">{l[0].title}</h3>}{<span className="font-inter-tight font-medium text-[18px] leading-[130%] tracking-[-0.01em] text-[#E7E7E7]/80 text-right">{l[0].subtitle}</span>}</div>}</div>}{<div initial={{
            opacity: .3,
            scale: .95,
            filter: "blur(12px)",
            y: 40
          }} whileInView={{
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            y: 0
          }} viewport={{
            margin: "-50px"
          }} transition={{
            duration: .8,
            delay: .1,
            ease: [.16, 1, .3, 1]
          }} onMouseEnter={() => a(l[1].id)} onMouseLeave={() => a(null)} className={`absolute left-[760px] top-[230px] w-[610px] flex flex-col gap-6 cursor-pointer group transition-all duration-500 ${e === l[1].id ? "z-30" : "z-10"}`}>{<div className="w-[610px] h-[530px]">{<Comp_R item={l[1]} isHovered={e === l[1].id} />}</div>}{<div className="w-full flex flex-row justify-between items-center h-[35px]">{<h3 className="font-big-shoulders font-semibold text-[32px] leading-[110%] tracking-[-0.03em] text-[#E7E7E7]">{l[1].title}</h3>}{<span className="font-inter-tight font-medium text-[18px] leading-[130%] tracking-[-0.01em] text-[#E7E7E7]/80 text-right">{l[1].subtitle}</span>}</div>}</div>}{<div initial={{
            opacity: .3,
            scale: .95,
            filter: "blur(12px)",
            y: 40
          }} whileInView={{
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            y: 0
          }} viewport={{
            margin: "-50px"
          }} transition={{
            duration: .8,
            delay: .15,
            ease: [.16, 1, .3, 1]
          }} onMouseEnter={() => a(l[2].id)} onMouseLeave={() => a(null)} className={`absolute left-0 top-[849px] w-[610px] flex flex-col gap-6 cursor-pointer group transition-all duration-500 ${e === l[2].id ? "z-30" : "z-10"}`}>{<div className="w-[610px] h-[530px]">{<Comp_R item={l[2]} isHovered={e === l[2].id} />}</div>}{<div className="w-full flex flex-row justify-between items-center h-[35px]">{<h3 className="font-big-shoulders font-semibold text-[32px] leading-[110%] tracking-[-0.03em] text-[#E7E7E7]">{l[2].title}</h3>}{<span className="font-inter-tight font-medium text-[18px] leading-[130%] tracking-[-0.01em] text-[#E7E7E7]/80 text-right">{l[2].subtitle}</span>}</div>}</div>}{<div initial={{
            opacity: .3,
            scale: .95,
            filter: "blur(12px)",
            y: 40
          }} whileInView={{
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            y: 0
          }} viewport={{
            margin: "-50px"
          }} transition={{
            duration: .8,
            delay: .2,
            ease: [.16, 1, .3, 1]
          }} onMouseEnter={() => a(l[3].id)} onMouseLeave={() => a(null)} className={`absolute right-0 top-[1089px] w-[530px] flex flex-col gap-6 cursor-pointer group transition-all duration-500 ${e === l[3].id ? "z-30" : "z-10"}`}>{<div className="w-[530px] h-[500px]">{<Comp_R item={l[3]} isHovered={e === l[3].id} />}</div>}{<div className="w-full flex flex-row justify-between items-center h-[35px]">{<h3 className="font-big-shoulders font-semibold text-[32px] leading-[110%] tracking-[-0.03em] text-[#E7E7E7]">{l[3].title}</h3>}{<span className="font-inter-tight font-medium text-[18px] leading-[130%] tracking-[-0.01em] text-[#E7E7E7]/80 text-right">{l[3].subtitle}</span>}</div>}</div>}{<div initial={{
            opacity: .3,
            scale: .95,
            filter: "blur(12px)",
            y: 40
          }} whileInView={{
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            y: 0
          }} viewport={{
            margin: "-50px"
          }} transition={{
            duration: .8,
            delay: .25,
            ease: [.16, 1, .3, 1]
          }} onMouseEnter={() => a(l[4].id)} onMouseLeave={() => a(null)} className={`absolute left-1/2 -translate-x-1/2 top-[1868px] w-[720px] flex flex-col items-center gap-6 cursor-pointer group transition-all duration-500 ${e === l[4].id ? "z-30" : "z-20"}`}>{<div className="w-[720px] h-[460px]">{<Comp_R item={l[4]} isHovered={e === l[4].id} />}</div>}{<div className="w-[640px] flex flex-row justify-between items-center h-[35px] px-1">{<h3 className="font-big-shoulders font-semibold text-[32px] leading-[110%] tracking-[-0.03em] text-[#E7E7E7]">{l[4].title}</h3>}{<span className="font-inter-tight font-medium text-[18px] leading-[130%] tracking-[-0.01em] text-[#E7E7E7]/80 text-right">{l[4].subtitle}</span>}</div>}</div>}{<div className="absolute left-0 top-[2648px] w-[1456px] h-[589px] flex flex-row justify-between items-end gap-[562px]">{<div initial={{
              opacity: .3,
              scale: .95,
              filter: "blur(12px)",
              y: 40
            }} whileInView={{
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
              y: 0
            }} viewport={{
              margin: "-50px"
            }} transition={{
              duration: .8,
              delay: .3,
              ease: [.16, 1, .3, 1]
            }} onMouseEnter={() => a(l[5].id)} onMouseLeave={() => a(null)} className={`w-[610px] flex flex-col gap-6 cursor-pointer group transition-all duration-500 ${e === l[5].id ? "z-30" : "z-10"}`}>{<div className="w-[610px] h-[530px]">{<Comp_R item={l[5]} isHovered={e === l[5].id} />}</div>}{<div className="w-full flex flex-row justify-between items-center h-[35px]">{<h3 className="font-big-shoulders font-semibold text-[32px] leading-[110%] tracking-[-0.03em] text-[#E7E7E7]">{l[5].title}</h3>}{<span className="font-inter-tight font-medium text-[18px] leading-[130%] tracking-[-0.01em] text-[#E7E7E7]/80 text-right">{l[5].subtitle}</span>}</div>}</div>}{<div initial={{
              opacity: 0,
              x: 40
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              margin: "-30px"
            }} className="shrink-0">{<TypingCTA text="VIEW MORE" theme="white" />}</div>}</div>}</div>}{<div className="block lg:hidden w-full flex flex-col gap-12 sm:grid sm:grid-cols-2 sm:gap-6">{l.map(i => <div initial={{
            opacity: .3,
            scale: .95,
            filter: "blur(12px)",
            y: 40
          }} whileInView={{
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            y: 0
          }} viewport={{
            margin: "-40px"
          }} transition={{
            duration: .7,
            ease: [.16, 1, .3, 1]
          }} onMouseEnter={() => a(i.id)} onMouseLeave={() => a(null)} className="w-full flex flex-col gap-4 cursor-pointer group">{<div className="w-full h-[320px] sm:h-[380px]">{<Comp_R item={i} isHovered={e === i.id} />}</div>}{<div className="w-full flex flex-row justify-between items-center pt-1">{<h3 className="font-big-shoulders font-semibold text-[24px] sm:text-[28px] leading-[110%] text-[#E7E7E7]">{i.title}</h3>}{<span className="font-inter-tight font-medium text-[14px] sm:text-[16px] text-[#E7E7E7]/80">{i.subtitle}</span>}</div>}</div>)}{<div className="col-span-full pt-6 flex justify-center">{<TypingCTA text="VIEW MORE" theme="white" />}</div>}</div>}</div>}</section>}</React.Fragment>;
}
```

### File 6 of 10: /components/templates/accountant-portfolio-landing-page-dymas/Section06_Content.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let a = ["Accounting", "Tax Strategy", "Financial Clarity", "Bookkeeping", "Financial Reporting"];
function Comp_N() {
  return <div animate={{
    rotate: 360
  }} transition={{
    duration: 30,
    repeat: 1 / 0,
    ease: "linear"
  }} className="relative w-[80px] h-[80px] sm:w-[110px] sm:h-[110px] lg:w-[132px] lg:h-[132px] shrink-0 flex items-center justify-center">{<img src="https://cdn.jiro.build/Dymas/All%20SVG/svg%20icon.svg" alt="Icon" referrerPolicy="no-referrer" className="w-full h-full object-contain" onError={e => {
      e.currentTarget.style.display = "none";
      let t = e.currentTarget.nextElementSibling;
      t && (t.style.display = "block");
    }} />}{<svg className="hidden w-full h-full text-[#1202E7]" viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg">{<circle cx="66" cy="66" r="66" fill="#1202E7" />}{<path d="M66 28C76.5 28 85 36.5 85 47C85 50.2 84.2 53.2 82.8 55.8C88.2 57.5 92 62.5 92 68.5C92 75.4 86.4 81 79.5 81C78.4 81 77.3 80.8 76.3 80.5C73.8 86.1 68.3 90 62 90C53.7 90 47 83.3 47 75C47 73.8 47.1 72.6 47.4 71.5C42.1 69.8 38 64.8 38 58.8C38 51.9 43.6 46.3 50.5 46.3C51.6 46.3 52.7 46.5 53.7 46.8C56.2 41.2 61.7 37.3 68 37.3" fill="#E7E7E7" />}</svg>}</div>;
}
export default function Section06_Content() {
  let e = [...a, ...a, ...a];
  return <React.Fragment>{<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&display=swap" />}{<section id="running" className="relative w-full h-screen min-h-[600px] max-h-[1080px] bg-[#E7E7E7] text-[#1202E7] flex flex-col justify-center items-center overflow-hidden selection:bg-[#1202E7] selection:text-[#E7E7E7]" style={{
      backgroundColor: "#E7E7E7"
    }}>{<div className="w-full overflow-hidden flex items-center py-0">{<div animate={{
          x: ["0%", "-33.3333%"]
        }} transition={{
          duration: 75,
          repeat: 1 / 0,
          ease: "linear"
        }} className="flex flex-row items-center whitespace-nowrap gap-8 sm:gap-12 lg:gap-[40px] shrink-0">{e.map((e, s) => <React.Fragment>{<Comp_N />}{<span className="font-big-shoulders font-semibold text-[80px] sm:text-[120px] lg:text-[172px] leading-[110%] tracking-[-0.03em] text-[#1202E7] uppercase select-none">{e}</span>}</React.Fragment>)}</div>}</div>}</section>}</React.Fragment>;
}
```

### File 7 of 10: /components/templates/accountant-portfolio-landing-page-dymas/Section07_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

let c = [{
      id: "1",
      quote: "Working with Ethan has been a game-changer for our business. He simplified our accounting process, reduced our tax liabilities, and gave us clear financial insights to make better decisions.",
      subquote: "His exceptional professionalism, keen attention to detail, and insightful strategic advice have greatly helped us grow with confidence.",
      author: "James Blackwell",
      title: "Founder & Brand Director",
      imgUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1000&q=80"
    }, {
      id: "2",
      quote: "Ethan transformed our chaotic financial books into a streamlined system within weeks. His tax planning saved us over $120,000 in our first year alone.",
      subquote: "I can focus on expanding our core product line knowing our financial compliance and audit reports are handled flawlessly.",
      author: "Sarah Jenkins",
      title: "CEO, NexaTech Solutions",
      imgUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=80"
    }, {
      id: "3",
      quote: "As a fast-growing retail business, having Ethan as our financial advisor provided the clarity and cash flow confidence we desperately needed.",
      subquote: "His proactive approach and responsiveness make him an indispensable partner for any business aiming for sustainable long-term scale.",
      author: "David Marcus",
      title: "Managing Director, Horizon Group",
      imgUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1000&q=80"
    }],
    d = ["LOQO", "DYMAS", "NEXA", "VERTEX", "HORIZON", "WILLIAMS & CO", "AURA"];
  function x({
    targetNumber: e,
    prefix: s = "",
    suffix: l = "",
    duration: a = 2.2
  }) {
    let [o, c] = useState(0),
      d = useRef(null),
      u = useInView(d, {
        once: !0,
        margin: "-50px"
      });
    return useEffect(() => {
      if (!u) return;
      let t = (0, r.animate)(0, e, {
        duration: a,
        ease: [.16, 1, .3, 1],
        onUpdate(e) {
          c(Math.floor(e));
        }
      });
      return () => t.stop();
    }, [u, e, a]), <span ref={d} className="tabular-nums">{s}{o}{l}</span>;
  }
  function u({
    text: e,
    activeKey: i
  }) {
    let n = e.split(" ");
    return <div className="flex flex-wrap gap-x-[0.28em] gap-y-1">{n.map((e, r) => {
        let l = e.split(""),
          a = n.slice(0, r).reduce((e, t) => e + t.length + 1, 0);
        return <span className="inline-block whitespace-nowrap">{l.map((e, n) => {
            let r = a + n;
            return <motion.span initial={{
              opacity: 0,
              y: 4,
              filter: "blur(4px)"
            }} animate={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)"
            }} transition={{
              duration: .18,
              delay: .015 * r,
              ease: "easeOut"
            }} className="inline-block">{e}</motion.span>;
          })}</span>;
      })}</div>;
  }
  export default (function () {
    let [e, n] = useState(0),
      r = c[e];
    return <React.Fragment>{<script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AccountingService",
          name: "Ethan Dymas Accounting",
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "1200",
            bestRating: "5"
          },
          review: c.map(e => ({
            "@type": "Review",
            author: {
              "@type": "Person",
              name: e.author
            },
            reviewBody: e.quote,
            reviewRating: {
              "@type": "Rating",
              ratingValue: "5"
            }
          }))
        })
      }} />}{<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Inter+Tight:ital,wght@0,100..900;1,100..900&display=swap" />}{<section id="testimonials" className="relative w-full min-h-[1567px] bg-[#E7E7E7] text-[#E7E7E7] font-inter-tight flex justify-center items-start p-0 overflow-hidden selection:bg-[#E7E7E7] selection:text-[#1202E7]" style={{
        backgroundColor: "#E7E7E7"
      }}>{<div className="relative w-[calc(100%-16px)] sm:w-[calc(100%-32px)] md:w-[calc(100%-32px)] lg:w-[calc(100%-96px)] mx-auto min-h-[1567px] bg-[#1202E7] flex flex-col justify-center items-center px-4 sm:px-8 lg:px-[32px] py-[64px] lg:py-[96px] gap-[64px] lg:gap-[120px]" style={{
          backgroundColor: "#1202E7"
        }}>{<div className="w-full max-w-[1456px] 2xl:max-w-none flex flex-col gap-12 lg:gap-16">{<div className="w-full flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 lg:gap-[768px]">{<span className="font-inter-tight font-semibold text-[20px] sm:text-[24px] leading-[130%] tracking-[-0.01em] text-[#E7E7E7]">Testimonials</span>}{<p className="font-inter-tight font-medium text-[18px] sm:text-[24px] leading-[130%] tracking-[-0.01em] text-[#E7E7E7]/80 max-w-[560px]">Trusted by businesses across industries. I help companies stay financially clear, compliant, and ready for sustainable growth.</p>}</div>}{<div className="w-full h-[108px] border-y border-[#E7E7E7]/40 flex items-center overflow-hidden">{<motion.div animate={{
                x: ["0%", "-50%"]
              }} transition={{
                duration: 28,
                repeat: 1 / 0,
                ease: "linear"
              }} className="flex flex-row items-center whitespace-nowrap shrink-0">{[...d, ...d, ...d, ...d].map((e, i) => <div className="w-[246px] h-[108px] flex items-center justify-center border-r border-[#E7E7E7]/40 shrink-0 px-6">{<div className="flex items-center gap-2">{<div className="w-6 h-6 rounded-full border-2 border-[#E7E7E7]/80 flex items-center justify-center">{<div className="w-2 h-2 bg-[#E7E7E7] rounded-full" />}</div>}{<span className="font-big-shoulders font-bold text-[28px] tracking-widest text-[#E7E7E7]/90 uppercase">{e}</span>}</div>}</div>)}</motion.div>}</div>}</div>}{<div className="w-full max-w-[1456px] 2xl:max-w-none flex flex-col items-start gap-[64px] lg:gap-[84px]">{<div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-6 lg:gap-[10px]">{<h2 className="font-big-shoulders font-semibold text-[56px] sm:text-[96px] lg:text-[146px] leading-[110%] tracking-[-0.03em] uppercase text-[#E7E7E7]">THEY SAID IT</h2>}{<o.TypingCTA text="START A PROJECT" href="#contact" theme="white" />}</div>}{<div className="w-full flex flex-col lg:flex-row items-center gap-10 lg:gap-[84px]">{<motion.div initial={{
                opacity: 0,
                scale: .96
              }} animate={{
                opacity: 1,
                scale: 1
              }} transition={{
                duration: .6,
                ease: [.16, 1, .3, 1]
              }} className="w-full lg:w-[468px] h-[360px] sm:h-[440px] lg:h-[490px] shrink-0 overflow-hidden bg-[#D9D9D9] rounded-[2px] shadow-[0px_8px_32px_rgba(0,0,0,0.3)]">{<img src={r.imgUrl} alt={r.author} referrerPolicy="no-referrer" className="w-full h-full object-cover object-center" />}</motion.div>}{<div className="flex-1 w-full flex flex-col justify-between items-start py-2 lg:py-6 gap-8 lg:gap-[64px]">{<div className="w-full flex flex-col gap-6">{<div className="relative w-full min-h-[160px] sm:min-h-[200px]">{<span className="absolute -top-4 -left-2 text-[64px] leading-none text-[#E7E7E7]/30 select-none font-serif">“</span>}{<div className="pl-6 font-big-shoulders font-semibold text-[28px] sm:text-[38px] lg:text-[48px] leading-[120%] tracking-[-0.03em] text-[#E7E7E7]">{<u text={r.quote} activeKey={r.id} />}</div>}</div>}{<motion.p initial={{
                    opacity: 0,
                    y: 10
                  }} animate={{
                    opacity: 1,
                    y: 0
                  }} transition={{
                    duration: .5,
                    delay: .3
                  }} className="font-inter-tight font-normal text-[16px] sm:text-[20px] lg:text-[22px] leading-[140%] tracking-[-0.01em] text-[#E7E7E7]/80">{r.subquote}</motion.p>}</div>}{<div className="w-full h-[1px] bg-[#E7E7E7]/20" />}{<div className="w-full flex flex-row justify-between items-center gap-4">{<motion.div initial={{
                    opacity: 0,
                    x: -15
                  }} animate={{
                    opacity: 1,
                    x: 0
                  }} transition={{
                    duration: .4
                  }} className="flex flex-col gap-1">{<span className="font-big-shoulders font-bold text-[22px] sm:text-[24px] leading-[110%] tracking-[-0.03em] text-[#E7E7E7]">{r.author}</span>}{<span className="font-inter-tight font-normal text-[15px] sm:text-[18px] leading-[130%] tracking-[-0.01em] text-[#E7E7E7]/80">{r.title}</span>}</motion.div>}{<div className="flex flex-row items-center gap-3 shrink-0">{<button onClick={() => {
                      n(e => 0 === e ? c.length - 1 : e - 1);
                    }} aria-label="Previous Testimonial" className="w-[48px] h-[48px] rounded-full bg-[#E7E7E7]/30 border border-[#E7E7E7]/10 flex items-center justify-center text-[#E7E7E7] hover:bg-[#E7E7E7] hover:text-[#1202E7] transition-colors duration-300 cursor-pointer">{<l.ArrowLeft className="w-[22px] h-[22px]" />}</button>}{<button onClick={() => {
                      n(e => e === c.length - 1 ? 0 : e + 1);
                    }} aria-label="Next Testimonial" className="w-[48px] h-[48px] rounded-full bg-[#E7E7E7] shadow-[0px_2px_20px_rgba(0,0,0,0.2)] flex items-center justify-center text-[#1202E7] hover:bg-[#E7E7E7]/80 transition-colors duration-300 cursor-pointer">{<a.ArrowRight className="w-[22px] h-[22px]" />}</button>}</div>}</div>}</div>}</div>}{<div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-[72px] pt-8 lg:pt-12">{<div className="flex flex-col gap-4">{<span className="font-big-shoulders font-bold text-[72px] sm:text-[96px] lg:text-[126px] leading-[110%] tracking-[-0.03em] uppercase text-[#E7E7E7]">{<x targetNumber={250} suffix="+" />}</span>}{<span className="font-inter-tight font-normal text-[18px] sm:text-[20px] leading-[140%] tracking-[-0.01em] text-[#E7E7E7]/90 max-w-[200px]">Businesses & Individuals Served</span>}</div>}{<div className="flex flex-col gap-4">{<span className="font-big-shoulders font-bold text-[72px] sm:text-[96px] lg:text-[126px] leading-[110%] tracking-[-0.03em] uppercase text-[#E7E7E7]">{<x targetNumber={15} suffix="+" />}</span>}{<span className="font-inter-tight font-normal text-[18px] sm:text-[20px] leading-[140%] tracking-[-0.01em] text-[#E7E7E7]/90 max-w-[200px]">Years of Accounting Experience</span>}</div>}{<div className="flex flex-col gap-4">{<span className="font-big-shoulders font-bold text-[72px] sm:text-[96px] lg:text-[126px] leading-[110%] tracking-[-0.03em] uppercase text-[#E7E7E7]">{<x targetNumber={98} suffix="%" />}</span>}{<span className="font-inter-tight font-normal text-[18px] sm:text-[20px] leading-[140%] tracking-[-0.01em] text-[#E7E7E7]/90 max-w-[200px]">Client satisfaction rate achieved</span>}</div>}{<div className="flex flex-col gap-4">{<span className="font-big-shoulders font-bold text-[72px] sm:text-[96px] lg:text-[126px] leading-[110%] tracking-[-0.03em] uppercase text-[#E7E7E7]">{<x targetNumber={25} prefix="$" suffix="M+" />}</span>}{<span className="font-inter-tight font-normal text-[18px] sm:text-[20px] leading-[140%] tracking-[-0.01em] text-[#E7E7E7]/90 max-w-[200px]">In Client Tax Savings Achieved</span>}</div>}</div>}</div>}</div>}</section>}</React.Fragment>;
  });
```

### File 8 of 10: /components/templates/accountant-portfolio-landing-page-dymas/Section08_Works.tsx

```tsx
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
  let [e, a] = (0, i.useState)("one-time"),
    [p, d] = (0, i.useState)(!1),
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
```

### File 9 of 10: /components/templates/accountant-portfolio-landing-page-dymas/Section09_Pricing.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let l = [{
  id: "post-1",
  title: "TAX PLANNING THAT SAVES YOU EVEN MORE MONEY",
  category: "[ TAX PLANNING ]",
  primaryImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80",
  hoverImage: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80"
}, {
  id: "post-2",
  title: "WHY ACCURATE BOOKKEEPING REALLY MATTERS",
  category: "[ BOOKKEEPING ]",
  primaryImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
  hoverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80"
}, {
  id: "post-3",
  title: "READING YOUR FINANCIAL NUMBERS EASILY",
  category: "[ FINANCIAL INSIGHTS ]",
  primaryImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80",
  hoverImage: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80"
}];
function Comp_R({
  text: e,
  animKey: i
}) {
  let a = e.split("");
  return <h3 className="font-big-shoulders font-bold text-[32px] sm:text-[36px] lg:text-[40px] leading-[120%] tracking-[-0.03em] text-[#1202E7] uppercase flex flex-wrap">{a.map((e, a) => <span initial={{
      opacity: 0,
      x: -8
    }} animate={{
      opacity: 1,
      x: 0
    }} transition={{
      duration: .16,
      delay: .018 * a,
      ease: "easeOut"
    }} className="inline-block whitespace-pre">{" " === e ? " " : e}</span>)}</h3>;
}
function Comp_O({
  post: e,
  index: n
}) {
  let [l, c] = (0, i.useState)(!1),
    [p, d] = (0, i.useState)(0);
  return <article initial={{
    opacity: 0,
    y: 80
  }} whileInView={{
    opacity: 1,
    y: 0
  }} viewport={{
    once: !0,
    amount: .15
  }} transition={{
    duration: .65,
    delay: .2 * n,
    ease: [.16, 1, .3, 1]
  }} onMouseEnter={() => {
    c(!0), d(e => e + 1);
  }} onMouseLeave={() => {
    c(!1);
  }} onClick={() => d(e => e + 1)} className="box-border flex flex-col justify-between p-[24px] bg-[#E7E7E7] border border-[#1101E7] w-full min-h-[466px] cursor-pointer transition-colors duration-300 select-none overflow-hidden">{<div className="w-full min-h-[96px]">{<Comp_R text={e.title} animKey={`${e.id}-${p}`} />}</div>}{<div className="flex flex-row justify-between items-end w-full h-[160px] pt-4">{<span className="font-inter-tight font-semibold text-[18px] leading-[110%] tracking-[-0.01em] uppercase text-[#1202E7]/80 self-end pb-1">{e.category}</span>}{<div className="relative w-[150px] h-[160px] overflow-hidden bg-[#D1D1D1] shrink-0">{<div className="absolute inset-0 z-0 w-full h-full">{<default src={e.primaryImage} alt={e.title} fill={!0} className="object-cover" referrerPolicy="no-referrer" sizes="150px" />}</div>}{<div initial={{
          y: "-100%"
        }} animate={{
          y: l ? "0%" : "-100%"
        }} transition={{
          duration: 1.15,
          ease: [.16, 1, .3, 1]
        }} className="absolute inset-0 z-10 w-full h-full">{<default src={e.hoverImage} alt={`${e.title} hover slider`} fill={!0} className="object-cover" referrerPolicy="no-referrer" sizes="150px" />}</div>}</div>}</div>}</article>;
}
export default function Section09_Pricing() {
  return <React.Fragment>{<script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Ethan Dymas Financial Insights & Articles",
        description: "Expert financial advice, tax planning tips, and accounting strategies for business owners.",
        blogPost: l.map(e => ({
          "@type": "BlogPosting",
          headline: e.title,
          genre: e.category,
          author: {
            "@type": "Person",
            name: "Ethan Dymas"
          },
          image: e.primaryImage
        }))
      })
    }} />}{<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Inter+Tight:ital,wght@0,100..900;1,100..900&display=swap" />}{<section id="blogs" className="w-full bg-[#E7E7E7] text-[#1202E7] flex justify-center items-start p-0" style={{
      backgroundColor: "#E7E7E7"
    }}>{<div className="relative w-[calc(100%-16px)] sm:w-[calc(100%-32px)] md:w-[calc(100%-32px)] lg:w-[calc(100%-96px)] max-w-[1520px] 2xl:max-w-none mx-auto flex flex-col justify-between items-start pt-[84px] pb-[48px] px-4 sm:px-8 lg:px-[32px] gap-[64px] lg:gap-[96px] min-h-[811px]">{<div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-10">{<h2 className="font-big-shoulders font-semibold text-[64px] sm:text-[96px] lg:text-[146px] leading-[110%] tracking-[-0.03em] uppercase text-[#1202E7] m-0">BLOGS & ARTICLES</h2>}{<TypingCTA text="VIEW MORE" href="#blogs" theme="blue" />}</div>}{<div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] items-stretch">{l.map((e, i) => <Comp_O post={e} index={i} />)}</div>}</div>}</section>}</React.Fragment>;
}
```

### File 10 of 10: /components/templates/accountant-portfolio-landing-page-dymas/Section10_Footer.tsx

```tsx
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
  let [e, l] = (0, i.useState)({}),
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
```

### Install Dependencies:
(no external dependencies required)

### Update /app/page.tsx:

Replace the contents of /app/page.tsx with:

```tsx
"use client";

import Section01_HeaderHero from "@/components/templates/accountant-portfolio-landing-page-dymas/Section01_HeaderHero";
import Section02_Testimonials from "@/components/templates/accountant-portfolio-landing-page-dymas/Section02_Testimonials";
import Section03_Works from "@/components/templates/accountant-portfolio-landing-page-dymas/Section03_Works";
import Section04_Pricing from "@/components/templates/accountant-portfolio-landing-page-dymas/Section04_Pricing";
import Section05_Services from "@/components/templates/accountant-portfolio-landing-page-dymas/Section05_Services";
import Section06_Content from "@/components/templates/accountant-portfolio-landing-page-dymas/Section06_Content";
import Section07_Testimonials from "@/components/templates/accountant-portfolio-landing-page-dymas/Section07_Testimonials";
import Section08_Works from "@/components/templates/accountant-portfolio-landing-page-dymas/Section08_Works";
import Section09_Pricing from "@/components/templates/accountant-portfolio-landing-page-dymas/Section09_Pricing";
import Section10_Footer from "@/components/templates/accountant-portfolio-landing-page-dymas/Section10_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_Testimonials />
      <Section03_Works />
      <Section04_Pricing />
      <Section05_Services />
      <Section06_Content />
      <Section07_Testimonials />
      <Section08_Works />
      <Section09_Pricing />
      <Section10_Footer />
    </main>
  );
}

```

### Rules:
- Copy each file EXACTLY as provided
- Do NOT modify, refactor, or rename anything
- Do NOT change any Tailwind classes
- Do NOT add features or "improvements"
- Just create the 10 files and update page.tsx