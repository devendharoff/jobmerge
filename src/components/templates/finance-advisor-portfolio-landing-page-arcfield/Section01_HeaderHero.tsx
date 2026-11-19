// @ts-nocheck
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