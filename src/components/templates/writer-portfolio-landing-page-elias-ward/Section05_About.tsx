// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let n = "https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  r = [{
    title: "Ghostwriting",
    text: "Books and memoirs written in your voice, from the first interview to the final manuscript.",
    price: "From $18k"
  }, {
    title: "Long-form Essays",
    text: "Thoughtful features, columns and op-eds for magazines, journals and online publications.",
    price: "From $1.2k"
  }, {
    title: "Brand Storytelling",
    text: "Manifestos, About pages and verbal identities that sound like a person, not a committee.",
    price: "From $4k"
  }, {
    title: "Website Copy",
    text: "Clear, persuasive copy for landing pages, product launches and personal portfolios.",
    price: "From $2.5k"
  }, {
    title: "Editing & Coaching",
    text: "Developmental edits and one-to-one sessions for writers finishing their first book.",
    price: "From $150/hr"
  }],
  a = "Five ways to work together. Every project starts with a free 45-minute call, a clear brief and a fixed quote — no surprises.";
function Comp_I() {
  let [e, n] = useState(null);
  return <Comp_M height={1180}>{<Comp_U style={Comp_D(40, 128, 400)}>{<Comp_G className="text-[#F3EEE5]/70">(04) Writing services</Comp_G>}</Comp_U>}{<div style={Comp_D(520, 96, 1040)}>{<Comp_F as="h2" lines={[<React.Fragment>What I write {<span className="font-['Instrument_Serif',serif] normal-case italic text-[#E5383B]">for you</span>}</React.Fragment>]} className="font-['Anton',sans-serif] text-[124px] uppercase leading-[0.95]" />}</div>}{<Comp_U delay={300} style={Comp_D(520, 252, 520)}>{<p className="text-[18px] min-[1200px]:text-[21px] leading-[1.6] text-[#F3EEE5]/60">{a}</p>}</Comp_U>}{<div style={Comp_D(0, 400, 1600, 740)} onMouseLeave={() => n(null)}>{r.map((s, r) => <Comp_U delay={100 * r}>{<a href="#contact" onMouseEnter={() => n(r)} className="group relative block h-[148px] overflow-hidden border-t border-[#F3EEE5]/15">{<span className={`absolute inset-0 origin-bottom bg-[#E5383B] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${e === r ? "scale-y-100" : "scale-y-0"}`} />}{<span style={Comp_D(40, 62)} className="font-['JetBrains_Mono',monospace] text-[14px] min-[1200px]:text-[16px] text-[#F3EEE5]/60">0{r + 1}</span>}{<span style={Comp_D(520, 40)} className={`font-['Anton',sans-serif] text-[64px] uppercase leading-none transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${e === r ? "translate-x-4" : ""}`}>{s.title}</span>}{<span style={Comp_D(1080, 46, 320)} className={`text-[16px] min-[1200px]:text-[19px] leading-[1.5] transition-colors ${e === r ? "text-[#FFF8F0]" : "text-[#F3EEE5]/60"}`}>{s.text}</span>}{<span style={Comp_D(1420, 62, 140)} className="flex items-center justify-end gap-3 font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase">{s.price}{<Comp_H className={`transition-transform duration-500 ${e === r ? "-rotate-45" : ""}`} />}</span>}</a>}</Comp_U>)}{<div className="border-t border-[#F3EEE5]/15" />}</div>}</Comp_M>;
}
function Comp_L() {
  let [e, n] = useState(0);
  return <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-10 md:py-28">{<Comp_U>{<Comp_G className="text-[#F3EEE5]/70">(04) Writing services</Comp_G>}</Comp_U>}{<Comp_U delay={200}>{<h2 className="mt-5 font-['Anton',sans-serif] text-[54px] uppercase leading-[0.95] md:text-[80px]">What I write {<span className="whitespace-nowrap font-['Instrument_Serif',serif] normal-case italic text-[#E5383B]">for you</span>}</h2>}</Comp_U>}{<Comp_U delay={300}>{<p className="mt-5 max-w-[620px] text-[16px] leading-[1.6] text-[#F3EEE5]/60 md:text-[18px]">{a}</p>}</Comp_U>}{<div className="mt-10">{r.map((s, r) => <Comp_U delay={80 * r}>{<div className="border-t border-[#F3EEE5]/15">{<button type="button" onClick={() => n(e === r ? -1 : r)} className="flex w-full items-center gap-4 py-5 text-left">{<span className="font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] text-[#F3EEE5]/50">0{r + 1}</span>}{<span className="flex-1 font-['Anton',sans-serif] text-[30px] uppercase leading-none md:text-[44px]">{s.title}</span>}{<span className={`text-[24px] text-[#E5383B] transition-transform duration-300 ${e === r ? "rotate-45" : ""}`}>+</span>}</button>}{<div className={`grid transition-[grid-template-rows] duration-500 ${e === r ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>{<div className="overflow-hidden">{<p className="max-w-[640px] pb-2 text-[15px] leading-[1.55] text-[#F3EEE5]/65 md:text-[18px]">{s.text}</p>}{<p className="pb-6 font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase text-[#E5383B]">{s.price}</p>}</div>}</div>}</div>}</Comp_U>)}{<div className="border-t border-[#F3EEE5]/15" />}</div>}</div>;
}
function Comp_O() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_C() {
  let [e, t] = useState(() => "u" > typeof document ? document.documentElement.clientWidth : 1600);
  return useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_D(e, t, s, n) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: n
  };
}
function Comp_M({
  height: e,
  children: s
}) {
  let n = Comp_C() / 1600;
  return <div className="relative w-full overflow-hidden" style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_P({
  id: e,
  className: r,
  desktop: a,
  mobile: Comp_I,
  as: Comp_L = "section",
  label: Comp_O
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${n}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = n, document.head.appendChild(e);
  }, []);
  let Comp_D = Comp_C() >= 1200;
  return <Comp_L id={e} aria-label={Comp_O} className={`relative font-['Inter_Tight',sans-serif] antialiased ${r}`}>{Comp_D ? a : Comp_I}</Comp_L>;
}
function Comp_X(e = .15) {
  let t = useRef(null),
    [n, r] = useState(!1);
  return useEffect(() => {
    let s = t.current;
    if (!s) return;
    let n = new IntersectionObserver(([e]) => r(e.isIntersecting), {
      threshold: e
    });
    return n.observe(s), () => n.disconnect();
  }, [e]), [t, n];
}
function Comp_U({
  children: e,
  delay: s = 0,
  className: n = "",
  style: r
}) {
  let [a, Comp_I] = Comp_X(.15),
    Comp_L = Comp_O(),
    Comp_C = Comp_I || Comp_L,
    Comp_D = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={a} className={n} style={{
    ...r,
    opacity: +!!Comp_C,
    transform: Comp_C ? "none" : "translateY(48px) scale(0.97)",
    filter: Comp_C ? "none" : "blur(8px)",
    transition: Comp_L ? "none" : `opacity 1200ms ${Comp_D} ${s}ms, transform 1400ms ${Comp_D} ${s}ms, filter 1000ms ${Comp_D} ${s}ms`
  }}>{e}</div>;
}
function Comp_H({
  className: e = "",
  size: s = 16
}) {
  return <svg width={s} height={s} viewBox="0 0 16 16" fill="none" className={e} aria-hidden={!0}>{<path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_F({
  lines: e,
  className: s = "",
  delay: n = 0,
  stagger: r = 110,
  as: a = "div"
}) {
  let [Comp_I, Comp_L] = Comp_X(.2),
    Comp_C = Comp_O(),
    Comp_D = Comp_L || Comp_C;
  return <Comp_A ref={Comp_I} className={s}>{e.map((s, a) => <span className="block overflow-hidden pb-[0.06em]">{<span className="block" style={{
        transform: Comp_D ? "translateY(0%)" : "translateY(105%)",
        transition: Comp_C ? "none" : `transform 1300ms cubic-bezier(0.19,1,0.22,1) ${n + a * r}ms`
      }}>{s}</span>}{a < e.length - 1 ? " " : null}</span>)}</Comp_A>;
}
function Comp_G({
  children: e,
  className: s = ""
}) {
  let [n, r] = Comp_X(.3),
    a = Comp_O(),
    Comp_I = r || a,
    Comp_L = e.split(" "),
    Comp_C = 0;
  return <p ref={n} onMouseEnter={() => {
    let e = n.current;
    e && !a && window.matchMedia("(hover: hover)").matches && e.querySelectorAll("[data-ch]").forEach((e, t) => {
      e.animate([{
        transform: "rotate(0deg)",
        opacity: 1
      }, {
        transform: "rotate(-45deg)",
        opacity: 0,
        offset: .45
      }, {
        transform: "rotate(0deg)",
        opacity: 1
      }], {
        duration: 640,
        delay: 18 * t,
        easing: "cubic-bezier(0.34,1.4,0.64,1)"
      });
    });
  }} aria-label={e} className={`font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] ${s}`}>{<span aria-hidden={!0} className="text-[#E5383B]">●</span>}{<span aria-hidden={!0}>  </span>}{Comp_L.map((e, s) => <span aria-hidden={!0}>{<span className="inline-block whitespace-nowrap">{e.split("").map(e => {
          let s = Comp_C++;
          return <span data-ch="" className="inline-block origin-[0%_50%]" style={{
            transform: Comp_I ? "rotate(0deg)" : "rotate(-45deg)",
            opacity: +!!Comp_I,
            transition: a ? "none" : `transform 700ms cubic-bezier(0.34,1.8,0.64,1) ${28 * s}ms, opacity 400ms ease ${28 * s}ms`
          }}>{e}</span>;
        })}</span>}{s < Comp_L.length - 1 ? " " : ""}</span>)}</p>;
}
export default function Section05_About() {
  return <Comp_P id="services" className="bg-[#0F0E0C] text-[#F3EEE5]" desktop={<Comp_I />} mobile={<Comp_L />} />;
}