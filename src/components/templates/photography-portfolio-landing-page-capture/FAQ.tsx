// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Playfair+Display:ital,wght@1,400&display=swap",
  a = "https://cdn.jiro.build/Capture",
  n = {
    aperture: `${a}/All%20SVG/icon-aperture-small.svg`,
    plus: `${a}/All%20SVG/icon-plus-dark.svg`
  },
  l = [{
    q: "How far in advance should I book?",
    a: "For weddings and big events I recommend booking 3–6 months ahead. Portrait, family and lifestyle sessions can usually be scheduled within 2–3 weeks."
  }, {
    q: "What type of photography do you specialize in?",
    a: "Portraits and headshots, weddings, family sessions, events and lifestyle shoots — always with a natural, documentary approach to real emotion."
  }, {
    q: "How long will it take to receive my photos?",
    a: "You get a sneak peek within 48 hours. The full, edited gallery is delivered in 2 weeks for sessions and 4–6 weeks for weddings."
  }, {
    q: "How many edited photos will I get?",
    a: "A one-hour session delivers 40–60 edited images, and a full wedding day 400 or more — every one hand-edited in high resolution."
  }, {
    q: "What happens if the weather is bad on the shoot day?",
    a: "We keep an eye on the forecast together. If rain spoils the plan, we reschedule for free or move to a covered or indoor location you love."
  }],
  i = "font-['Playfair_Display',serif] italic font-normal";
