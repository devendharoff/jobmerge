// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useCallback } from "react";
function Comp_A({
  images: e,
  maxCards: n = 8,
  distanceThreshold: o = 55,
  cardWidth: c = 180,
  cardHeight: d = 120,
  className: p = "",
  children: x
}) {
  let [u, m] = React.useState([]),
    f = React.useRef(null),
    h = React.useRef(0),
    g = React.useRef(0),
    v = React.useRef(null),
    y = React.useRef(null),
    b = React.useCallback(t => {
      if (!v.current || 0 === e.length) return;
      let i = t.target;
      if (i && i.closest('button, a, input, textarea, select, [role="button"]')) {
        m([]), f.current = null, y.current && clearTimeout(y.current);
        return;
      }
      let s = v.current.getBoundingClientRect(),
        r = t.clientX - s.left,
        l = t.clientY - s.top;
      if ((y.current && clearTimeout(y.current), y.current = setTimeout(() => {
        m([]), f.current = null;
      }, 300), f.current) && Math.hypot(r - f.current.x, l - f.current.y) < o) return;
      f.current = {
        x: r,
        y: l
      };
      let Comp_A = e[g.current % e.length];
      g.current += 1, h.current += 1;
      let c = 16 * Math.random() - 8,
        d = {
          id: h.current,
          x: r,
          y: l,
          rotation: c,
          src: Comp_A
        };
      m(e => [...e.slice(-(n - 1)), d]);
    }, [e, o, n]),
    w = React.useCallback(() => {
      f.current = null, y.current && clearTimeout(y.current), m([]);
    }, []);
  return React.useEffect(() => () => {
    y.current && clearTimeout(y.current);
  }, []), <div ref={v} onMouseMove={b} onMouseLeave={w} className={`relative w-full h-full ${p}`}>{<div className="absolute inset-0 pointer-events-none overflow-hidden z-30">{<AnimatePresence>{u.map(e => <div initial={{
          opacity: 0,
          scale: .5,
          rotate: e.rotation - 6,
          x: e.x - c / 2,
          y: e.y - d / 2
        }} animate={{
          opacity: 1,
          scale: 1,
          rotate: e.rotation,
          x: e.x - c / 2,
          y: e.y - d / 2,
          transition: {
            type: "spring",
            stiffness: 420,
            damping: 26
          }
        }} exit={{
          opacity: 0,
          scale: .8,
          filter: "blur(2px)",
          transition: {
            duration: .28,
            ease: "easeOut"
          }
        }} style={{
          position: "absolute",
          width: c,
          height: d,
          transformOrigin: "center center"
        }} className="rounded-[6px] overflow-hidden bg-[#0A0D10] shadow-[0_4px_16px_rgba(0,0,0,0.25)]">{<div className="relative w-full h-full">{<default src={e.src} alt="Portfolio preview" fill={!0} unoptimized={!0} sizes="200px" className="object-cover object-center" referrerPolicy="no-referrer" />}</div>}</div>)}</AnimatePresence>}</div>}{x}</div>;
}
let n = [{
    number: "1.",
    title: "DISCOVERY",
    description: "I explore your ideas, project goals, and visual style in depth to ensure a perfect fit."
  }, {
    number: "2.",
    title: "PLANNING",
    description: "I thoroughly analyze your brief to develop a clear, focused concept and strategic direction."
  }, {
    number: "3.",
    title: "PRODUCTION",
    description: "I design and animate with precision, bringing the approved concept to vibrant life."
  }, {
    number: "4.",
    title: "DELIVERY",
    description: "I meticulously refine every detail and deliver polished, high-quality final motion visuals."
  }],
  o = ["https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%204.avif", "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop", "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%206.avif", "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop", "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%208.avif", "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop", "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%207.avif"];
