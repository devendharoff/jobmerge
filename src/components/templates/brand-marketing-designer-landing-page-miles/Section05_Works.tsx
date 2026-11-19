// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = "https://fonts.googleapis.com/css2?family=Gilda+Display&family=Give+You+Glory&family=Inter+Tight:wght@400&family=Onest:wght@500&display=swap",
  i = [{
    client: "Fernlight",
    logo: "fernlight",
    award: "Packaging Excellence",
    project: "Botanical Skincare Rebrand (Beauty)",
    year: "2026",
    href: "#",
    image: "https://cdn.jiro.build/Miles/Image/a5.webp"
  }, {
    client: "Northbeam",
    logo: "northbeam",
    award: "Brand Identity System",
    project: "Specialty Coffee Roaster Launch (F&B)",
    year: "2025",
    href: "#",
    image: "https://cdn.jiro.build/Miles/Image/a4.webp"
  }, {
    client: "Kitewise",
    logo: "kitewise",
    award: "Campaign Of The Year",
    project: "Move Different Sneaker Launch (Retail)",
    year: "2025",
    href: "#",
    image: "https://cdn.jiro.build/Miles/Image/a7.webp"
  }, {
    client: "Tessera",
    logo: "tessera",
    award: "Visual Identity",
    project: "Architecture Studio Rebrand (Design)",
    year: "2024",
    href: "#",
    image: "https://cdn.jiro.build/Miles/Image/a3.webp"
  }, {
    client: "Ordinal",
    logo: "ordinal",
    award: "Retail Experience",
    project: "Independent Bookstore Identity (Culture)",
    year: "2024",
    href: "#",
    image: "https://cdn.jiro.build/Miles/Image/a2.webp"
  }, {
    client: "Quillio",
    logo: "quillio",
    award: "Social Growth",
    project: "Fashion Label Content System (Fashion)",
    year: "2023",
    href: "#",
    image: "https://cdn.jiro.build/Miles/Image/a6.webp"
  }];
