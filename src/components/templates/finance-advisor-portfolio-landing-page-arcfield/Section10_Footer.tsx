// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap",
  n = "https://cdn.jiro.build/Arcfield/image/footer.png",
  a = "linear-gradient(90deg, transparent 0%, #000 40%)";
function Comp_I({
  mobile: e = !1
}) {
  return <div className="flex flex-col items-start gap-7">{<Comp_H>{<Comp_J label="Get started" />}</Comp_H>}{<Comp_H delay={200}>{<h2 className={`font-medium leading-[1.1] ${e ? "text-[42px] tracking-[-1.2px]" : "whitespace-nowrap text-[66px] tracking-[-1.65px]"}`}>Ready for {<span className="bg-[linear-gradient(90deg,#B653D0_0%,#FF6F4F_100%)] bg-clip-text text-transparent">clearer</span>}{<br />}numbers?</h2>}</Comp_H>}{<Comp_H delay={300}>{<p className={`leading-[1.9] text-[#4E4760] ${e ? "text-[16px]" : "w-[500px] text-[18px] tracking-[-0.09px]"}`}>Book a free 30-minute diagnostic. You'll leave with three things to fix this quarter, whether you hire us or not.</p>}</Comp_H>}{<Comp_H delay={400} className={`flex items-center ${e ? "flex-wrap gap-x-8 gap-y-5" : "gap-10"}`}>{<Comp_F label="Book a diagnostic" href="#contact" />}{<Comp_G label="See pricing" href="#pricing" />}</Comp_H>}</div>;
}
function Comp_L() {
  return <div className="flex items-center gap-[14px] rounded-[22px] border border-white bg-white/[0.72] py-[14px] pl-[14px] pr-[22px] shadow-[0_16px_36px_-4px_rgba(56,36,102,0.1)] backdrop-blur-[12px]">{<span className="flex w-12 h-12 shrink-0 items-center justify-center rounded-[14px] bg-[#231833] text-[#92F0CF]">{<Comp_W className="w-5 h-5" />}</span>}{<div className="flex flex-col gap-[2px] whitespace-nowrap leading-[1.4]">{<p className="text-[12px] text-[#4E4760]">Next intro slot</p>}{<p className="text-[15px] font-medium tracking-[-0.075px]">Tue 3 Nov · 10:00 GMT</p>}</div>}{<span className="whitespace-nowrap rounded-full bg-[#92F0CF] px-[10px] py-1 text-[12px] leading-[1.4]">3 left this week</span>}</div>;
}
function Comp_O() {
  return <Comp_P height={600}>{<div className="overflow-hidden rounded-[28px]" style={{
      ...Comp_X(12, 120, 1416, 480),
      backgroundImage: "linear-gradient(90deg, rgba(245,242,250,0.94) 0%, rgba(244,239,248,0.72) 38%, rgba(244,239,248,0) 62%), linear-gradient(180deg, #B9B6C8 0%, #D9C2C8 42%, #F2CDB9 72%, #F7C3A4 100%)"
    }}>{<Comp_H delay={100} className="overflow-hidden" style={{
        ...Comp_X(716, 0, 700, 480),
        maskImage: a,
        WebkitMaskImage: a
      }}>{<Comp_B src={n} alt="" className="object-cover" style={Comp_X(0, 0, 700, 480)} />}</Comp_H>}{<div style={Comp_X(72, 53.5)}>{<Comp_I />}</div>}{<Comp_H delay={500} style={Comp_X(979, 354)}>{<Comp_L />}</Comp_H>}</div>}</Comp_P>;
}
function Comp_C() {
  return <div className="px-3 pt-16">{<div className="overflow-hidden rounded-[24px] px-5 pb-5 pt-12" style={{
      backgroundImage: "linear-gradient(180deg, rgba(245,242,250,0.96) 0%, rgba(244,239,248,0.7) 45%, rgba(244,239,248,0) 75%), linear-gradient(180deg, #B9B6C8 0%, #D9C2C8 42%, #F2CDB9 72%, #F7C3A4 100%)"
    }}>{<Comp_I mobile={!0} />}{<Comp_H className="relative mt-10 h-[300px] overflow-hidden rounded-[18px]">{<Comp_B src={n} alt="" className="absolute inset-0 w-full h-full object-cover object-[50%_40%]" />}</Comp_H>}{<Comp_H className="mt-3 [&>div]:flex-wrap [&>div]:gap-3 [&>div]:pr-4">{<Comp_L />}</Comp_H>}</div>}</div>;
}
function Comp_D() {
  let e = () => "u" < typeof document ? 1440 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_X(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_P({
  height: e,
  children: s,
  className: r = ""
}) {
  let n = Comp_D() / 1440;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1440,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_U({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (Array.from(document.head.querySelectorAll('link[rel="stylesheet"]')).some(e => e.href === r)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_I = Comp_D() >= 768;
  return <section id={a} className="font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{Comp_I ? e : n}</section>;
}
function Comp_H({
  children: e,
  delay: r = 0,
  className: n = "",
  style: a
}) {
  let Comp_I = useRef(null),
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
    let e = Comp_I.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_L]);
  let Comp_D = Comp_L || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_I} className={n} style={{
    ...a,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`
  }}>{e}</div>;
}
function Comp_M({
  label: e,
  href: s = "#",
  className: r = "",
  sweepClassName: n = "bg-[#231833]",
  labelClassName: a = "",
  hoverLabelClassName: Comp_I = "text-white",
  trailing: Comp_L,
  onClick: Comp_O,
  type: Comp_C
}) {
  let Comp_D = "ease-[cubic-bezier(0.16,1,0.3,1)]",
    Comp_X = `group relative isolate inline-flex items-center overflow-hidden rounded-full transition-[transform,box-shadow] duration-300 ${Comp_D} hover:-translate-y-[3px] hover:shadow-[0_14px_28px_-10px_rgba(35,24,51,0.45)] active:translate-y-0 active:scale-[0.97] ${r}`,
    Comp_P = <React.Fragment>{<span aria-hidden={!0} className={`absolute inset-0 -z-10 origin-left scale-x-0 rounded-full transition-transform duration-500 ${Comp_D} group-hover:scale-x-100 ${n}`} />}{<span className="relative block overflow-hidden whitespace-nowrap">{<span className={`block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${a}`}>{e}</span>}{<span aria-hidden={!0} className={`absolute inset-x-0 top-full block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${Comp_I}`}>{e}</span>}</span>}{Comp_L}</React.Fragment>;
  return Comp_C ? <button type={Comp_C} onClick={Comp_O} className={Comp_X}>{Comp_P}</button> : <a href={s} onClick={Comp_O} className={Comp_X}>{Comp_P}</a>;
}
function Comp_F({
  label: e,
  href: s = "#",
  className: r = ""
}) {
  return <Comp_M label={e} href={s} className={`gap-5 bg-[#92F0CF] py-[10px] pl-[30px] pr-[10px] text-[15px] font-medium leading-[1.4] tracking-[-0.075px] text-[#1D1630] shadow-[0_8px_12px_rgba(145,240,207,0.45)] ${r}`} trailing={<span className="relative flex w-[38px] h-[38px] shrink-0 items-center justify-center rounded-full bg-[#1D1630] text-white transition-colors duration-500 group-hover:bg-[#92F0CF] group-hover:text-[#1D1630]">{<Comp_V className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-45" />}</span>} />;
}
function Comp_G({
  label: e,
  href: s = "#",
  className: r = ""
}) {
  return <a href={s} className={`group flex w-fit items-center gap-4 whitespace-nowrap text-[13px] font-medium leading-[1.4] tracking-[-0.039px] ${r}`}>{<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[length:100%_1px]">{e}</span>}{<Comp_V className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-rotate-45" />}</a>;
}
function Comp_J({
  label: e,
  dark: s = !1,
  className: r = ""
}) {
  return <div className={`flex items-center gap-[10px] ${r}`}>{<span className={`w-[5px] h-[5px] shrink-0 rounded-full ${s ? "bg-[#92F0CF]" : "bg-[#6C4DF5]"}`} />}{<span className={`whitespace-nowrap text-[12px] font-medium uppercase leading-[1.4] tracking-[2.16px] ${s ? "text-white/60" : "text-[#8E879C]"}`}>{e}</span>}</div>;
}
function Comp_B({
  src: e,
  alt: s = "",
  className: r = "",
  style: n
}) {
  return e ? <img src={e} alt={s} loading="lazy" draggable={!1} className={`max-w-none ${r}`} style={n} /> : <div role="img" aria-label={s} className={`bg-[linear-gradient(135deg,#E9E3F5_0%,#F3D9CF_100%)] ${r}`} style={n} />;
}
function Comp_V({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<path d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_W({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<rect x="4" y="5.5" width="16" height="14.5" rx="3" stroke="currentColor" strokeWidth="1.6" />}{<path d="M4 10H20M8.5 3.5V7.5M15.5 3.5V7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}</svg>;
}
export default function Section10_Footer() {
  return <Comp_U id="contact" desktop={<Comp_O />} mobile={<Comp_C />} />;
}