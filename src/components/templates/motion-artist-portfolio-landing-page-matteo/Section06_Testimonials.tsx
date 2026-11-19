// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useCallback } from "react";
function Comp_A({
  images: e,
  maxCards: n = 8,
  distanceThreshold: o = 55,
  cardWidth: c = 180,
  cardHeight: d = 120,
  className: Comp_P = "",
  children: Comp_X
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
      }, 300), f.current) && Math.hypot(r - f.current.Comp_X, l - f.current.y) < o) return;
      f.current = {
        Comp_X: r,
        y: l
      };
      let Comp_A = e[g.current % e.length];
      g.current += 1, h.current += 1;
      let c = 16 * Math.random() - 8,
        d = {
          id: h.current,
          Comp_X: r,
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
  }, []), <div ref={v} onMouseMove={b} onMouseLeave={w} className={`relative w-full h-full ${Comp_P}`}>{<div className="absolute inset-0 pointer-events-none overflow-hidden z-30">{<AnimatePresence>{u.map(e => <div initial={{
          opacity: 0,
          scale: .5,
          rotate: e.rotation - 6,
          Comp_X: e.Comp_X - c / 2,
          y: e.y - d / 2
        }} animate={{
          opacity: 1,
          scale: 1,
          rotate: e.rotation,
          Comp_X: e.Comp_X - c / 2,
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
        }} className="rounded-[6px] overflow-hidden bg-[#0A0D10] shadow-[0_4px_16px_rgba(0,0,0,0.25)]">{<div className="relative w-full h-full">{<default src={e.src} alt="Portfolio preview" fill={!0} unoptimized={!0} sizes="200px" className="object-cover object-center" referrerPolicy="no-referrer" />}</div>}</div>)}</AnimatePresence>}</div>}{Comp_X}</div>;
}
let n = [{
    id: "exp",
    description: "Years of experience creating motion visuals and animations for global brands.",
    number: "12+",
    label: "YEARS EXPERIENCE"
  }, {
    id: "sat",
    description: "Clients love my work for its creativity, quality, and visual impact.",
    number: "96%",
    label: "CLIENT SATISFACTION",
    isInitiallyActive: !0
  }, {
    id: "growth",
    description: "Average increase in audience engagement through motion visuals.",
    number: "3.7X",
    label: "ENGAGEMENT GROWTH"
  }, {
    id: "clients",
    description: "Happy clients including brands, agencies, and creators worldwide.",
    number: "120+",
    label: "HAPPY CLIENTS"
  }],
  o = ["https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%207.avif", "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop", "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%204.avif", "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop", "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%206.avif", "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=800&auto=format&fit=crop", "https://cdn.jiro.build/Photographer%20Portfolio/videos/Video%208.avif"],
  c = {
    hidden: {
      opacity: 0,
      filter: "blur(10px)",
      y: 3
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        duration: .35,
        ease: [.22, 1, .36, 1]
      }
    }
  },
  d = {
    hidden: {
      opacity: 1
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: .014,
        delayChildren: .05
      }
    }
  };
