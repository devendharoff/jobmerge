// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = "https://fonts.googleapis.com/css2?family=Gilda+Display&family=Give+You+Glory&family=Inter+Tight:ital,wght@0,400;0,500;1,400&family=Onest:wght@500&family=Sorts+Mill+Goudy&display=swap",
  i = "https://cdn.jiro.build/Miles/Image/a1.webp",
  a = [{
    src: "https://cdn.jiro.build/Miles/Image/a2.webp",
    alt: "Ordinal Books tote bag"
  }, {
    src: "https://cdn.jiro.build/Miles/Image/a3.webp",
    alt: "Tessera stationery set"
  }, {
    src: "https://cdn.jiro.build/Miles/Image/a4.webp",
    alt: "Northbeam coffee packaging"
  }, {
    src: "https://cdn.jiro.build/Miles/Image/a5.webp",
    alt: "Fernlight skincare packaging"
  }, {
    src: "https://cdn.jiro.build/Miles/Image/a6.webp",
    alt: "Quillio Instagram feed on a phone"
  }, {
    src: "https://cdn.jiro.build/Miles/Image/a7.webp",
    alt: "Kitewise “Move Different” posters"
  }],
  r = [{
    value: "+185%",
    label: "Engagement Growth"
  }, {
    value: "+320%",
    label: "Social Reach"
  }, {
    value: "240%",
    label: "Sales Growth"
  }, {
    value: "500K+",
    label: "Content Views"
  }, {
    value: "4.9/5",
    label: "Client Satisfaction"
  }, {
    value: "95%",
    label: "Client Retention"
  }],
  l = ["Strategy first", "Consistency always", "Results that matter"],
  o = [{
    name: "Tessera",
    icon: "tessera"
  }, {
    name: "Northbeam",
    icon: "northbeam"
  }, {
    name: "Quillio",
    icon: "quillio"
  }, {
    name: "Fernlight",
    icon: "fernlight"
  }, {
    name: "Ordinal",
    icon: "ordinal"
  }, {
    name: "Kitewise",
    icon: "kitewise"
  }];
