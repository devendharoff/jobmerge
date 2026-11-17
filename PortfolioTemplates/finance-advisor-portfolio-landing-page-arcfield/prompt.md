## Add Template: Finance Advisor Portfolio Landing Page Arcfield

### File 1 of 11: /components/templates/finance-advisor-portfolio-landing-page-arcfield/Section01_HeaderHero.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

let r = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap",
    a = "https://cdn.jiro.build/Arcfield/image/h1.png",
    n = "https://cdn.jiro.build/Arcfield/image/h4.png",
    l = ["https://cdn.jiro.build/Arcfield/image/av1.png", "https://cdn.jiro.build/Arcfield/image/av2.png", "https://cdn.jiro.build/Arcfield/image/av3.png", "https://cdn.jiro.build/Arcfield/image/av4.png"],
    i = [{
      label: "Home",
      href: "#home"
    }, {
      label: "Services",
      href: "#services"
    }, {
      label: "About us",
      href: "#about"
    }, {
      label: "Insights",
      href: "#results"
    }],
    o = [{
      label: "Platform",
      href: "#platform"
    }, {
      label: "Case studies",
      href: "#results"
    }, {
      label: "Pricing",
      href: "#pricing"
    }, {
      label: "FAQ",
      href: "#faq"
    }],
    d = [{
      month: "Jun",
      height: 38,
      from: .25,
      to: .12
    }, {
      month: "Jul",
      height: 52,
      from: .33,
      to: .17
    }, {
      month: "Aug",
      height: 46,
      from: .41,
      to: .22
    }, {
      month: "Sep",
      height: 62,
      from: .49,
      to: .27
    }, {
      month: "Oct",
      height: 58,
      from: .57,
      to: .32
    }, {
      month: "Nov",
      height: 74,
      from: .65,
      to: .37
    }, {
      month: "Dec",
      height: 96,
      from: 0,
      to: 0
    }],
    c = [{
      label: "Diagnostic",
      value: "$6,800",
      color: "#6C4DF5"
    }, {
      label: "Forecasting",
      value: "$14,200",
      color: "#1FB988"
    }, {
      label: "Rollout",
      value: "$15,400",
      color: "#FF6F4F"
    }],
    x = [{
      index: "02",
      title: "Finance Ops",
      lines: ["Close the books in", "days, not weeks"],
      img: "https://cdn.jiro.build/Arcfield/image/h2.png"
    }, {
      index: "03",
      title: "Automation",
      lines: ["Fewer spreadsheets,", "faster answers"],
      img: "https://cdn.jiro.build/Arcfield/image/h3.png"
    }],
    p = "linear-gradient(90deg, transparent 0%, #000 34%)",
    h = "linear-gradient(90deg, transparent 0%, #000 45%)";
  function m() {
    let e = L(),
      r = e >= 768,
      a = e / E,
      [n, l] = useState(!1),
      [d, c] = useState(!1);
    return (useEffect(() => {
      let e = () => l(window.scrollY > 40);
      return e(), window.addEventListener("scroll", e, {
        passive: !0
      }), () => window.removeEventListener("scroll", e);
    }, []), useEffect(() => {
      r && c(!1);
    }, [r]), r) ? <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center overflow-x-clip font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{<div className="shrink-0" style={{
        width: E,
        transform: `scale(${a})`,
        transformOrigin: "top center"
      }}>{<nav className={`pointer-events-auto mx-auto flex items-center justify-between rounded-full border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${n ? "mt-3 w-[1384px] border-white/80 bg-white/75 py-[8px] pl-[24px] pr-[8px] shadow-[0_16px_36px_-12px_rgba(56,36,102,0.18)] backdrop-blur-[14px]" : "mt-[37px] w-[1352px] border-transparent bg-transparent py-0 pl-0 pr-0"}`}>{<I />}{<div className="flex items-center gap-[52px]">{i.map(e => <a href={e.href} className="group relative text-[15px] font-medium leading-[1.4] tracking-[-0.075px]">{<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">{e.label}</span>}</a>)}{<div className="group relative">{<button type="button" className="flex items-center gap-1 text-[15px] font-medium leading-[1.4] tracking-[-0.075px]">Pages{<H className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />}</button>}{<div className="invisible absolute left-1/2 top-full z-10 w-[200px] -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">{<div className="rounded-[20px] border border-[#ECE7F3] bg-white p-2 shadow-[0_24px_48px_-12px_rgba(56,36,102,0.2)] backdrop-blur-[14px]">{o.map(e => <a href={e.href} className="block rounded-[14px] px-4 py-[10px] text-[14px] font-medium transition-colors hover:bg-[#F3EFFB] hover:text-[#6C4DF5]">{e.label}</a>)}</div>}</div>}</div>}</div>}{<M label="Book a call" href="#contact" className="gap-[14px] bg-[#92F0CF] py-[17px] pl-[30px] pr-[26px] text-[15px] font-medium leading-[1.4] tracking-[-0.075px] text-[#1D1630]" trailing={<R className="relative w-[18px] h-[18px] transition-[transform,color] duration-300 group-hover:-rotate-45 group-hover:text-white" />} />}</nav>}</div>}</header> : <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{<div className={`rounded-[24px] border transition-all duration-500 ${n || d ? "border-white/80 bg-white/[0.85] shadow-[0_16px_36px_-12px_rgba(56,36,102,0.2)] backdrop-blur-[14px]" : "border-transparent bg-transparent"}`}>{<div className="flex h-[56px] items-center justify-between pl-4 pr-2">{<I />}{<button type="button" aria-label={d ? "Close menu" : "Open menu"} aria-expanded={d} onClick={() => c(e => !e)} className="flex w-[44px] h-[44px] items-center justify-center rounded-full bg-[#92F0CF] text-[#1D1630] transition-transform active:scale-95">{<q open={d} className="w-[22px] h-[22px]" />}</button>}</div>}{<div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${d ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>{<div className="overflow-hidden">{<div className="flex flex-col gap-1 px-4 pb-5 pt-1">{[...i, ...o].map(e => <a href={e.href} onClick={() => c(!1)} className="rounded-[14px] px-3 py-[10px] text-[16px] font-medium transition-colors active:bg-[#F3EFFB]">{e.label}</a>)}{<M label="Book a call" href="#contact" onClick={() => c(!1)} className="mt-2 justify-center gap-3 bg-[#92F0CF] py-[15px] text-[15px] font-medium text-[#1D1630]" trailing={<R className="relative w-[18px] h-[18px] group-hover:text-white" />} />}</div>}</div>}</div>}</div>}</header>;
  }
  function u() {
    let [e, r] = useState(!1);
    return useEffect(() => {
      let e = window.setTimeout(() => r(!0), 50);
      return () => window.clearTimeout(e);
    }, []), <$ height={1062}>{<div className="overflow-hidden rounded-[28px]" style={{
        ...D(12, 12, 1416, 1050),
        backgroundImage: "linear-gradient(90deg, rgba(245,242,250,0.94) 0%, rgba(244,239,248,0.72) 38%, rgba(244,239,248,0) 62%), linear-gradient(180deg, #B9B6C8 0%, #D9C2C8 42%, #F2CDB9 72%, #F7C3A4 100%)"
      }}>{<div className="overflow-hidden" style={D(668, 0, 748, 1050)}>{<div className="absolute inset-0" style={{
            maskImage: p,
            WebkitMaskImage: p
          }}>{<O src={a} alt="Arcfield advisor portrait" className="object-cover transition-transform duration-[1800ms] ease-[cubic-bezier(0.16,1,0.3,1)]" style={{
              ...D(-260, 0, 1008, 1050),
              transform: e ? "scale(1)" : "scale(1.06)"
            }} />}</div>}{<A delay={500} style={D(482, 381, 236, 288)}>{<w />}</A>}</div>}{<div className="flex flex-col items-start gap-[30px]" style={D(52, 150)}>{<A>{<f />}</A>}{<A delay={200}>{<h1 className="whitespace-nowrap text-[66px] font-medium leading-[1.1] tracking-[-1.65px]">Clearer numbers.{<br />}{<span className="bg-[linear-gradient(90deg,#6C4DF5_0%,#C04FC0_62%,#FF6F4F_100%)] bg-clip-text text-transparent">Bolder growth.</span>}</h1>}</A>}{<A delay={300}>{<p className="w-[450px] text-[18px] leading-[1.9] tracking-[-0.09px] text-[#4E4760]">We help growing companies turn scattered numbers into confident plans through fractional CFO advisory and smart finance automation.</p>}</A>}{<A delay={400} className="flex items-center gap-[52px]">{<z label="Explore services" href="#services" />}{<g />}</A>}{<A delay={500} className="flex items-center gap-[22px]">{<j />}{<b />}</A>}</div>}{<A delay={650} style={D(700, 612)}>{<v />}</A>}{<div className="flex h-[296px] items-start gap-4" style={D(50, 728, 1316, 296)}>{<A delay={0}>{<k />}</A>}{<A delay={100}>{<y />}</A>}{<A delay={200}>{<F />}</A>}{<div className="flex h-[296px] w-[348px] flex-col gap-4">{x.map((e, t) => <A delay={300 + 100 * t} className="flex-1">{<C {...e} />}</A>)}</div>}</div>}</div>}</$>;
  }
  function f() {
    return <div className="flex items-center gap-[10px] rounded-full border border-white/90 bg-white/60 py-[5px] pl-[5px] pr-4 backdrop-blur-[8px]">{<span className="rounded-full bg-[#92F0CF] px-[10px] py-1 text-[13px] font-medium leading-[1.4] tracking-[-0.039px]">New</span>}{<span className="whitespace-nowrap text-[13px] font-medium leading-[1.4] tracking-[-0.039px]">Fractional CFO for Series A–C teams</span>}</div>;
  }
  function g() {
    return <a href="#process" className="group flex items-center gap-[14px] whitespace-nowrap text-[15px] font-medium leading-[1.4] tracking-[-0.075px]">{<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">See how we work</span>}{<J className="w-6 h-6 transition-transform duration-500 group-hover:rotate-[120deg] group-hover:scale-110" />}</a>;
  }
  function j() {
    return <div className="flex">{l.map((e, t) => <S src={e} alt="Founder" size={36} className={t < l.length - 1 ? "-mr-[9px]" : ""} />)}</div>;
  }
  function b() {
    return <div className="flex flex-col gap-[6px]">{<p className="whitespace-nowrap text-[14px] leading-[1.8] tracking-[-0.042px] text-[#8E879C]">4.9/5 from 850+ founders</p>}{<div className="flex gap-[6px]">{[0, 1, 2, 3, 4].map(e => <K className="w-[17px] h-[17px]" />)}</div>}</div>;
  }
  function v() {
    return <div className="flex items-center gap-[10px] whitespace-nowrap rounded-full border border-white/[0.85] bg-white/[0.55] py-2 pl-2 pr-[18px] shadow-[0_12px_30px_rgba(51,31,77,0.08)] backdrop-blur-[10px]">{<P className="w-7 h-7 shrink-0" />}{<div className="leading-[1.4]">{<p className="text-[13px] font-medium tracking-[-0.039px]">Books closed in 4 days</p>}{<p className="text-[12px] text-[#4E4760]">Avg. across 2025 clients</p>}</div>}</div>;
  }
  function w() {
    return <div className="flex h-[288px] w-[236px] flex-col justify-between overflow-hidden rounded-[24px] border-[1.2px] border-white bg-[linear-gradient(180deg,rgba(255,255,255,0.6)_0%,rgba(243,239,251,0)_100%),linear-gradient(90deg,rgba(255,255,255,0.78),rgba(255,255,255,0.78))] px-[22px] pb-[18px] pt-[22px] shadow-[0_24px_48px_-6px_rgba(56,36,102,0.12)] backdrop-blur-[15px]">{<div className="flex flex-col gap-[10px]">{<div className="flex items-center justify-between">{<p className="text-[13px] font-medium leading-[1.4] tracking-[-0.039px] text-[#4E4760]">Margin growth</p>}{<span className="rounded-full bg-[#F3EFFB] px-2 py-[2px] text-[12px] leading-[1.4] text-[#6C4DF5]">2025</span>}</div>}{<div className="flex items-center gap-2">{<p className="text-[26px] font-medium leading-[1.2] tracking-[-0.26px]">+24.7%</p>}{<span className="flex items-center gap-[2px] rounded-full bg-[#92F0CF] py-[3px] pl-[6px] pr-2 text-[12px] leading-[1.4]">{<R className="w-3 h-3 -rotate-45" />}4.2 pts</span>}</div>}{<p className="text-[12px] leading-[1.4] text-[#8E879C]">vs last year</p>}</div>}{<div className="flex items-end justify-between">{d.map((e, t) => {
          let r = t === d.length - 1;
          return <div className="flex flex-col items-center gap-2">{<div className="flex h-[100px] w-[14px] flex-col justify-end overflow-hidden rounded-[7px] bg-[rgba(108,77,245,0.08)]">{<div className="w-[14px] rounded-[7px]" style={{
                height: e.height,
                backgroundImage: r ? "linear-gradient(180deg, #FF6F4F 0%, #B455D6 55%, #6C4DF5 100%)" : `linear-gradient(180deg, rgba(108,77,245,${e.from}) 0%, rgba(108,77,245,${e.to}) 100%)`,
                boxShadow: r ? "0 6px 12px rgba(180,85,214,0.35)" : void 0
              }} />}</div>}{<p className={`text-[12px] leading-[1.4] ${r ? "text-[#1D1630]" : "text-[#8E879C]"}`}>{e.month}</p>}</div>;
        })}</div>}</div>;
  }
  function N() {
    return <span className="flex w-7 h-7 shrink-0 items-center justify-center rounded-full border-[1.3px] border-[#1D1630] transition-colors duration-300 group-hover:bg-[#1D1630] group-hover:text-white">{<R className="w-[14px] h-[14px] transition-transform duration-300 group-hover:-rotate-45" />}</span>;
  }
  function k() {
    return <a href="#services" className="group relative flex h-[296px] w-[360px] flex-col justify-between overflow-hidden rounded-[22px] bg-white/90 p-[26px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1">{<div className="absolute overflow-hidden" style={{
        ...D(130, 0, 230, 296),
        maskImage: h,
        WebkitMaskImage: h
      }}>{<O src={n} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />}</div>}{<div className="relative flex flex-col gap-[6px] whitespace-nowrap">{<p className="text-[13px] font-medium leading-[1.4] tracking-[-0.039px] text-[#6C4DF5]">01</p>}{<p className="text-[15px] font-medium leading-[1.4] tracking-[-0.075px]">Revenue Strategy</p>}{<p className="text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">Forecasts you{<br />}can trust</p>}</div>}{<div className="relative flex items-center gap-[10px]">{<N />}{<span className="text-[13px] font-medium leading-[1.4] tracking-[-0.039px]">Explore</span>}</div>}</a>;
  }
  function y() {
    return <div className="group flex h-[296px] w-[260px] flex-col justify-between overflow-hidden rounded-[22px] bg-[#231833] p-7">{<p className="whitespace-nowrap text-[24px] leading-[1.3] tracking-[-0.24px] text-white">Where numbers{<br />}meet strategy,{<br />}{<span className="text-[#92F0CF]">growth</span>}{<br />}compounds.</p>}{<div className="flex items-center justify-between">{<p className="text-[13px] font-medium leading-[1.4] tracking-[-0.039px] text-white/60">Our approach</p>}{<span className="flex w-12 h-12 items-center justify-center rounded-full bg-[#92F0CF] text-[#1D1630]">{<T className="w-5 h-5 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-180" />}</span>}</div>}</div>;
  }
  function F() {
    return <div className="flex h-[296px] w-[300px] flex-col justify-between overflow-hidden rounded-[22px] bg-white/90 p-[26px]">{<div className="flex flex-col gap-1">{<div className="flex items-center justify-between">{<p className="text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">Engagement estimate</p>}{<span className="rounded-full bg-[#F3EFFB] px-2 py-[2px] text-[12px] leading-[1.4] text-[#6C4DF5]">12 wks</span>}</div>}{<p className="text-[30px] font-medium leading-[1.2] tracking-[-0.45px]">$36,400</p>}</div>}{<div className="flex gap-1">{c.map(e => <span className="h-2 flex-1 rounded-[4px]" style={{
          background: e.color
        }} />)}</div>}{<div className="flex flex-col gap-[14px]">{c.map(e => <div className="flex h-5 items-center gap-[10px]">{<span className="w-2 h-2 shrink-0 rounded-full" style={{
            background: e.color,
            boxShadow: `0 0 0 3px ${e.color}2E`
          }} />}{<span className="flex-1 text-[13px] font-medium leading-[1.4] tracking-[-0.039px] text-[#4E4760]">{e.label}</span>}{<span className="text-[13px] font-semibold leading-[1.4] tracking-[-0.039px]">{e.value}</span>}</div>)}</div>}</div>;
  }
  function C({
    index: e,
    title: t,
    lines: r,
    img: a
  }) {
    return <a href="#services" className="group flex h-[140px] items-center gap-[18px] overflow-hidden rounded-[22px] bg-white/90 p-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1">{<span className="relative block w-[108px] h-[108px] shrink-0 overflow-hidden rounded-[16px]">{<O src={a} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />}</span>}{<div className="flex flex-1 flex-col gap-[6px]">{<div className="flex items-center justify-between">{<p className="text-[13px] font-medium leading-[1.4] tracking-[-0.039px] text-[#6C4DF5]">{e}</p>}{<N />}</div>}{<p className="text-[15px] font-medium leading-[1.4] tracking-[-0.075px]">{t}</p>}{<p className="whitespace-nowrap text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">{r[0]}{<br />}{r[1]}</p>}</div>}</a>;
  }
  function _() {
    return <div className="px-3 pt-3">{<div className="overflow-hidden rounded-[24px] px-5 pb-5 pt-[96px]" style={{
        backgroundImage: "linear-gradient(180deg, rgba(245,242,250,0.96) 0%, rgba(244,239,248,0.75) 40%, rgba(244,239,248,0) 70%), linear-gradient(180deg, #B9B6C8 0%, #D9C2C8 42%, #F2CDB9 72%, #F7C3A4 100%)"
      }}>{<A>{<div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/60 py-[5px] pl-[5px] pr-3 backdrop-blur-[8px]">{<span className="rounded-full bg-[#92F0CF] px-[10px] py-1 text-[12px] font-medium leading-[1.4]">New</span>}{<span className="text-[12px] font-medium leading-[1.4]">Fractional CFO for Series A–C teams</span>}</div>}</A>}{<A delay={150}>{<h1 className="mt-6 text-[42px] font-medium leading-[1.08] tracking-[-1.2px]">Clearer numbers.{<br />}{<span className="bg-[linear-gradient(90deg,#6C4DF5_0%,#C04FC0_62%,#FF6F4F_100%)] bg-clip-text text-transparent">Bolder growth.</span>}</h1>}</A>}{<A delay={250}>{<p className="mt-5 text-[16px] leading-[1.8] tracking-[-0.08px] text-[#4E4760]">We help growing companies turn scattered numbers into confident plans through fractional CFO advisory and smart finance automation.</p>}</A>}{<A delay={350} className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-5">{<z label="Explore services" href="#services" />}{<g />}</A>}{<A delay={450} className="mt-7 flex items-center gap-4">{<j />}{<b />}</A>}{<A className="relative mt-8 h-[440px] overflow-hidden rounded-[20px]">{<O src={a} alt="Arcfield advisor portrait" className="absolute inset-0 w-full h-full object-cover object-[68%_30%]" />}{<div className="absolute bottom-4 left-4">{<v />}</div>}</A>}{<A className="mt-3">{<div className="[&>div]:h-auto [&>div]:w-full [&>div]:gap-6">{<w />}</div>}</A>}</div>}{<div className="mt-3 flex flex-col gap-3">{<A>{<a href="#services" className="group block overflow-hidden rounded-[22px] bg-[#F6F4F9] p-[22px]">{<p className="text-[13px] font-medium leading-[1.4] text-[#6C4DF5]">01</p>}{<p className="mt-[6px] text-[17px] font-medium leading-[1.4]">Revenue Strategy</p>}{<p className="mt-1 text-[15px] leading-[1.7] text-[#4E4760]">Forecasts you can trust</p>}{<div className="relative mt-5 h-[180px] overflow-hidden rounded-[16px]">{<O src={n} alt="" className="absolute inset-0 w-full h-full object-cover" />}</div>}{<div className="mt-5 flex items-center gap-[10px]">{<N />}{<span className="text-[13px] font-medium">Explore</span>}</div>}</a>}</A>}{<A>{<div className="[&>div]:h-[260px] [&>div]:w-full">{<y />}</div>}</A>}{<A>{<div className="rounded-[22px] bg-[#F6F4F9] [&>div]:h-[296px] [&>div]:w-full [&>div]:bg-transparent">{<F />}</div>}</A>}{x.map(e => <A>{<a href="#services" className="group block overflow-hidden rounded-[22px] bg-[#F6F4F9] p-[22px]">{<div className="flex items-center justify-between">{<p className="text-[13px] font-medium leading-[1.4] text-[#6C4DF5]">{e.index}</p>}{<N />}</div>}{<p className="mt-[6px] text-[17px] font-medium leading-[1.4]">{e.title}</p>}{<p className="mt-1 text-[15px] leading-[1.7] text-[#4E4760]">{e.lines.join(" ")}</p>}{<div className="relative mt-5 h-[180px] overflow-hidden rounded-[16px]">{<O src={e.img} alt="" className="absolute inset-0 w-full h-full object-cover" />}</div>}</a>}</A>)}</div>}</div>;
  }
  let E = 1440;
  function L() {
    let e = () => "u" < typeof document ? E : document.documentElement.clientWidth,
      [s, r] = useState(e);
    return useEffect(() => {
      let s = () => r(e());
      return s(), window.addEventListener("resize", s), () => window.removeEventListener("resize", s);
    }, []), s;
  }
  function D(e, s, t, r) {
    return {
      position: "absolute",
      left: e,
      top: s,
      width: t,
      height: r
    };
  }
  function $({
    height: e,
    children: t,
    className: r = ""
  }) {
    let a = L() / E;
    return <div className={`relative w-full overflow-hidden ${r}`} style={{
      height: e * a
    }}>{<div className="absolute left-0 top-0" style={{
        width: E,
        height: e,
        transform: `scale(${a})`,
        transformOrigin: "top left"
      }}>{t}</div>}</div>;
  }
  function B({
    desktop: e,
    mobile: a,
    id: n
  }) {
    useEffect(() => {
      if (Array.from(document.head.querySelectorAll('link[rel="stylesheet"]')).some(e => e.href === r)) return;
      let e = document.createElement("link");
      e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
    }, []);
    let l = L() >= 768;
    return <section id={n} className="font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{l ? e : a}</section>;
  }
  function A({
    children: e,
    delay: r = 0,
    className: a = "",
    style: n
  }) {
    let l = useRef(null),
      i = function () {
        let e = "(prefers-reduced-motion: reduce)",
          [s, r] = useState(() => window.matchMedia(e).matches);
        return useEffect(() => {
          let s = window.matchMedia(e),
            t = () => r(s.matches);
          return t(), s.addEventListener("change", t), () => s.removeEventListener("change", t);
        }, []), s;
      }(),
      [o, d] = useState(!1);
    useEffect(() => {
      if (i) return;
      let e = l.current;
      if (!e) return;
      let s = new IntersectionObserver(([e]) => d(e.isIntersecting), {
        threshold: .15
      });
      return s.observe(e), () => s.disconnect();
    }, [i]);
    let c = i || o,
      x = "cubic-bezier(0.16,1,0.3,1)";
    return <div ref={l} className={a} style={{
      ...n,
      opacity: +!!c,
      transform: c ? "none" : "translateY(64px) scale(0.96)",
      filter: c ? "none" : "blur(12px)",
      transition: i ? "none" : `opacity 1100ms ${x} ${r}ms, transform 1100ms ${x} ${r}ms, filter 1100ms ${x} ${r}ms`
    }}>{e}</div>;
  }
  function M({
    label: e,
    href: t = "#",
    className: r = "",
    sweepClassName: a = "bg-[#231833]",
    labelClassName: n = "",
    hoverLabelClassName: l = "text-white",
    trailing: i,
    onClick: o,
    type: d
  }) {
    let c = "ease-[cubic-bezier(0.16,1,0.3,1)]",
      x = `group relative isolate inline-flex items-center overflow-hidden rounded-full transition-[transform,box-shadow] duration-300 ${c} hover:-translate-y-[3px] hover:shadow-[0_14px_28px_-10px_rgba(35,24,51,0.45)] active:translate-y-0 active:scale-[0.97] ${r}`,
      p = <React.Fragment>{<span aria-hidden={!0} className={`absolute inset-0 -z-10 origin-left scale-x-0 rounded-full transition-transform duration-500 ${c} group-hover:scale-x-100 ${a}`} />}{<span className="relative block overflow-hidden whitespace-nowrap">{<span className={`block transition-transform duration-500 ${c} group-hover:-translate-y-full ${n}`}>{e}</span>}{<span aria-hidden={!0} className={`absolute inset-x-0 top-full block transition-transform duration-500 ${c} group-hover:-translate-y-full ${l}`}>{e}</span>}</span>}{i}</React.Fragment>;
    return d ? <button type={d} onClick={o} className={x}>{p}</button> : <a href={t} onClick={o} className={x}>{p}</a>;
  }
  function z({
    label: e,
    href: t = "#",
    className: r = ""
  }) {
    return <M label={e} href={t} className={`gap-5 bg-[#92F0CF] py-[10px] pl-[30px] pr-[10px] text-[15px] font-medium leading-[1.4] tracking-[-0.075px] text-[#1D1630] shadow-[0_8px_12px_rgba(145,240,207,0.45)] ${r}`} trailing={<span className="relative flex w-[38px] h-[38px] shrink-0 items-center justify-center rounded-full bg-[#1D1630] text-white transition-colors duration-500 group-hover:bg-[#92F0CF] group-hover:text-[#1D1630]">{<R className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-45" />}</span>} />;
  }
  function O({
    src: e,
    alt: t = "",
    className: r = "",
    style: a
  }) {
    return e ? <img src={e} alt={t} loading="lazy" draggable={!1} className={`max-w-none ${r}`} style={a} /> : <div role="img" aria-label={t} className={`bg-[linear-gradient(135deg,#E9E3F5_0%,#F3D9CF_100%)] ${r}`} style={a} />;
  }
  function S({
    src: e,
    alt: t = "",
    size: r,
    border: a = 2,
    className: n = ""
  }) {
    return <span className={`relative block shrink-0 overflow-hidden rounded-full border-white ${n}`} style={{
      width: r,
      height: r,
      borderWidth: a
    }}>{<O src={e} alt={t} className="absolute inset-0 w-full h-full rounded-full object-cover" />}</span>;
  }
  function W({
    className: e = ""
  }) {
    return <svg viewBox="0 0 34 27" fill="none" className={e} aria-hidden={!0}>{<path d="M3.5 24C3.5 13.5 9.5 3.5 17 3.5C24.5 3.5 30.5 13.5 30.5 24" stroke="#92F0CF" strokeWidth="6" strokeLinecap="round" />}{<path d="M12 24C12 19.5 14.2 16 17 16C19.8 16 22 19.5 22 24" stroke="#6C4DF5" strokeWidth="6" strokeLinecap="round" />}</svg>;
  }
  function I({
    className: e = ""
  }) {
    return <a href="#" aria-label="Arcfield home" className={`flex items-center gap-3 ${e}`}>{<W className="h-[27px] w-[34px] shrink-0" />}{<span className="text-[19px] font-semibold uppercase leading-[1.2] tracking-[0.57px] text-[#1D1630]">Arcfield</span>}</a>;
  }
  function R({
    className: e = ""
  }) {
    return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<path d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
  }
  function T({
    className: e = ""
  }) {
    return <svg viewBox="0 0 20 20" fill="none" className={e} aria-hidden={!0}>{<path d="M9.99998 2.91669V17.0834M3.83331 6.45835L16.1666 13.5417M3.83331 13.5417L16.1666 6.45835" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}</svg>;
  }
  function P({
    className: e = ""
  }) {
    return <svg viewBox="0 0 28 28" fill="none" className={e} aria-hidden={!0}>{<circle cx="14" cy="14" r="14" fill="#1FB988" />}{<path d="M8.5 14.5L12 18L19.5 10" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
  }
  function H({
    className: e = ""
  }) {
    return <svg viewBox="0 0 16 16" fill="none" className={e} aria-hidden={!0}>{<path d="M4.66669 6.66667L8.00002 10L11.3334 6.66667" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
  }
  function q({
    open: e,
    className: t = ""
  }) {
    return <svg viewBox="0 0 24 24" fill="none" className={t} aria-hidden={!0}>{<path d={e ? "M6 6L18 18" : "M4 8H20"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="transition-all duration-300" />}{<path d={e ? "M18 6L6 18" : "M4 16H20"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="transition-all duration-300" />}</svg>;
  }
  function J({
    className: e = ""
  }) {
    return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.6" />}{<path d="M10.3 8.9V15.1L15.3 12L10.3 8.9Z" fill="currentColor" />}</svg>;
  }
  function K({
    className: e = ""
  }) {
    return <svg viewBox="0 0 17 17" fill="none" className={e} aria-hidden={!0}>{<path d="M8.50005 1.98333L10.448 6.13416L14.9813 6.68666L11.638 9.80333L12.5021 14.2871L8.50005 12.0629L4.49797 14.2871L5.36213 9.80333L2.0188 6.68666L6.55213 6.13416L8.50005 1.98333Z" fill="#1FB988" />}</svg>;
  }
  export default (function () {
    return <React.Fragment>{<m />}{<B id="home" desktop={<u />} mobile={<_ />} />}</React.Fragment>;
  });
```

### File 2 of 11: /components/templates/finance-advisor-portfolio-landing-page-arcfield/Section02_About.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap",
  n = ["https://cdn.jiro.build/Arcfield/image/av1.png", "https://cdn.jiro.build/Arcfield/image/av2.png", "https://cdn.jiro.build/Arcfield/image/av3.png"],
  a = ["https://cdn.jiro.build/Arcfield/image/av1.png", "https://cdn.jiro.build/Arcfield/image/av2.png", "https://cdn.jiro.build/Arcfield/image/av3.png", "https://cdn.jiro.build/Arcfield/image/av4.png", "https://cdn.jiro.build/Arcfield/image/av1.png"];
function Comp_I() {
  return <Comp_ height={902}>{<div style={C(0, 0, 1440, 353)}>{<Comp_C />}</div>}{<div style={C(0, 353, 1440, 332)}>{<Comp_P />}</div>}{<div style={C(0, 685, 1440, 217)}>{<Comp_Y />}</div>}</Comp_>;
}
function Comp_L() {
  return <React.Fragment>{<Comp_X />}{<Comp_V />}{<Comp_K />}</React.Fragment>;
}
let o = [{
  text: "Senior finance thinking"
}, {
  pill: !0
}, {
  text: "for founders who want"
}, {
  text: "clearer",
  color: "#6C4DF5"
}, {
  text: "books and"
}, {
  text: "bolder",
  color: "#FF6F4F"
}, {
  text: "plans."
}];
function Comp_C() {
  return <React.Fragment>{<div className="flex flex-col gap-[22px]" style={C(170, 94, 290)}>{<M>{<A label="About us" />}</M>}{<M delay={150}>{<p className="text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">We pair seasoned CFOs with modern tooling and analytics, so you can plan further ahead, spend with intent and raise with confidence.</p>}</M>}{<M delay={250}>{<_ label="Learn more about us" href="#services" />}</M>}</div>}{<div className="flex flex-wrap content-center items-center gap-x-[11px] gap-y-1" style={C(540, 84, 730)}>{o.map((e, s) => <M delay={200 + 90 * s}>{e.pill ? <Comp_D /> : <p className="whitespace-nowrap text-[42px] font-medium leading-[1.2] tracking-[-0.84px]" style={{
          color: e.color
        }}>{e.text}</p>}</M>)}</div>}</React.Fragment>;
}
function Comp_D({
  small: e = !1
}) {
  return <span className={`inline-flex items-center gap-[10px] rounded-full bg-[#F3EFFB] py-[5px] pl-[5px] ${e ? "pr-3 align-middle" : "pr-4"}`}>{<span className="flex">{n.map((s, r) => <S src={s} alt="Arcfield CFO" size={e ? 30 : 36} className={r < n.length - 1 ? "-mr-2" : ""} />)}</span>}{<span className="whitespace-nowrap text-[13px] font-medium leading-[1.4] tracking-[-0.039px]">14 senior CFOs</span>}</span>;
}
function Comp_X() {
  return <div className="px-5 pb-14 pt-16">{<M>{<A label="About us" />}</M>}{<M delay={120}>{<h2 className="mt-5 text-[30px] font-medium leading-[1.3] tracking-[-0.6px]">Senior finance thinking {<Comp_D small={!0} />} for founders who want {<span className="text-[#6C4DF5]">clearer</span>} books and {<span className="text-[#FF6F4F]">bolder</span>} plans.</h2>}</M>}{<M delay={200}>{<p className="mt-6 text-[15px] leading-[1.8] tracking-[-0.06px] text-[#4E4760]">We pair seasoned CFOs with modern tooling and analytics, so you can plan further ahead, spend with intent and raise with confidence.</p>}</M>}{<M delay={260} className="mt-6">{<_ label="Learn more about us" href="#services" />}</M>}</div>;
}
function Comp_P() {
  return <React.Fragment>{<M delay={0} style={C(64, 0, 290, 332)}>{<Comp_F />}</M>}{<M delay={100} style={C(376, 0, 290, 332)}>{<Comp_G />}</M>}{<M delay={200} style={C(688, 0, 400, 332)}>{<Comp_J />}</M>}{<M delay={300} style={C(1110, 0, 266, 332)}>{<Comp_B />}</M>}</React.Fragment>;
}
let u = "flex h-[332px] w-full flex-col justify-between overflow-hidden rounded-[24px] p-7 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1";
function Comp_H({
  children: e
}) {
  return <span className="flex w-12 h-12 shrink-0 items-center justify-center rounded-[14px] bg-white">{e}</span>;
}
function Comp_M({
  value: e,
  lines: s,
  valueClass: r = ""
}) {
  return <div className="flex flex-col gap-[14px] whitespace-nowrap">{<p className={`text-[64px] font-medium leading-none tracking-[-1.92px] ${r}`}>{e}</p>}{<p className="text-[15px] leading-[1.8] tracking-[-0.075px] text-[#4E4760]">{s[0]}{<br />}{s[1]}</p>}</div>;
}
function Comp_F() {
  return <div className={`${u} bg-[#F3EFFB]`}>{<div className="flex items-center justify-between">{<p className="text-[15px] font-medium leading-[1.4] tracking-[-0.075px]">Industries served</p>}{<Comp_H>{<I className="w-6 h-6 text-[#6C4DF5]" />}</Comp_H>}</div>}{<Comp_M value="30+" lines={["Advisory shaped around", "your stage and sector"]} />}</div>;
}
function Comp_G() {
  return <div className={`${u} bg-[#92F0CF]`}>{<div className="flex items-center justify-between">{<div className="flex">{a.map((e, s) => <S src={e} alt="Client founder" size={36} className={s < a.length - 1 ? "-mr-2" : ""} />)}</div>}{<span className="rounded-full bg-white/[0.55] px-[10px] py-1 text-[13px] font-medium leading-[1.4] tracking-[-0.039px]">4.9 ★</span>}</div>}{<div className="flex flex-col gap-[14px] whitespace-nowrap">{<p className="text-[15px] font-medium leading-[1.4] tracking-[-0.075px]">Client retention</p>}{<p className="text-[64px] font-medium leading-none tracking-[-1.92px]">96%</p>}{<p className="text-[15px] leading-[1.8] tracking-[-0.075px]">Founders who renew after{<br />}their first year</p>}</div>}</div>;
}
function Comp_J() {
  return <a href="#results" className={`${u} group relative !justify-end !p-[14px]`}>{<B src="https://cdn.jiro.build/Arcfield/image/about.png" alt="Modern office building at sunset" className="absolute inset-0 w-full h-full rounded-[24px] object-cover transition-transform duration-700 group-hover:scale-105" />}{<div className="relative flex items-center justify-between rounded-[18px] border border-white/[0.85] bg-white/[0.62] py-[14px] pl-[22px] pr-[14px] backdrop-blur-[10px]">{<div className="flex flex-col gap-[2px] whitespace-nowrap">{<p className="text-[30px] font-medium leading-[1.2] tracking-[-0.45px] text-[#6C4DF5]">$1.2B+</p>}{<p className="text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">Capital planned and raised</p>}</div>}{<span className="flex w-[46px] h-[46px] items-center justify-center rounded-full bg-[#231833] text-white">{<O className="w-[18px] h-[18px] -rotate-45 transition-transform duration-300 group-hover:rotate-0" />}</span>}</div>}</a>;
}
function Comp_B() {
  return <div className={`${u} bg-[#F6F4F9]`}>{<div className="flex items-center justify-between">{<p className="text-[15px] font-medium leading-[1.4] tracking-[-0.075px]">Years of practice</p>}{<Comp_H>{<W className="w-6 h-6 text-[#1D1630]" />}</Comp_H>}</div>}{<Comp_M value="14+" lines={["Guiding companies", "through every round"]} />}</div>;
}
function Comp_V() {
  return <div className="grid grid-cols-1 gap-3 px-5 pb-6">{<M>{<Comp_F />}</M>}{<M>{<Comp_G />}</M>}{<M>{<Comp_J />}</M>}{<M>{<Comp_B />}</M>}</div>;
}
let w = ["Northbeam", "Quillio", "Tessera", "Fernlight", "Ordinal", "Kitewise"];
function N({
  name: e
}) {
  return <span className="flex items-center gap-[10px] whitespace-nowrap text-[#8E879C] opacity-90 transition-colors duration-300 hover:text-[#1D1630]">{<Comp_Z name={e} className="w-[26px] h-[26px] shrink-0" />}{<span className="text-[22px] font-medium leading-[1.2] tracking-[-0.22px]">{e}</span>}</span>;
}
function Comp_Y() {
  return <React.Fragment>{<M className="flex items-center gap-4" style={C(450.5, 76, 539)}>{<span className="h-px w-20 bg-[#ECE7F3]" />}{<p className="whitespace-nowrap text-[14px] leading-[1.8] tracking-[-0.042px] text-[#8E879C]">Trusted by finance teams at 120+ growing companies</p>}{<span className="h-px w-20 bg-[#ECE7F3]" />}</M>}{<div className="flex items-center justify-between" style={C(92, 131, 1256, 26)}>{w.map((e, s) => <M delay={90 * s}>{<N name={e} />}</M>)}</div>}</React.Fragment>;
}
function Comp_K() {
  return <div className="pb-12 pt-14">{<M>{<p className="px-5 text-center text-[14px] leading-[1.8] text-[#8E879C]">Trusted by finance teams at 120+ growing companies</p>}</M>}{<D className="mt-6" copies={3} duration={24} trackClassName="gap-10 pr-10">{w.map(e => <N name={e} />)}</D>}</div>;
}
function F() {
  let e = () => "u" < typeof document ? 1440 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function C(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_({
  height: e,
  children: s,
  className: r = ""
}) {
  let n = F() / 1440;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1440,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function E({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (Array.from(document.head.querySelectorAll('link[rel="stylesheet"]')).some(e => e.href === r)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_I = F() >= 768;
  return <section id={a} className="font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{Comp_I ? e : n}</section>;
}
function L() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = useState(() => window.matchMedia(e).matches);
  return useEffect(() => {
    let t = window.matchMedia(e),
      s = () => r(t.matches);
    return s(), t.addEventListener("change", s), () => t.removeEventListener("change", s);
  }, []), t;
}
function M({
  children: e,
  delay: r = 0,
  className: n = "",
  style: a
}) {
  let Comp_I = useRef(null),
    Comp_L = L(),
    [o, Comp_C] = useState(!1);
  useEffect(() => {
    if (Comp_L) return;
    let e = Comp_I.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_L]);
  let Comp_D = Comp_L || o,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_I} className={n} style={{
    ...a,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`
  }}>{e}</div>;
}
function D({
  children: e,
  copies: r = 3,
  duration: n = 30,
  reverse: a = !1,
  className: Comp_I = "",
  trackClassName: Comp_L = ""
}) {
  let o = useRef(null),
    Comp_C = L();
  return useEffect(() => {
    let e = o.current;
    if (!e || Comp_C) return;
    let t = `translateX(${-100 / r}%)`,
      s = e.animate([{
        transform: a ? t : "translateX(0)"
      }, {
        transform: a ? "translateX(0)" : t
      }], {
        duration: 1e3 * n,
        iterations: 1 / 0,
        easing: "linear"
      }),
      Comp_I = () => s.pause(),
      Comp_L = () => s.play();
    return e.addEventListener("mouseenter", Comp_I), e.addEventListener("mouseleave", Comp_L), () => {
      s.cancel(), e.removeEventListener("mouseenter", Comp_I), e.removeEventListener("mouseleave", Comp_L);
    };
  }, [r, n, a, Comp_C]), <div className={`overflow-hidden ${Comp_I}`}>{<div ref={o} className="flex w-max">{Array.from({
        length: r
      }, (s, r) => <div aria-hidden={r > 0} className={`flex shrink-0 ${Comp_L}`}>{e}</div>)}</div>}</div>;
}
function _({
  label: e,
  href: s = "#",
  className: r = ""
}) {
  return <a href={s} className={`group flex w-fit items-center gap-4 whitespace-nowrap text-[13px] font-medium leading-[1.4] tracking-[-0.039px] ${r}`}>{<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[length:100%_1px]">{e}</span>}{<O className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-rotate-45" />}</a>;
}
function A({
  label: e,
  dark: s = !1,
  className: r = ""
}) {
  return <div className={`flex items-center gap-[10px] ${r}`}>{<span className={`w-[5px] h-[5px] shrink-0 rounded-full ${s ? "bg-[#92F0CF]" : "bg-[#6C4DF5]"}`} />}{<span className={`whitespace-nowrap text-[12px] font-medium uppercase leading-[1.4] tracking-[2.16px] ${s ? "text-white/60" : "text-[#8E879C]"}`}>{e}</span>}</div>;
}
function B({
  src: e,
  alt: s = "",
  className: r = "",
  style: n
}) {
  return e ? <img src={e} alt={s} loading="lazy" draggable={!1} className={`max-w-none ${r}`} style={n} /> : <div role="img" aria-label={s} className={`bg-[linear-gradient(135deg,#E9E3F5_0%,#F3D9CF_100%)] ${r}`} style={n} />;
}
function S({
  src: e,
  alt: s = "",
  size: r,
  border: n = 2,
  className: a = ""
}) {
  return <span className={`relative block shrink-0 overflow-hidden rounded-full border-white ${a}`} style={{
    width: r,
    height: r,
    borderWidth: n
  }}>{<B src={e} alt={s} className="absolute inset-0 w-full h-full rounded-full object-cover" />}</span>;
}
function Comp_Z({
  name: e,
  className: s = ""
}) {
  let r = {
    stroke: "currentColor",
    strokeWidth: 1.73,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };
  return <svg viewBox="0 0 26 26" fill="none" className={s} aria-hidden={!0}>{"Northbeam" === e && <React.Fragment>{<circle cx="13" cy="14.08" r="4.55" {...r} strokeWidth={1.84} />}{<path d="M13 3.79V7.04M4.875 7.58L7.15 9.86M21.125 7.58L18.85 9.86M3.25 22.21H22.75" {...r} strokeWidth={1.84} />}</React.Fragment>}{"Quillio" === e && <React.Fragment>{<path d="M21.125 4.875C13 5.417 7.042 10.833 5.958 20.042C10.292 19.5 13.542 17.875 15.708 15.167H11.375C14.625 14.083 16.792 12.783 18.092 10.833H14.083C17.55 9.317 20.042 7.583 21.125 4.875Z" {...r} />}{<path d="M4.333 21.667L7.583 18.417" {...r} />}</React.Fragment>}{"Tessera" === e && <React.Fragment>{<rect Comp_X="4.33" Comp_Y="4.33" width="7.58" height="7.58" rx="1.73" {...r} />}{<circle cx="17.875" cy="8.125" r="3.79" {...r} />}{<circle cx="8.125" cy="17.875" r="3.79" {...r} />}{<rect Comp_X="14.08" Comp_Y="14.08" width="7.58" height="7.58" rx="1.73" {...r} />}</React.Fragment>}{"Fernlight" === e && <path d="M13 22.75V9.75M13 9.75C13 6.5 15.167 3.792 19.5 3.792C19.5 8.125 16.792 10.292 13 10.292V9.75ZM13 14.083C13 10.833 10.833 8.125 6.5 8.125C6.5 12.458 9.208 14.625 13 14.625V14.083Z" {...r} />}{"Ordinal" === e && <React.Fragment>{<circle cx="13" cy="13" r="9.21" {...r} />}{<circle cx="13" cy="13" r="5.2" {...r} />}{<circle cx="13" cy="13" r="1.52" fill="currentColor" />}</React.Fragment>}{"Kitewise" === e && <React.Fragment>{<path d="M13 3.25L19.5 11.375L13 22.75L6.5 11.375L13 3.25Z" {...r} />}{<path d="M6.5 11.375H19.5M13 3.25V22.75" {...r} />}</React.Fragment>}</svg>;
}
function O({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<path d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function W({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<rect Comp_X="4" Comp_Y="5.5" width="16" height="14.5" rx="3" stroke="currentColor" strokeWidth="1.6" />}{<path d="M4 10H20M8.5 3.5V7.5M15.5 3.5V7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}</svg>;
}
function I({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<path d="M12 3.5L20.5 8L12 12.5L3.5 8L12 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />}{<path d="M3.5 12.2L12 16.7L20.5 12.2M3.5 16.2L12 20.7L20.5 16.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
export default function Section02_About() {
  return <E id="about" desktop={<Comp_I />} mobile={<Comp_L />} />;
}
```

### File 3 of 11: /components/templates/finance-advisor-portfolio-landing-page-arcfield/Section03_Services.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap",
  n = "https://cdn.jiro.build/Arcfield/image/av1.png",
  a = ["https://cdn.jiro.build/Arcfield/image/av1.png", "https://cdn.jiro.build/Arcfield/image/av2.png", "https://cdn.jiro.build/Arcfield/image/av3.png"],
  i = [{
    title: "Fractional CFO",
    text: "A senior finance leader in your corner two days a week: strategy, board meetings, fundraising and the hard calls in between.",
    tags: ["Board packs", "Fundraising", "Strategy"]
  }, {
    title: "Forecasting & FP&A",
    text: "Driver-based models, rolling forecasts and budget-vs-actuals that show where your cash is going and exactly why.",
    tags: ["Rolling forecast", "Scenarios", "Budgets"]
  }, {
    title: "Finance operations",
    text: "Month-end close, AP/AR, payroll and reconciliations run by a dedicated team, so your books are always ready.",
    tags: ["5-day close", "AP/AR", "Payroll"]
  }, {
    title: "Fundraise readiness",
    text: "Investor-grade models, a clean data room and metrics that hold up in diligence, from seed extension to Series C.",
    tags: ["Data room", "Investor model", "Diligence"]
  }, {
    title: "Automation & tooling",
    text: "We connect your ledger, bank and billing tools so reports build themselves and every dashboard stays live.",
    tags: ["Integrations", "Dashboards", "Workflows"]
  }],
  l = [{
    chart: {
      title: "Rolling forecast",
      caption: "projected ARR · FY26",
      legend: ["Actual + forecast", "Plan"],
      tabs: [{
        name: "Base",
        value: "$4.8M",
        ys: [128, 118, 113, 114, 102, 92, 66, 52, 30, 18],
        plan: [132, 52]
      }, {
        name: "Upside",
        value: "$5.6M",
        ys: [128, 116, 104, 103, 86, 74, 42, 28, 12, 6],
        plan: [132, 52]
      }, {
        name: "Downside",
        value: "$4.1M",
        ys: [128, 122, 118, 121, 112, 108, 92, 84, 70, 64],
        plan: [132, 52]
      }]
    },
    meter: {
      label: "Cash runway",
      value: "26 mo",
      percent: 71,
      note: "at current burn of $210k/mo"
    },
    status: {
      label: "Next board pack",
      chip: "Due in 6 days"
    },
    lead: {
      name: "Led by Nia Adeyemi",
      role: "Fractional CFO · ex-Stripe, 3 Series B rounds",
      img: n,
      cta: "Book an intro"
    }
  }, {
    chart: {
      title: "Budget vs actuals",
      caption: "quarterly revenue · FY26",
      legend: ["Actual", "Budget"],
      tabs: [{
        name: "Q2",
        value: "$1.92M",
        ys: [120, 112, 108, 98, 96, 88, 80, 76, 70, 62],
        plan: [118, 70]
      }, {
        name: "Q3",
        value: "$2.15M",
        ys: [116, 104, 100, 88, 82, 72, 62, 56, 48, 40],
        plan: [116, 58]
      }, {
        name: "Q4",
        value: "$2.38M",
        ys: [112, 98, 92, 80, 70, 58, 48, 38, 30, 22],
        plan: [114, 44]
      }]
    },
    meter: {
      label: "Forecast accuracy",
      value: "96%",
      percent: 96,
      note: "within ±4% for 6 months"
    },
    status: {
      label: "Next re-forecast",
      chip: "In 9 days"
    },
    lead: {
      name: "Led by Daniel Okoye",
      role: "Head of FP&A · ex-Monzo, 40+ models built",
      img: "https://cdn.jiro.build/Arcfield/image/av2.png",
      cta: "Book an intro"
    }
  }, {
    chart: {
      title: "Days to close",
      caption: "month-end close · 2026",
      legend: ["Days to close", "Target"],
      tabs: [{
        name: "Close",
        value: "4 days",
        ys: [20, 28, 34, 52, 66, 80, 98, 108, 114, 118],
        plan: [96, 96]
      }, {
        name: "Payables",
        value: "$182k",
        ys: [60, 72, 58, 80, 70, 86, 78, 92, 88, 96],
        plan: [90, 90]
      }, {
        name: "Receivables",
        value: "31 DSO",
        ys: [30, 38, 46, 50, 62, 70, 76, 86, 92, 100],
        plan: [84, 84]
      }]
    },
    meter: {
      label: "Reconciled",
      value: "98%",
      percent: 98,
      note: "1,240 of 1,265 transactions"
    },
    status: {
      label: "Next payroll run",
      chip: "Due in 3 days"
    },
    lead: {
      name: "Led by Sofia Lin",
      role: "Controller · ex-Deloitte, 9 years running closes",
      img: "https://cdn.jiro.build/Arcfield/image/av3.png",
      cta: "Book an intro"
    }
  }, {
    chart: {
      title: "Investor model",
      caption: "target raise · 18-month runway",
      legend: ["Revenue plan", "Burn"],
      tabs: [{
        name: "Seed+",
        value: "$4M",
        ys: [132, 128, 122, 118, 110, 102, 92, 84, 74, 66],
        plan: [110, 96]
      }, {
        name: "Series A",
        value: "$15M",
        ys: [130, 122, 112, 102, 90, 78, 62, 50, 36, 24],
        plan: [116, 84]
      }, {
        name: "Series B",
        value: "$40M",
        ys: [128, 116, 100, 86, 70, 56, 40, 28, 16, 8],
        plan: [120, 72]
      }]
    },
    meter: {
      label: "Data room",
      value: "84%",
      percent: 84,
      note: "42 of 50 documents ready"
    },
    status: {
      label: "Partner meetings",
      chip: "6 booked"
    },
    lead: {
      name: "Led by Ruth Whitfield",
      role: "Fundraise lead · 22 rounds, $600M+ raised",
      img: "https://cdn.jiro.build/Arcfield/image/av4.png",
      cta: "Book an intro"
    }
  }, {
    chart: {
      title: "Hours saved",
      caption: "per month · since go-live",
      legend: ["Automated", "Manual"],
      tabs: [{
        name: "Reporting",
        value: "62 h",
        ys: [130, 124, 112, 96, 84, 70, 58, 48, 40, 34],
        plan: [40, 120]
      }, {
        name: "Close",
        value: "38 h",
        ys: [130, 126, 118, 110, 100, 92, 82, 74, 68, 62],
        plan: [56, 112]
      }, {
        name: "Billing",
        value: "24 h",
        ys: [130, 128, 124, 118, 112, 104, 98, 92, 88, 84],
        plan: [70, 106]
      }]
    },
    meter: {
      label: "Live integrations",
      value: "12",
      percent: 75,
      note: "Xero, Stripe, Ramp and 9 more"
    },
    status: {
      label: "Next data sync",
      chip: "Every 15 min"
    },
    lead: {
      name: "Led by Nia Adeyemi",
      role: "Fractional CFO · owns your automation roadmap",
      img: n,
      cta: "Book an intro"
    }
  }],
  o = "linear-gradient(90deg, rgba(245,242,250,0.94) 0%, rgba(244,239,248,0.72) 38%, rgba(244,239,248,0) 62%), linear-gradient(180deg, #B9B6C8 0%, #D9C2C8 42%, #F2CDB9 72%, #F7C3A4 100%)",
  c = "border border-white shadow-[0_16px_36px_-4px_rgba(56,36,102,0.08)] backdrop-blur-[12px]";
function Comp_D({
  className: e = ""
}) {
  return <h2 className={`font-medium tracking-[-0.84px] ${e}`}>Everything your finance{<br />}function needs, {<span className="text-[#6C4DF5]">on tap</span>}.</h2>;
}
function Comp_X({
  Comp_K: e,
  children: r,
  delay: n = 0,
  className: a = ""
}) {
  let i = useRef(null),
    l = useRef(!0);
  return useEffect(() => {
    if (l.current) {
      l.current = !1;
      return;
    }
    i.current?.animate([{
      opacity: 0,
      transform: "translateY(14px) scale(0.98)",
      filter: "blur(6px)"
    }, {
      opacity: 1,
      transform: "none",
      filter: "blur(0px)"
    }], {
      duration: 700,
      delay: n,
      easing: "cubic-bezier(0.16,1,0.3,1)",
      fill: "backwards"
    });
  }, [e, n]), <div ref={i} className={a}>{r}</div>;
}
function Comp_P() {
  let [e, r] = useState(0),
    n = l[e];
  return <Comp_W height={933}>{<Comp_Y style={Comp_V(62, 120)}>{<F label="Services" />}</Comp_Y>}{<Comp_Y delay={200} style={Comp_V(62, 157)}>{<Comp_D className="whitespace-nowrap text-[42px] leading-[1.2]" />}</Comp_Y>}{<Comp_Y delay={300} style={Comp_V(1038, 182, 340)}>{<p className="text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">Pick a single workstream or bring us in as your full finance team. Every engagement is led by a senior CFO.</p>}</Comp_Y>}{<div style={Comp_V(62, 313, 500, 560)}>{<Comp_U active={e} onSelect={r} />}</div>}{<Comp_Y delay={200} style={Comp_V(586, 313, 792, 560)}>{<div className="relative h-[560px] w-[792px] overflow-hidden rounded-[28px]" style={{
        backgroundImage: o
      }}>{<div style={Comp_V(44, 44)}>{<Comp_X Comp_K={e}>{<Comp_H data={n.chart} />}</Comp_X>}</div>}{<div style={Comp_V(548, 44)}>{<Comp_X Comp_K={e} delay={80}>{<Comp_M data={n.meter} />}</Comp_X>}</div>}{<div style={Comp_V(548, 212)}>{<Comp_X Comp_K={e} delay={160}>{<Comp_F data={n.status} />}</Comp_X>}</div>}{<div style={Comp_V(44, 404)}>{<Comp_X Comp_K={e} delay={240}>{<Comp_G data={n.lead} />}</Comp_X>}</div>}</div>}</Comp_Y>}</Comp_W>;
}
function Comp_U({
  active: e,
  onSelect: s
}) {
  let r = "ease-[cubic-bezier(0.16,1,0.3,1)]";
  return <div className="flex flex-col">{i.map((n, a) => {
      let i = a === e;
      return <Comp_Y delay={90 * a}>{<div className={`cursor-pointer border-b p-[26px] transition-[background-color,border-radius,border-color] duration-500 ${r} ${i ? "rounded-[22px] border-b-0 border-transparent bg-[#F3EFFB]" : "rounded-none border-[#ECE7F3] bg-transparent hover:bg-[#F6F4F9]"}`} onClick={() => s(a)} onKeyDown={e => ("Enter" === e.key || " " === e.key) && s(a)} role="button" tabIndex={0} aria-expanded={i}>{<div className={`flex items-center gap-4 transition-[height] duration-500 ${r} ${i ? "h-9" : "h-[26px]"}`}>{<span className={`text-[13px] font-medium leading-[1.4] tracking-[-0.039px] ${i ? "text-[#6C4DF5]" : "text-[#8E879C]"}`}>{String(a + 1).padStart(2, "0")}</span>}{<span className="flex-1 text-[20px] font-medium leading-[1.3] tracking-[-0.2px]">{n.title}</span>}{i ? <span className="flex w-9 h-9 items-center justify-center rounded-full bg-[#231833] text-white">{<E className="w-4 h-4" />}</span> : <L className="w-5 h-5 text-[#4E4760]" />}</div>}{<div className={`grid transition-[grid-template-rows,opacity] duration-500 ${r} ${i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>{<div className="overflow-hidden">{<p className="pt-[14px] text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">{n.text}</p>}{<div className="flex flex-wrap gap-2 pt-[14px]">{n.tags.map(e => <span className="rounded-full bg-white/80 px-3 py-[5px] text-[12px] leading-[1.4]">{e}</span>)}</div>}</div>}</div>}</div>}</Comp_Y>;
    })}</div>;
}
function Comp_H({
  data: e,
  fluid: r = !1
}) {
  let [n, a] = useState(0),
    i = e.tabs[n],
    l = function (e) {
      let t = 432 / (e.length - 1),
        s = e.map((e, s) => [s * t, e]),
        r = `M${s[0][0]} ${s[0][1]}`;
      for (let e = 0; e < s.length - 1; e++) {
        let t = s[Math.max(0, e - 1)],
          n = s[e],
          a = s[e + 1],
          i = s[Math.min(s.length - 1, e + 2)],
          l = [n[0] + (a[0] - t[0]) / 6, n[1] + (a[1] - t[1]) / 6],
          o = [a[0] - (i[0] - n[0]) / 6, a[1] - (i[1] - n[1]) / 6];
        r += `C${l[0].toFixed(1)} ${l[1].toFixed(1)} ${o[0].toFixed(1)} ${o[1].toFixed(1)} ${a[0].toFixed(1)} ${a[1]}`;
      }
      return r;
    }(i.ys),
    o = i.ys[6];
  return <div className={`flex flex-col gap-[14px] overflow-hidden rounded-[22px] bg-white/[0.72] px-6 pb-[18px] pt-[22px] ${c} ${r ? "w-full" : "h-[318px] w-[480px]"}`}>{<div className={`flex items-center justify-between gap-3 ${r ? "flex-wrap gap-y-2" : ""}`}>{<p className="whitespace-nowrap text-[15px] font-medium leading-[1.4] tracking-[-0.075px]">{e.title}</p>}{<div className="flex gap-1 rounded-full bg-[#F6F4F9] p-1">{e.tabs.map((e, s) => <button type="button" onClick={() => a(s)} className={`rounded-full py-1 text-[12px] leading-[1.4] transition-colors duration-300 ${s === n ? "bg-[#231833] px-3 text-white" : "px-[10px] text-[#4E4760] hover:text-[#1D1630]"}`}>{e.name}</button>)}</div>}</div>}{<div className="flex items-end gap-[10px] whitespace-nowrap">{<p className="text-[30px] font-medium leading-[1.2] tracking-[-0.45px]">{i.value}</p>}{<p className="pb-[5px] text-[12px] leading-[1.4] text-[#4E4760]">{e.caption}</p>}</div>}{<svg viewBox="0 0 432 150" fill="none" className={r ? "h-auto w-full" : "h-[150px] w-[432px]"} aria-hidden={!0}>{<defs>{<linearGradient id="svc-area" x1="0" y1="0" x2="0" y2="150" gradientUnits="userSpaceOnUse">{<stop stopColor="#6C4DF5" stopOpacity="0.28" />}{<stop offset="1" stopColor="#6C4DF5" stopOpacity="0" />}</linearGradient>}</defs>}{<path d="M0 37.5H432M0 75H432M0 112.5H432" stroke="#1D1630" strokeOpacity="0.07" />}{<path d={`${l}V150H0Z`} fill="url(#svc-area)" className="transition-all duration-700" />}{<path d={l} stroke="#6C4DF5" strokeWidth="2.5" strokeLinecap="round" className="transition-all duration-700" />}{<path d={`M0 ${i.plan[0]}L432 ${i.plan[1]}`} stroke="#FF6F4F" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="5 6" className="transition-all duration-700" />}{<circle cx={288} cy={o} r="6" fill="white" stroke="#6C4DF5" strokeWidth="2.5" className="transition-all duration-700" />}</svg>}{<div className="flex items-center gap-[18px]">{<span className="flex items-center gap-[6px] text-[12px] leading-[1.4] text-[#4E4760]">{<span className="h-[3px] w-[14px] rounded-[2px] bg-[#6C4DF5]" />}{e.legend[0]}</span>}{<span className="flex items-center gap-[6px] text-[12px] leading-[1.4] text-[#4E4760]">{<span className="h-[3px] w-[14px] rounded-[2px] bg-[#FF6F4F]" />}{e.legend[1]}</span>}</div>}</div>;
}
function Comp_M({
  data: e,
  fluid: s = !1
}) {
  return <div className={`flex h-[150px] flex-col gap-2 overflow-hidden rounded-[20px] bg-white/[0.68] px-5 py-[18px] ${c} ${s ? "w-full" : "w-[220px]"}`}>{<p className="whitespace-nowrap text-[13px] font-medium leading-[1.4] tracking-[-0.039px] text-[#4E4760]">{e.label}</p>}{<p className="text-[26px] font-medium leading-[1.2] tracking-[-0.26px]">{e.value}</p>}{<div className="h-[6px] w-full overflow-hidden rounded-[4px] bg-[rgba(108,77,245,0.12)]">{<div className="h-[6px] rounded-[4px] bg-[linear-gradient(90deg,#6C4DF5,#FF6F4F)] transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{
        width: `${e.percent}%`
      }} />}</div>}{<p className="text-[12px] leading-[1.4] text-[#8E879C]">{e.note}</p>}</div>;
}
function Comp_F({
  data: e,
  fluid: s = !1
}) {
  return <div className={`flex h-[150px] flex-col items-start justify-between overflow-hidden rounded-[20px] bg-white/[0.68] px-5 py-[18px] ${c} ${s ? "w-full" : "w-[220px]"}`}>{<p className="whitespace-nowrap text-[13px] font-medium leading-[1.4] tracking-[-0.039px] text-[#4E4760]">{e.label}</p>}{<div className="flex">{a.map((e, s) => <Comp_ src={e} alt="Team member" size={30} className={s < a.length - 1 ? "-mr-2" : ""} />)}</div>}{<span className="whitespace-nowrap rounded-full bg-[#92F0CF] px-[10px] py-1 text-[12px] leading-[1.4]">{e.chip}</span>}</div>;
}
function Comp_G({
  data: e,
  fluid: s = !1
}) {
  return <div className={`flex items-center gap-4 overflow-hidden rounded-[22px] bg-white/[0.62] ${c} ${s ? "w-full flex-wrap p-4" : "h-[112px] w-[724px] px-5"}`}>{<span className="relative block w-[72px] h-[72px] shrink-0 overflow-hidden rounded-[18px]">{<C src={e.img} alt={e.name.replace("Led by ", "")} className="absolute inset-0 w-full h-full object-cover" />}</span>}{<div className="flex min-w-0 flex-1 flex-col gap-1">{<p className="text-[15px] font-medium leading-[1.4] tracking-[-0.075px]">{e.name}</p>}{<p className="text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">{e.role}</p>}</div>}{<Comp_K label={e.cta} href="#contact" sweepClassName="bg-[#6C4DF5]" className={`bg-[#231833] px-[18px] py-[11px] text-[13px] font-medium leading-[1.4] tracking-[-0.039px] text-white ${s ? "w-full justify-center" : ""}`} />}</div>;
}
function Comp_J() {
  let [e, r] = useState(0),
    n = l[e];
  return <div className="px-5 pb-6 pt-16">{<Comp_Y>{<F label="Services" />}</Comp_Y>}{<Comp_Y delay={150}>{<Comp_D className="mt-5 text-[32px] leading-[1.2]" />}</Comp_Y>}{<Comp_Y delay={220}>{<p className="mt-4 text-[15px] leading-[1.8] text-[#4E4760]">Pick a single workstream or bring us in as your full finance team. Every engagement is led by a senior CFO.</p>}</Comp_Y>}{<div className="mt-8 ">{<Comp_U active={e} onSelect={r} />}</div>}{<Comp_Y className="mt-6">{<div className="flex flex-col gap-3 rounded-[24px] p-4" style={{
        backgroundImage: o
      }}>{<Comp_X Comp_K={e}>{<Comp_H data={n.chart} fluid={!0} />}</Comp_X>}{<div className="grid grid-cols-2 gap-3">{<Comp_X Comp_K={e} delay={80}>{<Comp_M data={n.meter} fluid={!0} />}</Comp_X>}{<Comp_X Comp_K={e} delay={160}>{<Comp_F data={n.status} fluid={!0} />}</Comp_X>}</div>}{<Comp_X Comp_K={e} delay={240}>{<Comp_G data={n.lead} fluid={!0} />}</Comp_X>}</div>}</Comp_Y>}</div>;
}
function Comp_B() {
  let e = () => "u" < typeof document ? 1440 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_V(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_W({
  height: e,
  children: s,
  className: r = ""
}) {
  let n = Comp_B() / 1440;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1440,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function N({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (Array.from(document.head.querySelectorAll('link[rel="stylesheet"]')).some(e => e.href === r)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let i = Comp_B() >= 768;
  return <section id={a} className="font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{i ? e : n}</section>;
}
function Comp_Y({
  children: e,
  delay: r = 0,
  className: n = "",
  style: a
}) {
  let i = useRef(null),
    l = function () {
      let e = "(prefers-reduced-motion: reduce)",
        [t, r] = useState(() => window.matchMedia(e).matches);
      return useEffect(() => {
        let t = window.matchMedia(e),
          s = () => r(t.matches);
        return s(), t.addEventListener("change", s), () => t.removeEventListener("change", s);
      }, []), t;
    }(),
    [o, c] = useState(!1);
  useEffect(() => {
    if (l) return;
    let e = i.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => c(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [l]);
  let Comp_D = l || o,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={i} className={n} style={{
    ...a,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: l ? "none" : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`
  }}>{e}</div>;
}
function Comp_K({
  label: e,
  href: s = "#",
  className: r = "",
  sweepClassName: n = "bg-[#231833]",
  labelClassName: a = "",
  hoverLabelClassName: i = "text-white",
  trailing: l,
  onClick: o,
  type: c
}) {
  let Comp_D = "ease-[cubic-bezier(0.16,1,0.3,1)]",
    Comp_X = `group relative isolate inline-flex items-center overflow-hidden rounded-full transition-[transform,box-shadow] duration-300 ${Comp_D} hover:-translate-y-[3px] hover:shadow-[0_14px_28px_-10px_rgba(35,24,51,0.45)] active:translate-y-0 active:scale-[0.97] ${r}`,
    Comp_P = <React.Fragment>{<span aria-hidden={!0} className={`absolute inset-0 -z-10 origin-left scale-x-0 rounded-full transition-transform duration-500 ${Comp_D} group-hover:scale-x-100 ${n}`} />}{<span className="relative block overflow-hidden whitespace-nowrap">{<span className={`block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${a}`}>{e}</span>}{<span aria-hidden={!0} className={`absolute inset-x-0 top-full block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${i}`}>{e}</span>}</span>}{l}</React.Fragment>;
  return c ? <button type={c} onClick={o} className={Comp_X}>{Comp_P}</button> : <a href={s} onClick={o} className={Comp_X}>{Comp_P}</a>;
}
function F({
  label: e,
  dark: s = !1,
  className: r = ""
}) {
  return <div className={`flex items-center gap-[10px] ${r}`}>{<span className={`w-[5px] h-[5px] shrink-0 rounded-full ${s ? "bg-[#92F0CF]" : "bg-[#6C4DF5]"}`} />}{<span className={`whitespace-nowrap text-[12px] font-medium uppercase leading-[1.4] tracking-[2.16px] ${s ? "text-white/60" : "text-[#8E879C]"}`}>{e}</span>}</div>;
}
function C({
  src: e,
  alt: s = "",
  className: r = "",
  style: n
}) {
  return e ? <img src={e} alt={s} loading="lazy" draggable={!1} className={`max-w-none ${r}`} style={n} /> : <div role="img" aria-label={s} className={`bg-[linear-gradient(135deg,#E9E3F5_0%,#F3D9CF_100%)] ${r}`} style={n} />;
}
function Comp_({
  src: e,
  alt: s = "",
  size: r,
  border: n = 2,
  className: a = ""
}) {
  return <span className={`relative block shrink-0 overflow-hidden rounded-full border-white ${a}`} style={{
    width: r,
    height: r,
    borderWidth: n
  }}>{<C src={e} alt={s} className="absolute inset-0 w-full h-full rounded-full object-cover" />}</span>;
}
function E({
  className: e = ""
}) {
  return <svg viewBox="0 0 16 16" fill="none" className={e} aria-hidden={!0}>{<path d="M4.66669 11.3334L11.3334 4.66675M11.3334 10.0001V4.66675H6.00002" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function L({
  className: e = ""
}) {
  return <svg viewBox="0 0 20 20" fill="none" className={e} aria-hidden={!0}>{<path d="M10 4.16675V15.8334M4.16669 10.0001H15.8334" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}</svg>;
}
export default function Section03_Services() {
  return <N id="services" desktop={<Comp_P />} mobile={<Comp_J />} />;
}
```

### File 4 of 11: /components/templates/finance-advisor-portfolio-landing-page-arcfield/Section04_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap",
  n = [{
    week: "Week 1–2",
    title: "Diagnose",
    text: "We audit your books, stack and reporting to find what's slowing decisions down.",
    chips: ["Health check", "Data map"]
  }, {
    week: "Week 3–5",
    title: "Rebuild",
    text: "Clean ledgers, a tidy chart of accounts and a close that runs in days, not weeks.",
    chips: ["5-day close", "COA"]
  }, {
    week: "Week 6–9",
    title: "Forecast",
    text: "A driver-based model your team can actually update, stress-test and trust.",
    chips: ["3-statement model", "Scenarios"]
  }, {
    week: "Week 10–13",
    title: "Scale",
    text: "Board packs, investor updates and automations that keep running after we hand over.",
    chips: ["Board pack", "Automations"]
  }];
function Comp_A({
  index: e,
  on: s
}) {
  return <span className={`flex w-11 h-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#92F0CF] text-[13px] font-medium leading-[1.4] tracking-[-0.039px] transition-colors duration-500 ${s ? "bg-[#92F0CF] text-[#1D1630]" : "bg-[#231833] text-[#92F0CF]"}`}>{String(e + 1).padStart(2, "0")}</span>;
}
function Comp_I({
  step: e,
  on: s,
  future: r = !1,
  fluid: n = !1
}) {
  return <div className={`flex flex-col gap-[14px] overflow-hidden rounded-[22px] border p-6 transition-[background-color,border-color,opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${r ? "opacity-50" : "opacity-100"} ${s ? "-translate-y-1" : ""} ${n ? "w-full" : "h-[245px] w-[300px]"} ${s ? "border-[rgba(146,240,207,0.45)] bg-[rgba(146,240,207,0.1)]" : "border-white/10 bg-white/5"}`}>{<span className="self-start rounded-full bg-[rgba(146,240,207,0.12)] px-[10px] py-1 text-[12px] leading-[1.4] text-[#92F0CF]">{e.week}</span>}{<p className="text-[20px] font-medium leading-[1.3] tracking-[-0.2px] text-white">{e.title}</p>}{<p className="text-[14px] leading-[1.8] tracking-[-0.042px] text-white/[0.65]">{e.text}</p>}{<div className="flex gap-2">{e.chips.map(e => <span className="whitespace-nowrap rounded-full border border-white/[0.18] px-[10px] py-1 text-[12px] leading-[1.4] text-white/80">{e}</span>)}</div>}</div>;
}
function Comp_L({
  mobile: e = !1
}) {
  return <React.Fragment>{<Comp_M className="flex justify-center">{<Comp_J label="How we work" dark={!0} />}</Comp_M>}{<Comp_M delay={200}>{<h2 className={`text-center font-medium leading-[1.2] text-white ${e ? "mt-5 text-[32px] tracking-[-0.6px]" : "mt-5 whitespace-nowrap text-[42px] tracking-[-0.84px]"}`}>From messy books to a{e ? " " : <br />}board-ready plan in {<span className="text-[#92F0CF]">90 days</span>}.</h2>}</Comp_M>}{<Comp_M delay={300}>{<p className={`text-center leading-[1.8] tracking-[-0.075px] text-white/70 ${e ? "mt-4 text-[15px]" : "mt-5 whitespace-nowrap text-[15px]"}`}>A fixed, four-phase program. You always know what's shipping this week and who owns it.</p>}</Comp_M>}</React.Fragment>;
}
function Comp_O({
  mobile: e = !1
}) {
  return <Comp_M className={`flex items-center ${e ? "flex-col gap-4" : "gap-6"}`}>{<Comp_G label="Start with a diagnostic" href="#contact" />}{<p className="whitespace-nowrap text-[14px] leading-[1.8] tracking-[-0.042px] text-white/60">No long contracts. Cancel anytime.</p>}</Comp_M>;
}
function Comp_C() {
  let e = 931 * (Comp_X() / 1440),
    [r, Comp_C] = useState(() => window.innerHeight);
  useEffect(() => {
    let e = () => Comp_C(window.innerHeight);
    return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []);
  let Comp_D = .55 * r * (n.length - 1) + .35 * r,
    {
      ref: Comp_H,
      progress: Comp_F,
      top: Comp_G
    } = function (e, t) {
      let r = useRef(null),
        [n, Comp_A] = useState(0),
        [Comp_I, Comp_L] = useState(0);
      return useEffect(() => {
        let s = 0,
          n = () => {
            s = 0;
            let n = r.current;
            if (!n) return;
            let Comp_I = Math.min(0, window.innerHeight - e);
            Comp_L(Comp_I), Comp_A(Math.max(0, Math.min(1, (Comp_I - n.getBoundingClientRect().top) / Math.max(1, t))));
          },
          Comp_I = () => {
            s || (s = requestAnimationFrame(n));
          };
        return n(), window.addEventListener("scroll", Comp_I, {
          passive: !0
        }), window.addEventListener("resize", Comp_I), () => {
          window.removeEventListener("scroll", Comp_I), window.removeEventListener("resize", Comp_I), s && cancelAnimationFrame(s);
        };
      }, [e, t]), {
        ref: r,
        progress: n,
        top: Comp_I
      };
    }(e, Comp_D),
    Comp_J = Math.min(1, Comp_F / .85),
    Comp_B = Math.min(n.length - 1, Math.floor(Comp_J * (n.length - 1) + 1e-4));
  return <div ref={Comp_H} style={{
    height: e + Comp_D
  }}>{<div className="sticky" style={{
      top: Comp_G
    }}>{<Comp_U height={931}>{<div className="overflow-hidden rounded-[28px]" style={{
          ...Comp_P(12, 60, 1416, 871),
          background: "radial-gradient(643.64px 272.19px at 708px 789.34px, rgba(108,77,245,0.45) 0%, rgba(108,77,245,0) 100%), #231833"
        }}>{<div className="flex flex-col items-center" style={Comp_P(0, 96, 1416)}>{<Comp_L />}</div>}{<div style={Comp_P(72, 344, 1272, 317)}>{<div className="absolute left-[22px] top-[21px] h-[2px] w-[974px] overflow-hidden bg-white/10">{<div className="h-full w-full bg-[linear-gradient(90deg,rgba(146,240,207,0.9)_0%,rgba(108,77,245,0.9)_60%,rgba(255,111,79,0.9)_100%)] transition-[clip-path] duration-300 ease-out" style={{
                clipPath: `inset(0 ${(1 - Comp_J) * 100}% 0 0)`
              }} />}</div>}{n.map((e, s) => <Comp_M delay={150 + 110 * s} style={Comp_P(324 * s, 0, 300, 317)}>{<div className="flex flex-col gap-7">{<Comp_A index={s} on={s <= Comp_B} />}{<Comp_I step={e} on={s === Comp_B} future={s > Comp_B} />}</div>}</Comp_M>)}</div>}{<div className="flex justify-center" style={Comp_P(0, 725, 1416)}>{<Comp_O />}</div>}</div>}</Comp_U>}</div>}</div>;
}
function Comp_D() {
  let [e, r] = useState(0),
    Comp_C = useRef([]);
  return useEffect(() => {
    let e = 0,
      t = () => {
        e = 0;
        let t = .55 * window.innerHeight,
          s = 0,
          n = 1 / 0;
        Comp_C.current.forEach((e, r) => {
          if (!e) return;
          let Comp_A = e.getBoundingClientRect(),
            Comp_I = Math.abs(Comp_A.top + Comp_A.height / 2 - t);
          Comp_I < n && (n = Comp_I, s = r);
        }), r(s);
      },
      s = () => {
        e || (e = requestAnimationFrame(t));
      };
    return t(), window.addEventListener("scroll", s, {
      passive: !0
    }), () => {
      window.removeEventListener("scroll", s), e && cancelAnimationFrame(e);
    };
  }, []), <div className="px-3 pt-10">{<div className="overflow-hidden rounded-[24px] px-5 pb-12 pt-14" style={{
      background: "radial-gradient(120% 40% at 50% 100%, rgba(108,77,245,0.45) 0%, rgba(108,77,245,0) 100%), #231833"
    }}>{<Comp_L mobile={!0} />}{<div className="relative mt-10">{<div className="absolute bottom-6 left-[21px] top-6 w-[2px] bg-[linear-gradient(180deg,rgba(146,240,207,0.9)_0%,rgba(108,77,245,0.9)_60%,rgba(255,111,79,0.9)_100%)]" />}{<div className="flex flex-col gap-5">{n.map((s, r) => <Comp_M>{<div ref={e => {
              Comp_C.current[r] = e;
            }} className="relative flex gap-4">{<Comp_A index={r} on={r <= e} />}{<Comp_I step={s} on={r === e} future={r > e} fluid={!0} />}</div>}</Comp_M>)}</div>}</div>}{<div className="mt-10">{<Comp_O mobile={!0} />}</div>}</div>}</div>;
}
function Comp_X() {
  let e = () => "u" < typeof document ? 1440 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_P(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_U({
  height: e,
  children: s,
  className: r = ""
}) {
  let n = Comp_X() / 1440;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1440,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_H({
  desktop: e,
  mobile: n,
  id: Comp_A
}) {
  useEffect(() => {
    if (Array.from(document.head.querySelectorAll('link[rel="stylesheet"]')).some(e => e.href === r)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_I = Comp_X() >= 768;
  return <section id={Comp_A} className="font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{Comp_I ? e : n}</section>;
}
function Comp_M({
  children: e,
  delay: r = 0,
  className: n = "",
  style: Comp_A
}) {
  let Comp_I = useRef(null),
    Comp_L = function () {
      let e = "(prefers-reduced-motion: reduce)",
        [t, r] = useState(() => window.matchMedia(e).matches);
      return useEffect(() => {
        let t = window.matchMedia(e),
          s = () => r(t.matches);
        return s(), t.addEventListener("change", s), () => t.removeEventListener("change", s);
      }, []), t;
    }(),
    [Comp_O, Comp_C] = useState(!1);
  useEffect(() => {
    if (Comp_L) return;
    let e = Comp_I.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_L]);
  let Comp_D = Comp_L || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_I} className={n} style={{
    ...Comp_A,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`
  }}>{e}</div>;
}
function Comp_F({
  label: e,
  href: s = "#",
  className: r = "",
  sweepClassName: n = "bg-[#231833]",
  labelClassName: Comp_A = "",
  hoverLabelClassName: Comp_I = "text-white",
  trailing: Comp_L,
  onClick: Comp_O,
  type: Comp_C
}) {
  let Comp_D = "ease-[cubic-bezier(0.16,1,0.3,1)]",
    Comp_X = `group relative isolate inline-flex items-center overflow-hidden rounded-full transition-[transform,box-shadow] duration-300 ${Comp_D} hover:-translate-y-[3px] hover:shadow-[0_14px_28px_-10px_rgba(35,24,51,0.45)] active:translate-y-0 active:scale-[0.97] ${r}`,
    Comp_P = <React.Fragment>{<span aria-hidden={!0} className={`absolute inset-0 -z-10 origin-left scale-x-0 rounded-full transition-transform duration-500 ${Comp_D} group-hover:scale-x-100 ${n}`} />}{<span className="relative block overflow-hidden whitespace-nowrap">{<span className={`block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${Comp_A}`}>{e}</span>}{<span aria-hidden={!0} className={`absolute inset-x-0 top-full block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${Comp_I}`}>{e}</span>}</span>}{Comp_L}</React.Fragment>;
  return Comp_C ? <button type={Comp_C} onClick={Comp_O} className={Comp_X}>{Comp_P}</button> : <a href={s} onClick={Comp_O} className={Comp_X}>{Comp_P}</a>;
}
function Comp_G({
  label: e,
  href: s = "#",
  className: r = ""
}) {
  return <Comp_F label={e} href={s} className={`gap-5 bg-[#92F0CF] py-[10px] pl-[30px] pr-[10px] text-[15px] font-medium leading-[1.4] tracking-[-0.075px] text-[#1D1630] shadow-[0_8px_12px_rgba(145,240,207,0.45)] ${r}`} trailing={<span className="relative flex w-[38px] h-[38px] shrink-0 items-center justify-center rounded-full bg-[#1D1630] text-white transition-colors duration-500 group-hover:bg-[#92F0CF] group-hover:text-[#1D1630]">{<Comp_B className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-45" />}</span>} />;
}
function Comp_J({
  label: e,
  dark: s = !1,
  className: r = ""
}) {
  return <div className={`flex items-center gap-[10px] ${r}`}>{<span className={`w-[5px] h-[5px] shrink-0 rounded-full ${s ? "bg-[#92F0CF]" : "bg-[#6C4DF5]"}`} />}{<span className={`whitespace-nowrap text-[12px] font-medium uppercase leading-[1.4] tracking-[2.16px] ${s ? "text-white/60" : "text-[#8E879C]"}`}>{e}</span>}</div>;
}
function Comp_B({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<path d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
export default function Section04_Works() {
  return <Comp_H id="process" desktop={<Comp_C />} mobile={<Comp_D />} />;
}
```

### File 5 of 11: /components/templates/finance-advisor-portfolio-landing-page-arcfield/Section05_Marquee.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap",
  n = ["Live KPIs from Xero, QuickBooks & Stripe", "Scenario planning in two clicks", "Investor updates drafted for you", "Bank-level security, SOC 2 Type II"],
  a = ["Overview", "Cash", "Reports"],
  i = {
    Overview: [{
      label: "ARR",
      value: "$4.8M",
      chip: "+18% QoQ"
    }, {
      label: "Net burn",
      value: "$210k",
      chip: "−6% MoM"
    }, {
      label: "Gross margin",
      value: "71%",
      chip: "+3.1 pts"
    }],
    Cash: [{
      label: "Cash balance",
      value: "$5.5M",
      chip: "+$1.2M"
    }, {
      label: "Burn multiple",
      value: "1.3x",
      chip: "−0.4x"
    }, {
      label: "Collections",
      value: "38 days",
      chip: "−9 days"
    }],
    Reports: [{
      label: "Board pack",
      value: "Ready",
      chip: "Oct 2026"
    }, {
      label: "Investor update",
      value: "Draft",
      chip: "2 edits"
    }, {
      label: "Month-end close",
      value: "Day 4",
      chip: "On track"
    }]
  },
  l = [{
    Comp_M: "J",
    plan: 87,
    actual: 75
  }, {
    Comp_M: "F",
    plan: 90,
    actual: 84
  }, {
    Comp_M: "M",
    plan: 96,
    actual: 96
  }, {
    Comp_M: "A",
    plan: 102,
    actual: 93
  }, {
    Comp_M: "M",
    plan: 107,
    actual: 113
  }, {
    Comp_M: "J",
    plan: 113,
    actual: 122
  }, {
    Comp_M: "J",
    plan: 119,
    actual: 133
  }, {
    Comp_M: "A",
    plan: 128,
    actual: 151
  }, {
    Comp_M: "S",
    plan: 136,
    actual: 171
  }],
  o = "linear-gradient(90deg, rgba(245,242,250,0.94) 0%, rgba(244,239,248,0.72) 38%, rgba(244,239,248,0) 62%), linear-gradient(180deg, #B9B6C8 0%, #D9C2C8 42%, #F2CDB9 72%, #F7C3A4 100%)";
function Comp_C({
  mobile: e = !1
}) {
  return <div className="flex flex-col items-start gap-[22px]">{<Comp_B>{<Comp_W label="Platform" />}</Comp_B>}{<Comp_B delay={200}>{<h2 className={`font-medium leading-[1.2] tracking-[-0.84px] ${e ? "text-[32px]" : "whitespace-nowrap text-[42px]"}`}>See your numbers{<br />}the way {<span className="text-[#6C4DF5]">investors</span>} do.</h2>}</Comp_B>}{<Comp_B delay={300}>{<p className="text-[15px] leading-[1.8] tracking-[-0.075px] text-[#4E4760]">Every client gets the Arcfield cockpit: live KPIs, cash runway and board-ready reports, synced nightly from your ledger, bank and billing tools.</p>}</Comp_B>}{<div className="flex flex-col gap-[14px] pb-[10px] pt-[6px]">{n.map((e, s) => <Comp_B delay={350 + 80 * s}>{<div className="flex items-center gap-3">{<span className="flex w-[22px] h-[22px] shrink-0 items-center justify-center rounded-full bg-[#F3EFFB] text-[#6C4DF5]">{<C className="w-[13px] h-[13px]" />}</span>}{<span className="text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">{e}</span>}</div>}</Comp_B>)}</div>}{<Comp_B delay={700}>{<Comp_V label="Take a product tour" href="#pricing" />}</Comp_B>}</div>;
}
function Comp_D({
  mobile: e = !1
}) {
  let [r, n] = useState("Overview"),
    [o, Comp_C] = function (e = .3) {
      let t = useRef(null),
        r = Comp_J(),
        [n, a] = useState(!1);
      return useEffect(() => {
        let s = t.current;
        if (!s) return;
        let r = new IntersectionObserver(([e]) => a(e.isIntersecting), {
          threshold: e
        });
        return r.observe(s), () => r.disconnect();
      }, [e]), [t, n || r];
    }(.3);
  return <div className={`flex flex-col gap-[18px] overflow-hidden rounded-[24px] bg-white/[0.74] border border-white shadow-[0_16px_36px_-4px_rgba(56,36,102,0.08)] backdrop-blur-[12px] ${e ? "w-full p-4" : "h-[500px] w-[736px] px-[22px] pb-[22px] pt-[18px]"}`}>{<div className="flex items-center gap-[10px]">{<Comp_K className="h-[19px] w-[24px] shrink-0" />}{<p className="flex-1 text-[15px] font-medium leading-[1.4] tracking-[-0.075px]">Cockpit</p>}{<div className="flex gap-[2px] rounded-full bg-[#F6F4F9] p-1">{a.map(e => <button type="button" onClick={() => n(e)} className={`rounded-full py-[5px] text-[12px] leading-[1.4] transition-colors duration-300 ${e === r ? "bg-white px-[14px] text-[#1D1630] shadow-[0_1px_2px_rgba(29,22,48,0.06)]" : "px-3 text-[#4E4760] hover:text-[#1D1630]"}`}>{e}</button>)}</div>}{!e && <Comp_Y src="https://cdn.jiro.build/Arcfield/image/av2.png" alt="Signed-in user" size={30} />}</div>}{<div className={`grid gap-3 ${e ? "grid-cols-1" : "grid-cols-3"}`}>{i[r].map(e => <div className="flex flex-col gap-[6px] rounded-[16px] bg-white px-[18px] py-4">{<p className="text-[12px] leading-[1.4] text-[#4E4760]">{e.label}</p>}{<div className="flex items-center gap-2">{<p className="whitespace-nowrap text-[26px] font-medium leading-[1.2] tracking-[-0.26px]">{e.value}</p>}{<span className="whitespace-nowrap rounded-full bg-[#92F0CF] px-2 py-[2px] text-[12px] leading-[1.4]">{e.chip}</span>}</div>}</div>)}</div>}{<div ref={o} className={`flex gap-3 ${e ? "flex-col" : "min-h-0 flex-1"}`}>{<div className={`flex flex-col gap-[14px] rounded-[16px] bg-white px-[18px] pb-[14px] pt-4 ${e ? "h-[260px]" : "flex-1"}`}>{<div className="flex items-center justify-between">{<p className="text-[13px] font-medium leading-[1.4] tracking-[-0.039px]">Revenue vs plan</p>}{<div className="flex gap-3">{<span className="flex items-center gap-[6px] text-[12px] leading-[1.4] text-[#4E4760]">{<span className="w-2 h-2 rounded-[2px] bg-[#6C4DF5]" />}Actual</span>}{<span className="flex items-center gap-[6px] text-[12px] leading-[1.4] text-[#4E4760]">{<span className="w-2 h-2 rounded-[2px] bg-[rgba(108,77,245,0.18)]" />}Plan</span>}</div>}</div>}{<div className="flex min-h-0 flex-1 items-end justify-between">{l.map((s, r) => {
            let n = r === l.length - 1,
              a = e ? .8 : 1,
              i = e => ({
                height: Comp_C ? e * a : 0,
                transitionDelay: `${60 * r}ms`
              });
            return <div className="flex flex-col items-center gap-2">{<div className="flex items-end gap-[3px]">{<span className="w-[10px] rounded-[4px] bg-[rgba(108,77,245,0.16)] transition-[height] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]" style={i(s.plan)} />}{<span className={`w-[10px] rounded-[4px] transition-[height] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${n ? "bg-[linear-gradient(180deg,#FF6F4F,#6C4DF5)]" : "bg-[#6C4DF5]"}`} style={i(s.actual)} />}</div>}{<p className={`text-[12px] leading-[1.4] ${n ? "text-[#1D1630]" : "text-[#8E879C]"}`}>{s.Comp_M}</p>}</div>;
          })}</div>}</div>}{<div className={`flex flex-col items-center justify-center gap-[10px] rounded-[16px] bg-white px-[18px] py-4 ${e ? "w-full" : "w-[210px]"}`}>{<p className="text-[13px] font-medium leading-[1.4] tracking-[-0.039px]">Cash runway</p>}{<div className="relative w-[132px] h-[132px]">{<svg viewBox="0 0 132 132" className="absolute inset-0 -rotate-90" aria-hidden={!0}>{<defs>{<linearGradient id="plat-ring" x1="0" y1="0" x2="0" y2="132" gradientUnits="userSpaceOnUse">{<stop stopColor="#6C4DF5" />}{<stop offset="1" stopColor="#FF6F4F" />}</linearGradient>}</defs>}{<circle cx="66" cy="66" r="59.4" fill="none" stroke="#6C4DF5" strokeOpacity="0.1" strokeWidth="13.2" />}{<circle cx="66" cy="66" r="59.4" fill="none" stroke="url(#plat-ring)" strokeWidth="13.2" strokeDasharray="373.22" strokeDashoffset={Comp_C ? 373.22 * .28 : 373.22} className="transition-[stroke-dashoffset] duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)]" />}</svg>}{<p className="absolute inset-0 flex items-center justify-center text-[26px] font-medium leading-[1.2] tracking-[-0.26px]">26 mo</p>}</div>}{<p className="text-[12px] leading-[1.4] text-[#4E4760]">Target: 24 months</p>}</div>}</div>}</div>;
}
function Comp_X() {
  return <div className="flex items-center gap-2 whitespace-nowrap rounded-full border border-white bg-white/80 py-2 pl-[10px] pr-4 shadow-[0_16px_36px_-4px_rgba(56,36,102,0.08)] backdrop-blur-[12px]">{<span className="flex w-[26px] h-[26px] items-center justify-center rounded-full bg-[#92F0CF] text-[#1D1630]">{<Comp_ className="w-[14px] h-[14px] animate-[spin_4s_linear_infinite]" />}</span>}{<span className="text-[13px] font-medium leading-[1.4] tracking-[-0.039px]">Synced with Xero · 2 min ago</span>}</div>;
}
function Comp_P() {
  return <Comp_F height={780}>{<div style={Comp_M(62, 189, 420)}>{<Comp_C />}</div>}{<Comp_B delay={150} style={Comp_M(562, 120, 816, 600)}>{<div className="relative h-[600px] w-[816px] overflow-hidden rounded-[28px]" style={{
        backgroundImage: o
      }}>{<div style={Comp_M(40, 50)}>{<Comp_D />}</div>}{<div style={Comp_M(470, 22)}>{<Comp_X />}</div>}</div>}</Comp_B>}</Comp_F>;
}
function Comp_U() {
  return <div className="px-5 pb-6 pt-16">{<Comp_C mobile={!0} />}{<Comp_B className="mt-10">{<div className="flex flex-col items-center gap-3 rounded-[24px] p-3 pt-4" style={{
        backgroundImage: o
      }}>{<Comp_X />}{<Comp_D mobile={!0} />}</div>}</Comp_B>}</div>;
}
function Comp_H() {
  let e = () => "u" < typeof document ? 1440 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_M(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_F({
  height: e,
  children: s,
  className: r = ""
}) {
  let n = Comp_H() / 1440;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1440,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_G({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (Array.from(document.head.querySelectorAll('link[rel="stylesheet"]')).some(e => e.href === r)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let i = Comp_H() >= 768;
  return <section id={a} className="font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{i ? e : n}</section>;
}
function Comp_J() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = useState(() => window.matchMedia(e).matches);
  return useEffect(() => {
    let t = window.matchMedia(e),
      s = () => r(t.matches);
    return s(), t.addEventListener("change", s), () => t.removeEventListener("change", s);
  }, []), t;
}
function Comp_B({
  children: e,
  delay: r = 0,
  className: n = "",
  style: a
}) {
  let i = useRef(null),
    l = Comp_J(),
    [o, Comp_C] = useState(!1);
  useEffect(() => {
    if (l) return;
    let e = i.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [l]);
  let Comp_D = l || o,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={i} className={n} style={{
    ...a,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: l ? "none" : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`
  }}>{e}</div>;
}
function Comp_V({
  label: e,
  href: s = "#",
  className: r = ""
}) {
  return <a href={s} className={`group flex w-fit items-center gap-4 whitespace-nowrap text-[13px] font-medium leading-[1.4] tracking-[-0.039px] ${r}`}>{<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[length:100%_1px]">{e}</span>}{<F className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-rotate-45" />}</a>;
}
function Comp_W({
  label: e,
  dark: s = !1,
  className: r = ""
}) {
  return <div className={`flex items-center gap-[10px] ${r}`}>{<span className={`w-[5px] h-[5px] shrink-0 rounded-full ${s ? "bg-[#92F0CF]" : "bg-[#6C4DF5]"}`} />}{<span className={`whitespace-nowrap text-[12px] font-medium uppercase leading-[1.4] tracking-[2.16px] ${s ? "text-white/60" : "text-[#8E879C]"}`}>{e}</span>}</div>;
}
function N({
  src: e,
  alt: s = "",
  className: r = "",
  style: n
}) {
  return e ? <img src={e} alt={s} loading="lazy" draggable={!1} className={`max-w-none ${r}`} style={n} /> : <div role="img" aria-label={s} className={`bg-[linear-gradient(135deg,#E9E3F5_0%,#F3D9CF_100%)] ${r}`} style={n} />;
}
function Comp_Y({
  src: e,
  alt: s = "",
  size: r,
  border: n = 2,
  className: a = ""
}) {
  return <span className={`relative block shrink-0 overflow-hidden rounded-full border-white ${a}`} style={{
    width: r,
    height: r,
    borderWidth: n
  }}>{<N src={e} alt={s} className="absolute inset-0 w-full h-full rounded-full object-cover" />}</span>;
}
function Comp_K({
  className: e = ""
}) {
  return <svg viewBox="0 0 34 27" fill="none" className={e} aria-hidden={!0}>{<path d="M3.5 24C3.5 13.5 9.5 3.5 17 3.5C24.5 3.5 30.5 13.5 30.5 24" stroke="#92F0CF" strokeWidth="6" strokeLinecap="round" />}{<path d="M12 24C12 19.5 14.2 16 17 16C19.8 16 22 19.5 22 24" stroke="#6C4DF5" strokeWidth="6" strokeLinecap="round" />}</svg>;
}
function F({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<path d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function C({
  className: e = ""
}) {
  return <svg viewBox="0 0 13 13" fill="none" className={e} aria-hidden={!0}>{<path d="M2.70833 6.77083L5.14583 9.20833L10.2917 4.0625" stroke="currentColor" strokeWidth="1.08" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_({
  className: e = ""
}) {
  return <svg viewBox="0 0 14 14" fill="none" className={e} aria-hidden={!0}>{<path d="M11.375 7C11.375 9.416 9.416 11.375 7 11.375C5.733 11.375 4.592 10.836 3.792 9.975M2.625 7C2.625 4.584 4.584 2.625 7 2.625C8.267 2.625 9.408 3.164 10.208 4.025" stroke="currentColor" strokeWidth="0.99" strokeLinecap="round" />}{<path d="M10.2083 2.04175V4.02508H8.22496M3.79163 11.9584V9.97508H5.77496" stroke="currentColor" strokeWidth="0.99" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
export default function Section05_Marquee() {
  return <Comp_G id="platform" desktop={<Comp_P />} mobile={<Comp_U />} />;
}
```

### File 6 of 11: /components/templates/finance-advisor-portfolio-landing-page-arcfield/Section06_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap",
  n = [{
    client: "Northbeam",
    metric: "−38%",
    caption: "net burn in two quarters",
    quote: "“For the first time we knew exactly which levers mattered, and by how much.”",
    author: "Helen Marsh",
    role: "CEO, Northbeam",
    avatar: "https://cdn.jiro.build/Arcfield/image/av1.png"
  }, {
    client: "Kitewise",
    metric: "26 mo",
    caption: "runway after the re-forecast",
    quote: "“Arcfield gave our board numbers nobody questioned.”",
    author: "Kwame Okafor",
    role: "Founder, Kitewise",
    avatar: "https://cdn.jiro.build/Arcfield/image/av2.png"
  }, {
    client: "Fernlight",
    metric: "+11 pts",
    caption: "gross margin after a pricing review",
    quote: "“They found margin we didn’t know we were leaving on the table.”",
    author: "Yuna Park",
    role: "COO, Fernlight",
    avatar: "https://cdn.jiro.build/Arcfield/image/av3.png"
  }, {
    client: "Quillio",
    metric: "$18M",
    caption: "Series A closed with a clean data room",
    quote: "“Diligence took two weeks instead of two months.”",
    author: "Margaret Becker",
    role: "CEO, Quillio",
    avatar: "https://cdn.jiro.build/Arcfield/image/av4.png"
  }],
  a = ["bg-[#F3EFFB]", "bg-[#92F0CF]"],
  i = ["text-[#6C4DF5]", "text-[#1D1630]"];
function Comp_L() {
  let [e, t] = useState(0);
  return {
    pair: [n[e], n[(e + 1) % n.length]],
    next: () => t(e => (e + 1) % n.length),
    prev: () => t(e => (e - 1 + n.length) % n.length),
    page: e
  };
}
function Comp_O({
  Comp_K: e,
  children: r,
  className: n = ""
}) {
  let a = useRef(null),
    i = useRef(!0);
  return useEffect(() => {
    if (i.current) {
      i.current = !1;
      return;
    }
    a.current?.animate([{
      opacity: 0,
      transform: "translateY(16px)",
      filter: "blur(6px)"
    }, {
      opacity: 1,
      transform: "none",
      filter: "blur(0px)"
    }], {
      duration: 700,
      easing: "cubic-bezier(0.16,1,0.3,1)"
    });
  }, [e]), <div ref={a} className={n}>{r}</div>;
}
function Comp_C({
  mobile: e = !1
}) {
  return <div className="flex flex-col gap-5">{<Comp_B>{<Comp_V label="Results" />}</Comp_B>}{<Comp_B delay={200}>{<h2 className={`font-medium leading-[1.2] tracking-[-0.84px] ${e ? "text-[32px]" : "whitespace-nowrap text-[42px]"}`}>Numbers that {<span className="text-[#FF6F4F]">moved</span>}{<br />}the needle.</h2>}</Comp_B>}</div>;
}
function Comp_D({
  onPrev: e,
  onNext: s
}) {
  return <div className="flex gap-[10px]">{<button type="button" aria-label="Previous case" onClick={e} className="group flex w-[52px] h-[52px] items-center justify-center rounded-full border-[1.2px] border-[#ECE7F3] transition-colors duration-300 hover:border-[#1D1630] active:scale-95">{<Comp_K className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-[2px]" />}</button>}{<button type="button" aria-label="Next case" onClick={s} className="group flex w-[52px] h-[52px] items-center justify-center rounded-full bg-[#231833] text-white transition-colors duration-300 hover:bg-[#6C4DF5] active:scale-95">{<F className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-[2px]" />}</button>}</div>;
}
function Comp_X({
  mobile: e = !1
}) {
  return <a href="#contact" className={`group relative flex flex-col justify-between overflow-hidden rounded-[28px] p-7 ${e ? "h-[440px] w-full p-5" : "h-[480px] w-[640px]"}`}>{<Comp_W src="https://cdn.jiro.build/Arcfield/image/result.png" alt="The Tessera finance team" className="absolute inset-0 w-full h-full rounded-[28px] object-cover object-[50%_40%] transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />}{<div className="absolute inset-0 rounded-[28px] bg-[linear-gradient(180deg,rgba(35,24,51,0)_35%,rgba(35,24,51,0.82)_100%)]" />}{<div className="relative flex items-center justify-between">{<span className="rounded-full bg-white/70 px-[14px] py-[7px] text-[13px] font-medium leading-[1.4] tracking-[-0.039px] backdrop-blur-[8px]">Series B · Fintech</span>}{<span className="flex w-12 h-12 items-center justify-center rounded-full bg-white/70 backdrop-blur-[8px] transition-colors duration-300 group-hover:bg-[#92F0CF]">{<C className="w-[18px] h-[18px] text-[#1D1630] transition-transform duration-300 group-hover:rotate-45" />}</span>}</div>}{<div className="relative flex flex-col gap-[10px] text-white">{<span className="flex items-center gap-[10px]">{<Comp_Y name="Tessera" className="w-[26px] h-[26px]" />}{<span className="text-[22px] font-medium leading-[1.2] tracking-[-0.22px]">Tessera</span>}</span>}{<div className={`flex gap-[18px] ${e ? "flex-col items-start gap-2" : "items-center"}`}>{<p className="text-[64px] font-medium leading-none tracking-[-1.92px]">3.2x</p>}{<p className="text-[15px] leading-[1.8] tracking-[-0.075px] opacity-[0.85]">faster month-end close and a{<br />}$40M Series B in 11 weeks</p>}</div>}</div>}</a>;
}
function Comp_P({
  Comp_C: e,
  slot: s,
  fluid: r = !1
}) {
  return <div className={`flex flex-col justify-between overflow-hidden rounded-[28px] p-7 ${a[s]} ${r ? "min-h-[420px] w-full gap-10" : "h-[480px] w-[318px]"}`}>{<span className="flex items-center gap-[10px]">{<Comp_Y name={e.client} className="w-[26px] h-[26px] text-[#1D1630]" />}{<span className="text-[22px] font-medium leading-[1.2] tracking-[-0.22px]">{e.client}</span>}</span>}{<div className="flex flex-col gap-[10px]">{<p className={`whitespace-nowrap text-[64px] font-medium leading-none tracking-[-1.92px] ${i[s]}`}>{e.metric}</p>}{<p className="text-[15px] leading-[1.8] tracking-[-0.075px] text-[#4E4760]">{e.caption}</p>}</div>}{<div className="flex flex-col gap-[18px] border-t border-[rgba(29,22,48,0.1)] pt-[22px]">{<p className="text-[15px] leading-[1.8] tracking-[-0.075px]">{e.quote}</p>}{<div className="flex items-center gap-3">{<N src={e.avatar} alt={e.author} size={40} />}{<div className="leading-[1.4]">{<p className="text-[13px] font-medium tracking-[-0.039px]">{e.author}</p>}{<p className="text-[12px] text-[#4E4760]">{e.role}</p>}</div>}</div>}</div>}</div>;
}
function Comp_U() {
  let {
    pair: e,
    next: s,
    prev: r,
    page: n
  } = Comp_L();
  return <Comp_G height={845}>{<div style={Comp_F(62, 120)}>{<Comp_C />}</div>}{<Comp_B delay={300} style={Comp_F(1264, 205)}>{<Comp_D onPrev={r} onNext={s} />}</Comp_B>}{<Comp_B delay={0} style={Comp_F(62, 305, 640, 480)}>{<Comp_X />}</Comp_B>}{e.map((e, s) => <Comp_B delay={120 + 110 * s} style={Comp_F(722 + 338 * s, 305, 318, 480)}>{<Comp_O Comp_K={n}>{<Comp_P Comp_C={e} slot={s} />}</Comp_O>}</Comp_B>)}</Comp_G>;
}
function Comp_H() {
  let {
    pair: e,
    next: s,
    prev: r,
    page: n
  } = Comp_L();
  return <div className="px-5 pb-6 pt-16">{<Comp_C mobile={!0} />}{<Comp_B className="mt-8">{<Comp_X mobile={!0} />}</Comp_B>}{<div className="mt-3 flex flex-col gap-3">{e.map((e, s) => <Comp_B>{<Comp_O Comp_K={n}>{<Comp_P Comp_C={e} slot={s} fluid={!0} />}</Comp_O>}</Comp_B>)}</div>}{<div className="mt-5 flex justify-end">{<Comp_D onPrev={r} onNext={s} />}</div>}</div>;
}
function Comp_M() {
  let e = () => "u" < typeof document ? 1440 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_F(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_G({
  height: e,
  children: s,
  className: r = ""
}) {
  let n = Comp_M() / 1440;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1440,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_J({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (Array.from(document.head.querySelectorAll('link[rel="stylesheet"]')).some(e => e.href === r)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let i = Comp_M() >= 768;
  return <section id={a} className="font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{i ? e : n}</section>;
}
function Comp_B({
  children: e,
  delay: r = 0,
  className: n = "",
  style: a
}) {
  let i = useRef(null),
    Comp_L = function () {
      let e = "(prefers-reduced-motion: reduce)",
        [t, r] = useState(() => window.matchMedia(e).matches);
      return useEffect(() => {
        let t = window.matchMedia(e),
          s = () => r(t.matches);
        return s(), t.addEventListener("change", s), () => t.removeEventListener("change", s);
      }, []), t;
    }(),
    [Comp_O, Comp_C] = useState(!1);
  useEffect(() => {
    if (Comp_L) return;
    let e = i.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_L]);
  let Comp_D = Comp_L || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={i} className={n} style={{
    ...a,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`
  }}>{e}</div>;
}
function Comp_V({
  label: e,
  dark: s = !1,
  className: r = ""
}) {
  return <div className={`flex items-center gap-[10px] ${r}`}>{<span className={`w-[5px] h-[5px] shrink-0 rounded-full ${s ? "bg-[#92F0CF]" : "bg-[#6C4DF5]"}`} />}{<span className={`whitespace-nowrap text-[12px] font-medium uppercase leading-[1.4] tracking-[2.16px] ${s ? "text-white/60" : "text-[#8E879C]"}`}>{e}</span>}</div>;
}
function Comp_W({
  src: e,
  alt: s = "",
  className: r = "",
  style: n
}) {
  return e ? <img src={e} alt={s} loading="lazy" draggable={!1} className={`max-w-none ${r}`} style={n} /> : <div role="img" aria-label={s} className={`bg-[linear-gradient(135deg,#E9E3F5_0%,#F3D9CF_100%)] ${r}`} style={n} />;
}
function N({
  src: e,
  alt: s = "",
  size: r,
  border: n = 2,
  className: a = ""
}) {
  return <span className={`relative block shrink-0 overflow-hidden rounded-full border-white ${a}`} style={{
    width: r,
    height: r,
    borderWidth: n
  }}>{<Comp_W src={e} alt={s} className="absolute inset-0 w-full h-full rounded-full object-cover" />}</span>;
}
function Comp_Y({
  name: e,
  className: s = ""
}) {
  let r = {
    stroke: "currentColor",
    strokeWidth: 1.73,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };
  return <svg viewBox="0 0 26 26" fill="none" className={s} aria-hidden={!0}>{"Northbeam" === e && <React.Fragment>{<circle cx="13" cy="14.08" r="4.55" {...r} strokeWidth={1.84} />}{<path d="M13 3.79V7.04M4.875 7.58L7.15 9.86M21.125 7.58L18.85 9.86M3.25 22.21H22.75" {...r} strokeWidth={1.84} />}</React.Fragment>}{"Quillio" === e && <React.Fragment>{<path d="M21.125 4.875C13 5.417 7.042 10.833 5.958 20.042C10.292 19.5 13.542 17.875 15.708 15.167H11.375C14.625 14.083 16.792 12.783 18.092 10.833H14.083C17.55 9.317 20.042 7.583 21.125 4.875Z" {...r} />}{<path d="M4.333 21.667L7.583 18.417" {...r} />}</React.Fragment>}{"Tessera" === e && <React.Fragment>{<rect Comp_X="4.33" Comp_Y="4.33" width="7.58" height="7.58" rx="1.73" {...r} />}{<circle cx="17.875" cy="8.125" r="3.79" {...r} />}{<circle cx="8.125" cy="17.875" r="3.79" {...r} />}{<rect Comp_X="14.08" Comp_Y="14.08" width="7.58" height="7.58" rx="1.73" {...r} />}</React.Fragment>}{"Fernlight" === e && <path d="M13 22.75V9.75M13 9.75C13 6.5 15.167 3.792 19.5 3.792C19.5 8.125 16.792 10.292 13 10.292V9.75ZM13 14.083C13 10.833 10.833 8.125 6.5 8.125C6.5 12.458 9.208 14.625 13 14.625V14.083Z" {...r} />}{"Ordinal" === e && <React.Fragment>{<circle cx="13" cy="13" r="9.21" {...r} />}{<circle cx="13" cy="13" r="5.2" {...r} />}{<circle cx="13" cy="13" r="1.52" fill="currentColor" />}</React.Fragment>}{"Kitewise" === e && <React.Fragment>{<path d="M13 3.25L19.5 11.375L13 22.75L6.5 11.375L13 3.25Z" {...r} />}{<path d="M6.5 11.375H19.5M13 3.25V22.75" {...r} />}</React.Fragment>}</svg>;
}
function Comp_K({
  className: e = ""
}) {
  return <svg viewBox="0 0 20 20" fill="none" className={e} aria-hidden={!0}>{<path d="M15.8333 10H4.16663M9.16663 15L4.16663 10L9.16663 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function F({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<path d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function C({
  className: e = ""
}) {
  return <svg viewBox="0 0 16 16" fill="none" className={e} aria-hidden={!0}>{<path d="M4.66669 11.3334L11.3334 4.66675M11.3334 10.0001V4.66675H6.00002" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
export default function Section06_Testimonials() {
  return <Comp_J id="results" desktop={<Comp_U />} mobile={<Comp_H />} />;
}
```

### File 7 of 11: /components/templates/finance-advisor-portfolio-landing-page-arcfield/Section07_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap",
  n = "https://cdn.jiro.build/Arcfield/image/av2.png",
  a = "https://cdn.jiro.build/Arcfield/image/av3.png",
  i = "https://cdn.jiro.build/Arcfield/image/av4.png",
  l = [{
    before: "“Arcfield turned our finance function from a monthly fire drill into a ",
    highlight: "real advantage",
    after: ". We raised our Series B with numbers nobody questioned.”",
    name: "Lucía Ferreira",
    role: "CEO & Co-founder, Ordinal",
    avatar: "https://cdn.jiro.build/Arcfield/image/av1.png"
  }, {
    before: "“Within one quarter we went from guessing our runway to ",
    highlight: "planning every hire",
    after: " around it. Our board meetings finally feel calm and short.”",
    name: "Marcus Reid",
    role: "Founder & CEO, Fernlight",
    avatar: n
  }, {
    before: "“Nia’s team rebuilt our month-end close in just five weeks. Now our Mondays go to ",
    highlight: "making decisions",
    after: ", not reconciling spreadsheets.”",
    name: "Hana Kim",
    role: "COO, Quillio",
    avatar: a
  }, {
    before: "“The driver-based model they built is now the ",
    highlight: "template our lead investor",
    after: " asks every portfolio company to copy. That says it all.”",
    name: "Clara Jensen",
    role: "CFO, Tessera",
    avatar: i
  }],
  o = "border border-white shadow-[0_16px_36px_-4px_rgba(56,36,102,0.08)] backdrop-blur-[12px]";
function Comp_C() {
  let [e, t] = useState(0),
    [r, n] = useState(!1);
  return useEffect(() => {
    if (r) return;
    let e = window.setInterval(() => t(e => (e + 1) % l.length), 7e3);
    return () => window.clearInterval(e);
  }, [r, e]), {
    index: e,
    setIndex: t,
    next: () => t(e => (e + 1) % l.length),
    prev: () => t(e => (e - 1 + l.length) % l.length),
    hover: {
      onMouseEnter: () => n(!0),
      onMouseLeave: () => n(!1)
    }
  };
}
function Comp_D({
  Comp_K: e,
  children: r,
  className: n = ""
}) {
  let a = useRef(null),
    i = useRef(!0);
  return useEffect(() => {
    if (i.current) {
      i.current = !1;
      return;
    }
    a.current?.animate([{
      opacity: 0,
      transform: "translateY(14px)",
      filter: "blur(8px)"
    }, {
      opacity: 1,
      transform: "none",
      filter: "blur(0px)"
    }], {
      duration: 800,
      easing: "cubic-bezier(0.16,1,0.3,1)"
    });
  }, [e]), <div ref={a} className={n}>{r}</div>;
}
function Comp_X({
  children: e,
  style: r,
  distance: n = 8,
  duration: a = 5,
  delay: i = 0
}) {
  let l = useRef(null),
    o = Comp_Y();
  return useEffect(() => {
    if (o || !l.current) return;
    let e = l.current.animate([{
      transform: "translateY(0)"
    }, {
      transform: `translateY(${-n}px)`
    }, {
      transform: "translateY(0)"
    }], {
      duration: 1e3 * a,
      delay: 1e3 * i,
      iterations: 1 / 0,
      easing: "ease-in-out"
    });
    return () => e.cancel();
  }, [o, n, a, i]), <div ref={l} style={r}>{e}</div>;
}
function Comp_P({
  src: e,
  size: s
}) {
  return <Comp_ src={e} alt="Client" size={s} border={4} className="shadow-[0_12px_28px_rgba(56,36,102,0.14)]" />;
}
function Comp_U({
  text: e
}) {
  return <div className={`whitespace-nowrap rounded-full bg-white/75 px-[14px] py-2 text-[13px] font-medium leading-[1.4] tracking-[-0.039px] ${o}`}>{e}</div>;
}
function Comp_H() {
  return <div className={`flex flex-col gap-[6px] rounded-[20px] bg-white/[0.72] px-5 py-[18px] ${o}`}>{<div className="flex items-center gap-2 whitespace-nowrap">{<p className="text-[26px] font-medium leading-[1.2] tracking-[-0.26px]">4.9</p>}{<p className="text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">/ 5</p>}</div>}{<div className="flex gap-[6px]">{[0, 1, 2, 3, 4].map(e => <D className="w-[17px] h-[17px]" />)}</div>}{<p className="whitespace-nowrap text-[12px] leading-[1.4] text-[#4E4760]">from 120+ client reviews</p>}</div>;
}
function Comp_M({
  i: e,
  mobile: s = !1
}) {
  let r = l[e];
  return <Comp_D Comp_K={e} className="flex flex-col items-center gap-7">{<p className={`text-center ${s ? "text-[23px] leading-[1.4] tracking-[-0.3px]" : "flex min-h-[141px] w-[900px] items-start justify-center text-[34px] leading-[1.38] tracking-[-0.51px]"}`}>{<span>{r.before}{<span className="text-[#6C4DF5]">{r.highlight}</span>}{r.after}</span>}</p>}{<div className="flex items-center gap-[14px]">{<Comp_ src={r.avatar} alt={r.name} size={52} />}{<div className="flex flex-col gap-[2px] whitespace-nowrap">{<p className="text-[15px] font-medium leading-[1.4] tracking-[-0.075px]">{r.name}</p>}{<p className="text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">{r.role}</p>}</div>}</div>}</Comp_D>;
}
function Comp_F({
  index: e,
  setIndex: s,
  prev: r,
  next: n
}) {
  let a = "group flex w-11 h-11 items-center justify-center rounded-full border border-white bg-white/70 transition-[background-color,transform] duration-300 hover:bg-white active:scale-95";
  return <div className="flex items-center gap-5">{<button type="button" aria-label="Previous testimonial" onClick={r} className={a}>{<E className="w-[18px] h-[18px] transition-transform duration-300 group-hover:-translate-x-[2px]" />}</button>}{<div className="flex items-center gap-[6px]">{l.map((r, n) => <button type="button" aria-label={`Show testimonial ${n + 1}`} onClick={() => s(n)} className={`h-2 rounded-[4px] transition-all duration-500 ${n === e ? "w-6 bg-[#6C4DF5]" : "w-2 bg-[rgba(29,22,48,0.18)] hover:bg-[rgba(29,22,48,0.35)]"}`} />)}</div>}{<button type="button" aria-label="Next testimonial" onClick={n} className={a}>{<L className="w-[18px] h-[18px] transition-transform duration-300 group-hover:translate-x-[2px]" />}</button>}</div>;
}
function Comp_G() {
  let e = Comp_C();
  return <Comp_W height={740}>{<div className="overflow-hidden rounded-[28px]" style={{
      ...Comp_V(12, 120, 1416, 620),
      backgroundImage: "linear-gradient(90deg, rgba(245,242,250,0.94) 0%, rgba(244,239,248,0.72) 38%, rgba(244,239,248,0) 62%), linear-gradient(180deg, #B9B6C8 0%, #D9C2C8 42%, #F2CDB9 72%, #F7C3A4 100%)"
    }} {...e.hover}>{<div className="flex w-[900px] flex-col items-center gap-7" style={Comp_V(258, 99, 900)}>{<Comp_K>{<F label="Testimonials" />}</Comp_K>}{<Comp_K delay={150}>{<span className="flex w-14 h-14 items-center justify-center rounded-full bg-[#92F0CF] text-[#1D1630]">{<M className="w-[22px] h-[22px]" />}</span>}</Comp_K>}{<Comp_K delay={250}>{<Comp_M i={e.index} />}</Comp_K>}{<Comp_K delay={350}>{<Comp_F index={e.index} setIndex={e.setIndex} prev={e.prev} next={e.next} />}</Comp_K>}</div>}{<Comp_X style={Comp_V(120, 96)} duration={6}>{<Comp_K delay={200}>{<Comp_P src={n} size={76} />}</Comp_K>}</Comp_X>}{<Comp_K delay={350} style={Comp_V(176, 172)}>{<Comp_U text="“Calm, clear, fast.”" />}</Comp_K>}{<Comp_X style={Comp_V(1186, 80)} duration={7} delay={1}>{<Comp_K delay={250}>{<Comp_P src={a} size={92} />}</Comp_K>}</Comp_X>}{<Comp_K delay={400} style={Comp_V(1086, 184)}>{<Comp_U text="“Best hire we never made.”" />}</Comp_K>}{<Comp_X style={Comp_V(1246, 440)} duration={5} delay={.5}>{<Comp_K delay={300}>{<Comp_P src={i} size={60} />}</Comp_K>}</Comp_X>}{<Comp_K delay={450} style={Comp_V(96, 400)}>{<Comp_H />}</Comp_K>}</div>}</Comp_W>;
}
function Comp_J() {
  let e = Comp_C();
  return <div className="px-3 pt-16">{<div className="overflow-hidden rounded-[24px] px-5 pb-10 pt-12" style={{
      backgroundImage: "linear-gradient(180deg, rgba(245,242,250,0.94) 0%, rgba(244,239,248,0.6) 50%, rgba(244,239,248,0) 80%), linear-gradient(180deg, #B9B6C8 0%, #D9C2C8 42%, #F2CDB9 72%, #F7C3A4 100%)"
    }}>{<div className="flex flex-col items-center gap-6">{<Comp_K>{<F label="Testimonials" />}</Comp_K>}{<Comp_K className="flex items-center">{<Comp_P src={n} size={48} />}{<span className="-ml-2 flex w-14 h-14 items-center justify-center rounded-full border-4 border-white bg-[#92F0CF] text-[#1D1630]">{<M className="w-[22px] h-[22px]" />}</span>}{<span className="-ml-2">{<Comp_P src={a} size={48} />}</span>}</Comp_K>}{<Comp_K>{<Comp_M i={e.index} mobile={!0} />}</Comp_K>}{<Comp_K>{<Comp_F index={e.index} setIndex={e.setIndex} prev={e.prev} next={e.next} />}</Comp_K>}{<Comp_K className="mt-2 flex flex-wrap justify-center gap-2">{<Comp_U text="“Calm, clear, fast.”" />}{<Comp_U text="“Best hire we never made.”" />}</Comp_K>}{<Comp_K>{<Comp_H />}</Comp_K>}</div>}</div>}</div>;
}
function Comp_B() {
  let e = () => "u" < typeof document ? 1440 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_V(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_W({
  height: e,
  children: s,
  className: r = ""
}) {
  let n = Comp_B() / 1440;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1440,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function N({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (Array.from(document.head.querySelectorAll('link[rel="stylesheet"]')).some(e => e.href === r)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let i = Comp_B() >= 768;
  return <section id={a} className="font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{i ? e : n}</section>;
}
function Comp_Y() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = useState(() => window.matchMedia(e).matches);
  return useEffect(() => {
    let t = window.matchMedia(e),
      s = () => r(t.matches);
    return s(), t.addEventListener("change", s), () => t.removeEventListener("change", s);
  }, []), t;
}
function Comp_K({
  children: e,
  delay: r = 0,
  className: n = "",
  style: a
}) {
  let i = useRef(null),
    l = Comp_Y(),
    [o, Comp_C] = useState(!1);
  useEffect(() => {
    if (l) return;
    let e = i.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [l]);
  let Comp_D = l || o,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={i} className={n} style={{
    ...a,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: l ? "none" : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`
  }}>{e}</div>;
}
function F({
  label: e,
  dark: s = !1,
  className: r = ""
}) {
  return <div className={`flex items-center gap-[10px] ${r}`}>{<span className={`w-[5px] h-[5px] shrink-0 rounded-full ${s ? "bg-[#92F0CF]" : "bg-[#6C4DF5]"}`} />}{<span className={`whitespace-nowrap text-[12px] font-medium uppercase leading-[1.4] tracking-[2.16px] ${s ? "text-white/60" : "text-[#8E879C]"}`}>{e}</span>}</div>;
}
function C({
  src: e,
  alt: s = "",
  className: r = "",
  style: n
}) {
  return e ? <img src={e} alt={s} loading="lazy" draggable={!1} className={`max-w-none ${r}`} style={n} /> : <div role="img" aria-label={s} className={`bg-[linear-gradient(135deg,#E9E3F5_0%,#F3D9CF_100%)] ${r}`} style={n} />;
}
function Comp_({
  src: e,
  alt: s = "",
  size: r,
  border: n = 2,
  className: a = ""
}) {
  return <span className={`relative block shrink-0 overflow-hidden rounded-full border-white ${a}`} style={{
    width: r,
    height: r,
    borderWidth: n
  }}>{<C src={e} alt={s} className="absolute inset-0 w-full h-full rounded-full object-cover" />}</span>;
}
function E({
  className: e = ""
}) {
  return <svg viewBox="0 0 20 20" fill="none" className={e} aria-hidden={!0}>{<path d="M15.8333 10H4.16663M9.16663 15L4.16663 10L9.16663 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function L({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<path d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function M({
  className: e = ""
}) {
  return <svg viewBox="0 0 22 22" fill="none" className={e} aria-hidden={!0}>{<path d="M3.66669 16.4998V11.4582C3.66669 7.69984 5.68335 5.49984 9.16669 5.0415V7.42484C7.33335 7.88317 6.41669 9.07484 6.41669 11.0915H9.16669V16.4998H3.66669ZM12.8334 16.4998V11.4582C12.8334 7.69984 14.85 5.49984 18.3334 5.0415V7.42484C16.5 7.88317 15.5834 9.07484 15.5834 11.0915H18.3334V16.4998H12.8334Z" fill="currentColor" />}</svg>;
}
function D({
  className: e = ""
}) {
  return <svg viewBox="0 0 17 17" fill="none" className={e} aria-hidden={!0}>{<path d="M8.50005 1.98333L10.448 6.13416L14.9813 6.68666L11.638 9.80333L12.5021 14.2871L8.50005 12.0629L4.49797 14.2871L5.36213 9.80333L2.0188 6.68666L6.55213 6.13416L8.50005 1.98333Z" fill="#1FB988" />}</svg>;
}
export default function Section07_Testimonials() {
  return <N id="testimonials" desktop={<Comp_G />} mobile={<Comp_J />} />;
}
```

### File 8 of 11: /components/templates/finance-advisor-portfolio-landing-page-arcfield/Section08_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap",
  n = [{
    name: "Advisory",
    blurb: "Monthly strategy sessions for lean, early-stage teams.",
    price: {
      monthly: "$2,900",
      project: "$2,550"
    },
    cta: "Start with Advisory",
    features: ["Monthly CFO strategy session", "Board & investor prep", "Quarterly forecast refresh", "Async Slack access"],
    theme: "light"
  }, {
    name: "Fractional CFO",
    blurb: "A senior CFO embedded in your team two days a week.",
    price: {
      monthly: "$6,500",
      project: "$5,720"
    },
    cta: "Book a call",
    features: ["Everything in Advisory", "Weekly leadership sync", "Fundraise & data room", "Cockpit dashboard", "Rolling 13-week cash flow"],
    theme: "dark",
    badge: "Most popular"
  }, {
    name: "Finance team",
    blurb: "CFO, controller and analyst, fully managed for you.",
    price: {
      monthly: "$11,800",
      project: "$10,380"
    },
    cta: "Talk to sales",
    features: ["Everything in Fractional CFO", "Month-end close in 5 days", "AP/AR & payroll operations", "Audit & tax coordination"],
    theme: "tint"
  }],
  a = {
    monthly: "/ month",
    project: "/ mo, billed per project"
  };
function Comp_I({
  k: e,
  children: r,
  className: n = ""
}) {
  let a = useRef(null),
    Comp_L = useRef(!0);
  return useEffect(() => {
    if (Comp_L.current) {
      Comp_L.current = !1;
      return;
    }
    a.current?.animate([{
      opacity: 0,
      transform: "translateY(10px)",
      filter: "blur(6px)"
    }, {
      opacity: 1,
      transform: "none",
      filter: "blur(0px)"
    }], {
      duration: 600,
      easing: "cubic-bezier(0.16,1,0.3,1)"
    });
  }, [e]), <div ref={a} className={n}>{r}</div>;
}
function Comp_L({
  billing: e,
  setBilling: s,
  mobile: r = !1
}) {
  return <div className="flex flex-col items-center gap-5">{<Comp_F>{<Comp_J label="Pricing" />}</Comp_F>}{<Comp_F delay={200}>{<h2 className={`text-center font-medium leading-[1.2] tracking-[-0.84px] ${r ? "text-[32px]" : "whitespace-nowrap text-[42px]"}`}>Senior expertise, without{r ? " " : <br />}the {<span className="text-[#6C4DF5]">full-time cost</span>}.</h2>}</Comp_F>}{<Comp_F delay={300}>{<div className="flex items-center gap-1 rounded-full bg-[#F6F4F9] p-[5px]" role="tablist" aria-label="Billing">{<button type="button" role="tab" aria-selected={"monthly" === e} onClick={() => s("monthly")} className={`rounded-full px-5 py-[10px] text-[13px] font-medium leading-[1.4] tracking-[-0.039px] transition-colors duration-300 ${"monthly" === e ? "bg-[#231833] text-white" : "text-[#4E4760] hover:text-[#1D1630]"}`}>Monthly</button>}{<button type="button" role="tab" aria-selected={"project" === e} onClick={() => s("project")} className={`flex items-center gap-2 rounded-full px-4 py-[10px] text-[13px] font-medium leading-[1.4] tracking-[-0.039px] transition-colors duration-300 ${"project" === e ? "bg-[#231833] text-white" : "text-[#4E4760] hover:text-[#1D1630]"}`}>Per project{<span className="rounded-full bg-[#92F0CF] px-2 py-[2px] text-[12px] font-normal leading-[1.4] text-[#1D1630]">Save 12%</span>}</button>}</div>}</Comp_F>}</div>;
}
function Comp_O({
  plan: e,
  billing: s,
  fluid: r = !1
}) {
  let n = "dark" === e.theme,
    Comp_L = "light" === e.theme ? "bg-[#F6F4F9]" : "tint" === e.theme ? "bg-[#F3EFFB]" : "",
    c = n ? "text-white/70" : "text-[#4E4760]";
  return <div className={`flex flex-col gap-[26px] overflow-hidden rounded-[28px] px-8 pb-9 pt-8 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[6px] ${Comp_L} ${n ? "text-white" : ""} ${r ? "w-full" : "h-[546px] w-full"}`} style={n ? {
    background: "radial-gradient(236.3px 303.33px at 70.89px 364px, rgba(108,77,245,0.55) 0%, rgba(108,77,245,0) 100%), #231833"
  } : void 0}>{<div className="flex flex-col gap-2">{<div className="flex items-center justify-between">{<p className="text-[20px] font-medium leading-[1.3] tracking-[-0.2px]">{e.name}</p>}{e.badge && <span className="rounded-full bg-[#92F0CF] px-[10px] py-1 text-[12px] leading-[1.4] text-[#1D1630]">{e.badge}</span>}</div>}{<p className={`text-[14px] leading-[1.8] tracking-[-0.042px] ${c}`}>{e.blurb}</p>}</div>}{<Comp_I k={s} className="flex items-end gap-2 whitespace-nowrap">{<p className="text-[48px] font-medium leading-none tracking-[-1.2px]">{e.price[s]}</p>}{<p className={`text-[14px] leading-[1.8] tracking-[-0.042px] ${c}`}>{a[s]}</p>}</Comp_I>}{"light" === e.theme && <Comp_G label={e.cta} href="#contact" className="w-full justify-center border-[1.2px] border-[#1D1630] py-4 text-[15px] font-medium leading-[1.4] tracking-[-0.075px]" />}{"dark" === e.theme && <Comp_G label={e.cta} href="#contact" sweepClassName="bg-white" hoverLabelClassName="text-[#1D1630]" className="w-full justify-center bg-[#92F0CF] py-4 text-[15px] font-medium leading-[1.4] tracking-[-0.075px] text-[#1D1630]" />}{"tint" === e.theme && <Comp_G label={e.cta} href="#contact" sweepClassName="bg-[#6C4DF5]" className="w-full justify-center bg-[#231833] py-4 text-[15px] font-medium leading-[1.4] tracking-[-0.075px] text-white" />}{<span className={`h-px w-full ${n ? "bg-white/10" : "bg-[rgba(29,22,48,0.1)]"}`} />}{<div className="flex flex-col gap-[14px]">{<p className="text-[13px] font-medium leading-[1.4] tracking-[-0.039px]">What's included</p>}{e.features.map(s => <div className="flex items-center gap-3">{<span className={`flex w-[22px] h-[22px] shrink-0 items-center justify-center rounded-full ${n ? "bg-[rgba(146,240,207,0.16)] text-[#92F0CF]" : "tint" === e.theme ? "bg-white text-[#6C4DF5]" : "bg-[#F3EFFB] text-[#6C4DF5]"}`}>{<Comp_B className="w-[13px] h-[13px]" />}</span>}{<span className={`text-[14px] leading-[1.8] tracking-[-0.042px] ${n ? "text-white/80" : "text-[#4E4760]"}`}>{s}</span>}</div>)}</div>}</div>;
}
let c = "All plans include a free 30-minute diagnostic · Change or cancel anytime";
function Comp_D() {
  let [e, r] = useState("monthly");
  return <Comp_H height={1055}>{<div className="flex justify-center" style={Comp_U(0, 120, 1440)}>{<Comp_L billing={e} setBilling={r} />}</div>}{<div className="grid grid-cols-3 gap-5" style={Comp_U(62, 376, 1316, 546)}>{n.map((s, r) => <Comp_F delay={110 * r}>{<Comp_O plan={s} billing={e} />}</Comp_F>)}</div>}{<Comp_F className="flex justify-center" style={Comp_U(0, 970, 1440)}>{<p className="whitespace-nowrap text-[14px] leading-[1.8] tracking-[-0.042px] text-[#8E879C]">{c}</p>}</Comp_F>}</Comp_H>;
}
function Comp_X() {
  let [e, r] = useState("monthly");
  return <div className="px-5 pb-6 pt-16">{<Comp_L billing={e} setBilling={r} mobile={!0} />}{<div className="mt-10 flex flex-col gap-3">{n.map(s => <Comp_F>{<Comp_O plan={s} billing={e} fluid={!0} />}</Comp_F>)}</div>}{<Comp_F>{<p className="mt-6 text-center text-[14px] leading-[1.8] text-[#8E879C]">{c}</p>}</Comp_F>}</div>;
}
function Comp_P() {
  let e = () => "u" < typeof document ? 1440 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_U(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_H({
  height: e,
  children: s,
  className: r = ""
}) {
  let n = Comp_P() / 1440;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1440,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_M({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (Array.from(document.head.querySelectorAll('link[rel="stylesheet"]')).some(e => e.href === r)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_I = Comp_P() >= 768;
  return <section id={a} className="font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{Comp_I ? e : n}</section>;
}
function Comp_F({
  children: e,
  delay: r = 0,
  className: n = "",
  style: a
}) {
  let Comp_I = useRef(null),
    Comp_L = function () {
      let e = "(prefers-reduced-motion: reduce)",
        [t, r] = useState(() => window.matchMedia(e).matches);
      return useEffect(() => {
        let t = window.matchMedia(e),
          s = () => r(t.matches);
        return s(), t.addEventListener("change", s), () => t.removeEventListener("change", s);
      }, []), t;
    }(),
    [Comp_O, c] = useState(!1);
  useEffect(() => {
    if (Comp_L) return;
    let e = Comp_I.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => c(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_L]);
  let Comp_D = Comp_L || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_I} className={n} style={{
    ...a,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`
  }}>{e}</div>;
}
function Comp_G({
  label: e,
  href: s = "#",
  className: r = "",
  sweepClassName: n = "bg-[#231833]",
  labelClassName: a = "",
  hoverLabelClassName: Comp_I = "text-white",
  trailing: Comp_L,
  onClick: Comp_O,
  type: c
}) {
  let Comp_D = "ease-[cubic-bezier(0.16,1,0.3,1)]",
    Comp_X = `group relative isolate inline-flex items-center overflow-hidden rounded-full transition-[transform,box-shadow] duration-300 ${Comp_D} hover:-translate-y-[3px] hover:shadow-[0_14px_28px_-10px_rgba(35,24,51,0.45)] active:translate-y-0 active:scale-[0.97] ${r}`,
    Comp_P = <React.Fragment>{<span aria-hidden={!0} className={`absolute inset-0 -z-10 origin-left scale-x-0 rounded-full transition-transform duration-500 ${Comp_D} group-hover:scale-x-100 ${n}`} />}{<span className="relative block overflow-hidden whitespace-nowrap">{<span className={`block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${a}`}>{e}</span>}{<span aria-hidden={!0} className={`absolute inset-x-0 top-full block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${Comp_I}`}>{e}</span>}</span>}{Comp_L}</React.Fragment>;
  return c ? <button type={c} onClick={Comp_O} className={Comp_X}>{Comp_P}</button> : <a href={s} onClick={Comp_O} className={Comp_X}>{Comp_P}</a>;
}
function Comp_J({
  label: e,
  dark: s = !1,
  className: r = ""
}) {
  return <div className={`flex items-center gap-[10px] ${r}`}>{<span className={`w-[5px] h-[5px] shrink-0 rounded-full ${s ? "bg-[#92F0CF]" : "bg-[#6C4DF5]"}`} />}{<span className={`whitespace-nowrap text-[12px] font-medium uppercase leading-[1.4] tracking-[2.16px] ${s ? "text-white/60" : "text-[#8E879C]"}`}>{e}</span>}</div>;
}
function Comp_B({
  className: e = ""
}) {
  return <svg viewBox="0 0 13 13" fill="none" className={e} aria-hidden={!0}>{<path d="M2.70833 6.77083L5.14583 9.20833L10.2917 4.0625" stroke="currentColor" strokeWidth="1.08" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
export default function Section08_Works() {
  return <Comp_M id="pricing" desktop={<Comp_D />} mobile={<Comp_X />} />;
}
```

### File 9 of 11: /components/templates/finance-advisor-portfolio-landing-page-arcfield/Section09_FAQ.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap",
  n = [{
    q: "How quickly can you start?",
    Comp_A: "Most clients are onboarded within 10 days. We start with a two-week diagnostic, then agree a scope and cadence that fits your stage and budget."
  }, {
    q: "Do you replace our accountant or bookkeeper?",
    Comp_A: "Not unless you want us to. We usually work alongside your accountant, taking over reporting and planning while they keep compliance and tax."
  }, {
    q: "Which tools and systems do you work with?",
    Comp_A: "Xero, QuickBooks, NetSuite, Stripe, Brex, Ramp and most major banks. If your stack looks different, we map it during the diagnostic."
  }, {
    q: "Can you help us prepare for a fundraise?",
    Comp_A: "Yes. We build the investor model, clean up the data room and join diligence calls, so your numbers hold up from first meeting to close."
  }, {
    q: "How do you price project work?",
    Comp_A: "Projects are scoped upfront at a fixed fee and billed monthly over the engagement. Most run six to twelve weeks with a clear deliverable."
  }, {
    q: "Is our financial data secure?",
    Comp_A: "Yes. Access is read-only wherever possible, everything runs on SOC 2 Type II infrastructure, and we sign an NDA before seeing a single number."
  }];
function Comp_A({
  mobile: e = !1
}) {
  return <div className="flex flex-col gap-[22px]">{<Comp_H>{<Comp_F label="FAQ" />}</Comp_H>}{<Comp_H delay={200}>{<h2 className={`font-medium leading-[1.2] tracking-[-0.84px] ${e ? "text-[32px]" : "whitespace-nowrap text-[42px]"}`}>Questions,{<br />}{<span className="text-[#6C4DF5]">answered</span>}.</h2>}</Comp_H>}{<Comp_H delay={300}>{<p className="text-[15px] leading-[1.8] tracking-[-0.075px] text-[#4E4760]">Everything founders usually ask before the first call.</p>}</Comp_H>}{<Comp_H delay={400}>{<Comp_I />}</Comp_H>}</div>;
}
function Comp_I() {
  return <div className="flex flex-col gap-5 rounded-[24px] bg-[#F3EFFB] p-6">{<div className="flex items-center gap-4">{<span className="relative block w-[60px] h-[60px] shrink-0 overflow-hidden rounded-[18px]">{<Comp_G src="https://cdn.jiro.build/Arcfield/image/av1.png" alt="Nia Adeyemi" className="absolute inset-0 w-full h-full object-cover" />}</span>}{<div className="flex flex-col gap-1">{<p className="text-[20px] font-medium leading-[1.3] tracking-[-0.2px]">Still unsure?</p>}{<p className="text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">Nia takes every intro call herself.</p>}</div>}</div>}{<div className="flex flex-wrap items-center gap-[18px]">{<Comp_M label="Book a 30-min call" href="#contact" sweepClassName="bg-[#6C4DF5]" className="bg-[#231833] px-5 py-3 text-[13px] font-medium leading-[1.4] tracking-[-0.039px] text-white" />}{<a href="mailto:hello@arcfield.co" className="group flex items-center gap-2 text-[13px] font-medium leading-[1.4] tracking-[-0.039px]">{<Comp_J className="w-[18px] h-[18px] text-[#6C4DF5]" />}{<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">hello@arcfield.co</span>}</a>}</div>}</div>;
}
function Comp_L({
  mobile: e = !1
}) {
  let [r, Comp_A] = useState(0),
    Comp_I = "ease-[cubic-bezier(0.16,1,0.3,1)]";
  return <div className="flex flex-col">{n.map((s, n) => {
      let Comp_L = n === r;
      return <Comp_H delay={80 * n}>{<div className={`transition-[background-color,border-radius,padding] duration-500 ${Comp_I} ${e ? "px-5" : "px-[26px]"} ${Comp_L ? "rounded-[22px] bg-[#F6F4F9] pb-[26px] pt-6" : "rounded-none border-b border-[#ECE7F3] bg-transparent py-[11.5px]"}`}>{<button type="button" aria-expanded={Comp_L} onClick={() => Comp_A(Comp_L ? -1 : n)} className="group flex w-full items-center gap-6 text-left">{<span className={`flex-1 font-medium leading-[1.3] tracking-[-0.2px] ${e ? "text-[17px]" : "text-[20px]"}`}>{s.q}</span>}{<span className={`flex w-9 h-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${Comp_L ? "bg-[#231833] text-white" : "bg-[#F6F4F9] text-[#1D1630] group-hover:bg-[#92F0CF]"}`}>{Comp_L ? <Comp_B className="w-[18px] h-[18px]" /> : <Comp_V className="w-[18px] h-[18px] transition-transform duration-300 group-hover:rotate-90" />}</span>}</button>}{<div className={`grid transition-[grid-template-rows,opacity] duration-500 ${Comp_I} ${Comp_L ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>{<div className="overflow-hidden">{<p className={`pt-[14px] text-[15px] leading-[1.8] tracking-[-0.075px] text-[#4E4760] ${e ? "" : "w-[560px]"}`}>{s.Comp_A}</p>}</div>}</div>}</div>}</Comp_H>;
    })}</div>;
}
function Comp_O() {
  return <Comp_P height={634}>{<div style={Comp_X(62, 120, 420)}>{<Comp_A />}</div>}{<div style={Comp_X(562, 120, 816)}>{<Comp_L />}</div>}</Comp_P>;
}
function Comp_C() {
  return <div className="px-5 pb-6 pt-16">{<Comp_A mobile={!0} />}{<div className="mt-10">{<Comp_L mobile={!0} />}</div>}</div>;
}
function Comp_D() {
  let e = () => "u" < typeof document ? 1440 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_X(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_P({
  height: e,
  children: s,
  className: r = ""
}) {
  let n = Comp_D() / 1440;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1440,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_U({
  desktop: e,
  mobile: n,
  id: Comp_A
}) {
  useEffect(() => {
    if (Array.from(document.head.querySelectorAll('link[rel="stylesheet"]')).some(e => e.href === r)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_I = Comp_D() >= 768;
  return <section id={Comp_A} className="font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{Comp_I ? e : n}</section>;
}
function Comp_H({
  children: e,
  delay: r = 0,
  className: n = "",
  style: Comp_A
}) {
  let Comp_I = useRef(null),
    Comp_L = function () {
      let e = "(prefers-reduced-motion: reduce)",
        [t, r] = useState(() => window.matchMedia(e).matches);
      return useEffect(() => {
        let t = window.matchMedia(e),
          s = () => r(t.matches);
        return s(), t.addEventListener("change", s), () => t.removeEventListener("change", s);
      }, []), t;
    }(),
    [Comp_O, Comp_C] = useState(!1);
  useEffect(() => {
    if (Comp_L) return;
    let e = Comp_I.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_L]);
  let Comp_D = Comp_L || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_I} className={n} style={{
    ...Comp_A,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`
  }}>{e}</div>;
}
function Comp_M({
  label: e,
  href: s = "#",
  className: r = "",
  sweepClassName: n = "bg-[#231833]",
  labelClassName: Comp_A = "",
  hoverLabelClassName: Comp_I = "text-white",
  trailing: Comp_L,
  onClick: Comp_O,
  type: Comp_C
}) {
  let Comp_D = "ease-[cubic-bezier(0.16,1,0.3,1)]",
    Comp_X = `group relative isolate inline-flex items-center overflow-hidden rounded-full transition-[transform,box-shadow] duration-300 ${Comp_D} hover:-translate-y-[3px] hover:shadow-[0_14px_28px_-10px_rgba(35,24,51,0.45)] active:translate-y-0 active:scale-[0.97] ${r}`,
    Comp_P = <React.Fragment>{<span aria-hidden={!0} className={`absolute inset-0 -z-10 origin-left scale-x-0 rounded-full transition-transform duration-500 ${Comp_D} group-hover:scale-x-100 ${n}`} />}{<span className="relative block overflow-hidden whitespace-nowrap">{<span className={`block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${Comp_A}`}>{e}</span>}{<span aria-hidden={!0} className={`absolute inset-x-0 top-full block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${Comp_I}`}>{e}</span>}</span>}{Comp_L}</React.Fragment>;
  return Comp_C ? <button type={Comp_C} onClick={Comp_O} className={Comp_X}>{Comp_P}</button> : <a href={s} onClick={Comp_O} className={Comp_X}>{Comp_P}</a>;
}
function Comp_F({
  label: e,
  dark: s = !1,
  className: r = ""
}) {
  return <div className={`flex items-center gap-[10px] ${r}`}>{<span className={`w-[5px] h-[5px] shrink-0 rounded-full ${s ? "bg-[#92F0CF]" : "bg-[#6C4DF5]"}`} />}{<span className={`whitespace-nowrap text-[12px] font-medium uppercase leading-[1.4] tracking-[2.16px] ${s ? "text-white/60" : "text-[#8E879C]"}`}>{e}</span>}</div>;
}
function Comp_G({
  src: e,
  alt: s = "",
  className: r = "",
  style: n
}) {
  return e ? <img src={e} alt={s} loading="lazy" draggable={!1} className={`max-w-none ${r}`} style={n} /> : <div role="img" aria-label={s} className={`bg-[linear-gradient(135deg,#E9E3F5_0%,#F3D9CF_100%)] ${r}`} style={n} />;
}
function Comp_J({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<rect Comp_X="2.625" y="4.125" width="12.75" height="9.75" rx="2.25" stroke="currentColor" strokeWidth="1.2" />}{<path d="M3.375 5.625L9 9.75L14.625 5.625" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_B({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<path d="M3.75 9H14.25" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />}</svg>;
}
function Comp_V({
  className: e = ""
}) {
  return <svg viewBox="0 0 20 20" fill="none" className={e} aria-hidden={!0}>{<path d="M10 4.16675V15.8334M4.16669 10.0001H15.8334" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}</svg>;
}
export default function Section09_FAQ() {
  return <Comp_U id="faq" desktop={<Comp_O />} mobile={<Comp_C />} />;
}
```

### File 10 of 11: /components/templates/finance-advisor-portfolio-landing-page-arcfield/Section10_Footer.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap",
  n = "https://cdn.jiro.build/Arcfield/image/footer.png",
  a = "linear-gradient(90deg, transparent 0%, #000 40%)";
function Comp_I({
  mobile: e = !1
}) {
  return <div className="flex flex-col items-start gap-7">{<Comp_H>{<Comp_J label="Get started" />}</Comp_H>}{<Comp_H delay={200}>{<h2 className={`font-medium leading-[1.1] ${e ? "text-[42px] tracking-[-1.2px]" : "whitespace-nowrap text-[66px] tracking-[-1.65px]"}`}>Ready for {<span className="bg-[linear-gradient(90deg,#B653D0_0%,#FF6F4F_100%)] bg-clip-text text-transparent">clearer</span>}{<br />}numbers?</h2>}</Comp_H>}{<Comp_H delay={300}>{<p className={`leading-[1.9] text-[#4E4760] ${e ? "text-[16px]" : "w-[500px] text-[18px] tracking-[-0.09px]"}`}>Book a free 30-minute diagnostic. You'll leave with three things to fix this quarter, whether you hire us or not.</p>}</Comp_H>}{<Comp_H delay={400} className={`flex items-center ${e ? "flex-wrap gap-x-8 gap-y-5" : "gap-10"}`}>{<Comp_F label="Book a diagnostic" href="#contact" />}{<Comp_G label="See pricing" href="#pricing" />}</Comp_H>}</div>;
}
function Comp_L() {
  return <div className="flex items-center gap-[14px] rounded-[22px] border border-white bg-white/[0.72] py-[14px] pl-[14px] pr-[22px] shadow-[0_16px_36px_-4px_rgba(56,36,102,0.1)] backdrop-blur-[12px]">{<span className="flex w-12 h-12 shrink-0 items-center justify-center rounded-[14px] bg-[#231833] text-[#92F0CF]">{<Comp_W className="w-5 h-5" />}</span>}{<div className="flex flex-col gap-[2px] whitespace-nowrap leading-[1.4]">{<p className="text-[12px] text-[#4E4760]">Next intro slot</p>}{<p className="text-[15px] font-medium tracking-[-0.075px]">Tue 3 Nov · 10:00 GMT</p>}</div>}{<span className="whitespace-nowrap rounded-full bg-[#92F0CF] px-[10px] py-1 text-[12px] leading-[1.4]">3 left this week</span>}</div>;
}
function Comp_O() {
  return <Comp_P height={600}>{<div className="overflow-hidden rounded-[28px]" style={{
      ...Comp_X(12, 120, 1416, 480),
      backgroundImage: "linear-gradient(90deg, rgba(245,242,250,0.94) 0%, rgba(244,239,248,0.72) 38%, rgba(244,239,248,0) 62%), linear-gradient(180deg, #B9B6C8 0%, #D9C2C8 42%, #F2CDB9 72%, #F7C3A4 100%)"
    }}>{<Comp_H delay={100} className="overflow-hidden" style={{
        ...Comp_X(716, 0, 700, 480),
        maskImage: a,
        WebkitMaskImage: a
      }}>{<Comp_B src={n} alt="" className="object-cover" style={Comp_X(0, 0, 700, 480)} />}</Comp_H>}{<div style={Comp_X(72, 53.5)}>{<Comp_I />}</div>}{<Comp_H delay={500} style={Comp_X(979, 354)}>{<Comp_L />}</Comp_H>}</div>}</Comp_P>;
}
function Comp_C() {
  return <div className="px-3 pt-16">{<div className="overflow-hidden rounded-[24px] px-5 pb-5 pt-12" style={{
      backgroundImage: "linear-gradient(180deg, rgba(245,242,250,0.96) 0%, rgba(244,239,248,0.7) 45%, rgba(244,239,248,0) 75%), linear-gradient(180deg, #B9B6C8 0%, #D9C2C8 42%, #F2CDB9 72%, #F7C3A4 100%)"
    }}>{<Comp_I mobile={!0} />}{<Comp_H className="relative mt-10 h-[300px] overflow-hidden rounded-[18px]">{<Comp_B src={n} alt="" className="absolute inset-0 w-full h-full object-cover object-[50%_40%]" />}</Comp_H>}{<Comp_H className="mt-3 [&>div]:flex-wrap [&>div]:gap-3 [&>div]:pr-4">{<Comp_L />}</Comp_H>}</div>}</div>;
}
function Comp_D() {
  let e = () => "u" < typeof document ? 1440 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_X(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_P({
  height: e,
  children: s,
  className: r = ""
}) {
  let n = Comp_D() / 1440;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1440,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_U({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (Array.from(document.head.querySelectorAll('link[rel="stylesheet"]')).some(e => e.href === r)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_I = Comp_D() >= 768;
  return <section id={a} className="font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{Comp_I ? e : n}</section>;
}
function Comp_H({
  children: e,
  delay: r = 0,
  className: n = "",
  style: a
}) {
  let Comp_I = useRef(null),
    Comp_L = function () {
      let e = "(prefers-reduced-motion: reduce)",
        [t, r] = useState(() => window.matchMedia(e).matches);
      return useEffect(() => {
        let t = window.matchMedia(e),
          s = () => r(t.matches);
        return s(), t.addEventListener("change", s), () => t.removeEventListener("change", s);
      }, []), t;
    }(),
    [Comp_O, Comp_C] = useState(!1);
  useEffect(() => {
    if (Comp_L) return;
    let e = Comp_I.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_L]);
  let Comp_D = Comp_L || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_I} className={n} style={{
    ...a,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`
  }}>{e}</div>;
}
function Comp_M({
  label: e,
  href: s = "#",
  className: r = "",
  sweepClassName: n = "bg-[#231833]",
  labelClassName: a = "",
  hoverLabelClassName: Comp_I = "text-white",
  trailing: Comp_L,
  onClick: Comp_O,
  type: Comp_C
}) {
  let Comp_D = "ease-[cubic-bezier(0.16,1,0.3,1)]",
    Comp_X = `group relative isolate inline-flex items-center overflow-hidden rounded-full transition-[transform,box-shadow] duration-300 ${Comp_D} hover:-translate-y-[3px] hover:shadow-[0_14px_28px_-10px_rgba(35,24,51,0.45)] active:translate-y-0 active:scale-[0.97] ${r}`,
    Comp_P = <React.Fragment>{<span aria-hidden={!0} className={`absolute inset-0 -z-10 origin-left scale-x-0 rounded-full transition-transform duration-500 ${Comp_D} group-hover:scale-x-100 ${n}`} />}{<span className="relative block overflow-hidden whitespace-nowrap">{<span className={`block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${a}`}>{e}</span>}{<span aria-hidden={!0} className={`absolute inset-x-0 top-full block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${Comp_I}`}>{e}</span>}</span>}{Comp_L}</React.Fragment>;
  return Comp_C ? <button type={Comp_C} onClick={Comp_O} className={Comp_X}>{Comp_P}</button> : <a href={s} onClick={Comp_O} className={Comp_X}>{Comp_P}</a>;
}
function Comp_F({
  label: e,
  href: s = "#",
  className: r = ""
}) {
  return <Comp_M label={e} href={s} className={`gap-5 bg-[#92F0CF] py-[10px] pl-[30px] pr-[10px] text-[15px] font-medium leading-[1.4] tracking-[-0.075px] text-[#1D1630] shadow-[0_8px_12px_rgba(145,240,207,0.45)] ${r}`} trailing={<span className="relative flex w-[38px] h-[38px] shrink-0 items-center justify-center rounded-full bg-[#1D1630] text-white transition-colors duration-500 group-hover:bg-[#92F0CF] group-hover:text-[#1D1630]">{<Comp_V className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-45" />}</span>} />;
}
function Comp_G({
  label: e,
  href: s = "#",
  className: r = ""
}) {
  return <a href={s} className={`group flex w-fit items-center gap-4 whitespace-nowrap text-[13px] font-medium leading-[1.4] tracking-[-0.039px] ${r}`}>{<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[length:100%_1px]">{e}</span>}{<Comp_V className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-rotate-45" />}</a>;
}
function Comp_J({
  label: e,
  dark: s = !1,
  className: r = ""
}) {
  return <div className={`flex items-center gap-[10px] ${r}`}>{<span className={`w-[5px] h-[5px] shrink-0 rounded-full ${s ? "bg-[#92F0CF]" : "bg-[#6C4DF5]"}`} />}{<span className={`whitespace-nowrap text-[12px] font-medium uppercase leading-[1.4] tracking-[2.16px] ${s ? "text-white/60" : "text-[#8E879C]"}`}>{e}</span>}</div>;
}
function Comp_B({
  src: e,
  alt: s = "",
  className: r = "",
  style: n
}) {
  return e ? <img src={e} alt={s} loading="lazy" draggable={!1} className={`max-w-none ${r}`} style={n} /> : <div role="img" aria-label={s} className={`bg-[linear-gradient(135deg,#E9E3F5_0%,#F3D9CF_100%)] ${r}`} style={n} />;
}
function Comp_V({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<path d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_W({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<rect Comp_X="4" y="5.5" width="16" height="14.5" rx="3" stroke="currentColor" strokeWidth="1.6" />}{<path d="M4 10H20M8.5 3.5V7.5M15.5 3.5V7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}</svg>;
}
export default function Section10_Footer() {
  return <Comp_U id="contact" desktop={<Comp_O />} mobile={<Comp_C />} />;
}
```

### File 11 of 11: /components/templates/finance-advisor-portfolio-landing-page-arcfield/Section11_Footer.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap",
  n = [{
    title: "Services",
    links: [{
      label: "Fractional CFO",
      href: "#services"
    }, {
      label: "Forecasting & FP&A",
      href: "#services"
    }, {
      label: "Finance operations",
      href: "#services"
    }, {
      label: "Fundraise readiness",
      href: "#services"
    }]
  }, {
    title: "Company",
    links: [{
      label: "About",
      href: "#about"
    }, {
      label: "Case studies",
      href: "#results"
    }, {
      label: "Careers",
      href: "#"
    }, {
      label: "Contact",
      href: "#contact"
    }]
  }, {
    title: "Resources",
    links: [{
      label: "Insights",
      href: "#"
    }, {
      label: "Templates",
      href: "#"
    }, {
      label: "Cockpit",
      href: "#platform"
    }, {
      label: "FAQ",
      href: "#faq"
    }]
  }],
  a = [{
    label: "LinkedIn",
    href: "#",
    icon: "linkedin"
  }, {
    label: "X",
    href: "#",
    icon: "x"
  }, {
    label: "Instagram",
    href: "#",
    icon: "instagram"
  }],
  i = ["Privacy", "Terms", "Cookies"];
function Comp_L({
  label: e,
  href: s
}) {
  return <a href={s} className="group w-fit whitespace-nowrap text-[15px] leading-[1.8] tracking-[-0.075px]">{<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">{e}</span>}</a>;
}
function Comp_O({
  children: e
}) {
  return <p className="whitespace-nowrap text-[12px] font-medium uppercase leading-[1.4] tracking-[2.16px] text-[#8E879C]">{e}</p>;
}
function Comp_C() {
  let [e, r] = useState(!1);
  return <form className="flex w-full items-center rounded-full border border-[#ECE7F3] bg-[#F6F4F9] py-[5px] pl-[22px] pr-[5px] transition-colors focus-within:border-[#6C4DF5]" onSubmit={e => {
    e.preventDefault(), r(!0);
  }}>{<input type="email" required={!0} placeholder={e ? "Thanks — you’re on the list" : "Your work email"} aria-label="Your work email" className="min-w-0 flex-1 bg-transparent text-[14px] leading-[1.8] tracking-[-0.042px] text-[#1D1630] outline-none placeholder:text-[#8E879C]" />}{<Comp_V label={e ? "Subscribed" : "Subscribe"} type="submit" sweepClassName="bg-[#6C4DF5]" className="bg-[#231833] px-5 py-3 text-[13px] font-medium leading-[1.4] tracking-[-0.039px] text-white" />}</form>;
}
function Comp_D() {
  return <div className="flex gap-[10px]">{a.map(e => <a href={e.href} aria-label={e.label} className="flex w-10 h-10 items-center justify-center rounded-full bg-[#F3EFFB] text-[#1D1630] transition-[background-color,transform] duration-300 hover:-translate-y-[2px] hover:bg-[#92F0CF]">{"linkedin" === e.icon && <Comp_K className="w-[18px] h-[18px]" />}{"x" === e.icon && <Comp_ className="w-[18px] h-[18px]" />}{"instagram" === e.icon && <Comp_Y className="w-[18px] h-[18px]" />}</a>)}</div>;
}
function Comp_X() {
  return <div className="flex flex-col gap-[14px]">{<Comp_O>Contact</Comp_O>}{<a href="mailto:hello@arcfield.co" className="group flex items-center gap-[10px] whitespace-nowrap text-[15px] leading-[1.8] tracking-[-0.075px]">{<F className="w-[18px] h-[18px] text-[#6C4DF5]" />}{<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">hello@arcfield.co</span>}</a>}{<p className="flex items-center gap-[10px] whitespace-nowrap text-[15px] leading-[1.8] tracking-[-0.075px]">{<C className="w-[18px] h-[18px] text-[#6C4DF5]" />}London · New York</p>}{<div className="pt-[6px]">{<Comp_D />}</div>}</div>;
}
function Comp_P({
  mobile: e = !1
}) {
  return <p className={`whitespace-nowrap bg-clip-text font-medium leading-[0.9] text-transparent ${e ? "text-[27vw] tracking-[-0.05em]" : "text-[396px] tracking-[-19.8px]"}`} style={{
    backgroundImage: "linear-gradient(180deg, rgba(185,168,250,0.85) 0%, rgba(244,194,161,0.7) 60%, rgba(248,225,216,0.2) 100%)"
  }}>Arcfield</p>;
}
function Comp_U() {
  return <Comp_G height={731}>{<Comp_B className="flex flex-col gap-[22px]" style={Comp_F(62, 96, 380)}>{<N />}{<p className="text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">Fractional CFO, FP&A and finance operations for founders who want clearer books and bolder plans.</p>}{<Comp_C />}</Comp_B>}{<div className="flex gap-[72px]" style={Comp_F(682, 96)}>{n.map((e, s) => <Comp_B delay={100 + 80 * s} className="flex flex-col gap-[14px]">{<Comp_O>{e.title}</Comp_O>}{e.links.map(e => <Comp_L {...e} />)}</Comp_B>)}{<Comp_B delay={340}>{<Comp_X />}</Comp_B>}</div>}{<div className="flex items-end justify-between border-t border-[#ECE7F3] pt-6 text-[12px] leading-[1.4] text-[#8E879C]" style={Comp_F(62, 333, 1316, 42)}>{<p>© 2026 Arcfield Advisory Ltd. All rights reserved.</p>}{<div className="flex gap-6">{i.map(e => <a href="#" className="transition-colors hover:text-[#1D1630]">{e}</a>)}</div>}</div>}{<div className="overflow-hidden" style={Comp_F(62, 431, 1316, 300)}>{<Comp_B style={Comp_F(10.5, 6)}>{<Comp_P />}</Comp_B>}</div>}</Comp_G>;
}
function Comp_H() {
  return <div className="px-5 pt-16">{<Comp_B className="flex flex-col gap-5">{<N />}{<p className="text-[15px] leading-[1.8] text-[#4E4760]">Fractional CFO, FP&A and finance operations for founders who want clearer books and bolder plans.</p>}{<Comp_C />}</Comp_B>}{<div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10">{n.map(e => <Comp_B className="flex flex-col gap-3">{<Comp_O>{e.title}</Comp_O>}{e.links.map(e => <Comp_L {...e} />)}</Comp_B>)}{<Comp_B className="col-span-2">{<Comp_X />}</Comp_B>}</div>}{<div className="mt-12 flex flex-col gap-3 border-t border-[#ECE7F3] pt-6 text-[12px] leading-[1.4] text-[#8E879C]">{<p>© 2026 Arcfield Advisory Ltd. All rights reserved.</p>}{<div className="flex gap-6">{i.map(e => <a href="#">{e}</a>)}</div>}</div>}{<div className="-mx-5 mt-10 flex justify-center overflow-hidden">{<Comp_B>{<Comp_P mobile={!0} />}</Comp_B>}</div>}</div>;
}
function Comp_M() {
  let e = () => "u" < typeof document ? 1440 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_F(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_G({
  height: e,
  children: s,
  className: r = ""
}) {
  let n = Comp_M() / 1440;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1440,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_J({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (Array.from(document.head.querySelectorAll('link[rel="stylesheet"]')).some(e => e.href === r)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let i = Comp_M() >= 768;
  return <section id={a} className="font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{i ? e : n}</section>;
}
function Comp_B({
  children: e,
  delay: r = 0,
  className: n = "",
  style: a
}) {
  let i = useRef(null),
    Comp_L = function () {
      let e = "(prefers-reduced-motion: reduce)",
        [t, r] = useState(() => window.matchMedia(e).matches);
      return useEffect(() => {
        let t = window.matchMedia(e),
          s = () => r(t.matches);
        return s(), t.addEventListener("change", s), () => t.removeEventListener("change", s);
      }, []), t;
    }(),
    [Comp_O, Comp_C] = useState(!1);
  useEffect(() => {
    if (Comp_L) return;
    let e = i.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_L]);
  let Comp_D = Comp_L || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={i} className={n} style={{
    ...a,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`
  }}>{e}</div>;
}
function Comp_V({
  label: e,
  href: s = "#",
  className: r = "",
  sweepClassName: n = "bg-[#231833]",
  labelClassName: a = "",
  hoverLabelClassName: i = "text-white",
  trailing: Comp_L,
  onClick: Comp_O,
  type: Comp_C
}) {
  let Comp_D = "ease-[cubic-bezier(0.16,1,0.3,1)]",
    Comp_X = `group relative isolate inline-flex items-center overflow-hidden rounded-full transition-[transform,box-shadow] duration-300 ${Comp_D} hover:-translate-y-[3px] hover:shadow-[0_14px_28px_-10px_rgba(35,24,51,0.45)] active:translate-y-0 active:scale-[0.97] ${r}`,
    Comp_P = <React.Fragment>{<span aria-hidden={!0} className={`absolute inset-0 -z-10 origin-left scale-x-0 rounded-full transition-transform duration-500 ${Comp_D} group-hover:scale-x-100 ${n}`} />}{<span className="relative block overflow-hidden whitespace-nowrap">{<span className={`block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${a}`}>{e}</span>}{<span aria-hidden={!0} className={`absolute inset-x-0 top-full block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${i}`}>{e}</span>}</span>}{Comp_L}</React.Fragment>;
  return Comp_C ? <button type={Comp_C} onClick={Comp_O} className={Comp_X}>{Comp_P}</button> : <a href={s} onClick={Comp_O} className={Comp_X}>{Comp_P}</a>;
}
function Comp_W({
  className: e = ""
}) {
  return <svg viewBox="0 0 34 27" fill="none" className={e} aria-hidden={!0}>{<path d="M3.5 24C3.5 13.5 9.5 3.5 17 3.5C24.5 3.5 30.5 13.5 30.5 24" stroke="#92F0CF" strokeWidth="6" strokeLinecap="round" />}{<path d="M12 24C12 19.5 14.2 16 17 16C19.8 16 22 19.5 22 24" stroke="#6C4DF5" strokeWidth="6" strokeLinecap="round" />}</svg>;
}
function N({
  className: e = ""
}) {
  return <a href="#" aria-label="Arcfield home" className={`flex items-center gap-3 ${e}`}>{<Comp_W className="h-[27px] w-[34px] shrink-0" />}{<span className="text-[19px] font-semibold uppercase leading-[1.2] tracking-[0.57px] text-[#1D1630]">Arcfield</span>}</a>;
}
function Comp_Y({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<rect Comp_X="2.625" Comp_Y="2.625" width="12.75" height="12.75" rx="3.75" stroke="currentColor" strokeWidth="1.2" />}{<circle cx="9" cy="9" r="3" stroke="currentColor" strokeWidth="1.2" />}{<circle cx="12.75" cy="5.25" r="0.75" fill="currentColor" />}</svg>;
}
function Comp_K({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<rect Comp_X="2.625" Comp_Y="2.625" width="12.75" height="12.75" rx="3" stroke="currentColor" strokeWidth="1.2" />}{<path d="M6 7.875V12M6 5.85V5.925M8.625 12V7.875M8.625 9.75C8.625 8.55 9.375 7.8 10.425 7.8C11.475 7.8 12 8.55 12 9.75V12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />}</svg>;
}
function F({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<rect Comp_X="2.625" Comp_Y="4.125" width="12.75" height="9.75" rx="2.25" stroke="currentColor" strokeWidth="1.2" />}{<path d="M3.375 5.625L9 9.75L14.625 5.625" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function C({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<path d="M9 15.75C9 15.75 14.25 11.1 14.25 7.125C14.25 4.225 11.9 1.875 9 1.875C6.1 1.875 3.75 4.225 3.75 7.125C3.75 11.1 9 15.75 9 15.75Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />}{<circle cx="9" cy="7.125" r="1.875" stroke="currentColor" strokeWidth="1.2" />}</svg>;
}
function Comp_({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<path d="M3.75 3.75L14.25 14.25M14.25 3.75L3.75 14.25" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />}</svg>;
}
export default function Section11_Footer() {
  return <Comp_J id="footer" desktop={<Comp_U />} mobile={<Comp_H />} />;
}
```

### Install Dependencies:
(no external dependencies required)

### Update /app/page.tsx:

Replace the contents of /app/page.tsx with:

```tsx
"use client";

import Section01_HeaderHero from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section01_HeaderHero";
import Section02_About from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section02_About";
import Section03_Services from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section03_Services";
import Section04_Works from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section04_Works";
import Section05_Marquee from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section05_Marquee";
import Section06_Testimonials from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section06_Testimonials";
import Section07_Testimonials from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section07_Testimonials";
import Section08_Works from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section08_Works";
import Section09_FAQ from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section09_FAQ";
import Section10_Footer from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section10_Footer";
import Section11_Footer from "@/components/templates/finance-advisor-portfolio-landing-page-arcfield/Section11_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Services />
      <Section04_Works />
      <Section05_Marquee />
      <Section06_Testimonials />
      <Section07_Testimonials />
      <Section08_Works />
      <Section09_FAQ />
      <Section10_Footer />
      <Section11_Footer />
    </main>
  );
}

```

### Rules:
- Copy each file EXACTLY as provided
- Do NOT modify, refactor, or rename anything
- Do NOT change any Tailwind classes
- Do NOT add features or "improvements"
- Just create the 11 files and update page.tsx