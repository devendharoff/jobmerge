// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = "https://fonts.googleapis.com/css2?family=Gilda+Display&family=Give+You+Glory&family=Inter+Tight:wght@400&display=swap",
  i = [{
    title: "Brand Identity",
    text: "Your brand’s first impression, built to last. I create logos and visual systems.",
    icon: "identity",
    Comp_X: 589,
    y: 115
  }, {
    title: "Social Media Design",
    text: "Scroll-stopping content that keeps your brand consistent and engaging.",
    icon: "social",
    Comp_X: 90,
    y: 238
  }, {
    title: "Marketing Campaigns",
    text: "Visuals with a goal. I design campaigns that grab attention and convert.",
    icon: "campaigns",
    Comp_X: 1088,
    y: 238
  }, {
    title: "Brand Refresh",
    text: "Outgrown your old look? I modernize your brand while keeping recognition.",
    icon: "refresh",
    Comp_X: 90,
    y: 539
  }, {
    title: "Packaging Design",
    text: "Packaging that sells from the shelf. I design packs people want to pick up.",
    icon: "packaging",
    Comp_X: 1088,
    y: 539
  }, {
    title: "Print & Collateral",
    text: "Every touchpoint matters. I make sure your brand looks just as good in hand.",
    icon: "print",
    Comp_X: 589,
    y: 662
  }];