function Comp_C({
  className: e = ""
}) {
  return <blockquote className={`m-0 font-['Gilda_Display',serif] capitalize text-[#312c2c] ${e}`}>“Good design isn’t {<span className="text-[#e83f20]">decoration</span>}. It’s how a brand {<span className="font-['Give_You_Glory',cursive] leading-[0]">speaks</span>} before it says a word.”</blockquote>;
}
function Comp_D() {
  return <div className="flex items-center gap-[16px]">{<span className="block h-px w-[80px] bg-[#e83f20]" />}{<p className="m-0 whitespace-nowrap text-[16px] leading-[1.8] text-[#8e879c]">“Trusted by 30+ brands worldwide”</p>}{<span className="block h-px w-[80px] bg-[#e83f20]" />}</div>;
}
function Comp_X({
  value: e,
  label: n,
  small: s = !1
}) {
  return <div className="flex shrink-0 items-end gap-[4px] whitespace-nowrap">{<p className={`m-0 font-['Goudy_Old_Style','Sorts_Mill_Goudy',serif] font-bold text-white [font-variant-numeric:lining-nums] ${s ? "text-[40px] leading-[36px]" : "text-[60px] leading-[50px]"}`}>{e}</p>}{<p className={`m-0 capitalize text-[#c6c6c6] ${s ? "text-[14px] leading-[20px]" : "text-[16px] leading-[26px]"}`}>/ {n}</p>}</div>;
}
function Comp_P({
  name: e,
  icon: n,
  small: s = !1
}) {
  return <div className="flex shrink-0 items-center gap-[13px] text-[#8e879c] opacity-90 transition-colors duration-300 hover:text-[#e83f20]">{<Comp_G name={n} size={s ? 24 : 34} />}{<p className={`m-0 whitespace-nowrap font-['Onest',sans-serif] font-medium leading-[1.2] tracking-[-0.01em] ${s ? "text-[20px]" : "text-[28.77px]"}`}>{e}</p>}</div>;
}
function Comp_U({
  mobile: e = !1
}) {
  return <React.Fragment>{<N>{<h2 className={`m-0 font-['Gilda_Display',serif] font-normal capitalize text-[#312c2c] ${e ? "text-[40px] leading-[48px] tracking-[-1.2px]" : "text-[60px] leading-[74px] tracking-[-1.8px]"}`}>Hi, I’m {<span className="text-[#e83f20]">Miles.</span>}</h2>}</N>}{<N delay={200} className={e ? "mt-[16px]" : "mt-[23px]"}>{<p className={`m-0 text-[#5f4936] ${e ? "text-[17px] leading-[27px]" : "text-[20px] leading-[30px]"}`}>I’m a Brand Marketing Designer with {<span className="italic text-[#e83f20]">5+ years</span>} of experience creating visuals that don’t just look good, but work hard for the business behind them. From building brand identities from {<span className="text-[#e83f20]">scratch to designing social campaigns</span>} that drive real engagement, I sit right where strategy meets creativity.</p>}</N>}{<N delay={300} className={e ? "mt-[20px]" : "mt-[30px]"}>{<ul className="m-0 list-none p-0">{l.map(e => <li className="flex items-center gap-[10px] text-[16px] leading-[30px] text-[#5f4936]">{<span className="block size-[8px] rounded-full bg-[#e83f20]" />}{e}</li>)}</ul>}</N>}{<N delay={380} className={e ? "mt-[28px]" : "mt-[55px]"}>{<Comp_K href="#">Download Resume</Comp_K>}</N>}</React.Fragment>;
}
function Comp_H({
  src: e,
  alt: n,
  Comp_W: s,
  Comp_H: i
}) {
  return <div className="shrink-0 overflow-hidden rounded-[18px]" style={{
    width: s,
    height: i
  }}>{<img src={e} alt={n} className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.06]" />}</div>;
}
function Comp_M() {
  return <Comp_B id="about" height={1601} className="bg-[#efdfd1]">{<div className="bg-[#0f0200]" style={Comp_V(0, 0, 1600, 163)}>{<M className="absolute left-0 top-[59px] w-[1600px]" offset={-100} gap={40} duration={45}>{r.map(e => <Comp_X {...e} />)}</M>}</div>}{<N style={Comp_V(358, 256, 884)}>{<Comp_C className="text-center text-[60px] leading-[74px] tracking-[-1.8px]" />}</N>}{<N delay={200} className="flex justify-center" style={Comp_V(0, 518, 1600)}>{<Comp_D />}</N>}{<div style={Comp_V(0, 577, 1600, 35)}>{<M offset={-21.6} gap={58} duration={40} reverse={!0}>{o.concat(o.slice(0, 2)).map((e, n) => <Comp_P {...e} />)}</M>}</div>}{<div style={Comp_V(60, 692, 667)}>{<Comp_U />}</div>}{<N delay={150} style={Comp_V(911, 692, 629, 440)}>{<div className="group size-full overflow-hidden rounded-[24px]">{<img src={i} alt="Miles sitting in a white armchair" className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />}</div>}</N>}{<div style={Comp_V(0, 1222, 1600, 322)}>{<M offset={-105} gap={20} duration={50}>{a.map(e => <Comp_H {...e} Comp_W={285} Comp_H={322} />)}</M>}</div>}</Comp_B>;
}
function Comp_F() {
  return <section id="about" className="bg-[#efdfd1] pb-[56px]">{<div className="bg-[#0f0200] py-[28px]">{<M gap={28} duration={35}>{r.map(e => <Comp_X {...e} small={!0} />)}</M>}</div>}{<div className="px-[20px] pt-[56px] text-center">{<N>{<Comp_C className="text-[30px] leading-[38px] tracking-[-0.9px]" />}</N>}{<N delay={200} className="mt-[28px] flex justify-center [&_span]:!w-[40px]">{<Comp_D />}</N>}</div>}{<M className="mt-[20px]" gap={36} duration={30} reverse={!0}>{o.map(e => <Comp_P {...e} small={!0} />)}</M>}{<div className="px-[20px] pt-[56px]">{<Comp_U mobile={!0} />}{<N delay={150} className="mt-[32px] overflow-hidden rounded-[18px]">{<img src={i} alt="Miles sitting in a white armchair" className="block aspect-[629/440] w-full object-cover" />}</N>}</div>}{<M className="mt-[40px]" gap={14} duration={40}>{a.map(e => <Comp_H {...e} Comp_W={200} Comp_H={226} />)}</M>}</section>;
}
function Comp_G({
  name: e,
  size: n
}) {
  let s = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.27
  };
  return <svg width={n} height={n} viewBox="0 0 34 34" aria-hidden={!0}>{"tessera" === e && <g {...s}>{<rect x="5.67" y="5.67" width="9.92" height="9.92" rx="2.27" />}{<circle cx="23.375" cy="10.625" r="4.96" />}{<circle cx="10.625" cy="23.375" r="4.96" />}{<rect x="18.42" y="18.42" width="9.92" height="9.92" rx="2.27" />}</g>}{"northbeam" === e && <g {...s} strokeWidth={2.41} strokeLinecap="round">{<circle cx="17" cy="18.42" r="5.95" />}{<path d="M17 4.96V9.21M6.375 9.92L9.35 12.89M27.625 9.92L24.65 12.89M4.25 29.04H29.75" />}</g>}{"quillio" === e && <g {...s} strokeLinecap="round" strokeLinejoin="round">{<path d="M27.625 6.375C17 7.08 9.21 14.17 7.79 26.21C13.46 25.5 17.71 23.375 20.54 19.83H14.875C19.125 18.42 21.96 16.72 23.66 14.17H18.42C22.95 12.18 26.21 9.92 27.625 6.375Z" />}{<path d="M5.67 28.33L9.92 24.08" />}</g>}{"fernlight" === e && <path {...s} strokeLinecap="round" strokeLinejoin="round" d="M17 29.75V19.125M17 19.125V18.42M17 19.125C12.04 19.125 8.5 16.29 8.5 10.625C14.17 10.625 17 14.17 17 18.42M17 18.42V13.46M17 13.46V12.75C17 8.5 19.83 4.96 25.5 4.96C25.5 10.625 21.96 13.46 17 13.46Z" />}{"ordinal" === e && <g {...s}>{<circle cx="17" cy="17" r="12.04" />}{<circle cx="17" cy="17" r="6.8" />}{<circle cx="17" cy="17" r="1.98" fill="currentColor" stroke="none" />}</g>}{"kitewise" === e && <g {...s} strokeLinejoin="round">{<path d="M17 4.25L25.5 14.875L17 29.75L8.5 14.875L17 4.25Z" />}{<path d="M8.5 14.875H25.5M17 4.25V29.75" />}</g>}</svg>;
}
function Comp_J() {
  let [e, t] = React.useState(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return React.useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_V(e, t, n, s) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: n,
    height: s
  };
}
function Comp_B({
  height: e,
  id: n,
  className: s = "",
  children: i
}) {
  let a = Comp_J() / 1600;
  return <section id={n} className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * a
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${a})`,
      transformOrigin: "top left"
    }}>{i}</div>}</section>;
}
function Comp_Y({
  desktop: e,
  mobile: i
}) {
  React.useEffect(() => {
    if (document.querySelector(`link[href="${s}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = s, document.head.appendChild(e);
  }, []);
  let a = Comp_J() >= 768;
  return <div className="font-['Inter_Tight',sans-serif] text-[#312c2c] antialiased">{a ? e : i}</div>;
}
function Comp_W() {
  return typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
}
function N({
  children: e,
  delay: s = 0,
  className: i = "",
  style: a
}) {
  let r = React.useRef(null),
    [l] = React.useState(Comp_W),
    [o, Comp_C] = React.useState(!1);
  React.useEffect(() => {
    if (l) return;
    let e = r.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [l]);
  let Comp_D = l || o,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={r} className={i} style={{
    ...a,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: l ? void 0 : `opacity 1100ms ${Comp_X} ${s}ms, transform 1100ms ${Comp_X} ${s}ms, filter 1100ms ${Comp_X} ${s}ms`
  }}>{e}</div>;
}
function M({
  children: e,
  copies: s = 2,
  duration: i = 40,
  reverse: a = !1,
  gap: r = 0,
  offset: l = 0,
  className: o = ""
}) {
  let Comp_C = React.useRef(null);
  return React.useEffect(() => {
    let e = Comp_C.current;
    if (!e || Comp_W()) return;
    let t = e.animate([{
        transform: "translateX(0)"
      }, {
        transform: `translateX(-${100 / s}%)`
      }], {
        duration: 1e3 * i,
        iterations: 1 / 0,
        direction: a ? "reverse" : "normal"
      }),
      n = () => t.pause(),
      r = () => t.play();
    return e.addEventListener("mouseenter", n), e.addEventListener("mouseleave", r), () => {
      e.removeEventListener("mouseenter", n), e.removeEventListener("mouseleave", r), t.cancel();
    };
  }, [s, i, a]), <div className={`overflow-hidden ${o}`}>{<div ref={Comp_C} className="flex w-max" style={{
      marginLeft: l
    }}>{Array.from({
        length: s
      }, (n, s) => <div aria-hidden={s > 0} className="flex shrink-0 items-stretch" style={{
        gap: r,
        paddingRight: r
      }}>{e}</div>)}</div>}</div>;
}
function Comp_K({
  children: e,
  href: n = "#contact",
  className: s = ""
}) {
  return <a href={n} className={`group relative inline-flex items-center overflow-hidden rounded-[10px] border border-[#d7d7d7] bg-[#e83f20] px-[20px] py-[10px] text-[18px] font-medium leading-[26px] text-white no-underline transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:shadow-[0_14px_28px_-12px_rgba(15,2,0,0.55)] active:scale-[0.97] ${s}`}>{<span className="absolute inset-0 origin-left scale-x-0 bg-[#0f0200] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />}{<span className="relative block overflow-hidden whitespace-nowrap">{<span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{e}</span>}{<span aria-hidden={!0} className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{e}</span>}</span>}</a>;
}
export default function Section02_About() {
  return <Comp_Y desktop={<Comp_M />} mobile={<Comp_F />} />;
}