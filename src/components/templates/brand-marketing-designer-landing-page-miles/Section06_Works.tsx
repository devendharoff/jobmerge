// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = "https://fonts.googleapis.com/css2?family=Gilda+Display&family=Give+You+Glory&family=Inter+Tight:wght@400&display=swap",
  i = [{
    no: "01",
    title: "Discover",
    icon: "discover",
    Comp_X: 80,
    text: "Every project starts with listening. I dive into your business, audience, competitors, and goals to find what makes your brand truly different."
  }, {
    no: "02",
    title: "Design",
    icon: "design",
    Comp_X: 442,
    text: "Ideas become identity. I sketch, explore and refine concepts until every logo, colour and typeface tells your story clearly."
  }, {
    no: "03",
    title: "Develop",
    icon: "develop",
    Comp_X: 805,
    text: "I build the full system: guidelines, templates, packaging and social assets, so your brand stays consistent everywhere."
  }, {
    no: "04",
    title: "Launch",
    icon: "launch",
    Comp_X: 1167,
    text: "Your brand goes live with confidence. I support the rollout across print, digital and social, then track what’s working."
  }];
function Comp_A({
  className: e = ""
}) {
  return <h2 className={`m-0 font-['Gilda_Display',serif] font-normal capitalize text-[#312c2c] ${e}`}>How I Bring {<span className="font-['Give_You_Glory',cursive] leading-[0] text-[#e83f20]">Brands</span>} To Life.</h2>;
}
function Comp_R({
  step: e,
  active: n,
  onActivate: s,
  small: i = !1
}) {
  return <button type="button" onMouseEnter={s} onFocus={s} onClick={s} aria-pressed={n} className={`relative block w-full h-full cursor-pointer overflow-hidden border-0 p-0 text-left transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${i ? "rounded-[14px]" : "rounded-[16px]"} ${n ? "bg-[#e83f20] text-white" : "bg-white text-[#312c2c] hover:-translate-y-[4px]"}`}>{<span className={`absolute font-['Inter_Tight',sans-serif] capitalize ${i ? "left-[16px] top-[14px] text-[16px] leading-[20px]" : "left-[30px] top-[30px] text-[20px] leading-[25px]"}`}>{e.no}</span>}{<span className={`absolute left-1/2 -translate-x-1/2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${n ? "scale-[1.06]" : ""} ${i ? "top-[34px] w-[70px] h-[70px]" : "top-[67px] w-[116px] h-[116px]"}`}>{<Comp_D name={e.icon} />}</span>}{<span className={`absolute left-0 w-full text-center font-['Gilda_Display',serif] capitalize transition-colors duration-500 ${n ? "text-white" : "text-[#4e4e4e]"} ${i ? "top-[118px] text-[24px] leading-[28px]" : "top-[233px] text-[40px] leading-[40px] tracking-[-1.2px]"}`}>{e.title}</span>}</button>;
}
function Comp_L({
  active: e,
  className: n = ""
}) {
  return <div className={`grid ${n}`} aria-live="polite">{i.map((n, s) => <p className="m-0 capitalize transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [grid-area:1/1]" style={{
      opacity: +(s === e),
      transform: s === e ? "none" : "translateY(14px)",
      filter: s === e ? "none" : "blur(6px)"
    }} aria-hidden={s !== e}>{n.text}</p>)}</div>;
}
function Comp_O() {
  let [e, s] = React.useState(2),
    Comp_O = React.useRef(null),
    [Comp_C, Comp_D] = React.useState(Comp_M);
  React.useEffect(() => {
    let e = Comp_O.current;
    if (!e || Comp_M()) return;
    let t = new IntersectionObserver(([e]) => Comp_D(e.isIntersecting), {
      threshold: .4
    });
    return t.observe(e), () => t.disconnect();
  }, []);
  let Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <Comp_U id="process" height={753} className="bg-[#efdfd1]">{<Comp_F className="flex justify-center" style={Comp_P(0, 80, 1600)}>{<Comp_G>Process</Comp_G>}</Comp_F>}{<Comp_F delay={200} style={Comp_P(0, 118, 1600)}>{<Comp_A className="text-center text-[60px] leading-[74px] tracking-[-1.8px]" />}</Comp_F>}{<div ref={Comp_O} className="pointer-events-none" style={Comp_P(80, 238, 1440, 316)} />}{i.map((n, Comp_A) => <div style={{
      ...Comp_P(n.Comp_X, 238, 353, 316),
      zIndex: i.length - Comp_A,
      transform: Comp_C ? "none" : `translateX(${i[0].Comp_X - n.Comp_X + 10 * Comp_A}px) scale(${1 - .03 * Comp_A})`,
      transition: Comp_C ? `transform 900ms ${Comp_X} ${200 + 180 * Comp_A}ms` : `transform 500ms ${Comp_X}`
    }}>{<Comp_R step={n} active={e === Comp_A} onActivate={() => s(Comp_A)} />}</div>)}{<Comp_F delay={300} style={Comp_P(534, 594, 531)}>{<Comp_L active={e} className="text-center text-[20px] leading-[30px] text-[#595959]" />}</Comp_F>}</Comp_U>;
}
function Comp_C() {
  let [e, s] = React.useState(2);
  return <section id="process" className="bg-[#efdfd1] px-[20px] py-[64px]">{<Comp_F className="flex justify-center">{<Comp_G>Process</Comp_G>}</Comp_F>}{<Comp_F delay={200} className="mt-[14px]">{<Comp_A className="text-center text-[38px] leading-[46px] tracking-[-1.1px]" />}</Comp_F>}{<div className="mt-[32px] grid grid-cols-2 gap-[10px]">{i.map((n, i) => <Comp_F delay={80 * i} className="h-[164px]">{<Comp_R step={n} active={e === i} onActivate={() => s(i)} small={!0} />}</Comp_F>)}</div>}{<Comp_L active={e} className="mt-[24px] text-center text-[17px] leading-[26px] text-[#595959]" />}</section>;
}
function Comp_D({
  name: e
}) {
  return <svg viewBox="0 0 116 116" className="block w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden={!0}>{"discover" === e && <React.Fragment>{<path d="M14.5 40.93V33.31C14.5 22.92 22.92 14.5 33.32 14.5H39.55" />}{<path d="M14.5 75.07V82.69C14.5 93.08 22.92 101.5 33.32 101.5H39.39" />}{<path d="M101.5 75.07V82.69C101.5 93.08 93.08 101.5 82.69 101.5H76.46" />}{<path d="M101.5 40.93V33.31C101.5 22.92 93.08 14.5 82.68 14.5H76.61" />}{<circle cx="56.46" cy="56.03" Comp_R="16.8" />}{<path d="M67.88 68.33L76.34 76.77" />}</React.Fragment>}{"design" === e && <React.Fragment>{<path d="M37.61 14.5H78.38C92.63 14.5 101.5 24.56 101.5 38.79V77.21C101.5 91.44 92.63 101.5 78.38 101.5H37.61C23.36 101.5 14.5 91.44 14.5 77.21V38.79C14.5 24.56 23.41 14.5 37.61 14.5Z" />}{<path d="M60.23 39.49L62.2 35.93C63.59 33.42 67 32.93 69.04 34.97L83.41 49.34C85.44 51.37 84.96 54.79 82.44 56.18L78.88 58.14C76.91 59.24 74.45 58.89 72.86 57.3L61.08 45.52C59.48 43.92 59.14 41.47 60.23 39.49Z" />}{<path d="M72.54 56.96L69.16 77.35C68.93 78.76 67.69 79.8 66.24 79.77C61.08 79.63 48.87 79.64 39.73 82.2C38.65 82.49 37.61 82.12 36.93 81.43C36.24 80.74 35.87 79.71 36.18 78.65C38.71 69.49 38.75 57.29 38.59 52.11C38.57 50.68 39.61 49.45 41.02 49.21L61.42 45.84" />}{<path d="M51.24 67.13L36.92 81.45" />}</React.Fragment>}{"develop" === e && <React.Fragment>{<path d="M79.77 20.27V30.46C79.77 34.01 82.28 36.23 85.84 36.23H95.43C98.98 36.23 101.5 34.02 101.5 30.46V20.27C101.5 16.71 98.98 14.5 95.43 14.5H85.84C82.28 14.5 79.77 16.71 79.77 20.27Z" />}{<path d="M14.5 20.27V30.46C14.5 34.01 17.01 36.23 20.57 36.23H30.16C33.72 36.23 36.23 34.02 36.23 30.46V20.27C36.23 16.71 33.72 14.5 30.16 14.5H20.57C17.01 14.5 14.5 16.71 14.5 20.27Z" />}{<path d="M79.77 85.54V95.72C79.77 99.27 82.28 101.5 85.84 101.5H95.43C98.98 101.5 101.5 99.28 101.5 95.72V85.54C101.5 81.98 98.98 79.76 95.43 79.76H85.84C82.28 79.76 79.77 81.98 79.77 85.54Z" />}{<path d="M14.5 85.54V95.72C14.5 99.27 17.01 101.5 20.57 101.5H30.16C33.72 101.5 36.23 99.28 36.23 95.72V85.54C36.23 81.98 33.72 79.76 30.16 79.76H20.57C17.01 79.76 14.5 81.98 14.5 85.54Z" />}{<path d="M36.34 25.28H79.8M36.34 90.63H79.8M25.54 36.23V79.76M90.63 36.23V79.76" />}{<path d="M42.53 63.25L52.85 63.25L52.85 73.57" />}{<path d="M73.47 52.65H63.15L63.15 42.33" />}</React.Fragment>}{"launch" === e && <React.Fragment>{<path d="M34.16 63.46L20.28 79.73V92.56C26.72 90.92 33.25 89.68 39.85 88.85C51.92 87.39 64.12 87.39 76.2 88.85C82.77 89.68 89.29 90.92 95.71 92.56V79.73L81.61 63.46" />}{<path d="M40.74 91.72C37.01 81.52 34.73 70.85 33.97 60.02C33.97 60.02 32.89 25.22 58 14.5C82.73 24.8 82.03 60.02 82.03 60.02C81.29 70.86 79.01 81.53 75.26 91.72C74.16 95.14 72.68 98.42 70.84 101.5H45.21C43.49 98.35 42 95.08 40.74 91.72Z" />}{<circle cx="58.15" cy="59.08" Comp_R="6.73" />}{<path d="M54.24 37.02H77.47" />}</React.Fragment>}</svg>;
}
function Comp_X() {
  let [e, t] = React.useState(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return React.useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_P(e, t, n, s) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: n,
    height: s
  };
}
function Comp_U({
  height: e,
  id: n,
  className: s = "",
  children: i
}) {
  let Comp_A = Comp_X() / 1600;
  return <section id={n} className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * Comp_A
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${Comp_A})`,
      transformOrigin: "top left"
    }}>{i}</div>}</section>;
}
function Comp_H({
  desktop: e,
  mobile: i
}) {
  React.useEffect(() => {
    if (document.querySelector(`link[href="${s}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = s, document.head.appendChild(e);
  }, []);
  let Comp_A = Comp_X() >= 768;
  return <div className="font-['Inter_Tight',sans-serif] text-[#312c2c] antialiased">{Comp_A ? e : i}</div>;
}
function Comp_M() {
  return typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
}
function Comp_F({
  children: e,
  delay: s = 0,
  className: i = "",
  style: Comp_A
}) {
  let Comp_R = React.useRef(null),
    [Comp_L] = React.useState(Comp_M),
    [Comp_O, Comp_C] = React.useState(!1);
  React.useEffect(() => {
    if (Comp_L) return;
    let e = Comp_R.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_L]);
  let Comp_D = Comp_L || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_R} className={i} style={{
    ...Comp_A,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_L ? void 0 : `opacity 1100ms ${Comp_X} ${s}ms, transform 1100ms ${Comp_X} ${s}ms, filter 1100ms ${Comp_X} ${s}ms`
  }}>{e}</div>;
}
function Comp_G({
  children: e,
  dark: n = !1,
  square: s = "#e83f20"
}) {
  return <div className="flex items-center gap-[5px]">{<span className="block w-[8px] h-[8px] rounded-[2px]" style={{
      background: s
    }} />}{<p className={`whitespace-nowrap text-[18px] capitalize leading-[24px] ${n ? "text-white" : "text-black"}`}>{e}</p>}{<span className="block w-[8px] h-[8px] rounded-[2px]" style={{
      background: s
    }} />}</div>;
}
export default function Section06_Works() {
  return <Comp_H desktop={<Comp_O />} mobile={<Comp_C />} />;
}