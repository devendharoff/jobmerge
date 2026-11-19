// @ts-nocheck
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
  return <svg viewBox="0 0 26 26" fill="none" className={s} aria-hidden={!0}>{"Northbeam" === e && <React.Fragment>{<circle cx="13" cy="14.08" r="4.55" {...r} strokeWidth={1.84} />}{<path d="M13 3.79V7.04M4.875 7.58L7.15 9.86M21.125 7.58L18.85 9.86M3.25 22.21H22.75" {...r} strokeWidth={1.84} />}</React.Fragment>}{"Quillio" === e && <React.Fragment>{<path d="M21.125 4.875C13 5.417 7.042 10.833 5.958 20.042C10.292 19.5 13.542 17.875 15.708 15.167H11.375C14.625 14.083 16.792 12.783 18.092 10.833H14.083C17.55 9.317 20.042 7.583 21.125 4.875Z" {...r} />}{<path d="M4.333 21.667L7.583 18.417" {...r} />}</React.Fragment>}{"Tessera" === e && <React.Fragment>{<rect x="4.33" y="4.33" width="7.58" height="7.58" rx="1.73" {...r} />}{<circle cx="17.875" cy="8.125" r="3.79" {...r} />}{<circle cx="8.125" cy="17.875" r="3.79" {...r} />}{<rect x="14.08" y="14.08" width="7.58" height="7.58" rx="1.73" {...r} />}</React.Fragment>}{"Fernlight" === e && <path d="M13 22.75V9.75M13 9.75C13 6.5 15.167 3.792 19.5 3.792C19.5 8.125 16.792 10.292 13 10.292V9.75ZM13 14.083C13 10.833 10.833 8.125 6.5 8.125C6.5 12.458 9.208 14.625 13 14.625V14.083Z" {...r} />}{"Ordinal" === e && <React.Fragment>{<circle cx="13" cy="13" r="9.21" {...r} />}{<circle cx="13" cy="13" r="5.2" {...r} />}{<circle cx="13" cy="13" r="1.52" fill="currentColor" />}</React.Fragment>}{"Kitewise" === e && <React.Fragment>{<path d="M13 3.25L19.5 11.375L13 22.75L6.5 11.375L13 3.25Z" {...r} />}{<path d="M6.5 11.375H19.5M13 3.25V22.75" {...r} />}</React.Fragment>}</svg>;
}
function O({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<path d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function W({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<rect x="4" y="5.5" width="16" height="14.5" rx="3" stroke="currentColor" strokeWidth="1.6" />}{<path d="M4 10H20M8.5 3.5V7.5M15.5 3.5V7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}</svg>;
}
function I({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<path d="M12 3.5L20.5 8L12 12.5L3.5 8L12 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />}{<path d="M3.5 12.2L12 16.7L20.5 12.2M3.5 16.2L12 20.7L20.5 16.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
export default function Section02_About() {
  return <E id="about" desktop={<Comp_I />} mobile={<Comp_L />} />;
}