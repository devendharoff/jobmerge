// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = [{
  year: "2025",
  award: "World Architecture Festival",
  project: "Hatta Mountain Pavilion",
  result: "Shortlist · Hotel & leisure"
}, {
  year: "2024",
  award: "Middle East Architect Awards",
  project: "Jumeirah Courtyard Villa",
  result: "Winner · Residential"
}, {
  year: "2024",
  award: "Cityscape Awards",
  project: "Al Seef Creekside Library",
  result: "Winner · Institutional"
}, {
  year: "2023",
  award: "Dubai Design Week · Abwab",
  project: "Al Seef Creekside Library",
  result: "Honourable mention"
}, {
  year: "2022",
  award: "Middle East Architect Awards",
  project: "Al Barsha Terraced Apartments",
  result: "Winner · Multi-family housing"
}, {
  year: "2021",
  award: "Cityscape Awards",
  project: "Al Barsha Terraced Apartments",
  result: "Commendation"
}, {
  year: "2019",
  award: "Middle East Architect Awards",
  project: "Al Warqa Primary School",
  result: "Winner · Educational"
}, {
  year: "2016",
  award: "Cityscape Awards",
  project: "Mirdif Family Villa",
  result: "Commendation"
}];
function Comp_S() {
  return <Comp_L height={1e3} className="bg-[#EAF2EC]">{<Comp_F style={Comp_O(80, 110)}>{<Comp_H index="05">Recognition</Comp_H>}</Comp_F>}{<Comp_F delay={200} style={Comp_O(76, 160, 900)}>{<h2 className="font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[67px] font-extrabold leading-[1] tracking-[-0.035em]">Recognised by our peers, at home and abroad.</h2>}</Comp_F>}{<Comp_F delay={260} style={Comp_O(80, 340, 1440)}>{<div className="grid grid-cols-[120px_520px_420px_1fr] border-b border-[#1A1916] pb-[12px] text-[#1A1916]/55 font-['Geist_Mono',ui-monospace,monospace] text-[12px] uppercase tracking-[0.14em]">{<span>Year</span>}{<span>Award</span>}{<span>Project</span>}{<span>Result</span>}</div>}</Comp_F>}{<ul style={Comp_O(80, 378, 1440)}>{r.map((e, a) => <Comp_F delay={70 * a}>{<li className="group relative grid h-[68px] grid-cols-[120px_520px_420px_1fr] items-center overflow-hidden border-b border-[#1A1916]/15 transition-colors duration-500 hover:text-[#FBF3E8]">{<span className="absolute inset-0 origin-left scale-x-0 bg-[#B5583B] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />}{<span className="relative pl-[4px] font-['Geist_Mono',ui-monospace,monospace] text-[14px] tabular-nums transition-transform duration-500 group-hover:translate-x-[16px]">{e.year}</span>}{<span className="relative font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[20px] font-bold tracking-[-0.01em]">{e.award}</span>}{<span className="relative text-[16px] text-[#1A1916]/75 transition-colors duration-500 group-hover:text-[#FBF3E8]/85">{e.project}</span>}{<span className="relative flex items-center justify-between pr-[16px] text-[15px]">{e.result}{<Comp_D className="h-4 w-4 -translate-x-3 opacity-0 transition-all duration-500 group-hover:-rotate-45 group-hover:translate-x-0 group-hover:opacity-100" />}</span>}</li>}</Comp_F>)}</ul>}</Comp_L>;
}
function Comp_I() {
  return <div className="bg-[#EAF2EC] px-5 py-16">{<Comp_F>{<Comp_H index="05">Recognition</Comp_H>}</Comp_F>}{<Comp_F delay={200}>{<h2 className="mt-5 font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[35px] font-extrabold leading-[1] tracking-[-0.035em]">Recognised by our peers, at home and abroad.</h2>}</Comp_F>}{<ul className="mt-8 border-t border-[#1A1916]">{r.map((e, a) => <Comp_F delay={60 * a}>{<li className="border-b border-[#1A1916]/15 py-4">{<div className="flex items-baseline justify-between gap-3">{<span className="font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[18px] font-bold leading-[1.15] tracking-[-0.01em]">{e.award}</span>}{<span className="font-['Geist_Mono',ui-monospace,monospace] text-[13px] text-[#B5583B]">{e.year}</span>}</div>}{<p className="mt-1 text-[14px] text-[#1A1916]/65">{e.project} · {e.result}</p>}</li>}</Comp_F>)}</ul>}</div>;
}
function Comp_N() {
  let [e, t] = React.useState(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return React.useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_O(e, t, a, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: a,
    height: r
  };
}
function Comp_L({
  height: e,
  children: a,
  className: r = ""
}) {
  let Comp_S = Comp_N() / 1600;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * Comp_S
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${Comp_S})`,
      transformOrigin: "top left"
    }}>{a}</div>}</div>;
}
function Comp_C(e) {
  React.useEffect(() => {
    if (document.querySelector(`link[href="${e}"]`)) return;
    let t = document.createElement("link");
    t.rel = "stylesheet", t.href = e, document.head.appendChild(t);
  }, [e]);
}
function Comp_U({
  id: e,
  desktop: a,
  mobile: r
}) {
  Comp_C("https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@700;800&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap"), Comp_C("https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800&display=swap");
  let Comp_S = Comp_N() >= 768;
  return <section id={e} className="font-['Geist',system-ui,sans-serif] text-[#1A1916] antialiased">{Comp_S ? a : r}</section>;
}
function Comp_F({
  children: e,
  delay: r = 0,
  className: Comp_S = "",
  style: Comp_I
}) {
  let Comp_N = React.useRef(null),
    [Comp_O, Comp_L] = React.useState(!1),
    Comp_C = function () {
      let e = "(prefers-reduced-motion: reduce)",
        [t, r] = React.useState(() => window.matchMedia(e).matches);
      return React.useEffect(() => {
        let t = window.matchMedia(e),
          a = () => r(t.matches);
        return t.addEventListener("change", a), () => t.removeEventListener("change", a);
      }, []), t;
    }();
  React.useEffect(() => {
    let e = Comp_N.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_L(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, []);
  let Comp_U = Comp_O || Comp_C,
    Comp_D = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_N} className={Comp_S} style={{
    ...Comp_I,
    opacity: +!!Comp_U,
    transform: Comp_U ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_U ? "none" : "blur(12px)",
    transition: Comp_C ? "none" : `opacity 1100ms ${Comp_D} ${r}ms, transform 1100ms ${Comp_D} ${r}ms, filter 1100ms ${Comp_D} ${r}ms`
  }}>{e}</div>;
}
function Comp_D({
  className: e = ""
}) {
  return <svg viewBox="0 0 16 16" fill="none" className={e} aria-hidden="true">{<path d="M2 8h11.5M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" />}</svg>;
}
function Comp_H({
  index: e,
  children: a,
  dark: r = !1
}) {
  return <div className={`flex items-center gap-3 font-['Geist_Mono',ui-monospace,monospace] text-[13px] uppercase tracking-[0.14em] ${r ? "text-[#FBF3E8]" : "text-[#1A1916]"}`}>{<span className={r ? "text-[#F3A970]" : "text-[#B5583B]"}>[{e}]</span>}{<span>{a}</span>}{<span className={`h-px w-10 ${r ? "bg-[#FBF3E8]/30" : "bg-[#1A1916]/25"}`} />}</div>;
}
export default function Section06_Works() {
  return <Comp_U id="awards" desktop={<Comp_S />} mobile={<Comp_I />} />;
}