export default function Section04_Testimonials() {
  let [e, s] = React.useState(null),
    l = {
      hidden: {
        opacity: 0,
        y: 60
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: .75,
          ease: [.22, 1, .36, 1]
        }
      }
    };
  return <section id="process" className="relative z-30 w-full min-h-screen h-auto lg:h-screen lg:min-h-[850px] bg-[#01070B] text-[#F3EDED] overflow-hidden select-none flex justify-center items-center py-[64px] lg:py-0" style={{
    backgroundColor: "#01070B"
  }}>{<style dangerouslySetInnerHTML={{
      __html: `
          @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Big+Shoulders+Text:wght@700;900&family=Geist:wght@300;400;500;600;700&display=swap');
          
          .font-big-shoulders {
            font-family: 'Big Shoulders Display', 'Big Shoulders', sans-serif;
            font-optical-sizing: auto;
          }
          .font-geist {
            font-family: 'Geist', -apple-system, BlinkMacSystemFont, sans-serif;
          }
        `
    }} />}{<Comp_A images={o} className="h-full flex items-center justify-center">{<div initial="hidden" whileInView="visible" viewport={{
        once: !1,
        amount: .2
      }} className="w-full h-full flex flex-col justify-between items-start px-6 sm:px-10 lg:px-[64px] pt-[64px] pb-[48px] lg:pb-[40px] box-border gap-[40px] md:gap-[72px] lg:gap-[72px]">{<div variants={{
          hidden: {
            opacity: 0,
            y: -40
          },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: .75,
              ease: [.16, 1, .3, 1]
            }
          }
        }} className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 sm:gap-6 lg:gap-[40px] shrink-0">{<div className="flex flex-col items-start gap-[10px] sm:gap-[16px] lg:gap-[22px] max-w-[500px]">{<span className="font-geist font-medium text-[14px] sm:text-[15px] lg:text-[16px] leading-[120%] uppercase text-[#FC6003] tracking-wider" style={{
              color: "#FC6003"
            }}>WORK PROCESS</span>}{<h2 className="font-big-shoulders font-[900] uppercase text-[#F3EDED] tracking-tight leading-none text-[44px] sm:text-[64px] lg:text-[86px]" style={{
              fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
              fontWeight: 900,
              lineHeight: "100%"
            }}>HOW I WORK</h2>}</div>}{<div className="max-w-[475px]">{<p className="font-geist font-normal text-[15px] sm:text-[18px] lg:text-[22px] leading-[140%] text-[rgba(243,237,237,0.90)]">A simple process designed to turn your ideas into impactful motion visuals, from concept to final delivery.</p>}</div>}</div>}{<div variants={{
          hidden: {
            opacity: 0
          },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: .16,
              delayChildren: .25
            }
          }
        }} className="w-full flex-1 h-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[rgba(243,237,237,0.20)] overflow-hidden rounded-[2px]" style={{
          borderColor: "rgba(243, 237, 237, 0.20)"
        }}>{n.map((i, Comp_A) => {
            let n = e === Comp_A;
            return <div variants={l} onMouseEnter={() => s(Comp_A)} onMouseLeave={() => s(null)} className={`relative flex flex-col justify-between items-start p-6 sm:p-8 lg:p-[32px] box-border transition-colors duration-300 cursor-pointer h-full ${0 !== Comp_A ? "lg:border-l lg:border-[rgba(243,237,237,0.20)]" : ""} ${Comp_A % 2 != 0 ? "sm:border-l sm:border-[rgba(243,237,237,0.20)] lg:border-l" : ""} ${Comp_A >= 2 ? "border-t sm:border-t-0 border-[rgba(243,237,237,0.20)]" : ""}`} style={{
              backgroundColor: n ? "#FD4F04" : "#01070B",
              minHeight: "280px"
            }}>{<div className="w-full flex justify-start items-start">{<span className="font-big-shoulders font-[900] tracking-tight text-[48px] sm:text-[54px] lg:text-[58px] leading-[110%] transition-colors duration-300" style={{
                  fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                  fontWeight: 900,
                  color: n ? "#01070B" : "#F3EDED"
                }}>{i.number}</span>}</div>}{<div className="w-full flex flex-col items-start gap-[16px] lg:gap-[24px] mt-16 sm:mt-24 lg:mt-0">{<h3 className="font-big-shoulders font-[900] tracking-tight uppercase text-[34px] sm:text-[38px] lg:text-[42px] leading-[110%] transition-colors duration-300" style={{
                  fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
                  fontWeight: 900,
                  color: n ? "#01070B" : "#F3EDED"
                }}>{i.title}</h3>}{<p className="font-geist font-normal text-[16px] sm:text-[18px] lg:text-[20px] leading-[140%] transition-colors duration-300" style={{
                  color: n ? "rgba(1, 7, 11, 0.85)" : "rgba(243, 237, 237, 0.90)"
                }}>{i.description}</p>}</div>}</div>;
          })}</div>}</div>}</Comp_A>}</section>;
}