// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Playfair+Display:ital,wght@1,400&display=swap",
  a = "https://cdn.jiro.build/Capture",
  n = {
    aperture: `${a}/All%20SVG/icon-aperture-small.svg`,
    stars: `${a}/All%20SVG/icon-stars.svg`,
    arrow: `${a}/All%20SVG/icon-arrow-right.svg`
  },
  l = [{
    quote: "We’ve worked with several agencies in the past, but none have matched the level of dedication and creativity we experienced with FORMA STUDIO.",
    title: "Dynamic Skiing Action",
    subtitle: "Telling flavor stories through styled shots.",
    src: `${a}/All%20Images/why-polaroid-4.webp`,
    alt: "Dancer in motion blur against a grey backdrop",
    pos: "center"
  }, {
    quote: "Our wedding photos feel like the day itself — calm, joyful and honest. Every detail we cared about was there, without a single forced pose.",
    title: "Emma & Daniel",
    subtitle: "Wedding story, from vows to last dance.",
    src: `${a}/All%20Images/project-bride-groom.webp`,
    alt: "Gold ring with an emerald stone",
    pos: "center 55%"
  }, {
    quote: "The session felt like a relaxed afternoon at home. The kids forgot about the camera, and now we have pictures we will treasure for years.",
    title: "The Rahman Family",
    subtitle: "Family session at home.",
    src: `${a}/All%20Images/services-family.webp`,
    alt: "Family laughing together on a sofa",
    pos: "center 50%"
  }],
  i = "font-['Playfair_Display',serif] italic font-normal";