function Comp_A({
  className: e = ""
}) {
  return <h2 className={`m-0 font-['Gilda_Display',serif] font-normal capitalize text-white ${e}`}>From Idea To {<span className="font-['Give_You_Glory',cursive] leading-[0]">Impact.</span>}</h2>;
}
function Comp_R({
  name: e,
  logo: n
}) {
  return <div className="flex items-center gap-[9px] text-white">{<Comp_X name={n} />}{<span className="font-['Onest',sans-serif] text-[20px] font-medium leading-[24px] tracking-[-0.2px]">{e}</span>}</div>;
}
let l = "group block rounded-[20px] border border-solid border-[#543632] bg-[#0f0200] text-white no-underline transition-[border-color,background-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#e83f20] hover:bg-[#1c0906]";
function Comp_O({
  src: e,
  alt: n,
  active: s,
  Comp_X: i,
  tilt: Comp_A
}) {
  return <div className="pointer-events-none absolute top-1/2 z-10 h-[166px] w-[148px]" style={{
    left: 0,
    transform: `translate(${i - 74}px, -50%) rotate(${s ? Comp_A : 0}deg) scale(${s ? 1 : .4})`,
    opacity: +!!s,
    transition: "transform 650ms cubic-bezier(0.16,1,0.3,1), opacity 300ms ease, clip-path 600ms cubic-bezier(0.16,1,0.3,1)",
    clipPath: s ? "inset(0% 0% 0% 0% round 14px)" : "inset(50% 50% 50% 50% round 14px)"
  }}>{<img src={e} alt={n} className="w-full h-full rounded-[14px] object-cover shadow-[0_18px_40px_-16px_rgba(0,0,0,0.7)]" />}</div>;
}
function Comp_C() {
  let [e, s] = React.useState(-1),
    [Comp_C, Comp_D] = React.useState(0),
    [Comp_X, Comp_P] = React.useState(0),
    Comp_M = React.useRef(0),
    v = React.useRef(0),
    b = (t, n) => {
      let i = t.currentTarget.getBoundingClientRect(),
        Comp_A = (t.clientX - i.left) / i.width * 1440;
      Comp_P(Math.max(-8, Math.min(8, (Comp_A - Comp_M.current) * .4))), Comp_M.current = Comp_A, window.clearTimeout(v.current), v.current = window.setTimeout(() => Comp_P(0), 140), Comp_D(Math.max(74, Math.min(1366, Comp_A))), e !== n && s(n);
    },
    y = React.useRef(null),
    [w, N] = React.useState(Comp_F);
  React.useEffect(() => {
    let e = y.current;
    if (!e || Comp_F()) return;
    let t = new IntersectionObserver(([e]) => N(e.isIntersecting), {
      threshold: .25
    });
    return t.observe(e), () => t.disconnect();
  }, []);
  let M = "cubic-bezier(0.16,1,0.3,1)";
  return <Comp_H id="case-study" height={1218} className="bg-[#0f0200]">{<Comp_G className="flex justify-center" style={Comp_U(0, 80, 1600)}>{<Comp_J dark={!0}>Case Study</Comp_J>}</Comp_G>}{<Comp_G delay={200} style={Comp_U(0, 118, 1600)}>{<Comp_A className="text-center text-[60px] leading-[74px] tracking-[-1.8px]" />}</Comp_G>}{<div ref={y} className="pointer-events-none" style={Comp_U(80, 258, 1440, 880)} />}{i.map((n, Comp_A) => <div style={{
      ...Comp_U(80, 258 + 150 * Comp_A, 1440, 130),
      zIndex: e === Comp_A ? 20 : i.length - Comp_A,
      transform: w ? "none" : `translateY(${-(150 * Comp_A) + 8 * Comp_A}px) scale(${1 - .02 * Comp_A})`,
      opacity: w || Comp_A < 3 ? 1 : 0,
      transition: w ? `transform 900ms ${M} ${200 + 160 * Comp_A}ms, opacity 300ms ease ${200 + 160 * Comp_A}ms` : `transform 500ms ${M}, opacity 300ms ease`
    }}>{<a href={n.href} className={`${l} relative w-full h-full`} onMouseEnter={e => b(e, Comp_A)} onMouseMove={e => b(e, Comp_A)} onMouseLeave={() => s(-1)}>{<Comp_O src={n.image} alt={`${n.client} project`} active={e === Comp_A} x={Comp_C} tilt={Comp_X} />}{<div className="absolute left-[49px] top-[52px] h-[24px] w-[178px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[8px]">{<Comp_R name={n.client} logo={n.logo} />}</div>}{<p className="absolute left-[534px] top-[52px] m-0 -translate-x-1/2 whitespace-nowrap font-['Gilda_Display',serif] text-[20px] capitalize leading-[24px] tracking-[-0.6px] transition-colors duration-300 group-hover:text-[#e83f20]">{n.award}</p>}{<p className="absolute left-[981.5px] top-[52px] m-0 -translate-x-1/2 whitespace-nowrap text-[18px] capitalize leading-[24px]">{n.project}</p>}{<p className="absolute left-[1364.5px] top-[52px] m-0 -translate-x-1/2 whitespace-nowrap text-[18px] leading-[24px]">/ {n.year}</p>}</a>}</div>)}</Comp_H>;
}
function Comp_D() {
  return <section id="case-study" className="bg-[#0f0200] px-[20px] py-[64px]">{<Comp_G className="flex justify-center">{<Comp_J dark={!0}>Case Study</Comp_J>}</Comp_G>}{<Comp_G delay={200} className="mt-[14px]">{<Comp_A className="text-center text-[40px] leading-[48px] tracking-[-1.2px]" />}</Comp_G>}{<div className="mt-[32px] flex flex-col gap-[12px]">{i.map((e, n) => <Comp_G delay={60 * n}>{<a href={e.href} className={`${l} p-[20px]`}>{<div className="flex items-center justify-between">{<Comp_R name={e.client} logo={e.logo} />}{<span className="text-[16px] leading-[24px]">/ {e.year}</span>}</div>}{<img src={e.image} alt={`${e.client} project`} className="mt-[14px] block aspect-[285/322] w-[120px] rounded-[12px] object-cover" />}{<p className="m-0 mt-[14px] font-['Gilda_Display',serif] text-[22px] capitalize leading-[28px] group-hover:text-[#e83f20]">{e.award}</p>}{<p className="m-0 mt-[4px] text-[15px] leading-[22px] text-white/80">{e.project}</p>}</a>}</Comp_G>)}</div>}</section>;
}
function Comp_X({
  name: e
}) {
  let n = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.6
  };
  return <svg width="24" height="24" viewBox="0 0 34 34" aria-hidden={!0} className="shrink-0">{"tessera" === e && <g {...n}>{<rect x="5.67" y="5.67" width="9.92" height="9.92" rx="2.27" />}{<circle cx="23.375" cy="10.625" Comp_R="4.96" />}{<circle cx="10.625" cy="23.375" Comp_R="4.96" />}{<rect x="18.42" y="18.42" width="9.92" height="9.92" rx="2.27" />}</g>}{"northbeam" === e && <g {...n} strokeLinecap="round">{<circle cx="17" cy="18.42" Comp_R="5.95" />}{<path d="M17 4.96V9.21M6.375 9.92L9.35 12.89M27.625 9.92L24.65 12.89M4.25 29.04H29.75" />}</g>}{"quillio" === e && <g {...n} strokeLinecap="round" strokeLinejoin="round">{<path d="M27.625 6.375C17 7.08 9.21 14.17 7.79 26.21C13.46 25.5 17.71 23.375 20.54 19.83H14.875C19.125 18.42 21.96 16.72 23.66 14.17H18.42C22.95 12.18 26.21 9.92 27.625 6.375Z" />}{<path d="M5.67 28.33L9.92 24.08" />}</g>}{"fernlight" === e && <path {...n} strokeLinecap="round" strokeLinejoin="round" d="M17 29.75V19.125M17 19.125V18.42M17 19.125C12.04 19.125 8.5 16.29 8.5 10.625C14.17 10.625 17 14.17 17 18.42M17 18.42V13.46M17 13.46V12.75C17 8.5 19.83 4.96 25.5 4.96C25.5 10.625 21.96 13.46 17 13.46Z" />}{"ordinal" === e && <g {...n}>{<circle cx="17" cy="17" Comp_R="12.04" />}{<circle cx="17" cy="17" Comp_R="6.8" />}{<circle cx="17" cy="17" Comp_R="1.98" fill="currentColor" stroke="none" />}</g>}{"kitewise" === e && <g {...n} strokeLinejoin="round">{<path d="M17 4.25L25.5 14.875L17 29.75L8.5 14.875L17 4.25Z" />}{<path d="M8.5 14.875H25.5M17 4.25V29.75" />}</g>}</svg>;
}
function Comp_P() {
  let [e, t] = React.useState(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return React.useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_U(e, t, n, s) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: n,
    height: s
  };
}
function Comp_H({
  height: e,
  id: n,
  className: s = "",
  children: i
}) {
  let Comp_A = Comp_P() / 1600;
  return <section id={n} className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * Comp_A
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${Comp_A})`,
      transformOrigin: "top left"
    }}>{i}</div>}</section>;
}
function Comp_M({
  desktop: e,
  mobile: i
}) {
  React.useEffect(() => {
    if (document.querySelector(`link[href="${s}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = s, document.head.appendChild(e);
  }, []);
  let Comp_A = Comp_P() >= 768;
  return <div className="font-['Inter_Tight',sans-serif] text-[#312c2c] antialiased">{Comp_A ? e : i}</div>;
}
function Comp_F() {
  return typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
}
function Comp_G({
  children: e,
  delay: s = 0,
  className: i = "",
  style: Comp_A
}) {
  let Comp_R = React.useRef(null),
    [l] = React.useState(Comp_F),
    [Comp_O, Comp_C] = React.useState(!1);
  React.useEffect(() => {
    if (l) return;
    let e = Comp_R.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [l]);
  let Comp_D = l || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_R} className={i} style={{
    ...Comp_A,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: l ? void 0 : `opacity 1100ms ${Comp_X} ${s}ms, transform 1100ms ${Comp_X} ${s}ms, filter 1100ms ${Comp_X} ${s}ms`
  }}>{e}</div>;
}
function Comp_J({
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
export default function Section05_Works() {
  return <Comp_M desktop={<Comp_C />} mobile={<Comp_D />} />;
}