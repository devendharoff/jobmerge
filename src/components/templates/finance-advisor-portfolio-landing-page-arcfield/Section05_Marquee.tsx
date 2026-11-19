// @ts-nocheck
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