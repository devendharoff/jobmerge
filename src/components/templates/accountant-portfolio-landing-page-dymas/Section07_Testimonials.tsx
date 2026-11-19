// @ts-nocheck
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
      let t = framerMotion.animate(0, e, {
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