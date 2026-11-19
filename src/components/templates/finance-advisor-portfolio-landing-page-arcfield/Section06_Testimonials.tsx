// @ts-nocheck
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
  return <svg viewBox="0 0 26 26" fill="none" className={s} aria-hidden={!0}>{"Northbeam" === e && <React.Fragment>{<circle cx="13" cy="14.08" r="4.55" {...r} strokeWidth={1.84} />}{<path d="M13 3.79V7.04M4.875 7.58L7.15 9.86M21.125 7.58L18.85 9.86M3.25 22.21H22.75" {...r} strokeWidth={1.84} />}</React.Fragment>}{"Quillio" === e && <React.Fragment>{<path d="M21.125 4.875C13 5.417 7.042 10.833 5.958 20.042C10.292 19.5 13.542 17.875 15.708 15.167H11.375C14.625 14.083 16.792 12.783 18.092 10.833H14.083C17.55 9.317 20.042 7.583 21.125 4.875Z" {...r} />}{<path d="M4.333 21.667L7.583 18.417" {...r} />}</React.Fragment>}{"Tessera" === e && <React.Fragment>{<rect x="4.33" y="4.33" width="7.58" height="7.58" rx="1.73" {...r} />}{<circle cx="17.875" cy="8.125" r="3.79" {...r} />}{<circle cx="8.125" cy="17.875" r="3.79" {...r} />}{<rect x="14.08" y="14.08" width="7.58" height="7.58" rx="1.73" {...r} />}</React.Fragment>}{"Fernlight" === e && <path d="M13 22.75V9.75M13 9.75C13 6.5 15.167 3.792 19.5 3.792C19.5 8.125 16.792 10.292 13 10.292V9.75ZM13 14.083C13 10.833 10.833 8.125 6.5 8.125C6.5 12.458 9.208 14.625 13 14.625V14.083Z" {...r} />}{"Ordinal" === e && <React.Fragment>{<circle cx="13" cy="13" r="9.21" {...r} />}{<circle cx="13" cy="13" r="5.2" {...r} />}{<circle cx="13" cy="13" r="1.52" fill="currentColor" />}</React.Fragment>}{"Kitewise" === e && <React.Fragment>{<path d="M13 3.25L19.5 11.375L13 22.75L6.5 11.375L13 3.25Z" {...r} />}{<path d="M6.5 11.375H19.5M13 3.25V22.75" {...r} />}</React.Fragment>}</svg>;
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