// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap",
  n = [{
    q: "How quickly can you start?",
    Comp_A: "Most clients are onboarded within 10 days. We start with a two-week diagnostic, then agree a scope and cadence that fits your stage and budget."
  }, {
    q: "Do you replace our accountant or bookkeeper?",
    Comp_A: "Not unless you want us to. We usually work alongside your accountant, taking over reporting and planning while they keep compliance and tax."
  }, {
    q: "Which tools and systems do you work with?",
    Comp_A: "Xero, QuickBooks, NetSuite, Stripe, Brex, Ramp and most major banks. If your stack looks different, we map it during the diagnostic."
  }, {
    q: "Can you help us prepare for a fundraise?",
    Comp_A: "Yes. We build the investor model, clean up the data room and join diligence calls, so your numbers hold up from first meeting to close."
  }, {
    q: "How do you price project work?",
    Comp_A: "Projects are scoped upfront at a fixed fee and billed monthly over the engagement. Most run six to twelve weeks with a clear deliverable."
  }, {
    q: "Is our financial data secure?",
    Comp_A: "Yes. Access is read-only wherever possible, everything runs on SOC 2 Type II infrastructure, and we sign an NDA before seeing a single number."
  }];
function Comp_A({
  mobile: e = !1
}) {
  return <div className="flex flex-col gap-[22px]">{<Comp_H>{<Comp_F label="FAQ" />}</Comp_H>}{<Comp_H delay={200}>{<h2 className={`font-medium leading-[1.2] tracking-[-0.84px] ${e ? "text-[32px]" : "whitespace-nowrap text-[42px]"}`}>Questions,{<br />}{<span className="text-[#6C4DF5]">answered</span>}.</h2>}</Comp_H>}{<Comp_H delay={300}>{<p className="text-[15px] leading-[1.8] tracking-[-0.075px] text-[#4E4760]">Everything founders usually ask before the first call.</p>}</Comp_H>}{<Comp_H delay={400}>{<Comp_I />}</Comp_H>}</div>;
}
function Comp_I() {
  return <div className="flex flex-col gap-5 rounded-[24px] bg-[#F3EFFB] p-6">{<div className="flex items-center gap-4">{<span className="relative block w-[60px] h-[60px] shrink-0 overflow-hidden rounded-[18px]">{<Comp_G src="https://cdn.jiro.build/Arcfield/image/av1.png" alt="Nia Adeyemi" className="absolute inset-0 w-full h-full object-cover" />}</span>}{<div className="flex flex-col gap-1">{<p className="text-[20px] font-medium leading-[1.3] tracking-[-0.2px]">Still unsure?</p>}{<p className="text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">Nia takes every intro call herself.</p>}</div>}</div>}{<div className="flex flex-wrap items-center gap-[18px]">{<Comp_M label="Book a 30-min call" href="#contact" sweepClassName="bg-[#6C4DF5]" className="bg-[#231833] px-5 py-3 text-[13px] font-medium leading-[1.4] tracking-[-0.039px] text-white" />}{<a href="mailto:hello@arcfield.co" className="group flex items-center gap-2 text-[13px] font-medium leading-[1.4] tracking-[-0.039px]">{<Comp_J className="w-[18px] h-[18px] text-[#6C4DF5]" />}{<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">hello@arcfield.co</span>}</a>}</div>}</div>;
}
function Comp_L({
  mobile: e = !1
}) {
  let [r, Comp_A] = useState(0),
    Comp_I = "ease-[cubic-bezier(0.16,1,0.3,1)]";
  return <div className="flex flex-col">{n.map((s, n) => {
      let Comp_L = n === r;
      return <Comp_H delay={80 * n}>{<div className={`transition-[background-color,border-radius,padding] duration-500 ${Comp_I} ${e ? "px-5" : "px-[26px]"} ${Comp_L ? "rounded-[22px] bg-[#F6F4F9] pb-[26px] pt-6" : "rounded-none border-b border-[#ECE7F3] bg-transparent py-[11.5px]"}`}>{<button type="button" aria-expanded={Comp_L} onClick={() => Comp_A(Comp_L ? -1 : n)} className="group flex w-full items-center gap-6 text-left">{<span className={`flex-1 font-medium leading-[1.3] tracking-[-0.2px] ${e ? "text-[17px]" : "text-[20px]"}`}>{s.q}</span>}{<span className={`flex w-9 h-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${Comp_L ? "bg-[#231833] text-white" : "bg-[#F6F4F9] text-[#1D1630] group-hover:bg-[#92F0CF]"}`}>{Comp_L ? <Comp_B className="w-[18px] h-[18px]" /> : <Comp_V className="w-[18px] h-[18px] transition-transform duration-300 group-hover:rotate-90" />}</span>}</button>}{<div className={`grid transition-[grid-template-rows,opacity] duration-500 ${Comp_I} ${Comp_L ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>{<div className="overflow-hidden">{<p className={`pt-[14px] text-[15px] leading-[1.8] tracking-[-0.075px] text-[#4E4760] ${e ? "" : "w-[560px]"}`}>{s.Comp_A}</p>}</div>}</div>}</div>}</Comp_H>;
    })}</div>;
}
function Comp_O() {
  return <Comp_P height={634}>{<div style={Comp_X(62, 120, 420)}>{<Comp_A />}</div>}{<div style={Comp_X(562, 120, 816)}>{<Comp_L />}</div>}</Comp_P>;
}
function Comp_C() {
  return <div className="px-5 pb-6 pt-16">{<Comp_A mobile={!0} />}{<div className="mt-10">{<Comp_L mobile={!0} />}</div>}</div>;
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
  id: Comp_A
}) {
  useEffect(() => {
    if (Array.from(document.head.querySelectorAll('link[rel="stylesheet"]')).some(e => e.href === r)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_I = Comp_D() >= 768;
  return <section id={Comp_A} className="font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{Comp_I ? e : n}</section>;
}
function Comp_H({
  children: e,
  delay: r = 0,
  className: n = "",
  style: Comp_A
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
    ...Comp_A,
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
  labelClassName: Comp_A = "",
  hoverLabelClassName: Comp_I = "text-white",
  trailing: Comp_L,
  onClick: Comp_O,
  type: Comp_C
}) {
  let Comp_D = "ease-[cubic-bezier(0.16,1,0.3,1)]",
    Comp_X = `group relative isolate inline-flex items-center overflow-hidden rounded-full transition-[transform,box-shadow] duration-300 ${Comp_D} hover:-translate-y-[3px] hover:shadow-[0_14px_28px_-10px_rgba(35,24,51,0.45)] active:translate-y-0 active:scale-[0.97] ${r}`,
    Comp_P = <React.Fragment>{<span aria-hidden={!0} className={`absolute inset-0 -z-10 origin-left scale-x-0 rounded-full transition-transform duration-500 ${Comp_D} group-hover:scale-x-100 ${n}`} />}{<span className="relative block overflow-hidden whitespace-nowrap">{<span className={`block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${Comp_A}`}>{e}</span>}{<span aria-hidden={!0} className={`absolute inset-x-0 top-full block transition-transform duration-500 ${Comp_D} group-hover:-translate-y-full ${Comp_I}`}>{e}</span>}</span>}{Comp_L}</React.Fragment>;
  return Comp_C ? <button type={Comp_C} onClick={Comp_O} className={Comp_X}>{Comp_P}</button> : <a href={s} onClick={Comp_O} className={Comp_X}>{Comp_P}</a>;
}
function Comp_F({
  label: e,
  dark: s = !1,
  className: r = ""
}) {
  return <div className={`flex items-center gap-[10px] ${r}`}>{<span className={`w-[5px] h-[5px] shrink-0 rounded-full ${s ? "bg-[#92F0CF]" : "bg-[#6C4DF5]"}`} />}{<span className={`whitespace-nowrap text-[12px] font-medium uppercase leading-[1.4] tracking-[2.16px] ${s ? "text-white/60" : "text-[#8E879C]"}`}>{e}</span>}</div>;
}
function Comp_G({
  src: e,
  alt: s = "",
  className: r = "",
  style: n
}) {
  return e ? <img src={e} alt={s} loading="lazy" draggable={!1} className={`max-w-none ${r}`} style={n} /> : <div role="img" aria-label={s} className={`bg-[linear-gradient(135deg,#E9E3F5_0%,#F3D9CF_100%)] ${r}`} style={n} />;
}
function Comp_J({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<rect x="2.625" y="4.125" width="12.75" height="9.75" rx="2.25" stroke="currentColor" strokeWidth="1.2" />}{<path d="M3.375 5.625L9 9.75L14.625 5.625" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_B({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<path d="M3.75 9H14.25" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />}</svg>;
}
function Comp_V({
  className: e = ""
}) {
  return <svg viewBox="0 0 20 20" fill="none" className={e} aria-hidden={!0}>{<path d="M10 4.16675V15.8334M4.16669 10.0001H15.8334" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}</svg>;
}
export default function Section09_FAQ() {
  return <Comp_U id="faq" desktop={<Comp_O />} mobile={<Comp_C />} />;
}