// @ts-nocheck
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
  let [e, a] = React.useState(null);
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