function Comp_O() {
  return <div className="flex items-center gap-[6px]">{<img src={n.aperture} alt="" className="h-[22px] w-[22px] transition-transform duration-700 hover:rotate-180" />}{<p className="whitespace-nowrap text-[20px] leading-[30px] tracking-[-0.2px] text-[#444]">FAQ</p>}</div>;
}
function Comp_C({
  big: e
}: any) {
  let [r, a] = useState(null);
  return <div className="flex w-full flex-col gap-[30px]">{l.map((s, l) => {
      let i = r === l;
      return <Comp_H delay={90 * l}>{<div className={`rounded-[14px] bg-white transition-shadow duration-300 hover:shadow-[0_10px_30px_-18px_rgba(0,0,0,0.35)] ${e ? "px-[29px]" : "px-[26px]"}`}>{<button type="button" aria-expanded={i} onClick={() => a(i ? null : l)} className={`flex w-full items-center justify-between gap-[16px] text-left ${e ? "h-[88px]" : "min-h-[88px] py-[22px]"}`}>{<span className="flex items-start gap-[5px]">{<span className={e ? "whitespace-nowrap text-[20px] font-medium leading-[30px] tracking-[-0.2px] text-[#080808]" : "text-[16px] font-medium leading-[22px] tracking-[-0.16px] text-[#080808]"}>{s.q}</span>}{<span className="shrink-0 text-[14px] leading-[20px] tracking-[-0.28px] text-[#a8a8a8]">{`{0${l + 1}}`}</span>}</span>}{<img src={n.plus} alt="" className="h-[24px] w-[24px] shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{
              transform: i ? "rotate(135deg)" : "none"
            }} />}</button>}{<div className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{
            gridTemplateRows: i ? "1fr" : "0fr"
          }}>{<div className="overflow-hidden">{<p className={`${e ? "pb-[29px] pr-[60px] text-[16px] leading-[24px]" : "pb-[22px] text-[15px] leading-[22px]"} tracking-[-0.16px] text-[#444] transition-opacity duration-500`} style={{
                opacity: +!!i
              }}>{s.a}</p>}</div>}</div>}</div>}</Comp_H>;
    })}</div>;
}
function Comp_D() {
  return <Comp_F id="faq" height={1006} className="bg-[#f1f1f1]">{<Comp_H style={{
      position: "absolute",
      left: 135,
      top: 120,
      width: void 0,
      height: void 0
    }}>{<Comp_O />}</Comp_H>}{<div className="relative ml-[535px] w-[770px] pb-[120px] pt-[120px]">{<div className="flex items-start justify-between">{<Comp_H delay={200}>{<p className="h-[146px] w-[410px] text-[54px] font-semibold leading-[68px] tracking-[-2.16px] text-[#030303]">Frequently{<br />}asked {<span className={`${i} text-[70px] leading-[80px] tracking-[-2.8px]`}>question</span>}</p>}</Comp_H>}{<Comp_H delay={300}>{<Comp_G label="Let’s chat" />}</Comp_H>}</div>}{<div className="mt-[60px]">{<Comp_C big={!0} />}</div>}</div>}</Comp_F>;
}
function Comp_X() {
  return <section id="faq" className="bg-[#f1f1f1] px-[16px] pb-[40px] pt-[24px] md:px-[40px] md:pb-[80px] md:pt-[72px]">{<div className="md:grid md:grid-cols-[240px_1fr] md:gap-[32px]">{<div className="flex flex-col gap-[16px]">{<Comp_H>{<Comp_O />}</Comp_H>}{<Comp_H delay={150}>{<p className="max-w-[243px] text-[32px] font-semibold leading-[40px] tracking-[-1.28px] text-[#030303]">Frequently asked {<span className={`${i} text-[40px] leading-[40px] tracking-[-1.6px]`}>question</span>}</p>}</Comp_H>}{<Comp_H delay={250} className="mt-[14px]">{<Comp_G label="Let’s chat" />}</Comp_H>}</div>}{<div className="mt-[40px] md:mt-0">{<Comp_C big={!1} />}</div>}</div>}</section>;
}
function Comp_P() {
  return "u" < typeof document ? 1440 : document.documentElement.clientWidth;
}
function Comp_M() {
  let [e, t] = useState(Comp_P);
  return useEffect(() => {
    let e = () => t(Comp_P());
    e(), window.addEventListener("resize", e);
    let s = new ResizeObserver(e);
    return s.observe(document.documentElement), () => {
      window.removeEventListener("resize", e), s.disconnect();
    };
  }, []), e;
}
function Comp_U({
  desktop: e,
  mobile: a
}: any) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let n = Comp_M();
  return <div className="font-['Manrope',sans-serif] text-[#030303] antialiased">{n >= 1024 ? e : a}</div>;
}
function Comp_F({
  id: e,
  height: r,
  className: a = "",
  children: n
}: any) {
  let l = Comp_M() / 1440,
    i = useRef(null),
    [Comp_O, Comp_C] = useState(r);
  return useEffect(() => {
    let e = i.current;
    if (!e) return;
    let t = new ResizeObserver(() => Comp_C(Math.max(r, e.offsetHeight)));
    return t.observe(e), () => t.disconnect();
  }, [r]), <section id={e} className={`relative w-full overflow-hidden ${a}`} style={{
    height: Comp_O * l
  }}>{<div ref={i} className="absolute left-0 top-0" style={{
      width: 1440,
      minHeight: r,
      transform: `scale(${l})`,
      transformOrigin: "top left"
    }}>{n}</div>}</section>;
}
function Comp_H({
  children: e,
  delay: r = 0,
  className: a = "",
  style: n
}: any) {
  let l = useRef(null),
    i = function () {
      let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
      return useEffect(() => {
        let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
          s = () => t(e.matches);
        return e.addEventListener("change", s), () => e.removeEventListener("change", s);
      }, []), e;
    }(),
    [Comp_O, Comp_C] = useState(!1);
  useEffect(() => {
    let e = l.current;
    if (!e || i) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [i]);
  let Comp_D = i || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={l} className={a} style={{
    ...n,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: i ? void 0 : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`,
    willChange: "opacity, transform, filter"
  }}>{e}</div>;
}
function Comp_G({
  label: e,
  href: s = "#contact",
  bg: r = "#ffffff",
  color: a = "#030303",
  fill: n = "#030303",
  textClass: l = "text-[16px] leading-[22px] h-[22px]",
  className: i = "",
  style: Comp_O
}: any) {
  return <a href={s} className={`group relative inline-flex shrink-0 items-center justify-center overflow-hidden whitespace-nowrap rounded-[999px] px-[28px] py-[10px] font-medium transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45)] active:scale-[0.96] ${i}`} style={{
    ...Comp_O,
    background: r,
    color: a
  }}>{<span aria-hidden={!0} className="absolute inset-0 -translate-x-[101%] rounded-[999px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0" style={{
      background: n
    }} />}{<span className={`relative block overflow-hidden ${l}`}>{<span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{e}</span>}{<span aria-hidden={!0} className="absolute left-0 top-full block text-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{e}</span>}</span>}</a>;
}
export default function FAQ() {
  return <Comp_U desktop={<Comp_D />} mobile={<Comp_X />} />;
}