// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Manrope:wght@500;600&family=Playfair+Display:ital,wght@1,400&display=swap",
  a = "https://cdn.jiro.build/Capture",
  n = `${a}/All%20SVG/aperture-watermark.svg`,
  l = [{
    title: "Winter Hike in the mountain",
    src: `${a}/All%20Images/project-winter-hike.webp`,
    alt: "Two hikers climbing a snowy mountain trail",
    Comp_X: 185,
    y: 322,
    Comp_W: 370,
    crop: {
      Comp_W: 153.78,
      Comp_H: 233.2,
      l: -41.48,
      t: -123.18
    }
  }, {
    title: "Professional Photography",
    src: `${a}/All%20Images/project-professional.webp`,
    alt: "Man in a beige blazer sitting in a car",
    Comp_X: 785,
    y: 374,
    Comp_W: 370
  }, {
    title: "Mystic Meadow",
    src: `${a}/All%20Images/project-mystic-meadow.webp`,
    alt: "Skier in motion blur on a green slope",
    Comp_X: 255,
    y: 889,
    Comp_W: 470,
    crop: {
      Comp_W: 100,
      Comp_H: 160.52,
      l: 0,
      t: -3.31
    }
  }, {
    title: "Bride and Groom",
    src: `${a}/All%20Images/project-bride-groom.webp`,
    alt: "Gold ring with an emerald stone on stone surface",
    Comp_X: 885,
    y: 1007,
    Comp_W: 370
  }, {
    title: "Clothing Show",
    src: `${a}/All%20Images/project-clothing-show.webp`,
    alt: "Model framed by flowing red fabric",
    Comp_X: 485,
    y: 1468,
    Comp_W: 370
  }],
  i = "font-['Playfair_Display',serif] italic font-normal";
function Comp_O({
  className: e = "",
  style: r
}: any) {
  let a = useRef(null),
    l = Comp_H();
  return useEffect(() => {
    let e = a.current;
    if (!e || l) return;
    let t = e.animate([{
      transform: "rotate(0deg)"
    }, {
      transform: "rotate(360deg)"
    }], {
      duration: 6e4,
      iterations: 1 / 0
    });
    return () => t.cancel();
  }, [l]), <img ref={a} src={n} alt="" aria-hidden={!0} className={`pointer-events-none select-none ${e}`} style={r} />;
}
function Comp_C({
  Comp_P: e,
  imgClass: s,
  titleClass: r
}: any) {
  return <a href="#portfolio" className="group flex flex-col gap-[20px]">{<div className={`relative w-full overflow-hidden rounded-[16px] ${s}`}>{<div className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]">{e.crop ? <Comp_V src={e.src} alt={e.alt} Comp_W={e.crop.Comp_W} Comp_H={e.crop.Comp_H} l={e.crop.l} t={e.crop.t} /> : <img src={e.src} alt={e.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}</div>}</div>}{<p className={`font-semibold text-[#040404] ${r}`}>{<span className={j}>{e.title}</span>}</p>}</a>;
}
function Comp_D() {
  return <Comp_F id="portfolio" height={2002} className="bg-[#f1f1f1]">{<Comp_O style={Comp_W(338, 300, 664, 664)} />}{<div className="flex flex-col items-center gap-[40px]" style={Comp_W(306, 24, 828)}>{<Comp_G>{<p className="h-[146px] text-center text-[54px] font-semibold leading-[68px] tracking-[-2.16px] text-[#030303]">More than 1,000 projects complete {<span className={`${i} text-[70px] leading-[80px] tracking-[-2.8px]`}>- clients keep coming back</span>}</p>}</Comp_G>}{<Comp_G delay={200}>{<Comp_B label="View Work" href="#portfolio" />}</Comp_G>}</div>}{l.map((e, s) => <Comp_G key={s} delay={s % 2 * 120} style={Comp_W(e.Comp_X, e.y, e.Comp_W, 414)}>{<Comp_C Comp_P={e} imgClass="h-[366px]" titleClass="text-[18px] leading-[28px] tracking-[-0.18px]" />}</Comp_G>)}</Comp_F>;
}
function Comp_X() {
  return <section id="portfolio" className="relative overflow-hidden bg-[#f1f1f1] pb-[48px] pt-[24px] md:pb-[140px] md:pt-[40px]">{<Comp_O className="absolute left-[49px] top-[694px] h-[310px] w-[310px] md:left-1/2 md:top-[420px] md:h-[520px] md:w-[520px] md:-translate-x-1/2" />}{<div className="relative flex flex-col items-center gap-[30px] px-[16px] md:px-[40px]">{<Comp_G>{<p className="text-center text-[32px] font-semibold leading-[40px] tracking-[-1.28px] text-[#030303] md:mx-auto md:max-w-[620px] md:text-[48px] md:leading-[58px] md:tracking-[-1.92px]">More than 1,000 projects complete {<span className={`${i} text-[40px] leading-[40px] tracking-[-1.6px] md:text-[60px] md:leading-[68px]`}>- clients keep coming back</span>}</p>}</Comp_G>}{<Comp_G delay={150}>{<Comp_B label="View Work" href="#portfolio" />}</Comp_G>}</div>}{<div className="relative mt-[40px] grid grid-cols-1 gap-[36px] px-[16px] md:mt-[56px] md:grid-cols-2 md:gap-x-[24px] md:gap-y-[48px] md:px-[40px]">{l.map((e, s) => <div key={s} className={s % 2 == 1 ? "md:translate-y-[60px]" : ""}>{<Comp_G delay={s % 2 * 100}>{<Comp_C Comp_P={e} imgClass="aspect-[343/340]" titleClass="text-[16px] leading-[22px] tracking-[-0.16px] md:text-[18px] md:leading-[28px]" />}</Comp_G>}</div>)}</div>}</section>;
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
function Comp_H() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_G({
  children: e,
  delay: r = 0,
  className: a = "",
  style: n
}: any) {
  let l = useRef(null),
    i = Comp_H(),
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
function Comp_B({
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
function Comp_V({
  src: e,
  alt: s = "",
  Comp_W: r,
  Comp_H: a,
  l: n = 0,
  t: l = 0,
  className: i = ""
}: any) {
  return <img src={e} alt={s} loading="lazy" draggable={!1} className={`absolute max-w-none ${i}`} style={{
    width: `${r}%`,
    height: `${a}%`,
    left: `${n}%`,
    top: `${l}%`
  }} />;
}
let j = "bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[position:0_92%] bg-[length:0%_2px] hover:bg-[length:100%_2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";
function Comp_W(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
export default function SelectedWorks() {
  return <Comp_U desktop={<Comp_D />} mobile={<Comp_X />} />;
}