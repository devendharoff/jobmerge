// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Playfair+Display:ital,wght@1,400&display=swap",
  a = "https://cdn.jiro.build/Capture",
  n = {
    photo: `${a}/All%20Images/about-photo.webp`,
    play: `${a}/All%20SVG/icon-play.svg`,
    aperture: `${a}/All%20SVG/icon-aperture-dark.svg`
  },
  l = [{
    name: "ZenZap",
    src: `${a}/All%20SVG/logo-zenzap.svg`,
    w: 90,
    Comp_H: 28
  }, {
    name: "Sparkle",
    src: `${a}/All%20SVG/logo-sparkle.svg`,
    w: 89,
    Comp_H: 24.773
  }, {
    name: "Innovio",
    src: `${a}/All%20SVG/logo-innovio.svg`,
    w: 112,
    Comp_H: 17
  }, {
    name: "Craftgram",
    src: `${a}/All%20SVG/logo-craftgram.svg`,
    w: 111,
    Comp_H: 22
  }, {
    name: "Lum Labs",
    src: `${a}/All%20SVG/logo-lumlabs.svg`,
    w: 120,
    Comp_H: 24.733
  }],
  i = "I capture raw emotions, subtle moments, and untold stories that make life beautiful. Every image I create is more than just a picture; it’s a reflection of genuine feelings, fleeting expressions, and connections that deserve to be remembered.",
  o = "font-['Playfair_Display',serif] italic font-normal";