function Comp_A({
  className: e = ""
}) {
  return <h2 className={`m-0 font-['Gilda_Display',serif] font-normal capitalize text-[#312c2c] ${e}`}>What I Do {<span className="font-['Give_You_Glory',cursive] leading-[0] text-[#e83f20]">Best.</span>}</h2>;
}
function Comp_R({
  title: e,
  text: n,
  icon: s,
  wide: i = !1
}) {
  return <article className={`group relative flex overflow-hidden rounded-[12px] bg-white transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[6px] hover:shadow-[0_24px_40px_-24px_rgba(232,63,32,0.55)] ${i ? "h-[123px] w-[423px] p-[10px]" : "w-full gap-[14px] p-[8px]"}`}>{<div className={`flex shrink-0 items-center justify-center overflow-hidden rounded-[8px] bg-[#e83f20] text-white ${i ? "h-[103px] w-[112px]" : "h-[88px] w-[92px]"}`}>{<span className={`block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6 group-hover:scale-[1.12] ${i ? "w-[74px] h-[74px]" : "w-[60px] h-[60px]"}`}>{<Comp_C name={s} />}</span>}</div>}{<div className={i ? "ml-[13px] mt-[10px] w-[267px]" : "min-w-0 flex-1 py-[6px] pr-[6px]"}>{<h3 className={`m-0 font-['Gilda_Display',serif] font-normal capitalize text-[#312c2c] transition-colors duration-300 group-hover:text-[#e83f20] ${i ? "text-[26px] leading-[31px] tracking-[-0.78px]" : "text-[22px] tracking-[-0.6px]"}`}>{e}</h3>}{<p className={`m-0 text-[#5f4936] ${i ? "mt-[8px] text-[16px] leading-[22px]" : "mt-[4px] text-[15px] leading-[21px]"}`}>{n}</p>}</div>}</article>;
}
function Comp_L() {
  let e = React.useRef(null),
    [s, Comp_L] = React.useState(Comp_H);
  React.useEffect(() => {
    let t = e.current;
    if (!t || Comp_H()) return;
    let n = new IntersectionObserver(([e]) => Comp_L(e.isIntersecting), {
      threshold: .35
    });
    return n.observe(t), () => n.disconnect();
  }, []);
  let Comp_O = "cubic-bezier(0.16,1,0.3,1)";
  return <Comp_P id="services" height={900} className="bg-[#efdfd1]">{<div ref={e} className="pointer-events-none" style={Comp_X(0, 0, 1600, 900)} />}{<div className="flex justify-center" style={{
      ...Comp_X(0, 391, 1600),
      opacity: +!!s,
      transition: `opacity 700ms ${Comp_O} ${450 * !!s}ms`
    }}>{<Comp_F>Services</Comp_F>}</div>}{<div style={{
      ...Comp_X(0, 429, 1600),
      opacity: +!!s,
      transition: `opacity 900ms ${Comp_O} ${550 * !!s}ms`
    }}>{<Comp_A className="text-center text-[60px] leading-[74px] tracking-[-1.8px]" />}</div>}{i.map((e, n) => {
      let Comp_A = [-6, 4, -3, 5, -5, 3][n % 6],
        Comp_L = `translate(${588.5 - e.Comp_X}px, ${388.5 - e.y}px) rotate(${Comp_A}deg) scale(0.92)`;
      return <div style={{
        ...Comp_X(e.Comp_X, e.y, 423, 123),
        zIndex: i.length - n,
        transform: s ? "none" : Comp_L,
        transition: `transform 1200ms ${Comp_O} ${s ? 150 + 90 * n : 0}ms`
      }}>{<Comp_R {...e} wide={!0} />}</div>;
    })}</Comp_P>;
}
function Comp_O() {
  return <section id="services" className="bg-[#efdfd1] px-[20px] py-[64px]">{<Comp_M className="flex justify-center">{<Comp_F>Services</Comp_F>}</Comp_M>}{<Comp_M delay={200} className="mt-[14px]">{<Comp_A className="text-center text-[40px] leading-[48px] tracking-[-1.2px]" />}</Comp_M>}{<div className="mt-[32px] flex flex-col gap-[14px]">{i.map((e, n) => <Comp_M delay={80 * n}>{<Comp_R {...e} />}</Comp_M>)}</div>}</section>;
}
function Comp_C({
  name: e
}) {
  return <svg viewBox="0 0 48 48" className="block w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden={!0}>{"identity" === e && <React.Fragment>{<path d="M24 13.5 16.5 26.5 21 35h6l4.5-8.5L24 13.5Z" />}{<path d="M24 13.5v10.2" />}{<circle cx="24" cy="25.3" Comp_R="1.6" />}{<path d="M20.5 35v3.5h7V35" />}{<path d="M10 10.5h11.5M26.5 10.5H38" />}{<rect x="21.5" y="8" width="5" height="5" rx="0.8" />}{<circle cx="8.5" cy="10.5" Comp_R="1.6" />}{<circle cx="39.5" cy="10.5" Comp_R="1.6" />}{<path d="M21.5 11.5C15 13.5 11 18.5 10.5 24.5M26.5 11.5C33 13.5 37 18.5 37.5 24.5" />}{<rect x="8.5" y="24.5" width="4" height="4" rx="0.7" />}{<rect x="35.5" y="24.5" width="4" height="4" rx="0.7" />}</React.Fragment>}{"social" === e && <React.Fragment>{<rect x="13" y="9" width="17" height="30" rx="3" />}{<path d="M13 34h17M13 14h10" />}{<circle cx="21.5" cy="36.5" Comp_R="1" />}{<path d="M33.5 15.6c-1.6-1.5-4.4-3.3-4.4-5.6a2.3 2.3 0 0 1 4.4-1 2.3 2.3 0 0 1 4.4 1c0 2.3-2.8 4.1-4.4 5.6Z" />}</React.Fragment>}{"campaigns" === e && <React.Fragment>{<path d="M9 21.5v6a2 2 0 0 0 2 2h4l13 7.5V12l-13 7.5h-4a2 2 0 0 0-2 2Z" />}{<path d="M15 19.5v10M28 18.5a6 6 0 0 1 0 12" />}{<path d="m17 29.5 2.2 8.5h4l-1.9-6.4" />}{<path d="M34 24.5h6M33 16.5l4.5-3M33 32.5l4.5 3" />}</React.Fragment>}{"refresh" === e && <React.Fragment>{<path d="M37.5 21A14 14 0 0 0 12.2 15.5" />}{<path d="m11.5 10.5.7 5 5-.6" />}{<path d="M10.5 27a14 14 0 0 0 25.3 5.5" />}{<path d="m36.5 37.5-.7-5-5 .6" />}{<path d="M24 17.5c.6 3.6 2.9 5.9 6.5 6.5-3.6.6-5.9 2.9-6.5 6.5-.6-3.6-2.9-5.9-6.5-6.5 3.6-.6 5.9-2.9 6.5-6.5Z" />}</React.Fragment>}{"packaging" === e && <React.Fragment>{<path d="M11.5 22.5v12L24 40l12.5-5.5v-12" />}{<path d="M24 28v12" />}{<path d="m11.5 22.5 12.5 5.5 12.5-5.5L24 17l-12.5 5.5Z" />}{<path d="m11.5 22.5-3.5 4.5 12.5 5.5 3.5-4.5M36.5 22.5l3.5 4.5-12.5 5.5-3.5-4.5" />}{<path d="M24 5.5c.4 2.4 1.9 3.9 4.3 4.3-2.4.4-3.9 1.9-4.3 4.3-.4-2.4-1.9-3.9-4.3-4.3 2.4-.4 3.9-1.9 4.3-4.3Z" />}{<path d="M17 7.5l1.5 2M31 7.5l-1.5 2M24 1.8v1" />}</React.Fragment>}{"print" === e && <React.Fragment>{<path d="M18 10h10.5L36 17.5V36a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2Z" />}{<path d="M28.5 10v7.5H36" />}{<path d="M16 15h-2a2 2 0 0 0-2 2v24a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-1" />}</React.Fragment>}</svg>;
}
function Comp_D() {
  let [e, t] = React.useState(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return React.useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_X(e, t, n, s) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: n,
    height: s
  };
}
function Comp_P({
  height: e,
  id: n,
  className: s = "",
  children: i
}) {
  let Comp_A = Comp_D() / 1600;
  return <section id={n} className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * Comp_A
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${Comp_A})`,
      transformOrigin: "top left"
    }}>{i}</div>}</section>;
}
function Comp_U({
  desktop: e,
  mobile: i
}) {
  React.useEffect(() => {
    if (document.querySelector(`link[href="${s}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = s, document.head.appendChild(e);
  }, []);
  let Comp_A = Comp_D() >= 768;
  return <div className="font-['Inter_Tight',sans-serif] text-[#312c2c] antialiased">{Comp_A ? e : i}</div>;
}
function Comp_H() {
  return typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
}
function Comp_M({
  children: e,
  delay: s = 0,
  className: i = "",
  style: Comp_A
}) {
  let Comp_R = React.useRef(null),
    [Comp_L] = React.useState(Comp_H),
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
function Comp_F({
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
export default function Section03_Services() {
  return <Comp_U desktop={<Comp_L />} mobile={<Comp_O />} />;
}