function Comp_O() {
  let [e, t] = useState(0),
    r = l.length;
  return {
    index: e,
    prev: () => t(e => (e - 1 + r) % r),
    next: () => t(e => (e + 1) % r)
  };
}
function Comp_C() {
  return <div className="flex items-center gap-[6px]">{<img src={n.aperture} alt="" className="h-[22px] w-[22px] transition-transform duration-700 hover:rotate-180" />}{<p className="whitespace-nowrap text-[20px] leading-[30px] tracking-[-0.2px] text-[#444]">Testimonial</p>}</div>;
}
function Comp_D({
  big: e
}: any) {
  return e ? <p className="h-[146px] w-[366px] text-[54px] font-semibold leading-[68px] tracking-[-2.16px] text-[#030303]">Why clients trust me {<span className={`${i} text-[70px] leading-[80px] tracking-[-2.8px]`}>here</span>}</p> : <p className="text-[32px] font-semibold leading-[40px] tracking-[-1.28px] text-[#030303] md:text-[48px] md:leading-[58px]">Why clients trust me {<span className={`${i} text-[40px] leading-[40px] tracking-[-1.6px] md:text-[60px] md:leading-[68px]`}>here</span>}</p>;
}
function Comp_X({
  index: e,
  children: s
}: any) {
  return <div className="grid">{l.map((r, a) => <div key={a} aria-hidden={a !== e} className="[grid-area:1/1]" style={{
      opacity: +(a === e),
      transform: a === e ? "none" : "translateY(12px)",
      transition: "opacity 600ms ease, transform 700ms cubic-bezier(0.16,1,0.3,1)",
      pointerEvents: a === e ? "auto" : "none"
    }}>{s(r, a)}</div>)}</div>;
}
function Comp_P({
  index: e,
  big: s
}: any) {
  return <div className={`flex h-[469px] flex-col justify-between rounded-[16px] bg-white p-[30px] ${s ? "w-[470px]" : "w-full"}`}>{<div className="flex flex-col gap-[21px]">{<img src={n.stars} alt="5 out of 5 stars" className="h-[14px] w-[82px]" />}{<Comp_X index={e}>{e => <p className="text-[20px] font-semibold leading-[30px] tracking-[-0.2px] text-[#3d4858]">{e.quote}</p>}</Comp_X>}</div>}{<Comp_X index={e}>{(e, r) => <div className="flex items-start justify-between gap-[16px]">{<div className={`flex flex-col gap-[4px] ${s ? "w-[308px]" : ""}`}>{<p className="text-[18px] font-semibold leading-[28px] tracking-[-0.18px] text-[#030303]">{e.title}</p>}{<p className={`text-[16px] leading-[22px] tracking-[-0.16px] text-[#505e71] ${s ? "text-right" : ""}`}>{e.subtitle}</p>}</div>}{<p className="whitespace-nowrap text-[20px] leading-[30px] tracking-[-0.2px] text-[#a8a8a8]">{`{0${r + 1}}`}</p>}</div>}</Comp_X>}</div>;
}
function Comp_M({
  dir: e,
  onClick: s,
  small: r
}: any) {
  return <button type="button" aria-label={"prev" === e ? "Previous testimonial" : "Next testimonial"} onClick={s} className={`group flex items-center justify-center bg-[rgba(255,255,255,0.4)] backdrop-blur-[2px] transition-[background-color,transform] duration-300 hover:bg-[rgba(255,255,255,0.85)] active:scale-95 ${r ? "h-[22.5px] w-[25px] rounded-[4px]" : "h-[44px] w-[49px] rounded-[8px]"}`}>{<img src={n.arrow} alt="" className={`transition-transform duration-300 ${r ? "h-[16px] w-[16px]" : "h-[24px] w-[24px]"} ${"prev" === e ? "rotate-180 group-hover:-translate-x-[3px]" : "group-hover:translate-x-[3px]"}`} />}</button>;
}
function Comp_U({
  index: e,
  className: s = ""
}: any) {
  return <div className={`relative overflow-hidden rounded-[16px] ${s}`}>{l.map((s, r) => <img key={r} src={s.src} alt={s.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{
      objectPosition: s.pos,
      opacity: +(r === e),
      transform: r === e ? "scale(1)" : "scale(1.06)",
      transition: "opacity 800ms ease, transform 1400ms cubic-bezier(0.16,1,0.3,1)"
    }} />)}</div>;
}
function Comp_F() {
  let {
    index: e,
    prev: s,
    next: r
  } = Comp_O();
  return <Comp_J id="testimonials" height={895} className="bg-[#f1f1f1]">{<Comp_W style={N(135, 120)}>{<Comp_C />}</Comp_W>}{<Comp_W delay={200} style={N(536, 120)}>{<Comp_D big={!0} />}</Comp_W>}{<Comp_W delay={300} style={N(1177, 120)}>{<Comp_Y label="Let’s chat" />}</Comp_W>}{<Comp_W delay={100} style={N(135, 306, 470, 469)}>{<Comp_P index={e} big={!0} />}</Comp_W>}{<Comp_W delay={250} style={N(635, 306, 670, 469)}>{<Comp_U index={e} className="h-[469px] w-[670px]" />}{<div className="absolute left-[545px] top-[405px] flex gap-[7px]">{<Comp_M dir="prev" onClick={s} small={!1} />}{<Comp_M dir="next" onClick={r} small={!1} />}</div>}</Comp_W>}</Comp_J>;
}
function Comp_H() {
  let {
    index: e,
    prev: s,
    next: r
  } = Comp_O();
  return <section id="testimonials" className="bg-[#f1f1f1] px-[16px] pb-[48px] pt-[24px] md:px-[40px] md:pb-[80px] md:pt-[72px]">{<div className="flex flex-col gap-[16px] md:gap-[24px]">{<Comp_W>{<Comp_C />}</Comp_W>}{<div className="flex flex-col gap-[20px] md:flex-row md:items-start md:justify-between">{<Comp_W delay={150}>{<Comp_D big={!1} />}</Comp_W>}{<Comp_W delay={250}>{<Comp_Y label="Let’s chat" />}</Comp_W>}</div>}</div>}{<div className="mt-[40px] grid grid-cols-1 gap-[30px] md:grid-cols-2 md:gap-[24px]">{<Comp_W>{<Comp_P index={e} big={!1} />}</Comp_W>}{<Comp_W delay={150} className="relative">{<Comp_U index={e} className="aspect-[343/240] w-full md:aspect-auto md:h-[469px]" />}{<div className="absolute bottom-[10px] right-[10px] flex gap-[4px] md:bottom-[20px] md:right-[20px] md:gap-[7px]">{<Comp_M dir="prev" onClick={s} small={!0} />}{<Comp_M dir="next" onClick={r} small={!0} />}</div>}</Comp_W>}</div>}</section>;
}
function Comp_G() {
  return "u" < typeof document ? 1440 : document.documentElement.clientWidth;
}
function Comp_B() {
  let [e, t] = useState(Comp_G);
  return useEffect(() => {
    let e = () => t(Comp_G());
    e(), window.addEventListener("resize", e);
    let s = new ResizeObserver(e);
    return s.observe(document.documentElement), () => {
      window.removeEventListener("resize", e), s.disconnect();
    };
  }, []), e;
}
function Comp_V({
  desktop: e,
  mobile: a
}: any) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let n = Comp_B();
  return <div className="font-['Manrope',sans-serif] text-[#030303] antialiased">{n >= 1024 ? e : a}</div>;
}
function Comp_J({
  id: e,
  height: r,
  className: a = "",
  children: n
}: any) {
  let l = Comp_B() / 1440,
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
function Comp_W({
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
function Comp_Y({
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
function N(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
export default function Testimonials() {
  return <Comp_V desktop={<Comp_F />} mobile={<Comp_H />} />;
}