function Comp_C({
  big: e
}: any) {
  let s = e ? `${o} text-[70px] leading-[80px] tracking-[-2.8px]` : `${o} text-[40px] leading-[48px] tracking-[-1.6px] md:text-[60px] md:leading-[68px] md:tracking-[-2.4px]`;
  return <React.Fragment>“I don’t just take photos {<span className={s}>capture</span>} raw emotions, {<span className={s}>subtle moments</span>}, and untold stories that make life {<span className={s}>beautiful.</span>}”</React.Fragment>;
}
function Comp_D({
  size: e = 22
}: any) {
  return <div className="flex items-center gap-[6px]">{<img src={n.aperture} alt="" style={{
      width: e,
      height: e
    }} className="transition-transform duration-700 hover:rotate-180" />}{<p className="whitespace-nowrap text-[20px] leading-[30px] tracking-[-0.2px] text-[#444]">About me</p>}</div>;
}
function Comp_X() {
  return <div className="group relative h-full w-full overflow-hidden rounded-[24px]">{<img src={n.photo} alt="Photographer holding a camera up to his eye" loading="lazy" className="absolute left-0 top-[-4.66%] h-[175.37%] w-full max-w-none object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />}{<button type="button" aria-label="Play showreel" className="absolute left-1/2 top-1/2 h-[74.45px] w-[73px] -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 hover:scale-110 active:scale-95">{<img src={n.play} alt="" className="h-full w-full" />}</button>}</div>;
}
function Comp_P() {
  return <Comp_G id="about" height={1022} className="bg-[#f1f1f1]">{<Comp_V style={N(135, 120)}>{<Comp_D />}</Comp_V>}{<Comp_V delay={200} style={N(355, 120, 950)}>{<p className="text-right text-[54px] font-semibold leading-[68px] tracking-[-2.16px] text-[#030303]">{<Comp_C big={!0} />}</p>}</Comp_V>}{<Comp_V delay={100} style={N(233, 420, 470, 410)}>{<Comp_X />}</Comp_V>}{<div style={N(735, 420, 570, 410)}>{<Comp_V delay={200}>{<p className="text-[20px] font-medium leading-[30px] tracking-[-0.2px] text-[#444]">{i}</p>}</Comp_V>}{<Comp_V delay={300} className="absolute left-0 top-[374px]">{<a href="#contact" className={`whitespace-nowrap text-[26px] font-medium leading-[36px] tracking-[-0.78px] text-[#444] ${w}`}>Let’s chat</a>}</Comp_V>}</div>}{<div className="flex items-center justify-center gap-[90px]" style={N(279, 874, 882, 28)}>{l.map((e, s) => <Comp_V key={s} delay={100 * s}>{<img src={e.src} alt={e.name} style={{
          width: e.w,
          height: e.Comp_H
        }} className="opacity-90 transition-opacity duration-300 hover:opacity-100" />}</Comp_V>)}</div>}</Comp_G>;
}
function Comp_M() {
  return <section id="about" className="bg-[#f1f1f1] pb-[48px] pt-[48px] md:pb-[72px] md:pt-[80px]">{<div className="flex flex-col gap-[16px] px-[16px] md:gap-[24px] md:px-[40px]">{<Comp_V>{<Comp_D size={20} />}</Comp_V>}{<Comp_V delay={200}>{<p className="text-[36px] font-semibold leading-[44px] tracking-[-1.44px] text-[#030303] md:text-[48px] md:leading-[60px] md:tracking-[-1.92px]">{<Comp_C big={!1} />}</p>}</Comp_V>}</div>}{<div className="mt-[30px] flex flex-col gap-[30px] px-[16px] md:mt-[48px] md:grid md:grid-cols-2 md:items-stretch md:gap-[32px] md:px-[40px]">{<Comp_V className="aspect-[343/293] md:aspect-auto md:min-h-[360px]">{<Comp_X />}</Comp_V>}{<div className="flex flex-col justify-between gap-[46px]">{<Comp_V delay={150}>{<p className="text-[18px] font-medium leading-[28px] tracking-[-0.18px] text-[#444] md:text-[20px] md:leading-[30px]">{i}</p>}</Comp_V>}{<Comp_V delay={250}>{<a href="#contact" className={`text-[22px] font-medium leading-[30px] tracking-[-0.66px] text-[#444] md:text-[26px] md:leading-[36px] ${y}`}>Let’s chat</a>}</Comp_V>}</div>}</div>}{<Comp_J className="mt-[46px] md:mt-[64px]" copies={3} duration={22e3}>{l.map(e => <div className="flex h-[28px] items-center px-[30px]">{<img src={e.src} alt={e.name} style={{
          width: e.w,
          height: e.Comp_H
        }} />}</div>)}</Comp_J>}</section>;
}
function Comp_U() {
  return "u" < typeof document ? 1440 : document.documentElement.clientWidth;
}
function Comp_F() {
  let [e, t] = useState(Comp_U);
  return useEffect(() => {
    let e = () => t(Comp_U());
    e(), window.addEventListener("resize", e);
    let s = new ResizeObserver(e);
    return s.observe(document.documentElement), () => {
      window.removeEventListener("resize", e), s.disconnect();
    };
  }, []), e;
}
function Comp_H({
  desktop: e,
  mobile: a
}: any) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let n = Comp_F();
  return <div className="font-['Manrope',sans-serif] text-[#030303] antialiased">{n >= 1024 ? e : a}</div>;
}
function Comp_G({
  id: e,
  height: r,
  className: a = "",
  children: n
}: any) {
  let l = Comp_F() / 1440,
    i = useRef(null),
    [o, Comp_C] = useState(r);
  return useEffect(() => {
    let e = i.current;
    if (!e) return;
    let t = new ResizeObserver(() => Comp_C(Math.max(r, e.offsetHeight)));
    return t.observe(e), () => t.disconnect();
  }, [r]), <section id={e} className={`relative w-full overflow-hidden ${a}`} style={{
    height: o * l
  }}>{<div ref={i} className="absolute left-0 top-0" style={{
      width: 1440,
      minHeight: r,
      transform: `scale(${l})`,
      transformOrigin: "top left"
    }}>{n}</div>}</section>;
}
function Comp_B() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_V({
  children: e,
  delay: r = 0,
  className: a = "",
  style: n
}: any) {
  let l = useRef(null),
    i = Comp_B(),
    [o, Comp_C] = useState(!1);
  useEffect(() => {
    let e = l.current;
    if (!e || i) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [i]);
  let Comp_D = i || o,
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
function Comp_J({
  children: e,
  copies: r = 3,
  duration: a = 3e4,
  reverse: n = !1,
  className: l = "",
  style: i
}: any) {
  let o = useRef(null),
    Comp_C = Comp_B();
  return useEffect(() => {
    let e = o.current;
    if (!e || Comp_C) return;
    let t = e.animate([{
        transform: "translateX(0)"
      }, {
        transform: `translateX(-${100 / r}%)`
      }], {
        duration: a,
        iterations: 1 / 0,
        direction: n ? "reverse" : "normal"
      }),
      s = () => t.pause(),
      l = () => t.play();
    return e.addEventListener("mouseenter", s), e.addEventListener("mouseleave", l), () => {
      e.removeEventListener("mouseenter", s), e.removeEventListener("mouseleave", l), t.cancel();
    };
  }, [r, a, n, Comp_C]), <div className={`overflow-hidden ${l}`} style={i}>{<div ref={o} className="flex w-max">{Array.from({
        length: r
      }, (s, r) => <div key={r} className="flex shrink-0" aria-hidden={r > 0 || void 0}>{e}</div>)}</div>}</div>;
}
let w = "bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[position:0_92%] bg-[length:0%_2px] hover:bg-[length:100%_2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
  y = "bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[position:100%_92%] bg-[length:100%_2px] hover:bg-[length:0%_2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";
function N(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
export default function AboutLogos() {
  return <Comp_H desktop={<Comp_P />} mobile={<Comp_M />} />;
}