function Comp_P({
  text: e,
  className: i,
  colorClass: s
}) {
  let l = e.split(" ");
  return <span className={i}>{l.map((e, i) => <span className="inline-block whitespace-nowrap mr-[0.24em]">{e.split("").map((e, i) => <span variants={c} className={`inline-block ${s || ""}`}>{e}</span>)}</span>)}</span>;
}
function Comp_X({
  value: e,
  isOrange: i,
  hoverTrigger: s
}) {
  let l = e.split("");
  return <div className="flex flex-row items-baseline font-big-shoulders font-[900] uppercase text-[64px] sm:text-[76px] lg:text-[86px] leading-[100%] select-none tracking-tight transition-colors duration-300" style={{
    fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
    fontWeight: 900,
    lineHeight: "100%",
    color: i ? "#FD4F04" : "#F3EDED"
  }}>{l.map((e, i) => <div className="relative h-[1em] overflow-hidden inline-flex items-center justify-center">{<span initial={{
        y: i % 2 == 1 ? "-100%" : "100%"
      }} animate={{
        y: "0%"
      }} transition={{
        duration: .65,
        delay: .04 * i,
        ease: [.16, 1, .3, 1]
      }} className="inline-block">{e}</span>}</div>)}</div>;
}
export default function Section06_Testimonials() {
  let [e, s] = React.useState(null),
    [l, c] = React.useState({}),
    u = {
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
  return <section id="metrics" className="relative z-30 w-full h-auto bg-[#01070B] text-[#F3EDED] overflow-hidden select-none py-[96px]" style={{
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
    }} />}{<Comp_A images={o} className="w-full h-auto flex justify-center items-center">{<div initial="hidden" whileInView="visible" viewport={{
        once: !1,
        amount: .2
      }} className="w-full h-auto flex flex-col justify-between items-start px-6 sm:px-10 lg:px-[64px] box-border gap-[72px]">{<div variants={{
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
        }} className="w-full flex flex-col lg:flex-row justify-between items-start gap-6 lg:gap-[64px]">{<div className="shrink-0 pt-2 lg:pt-3">{<span className="font-geist font-medium text-[15px] sm:text-[16px] leading-[120%] uppercase text-[#FC6003] tracking-wider" style={{
              color: "#FC6003"
            }}>WHY CHOOSE ME</span>}</div>}{<div className="w-full max-w-[1274px] flex flex-col items-start gap-[28px] lg:gap-[32px]">{<h2 variants={d} initial="hidden" whileInView="visible" viewport={{
              once: !1,
              amount: .2
            }} className="font-big-shoulders font-[900] text-[36px] sm:text-[46px] md:text-[52px] lg:text-[58px] leading-[110%] tracking-tight" style={{
              fontFamily: "'Big Shoulders Display', 'Big Shoulders', sans-serif",
              fontWeight: 900
            }}>{<span className="inline-block w-[40px] sm:w-[70px] lg:w-[110px]" aria-hidden="true" />}{<Comp_P text="I create stunning motion visuals and animations focused on" colorClass="text-[#F3EDED]" />} {<Comp_P text="creativity, storytelling," colorClass="text-[rgba(243,237,237,0.40)]" />} {<Comp_P text="and detail, help brands bring" colorClass="text-[#F3EDED]" />} {<Comp_P text="their ideas to life." colorClass="text-[rgba(243,237,237,0.40)]" />}</h2>}{<div className="flex flex-row items-center gap-[12px]">{<div className="w-[18px] sm:w-[20px] h-[18px] sm:h-[20px] shrink-0" style={{
                backgroundColor: "#FD4F04"
              }} />}{<span className="font-geist font-normal text-[16px] sm:text-[18px] lg:text-[20px] leading-[140%] text-[rgba(243,237,237,0.90)]">[ BASED IN MONTREAL, CANADA // WORKING GLOBALLY ]</span>}</div>}</div>}</div>}{<div variants={{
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
        }} className="w-full max-w-[1472px] mx-auto h-auto lg:h-[480px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[rgba(243,237,237,0.20)] overflow-hidden rounded-[2px]" style={{
          borderColor: "rgba(243, 237, 237, 0.20)"
        }}>{n.map((i, Comp_A) => <div variants={u} onMouseEnter={() => {
            s(Comp_A), c(e => ({
              ...e,
              [i.id]: (e[i.id] || 0) + 1
            }));
          }} onMouseLeave={() => s(null)} className={`flex flex-col justify-between items-start p-6 sm:p-8 lg:p-[32px] box-border transition-colors duration-300 cursor-pointer bg-[#01070B] hover:bg-[rgba(252,96,3,0.03)] h-full min-h-[300px] lg:min-h-0 lg:h-[478px] ${0 !== Comp_A ? "border-t sm:border-t-0 lg:border-t-0" : ""} ${Comp_A % 2 != 0 ? "sm:border-l sm:border-[rgba(243,237,237,0.20)] lg:border-l" : ""} ${Comp_A >= 2 ? "sm:border-t sm:border-[rgba(243,237,237,0.20)] lg:border-t-0" : ""} ${0 !== Comp_A ? "lg:border-l lg:border-[rgba(243,237,237,0.20)]" : ""}`}>{<div className="w-full">{<p className="font-geist font-normal text-[17px] sm:text-[18px] lg:text-[20px] leading-[140%] text-[rgba(243,237,237,0.90)]" style={{
                fontFamily: "Geist, sans-serif",
                fontWeight: 400,
                lineHeight: "140%",
                color: "rgba(243, 237, 237, 0.90)"
              }}>{i.description}</p>}</div>}{<div className="w-full flex flex-col items-start gap-[16px] sm:gap-[24px] lg:gap-[32px] mt-16 sm:mt-20 lg:mt-0">{<Comp_X value={i.number} isOrange={e === Comp_A} hoverTrigger={l[i.id] || 0} />}{<span className="font-geist font-medium text-[17px] sm:text-[19px] lg:text-[22px] leading-[140%] uppercase tracking-wide text-[rgba(243,237,237,0.90)]" style={{
                fontFamily: "Geist, sans-serif",
                fontWeight: 500,
                lineHeight: "140%",
                color: "rgba(243, 237, 237, 0.90)"
              }}>{i.label}</span>}</div>}</div>)}</div>}</div>}</Comp_A>}</section>;
}