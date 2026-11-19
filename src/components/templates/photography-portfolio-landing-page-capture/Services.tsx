// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&display=swap",
  a = "https://cdn.jiro.build/Capture",
  n = [{
    title: "Professional Headshots",
    text: "I provide a range of photography services, capturing moments that matter most to you.",
    src: `${a}/All%20Images/services-headshots.webp`,
    alt: "Man in a long black coat in a sunlit studio",
    pos: "center 22%",
    crop: {
      w: 100,
      h: 179.66,
      Comp_L: 0,
      t: -1.15
    },
    top: 0,
    h: 102,
    titleTop: 14
  }, {
    title: "Events",
    text: "From intimate gatherings to grand celebrations, I specialize in capturing the energy, details.",
    src: `${a}/All%20Images/services-events.webp`,
    alt: "Festival crowd under clouds of pink colour powder",
    pos: "center 45%",
    top: 122,
    h: 102,
    titleTop: 14
  }, {
    title: "Weddings",
    text: "A wedding is more than just a ceremony—it’s the beginning of a beautiful story. I focus on capturing the raw emotions.",
    src: `${a}/All%20Images/services-weddings.webp`,
    alt: "Bride and groom walking hand in hand at dusk",
    pos: "center 62%",
    top: 244,
    h: 98,
    titleTop: 10
  }, {
    title: "Family Sessions",
    text: "Family is where the heart lives. I aim to capture the warmth, laughter, and genuine connections.",
    src: `${a}/All%20Images/services-family.webp`,
    alt: "Family laughing together on a sofa at home",
    pos: "center 55%",
    top: 362,
    h: 98,
    titleTop: 10
  }, {
    title: "Lifestyle Photography",
    text: "Lifestyle photography is all about capturing you in your element—natural, relaxed, and real.",
    src: `${a}/All%20Images/services-lifestyle.webp`,
    alt: "Young man in a red shirt and sunglasses in a bright room",
    pos: "center 30%",
    top: 480,
    h: 98,
    titleTop: 10
  }];
function Comp_L() {
  let [e, r] = useState(0);
  return <Comp_X id="services" height={862} className="bg-[#010101]">{<Comp_P style={Comp_F(135, 120, 370, 281)}>{<div className="relative h-[281px] w-[370px] overflow-hidden rounded-[16px]">{n.map((s, r) => <div key={r} className="absolute inset-0" style={{
          opacity: +(r === e),
          transform: r === e ? "scale(1)" : "scale(1.06)",
          transition: "opacity 700ms cubic-bezier(0.16,1,0.3,1), transform 1200ms cubic-bezier(0.16,1,0.3,1)"
        }}>{"crop" in s && s.crop ? <Comp_M src={s.src} alt={s.alt} w={s.crop.w} h={s.crop.h} Comp_L={s.crop.Comp_L} t={s.crop.t} /> : <img src={s.src} alt={s.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{
            objectPosition: s.pos
          }} />}</div>)}</div>}</Comp_P>}{<Comp_P delay={150} style={Comp_F(135, 421, 370)}>{<div className="relative">{n.map((s, r) => <p key={r} className={`${0 === r ? "relative" : "absolute inset-x-0 top-0"} text-[20px] font-medium leading-[30px] tracking-[-0.2px] text-[#f2f2f2]`} style={{
          opacity: +(r === e),
          transform: r === e ? "none" : "translateY(10px)",
          transition: "opacity 500ms ease, transform 600ms cubic-bezier(0.16,1,0.3,1)"
        }} aria-hidden={r !== e}>{s.text}</p>)}</div>}</Comp_P>}{<Comp_P delay={250} style={Comp_F(135, 706)}>{<a href="#portfolio" className={`whitespace-nowrap text-[26px] font-medium leading-[36px] tracking-[-0.78px] text-[#f2f2f2] ${u}`}>Check out my work</a>}</Comp_P>}{<div style={Comp_F(635, 120, 670, 578)}>{n.map((s, a) => <Comp_P key={a} delay={100 * a} style={{
        position: "absolute",
        left: 0,
        top: s.top,
        width: 670,
        height: s.h
      }}>{<button type="button" onMouseEnter={() => r(a)} onFocus={() => r(a)} onClick={() => r(a)} className="group relative block h-full w-full text-left">{<span className="absolute left-0 top-0 flex items-start gap-[4px] whitespace-nowrap transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{
            color: a === e ? "#f2f2f2" : "#767676"
          }}>{<span className="text-[54px] font-semibold leading-[68px] tracking-[-2.16px]" style={{
              marginTop: s.titleTop
            }}>{s.title}</span>}{<span className="text-[20px] leading-[30px] tracking-[-0.2px]">{`{0${a + 1}}`}</span>}</span>}{<span className="absolute left-0 h-px w-full bg-[#444]" style={{
            top: s.h
          }} />}{<span className="absolute left-0 h-px bg-[#f2f2f2] transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{
            top: s.h,
            width: a === e ? "100%" : "0%"
          }} />}</button>}</Comp_P>)}</div>}</Comp_X>;
}
function Comp_I() {
  return <section id="services" className="bg-[#010101] px-[16px] pb-[60px] pt-[40px] md:px-[40px] md:pb-[80px] md:pt-[72px]">{<div className="grid grid-cols-1 gap-[40px] md:grid-cols-2 md:gap-x-[24px] md:gap-y-[48px]">{n.map((e, s) => <Comp_P key={s} delay={s % 2 * 100}>{<div className="flex flex-col gap-[36px]">{<div className="flex flex-col gap-[20px]">{<div className="flex items-start gap-[5px] text-[#f2f2f2]">{<p className="mt-[14px] max-w-[260px] text-[32px] font-semibold leading-[40px] tracking-[-0.64px]">{e.title}</p>}{<p className="text-[16px] leading-[22px] tracking-[-0.16px]">{`{0${s + 1}}`}</p>}</div>}{<div className="group relative aspect-[343/190] w-full overflow-hidden rounded-[16px]">{<img src={e.src} alt={e.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]" style={{
                objectPosition: e.pos
              }} />}</div>}{<p className="text-[18px] font-medium leading-[28px] tracking-[-0.18px] text-[#f2f2f2]">{e.text}</p>}</div>}{<div className="h-px w-full bg-[#444]" />}</div>}</Comp_P>)}</div>}{<Comp_P className="mt-[40px]">{<a href="#portfolio" className={`text-[26px] font-medium leading-[36px] tracking-[-0.78px] text-[#f2f2f2] ${u}`}>Check out my work</a>}</Comp_P>}</section>;
}
function Comp_O() {
  return "u" < typeof document ? 1440 : document.documentElement.clientWidth;
}
function Comp_C() {
  let [e, t] = useState(Comp_O);
  return useEffect(() => {
    let e = () => t(Comp_O());
    e(), window.addEventListener("resize", e);
    let s = new ResizeObserver(e);
    return s.observe(document.documentElement), () => {
      window.removeEventListener("resize", e), s.disconnect();
    };
  }, []), e;
}
function Comp_D({
  desktop: e,
  mobile: a
}: any) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let n = Comp_C();
  return <div className="font-['Manrope',sans-serif] text-[#030303] antialiased">{n >= 1024 ? e : a}</div>;
}
function Comp_X({
  id: e,
  height: r,
  className: a = "",
  children: n
}: any) {
  let Comp_L = Comp_C() / 1440,
    Comp_I = useRef(null),
    [Comp_O, Comp_D] = useState(r);
  return useEffect(() => {
    let e = Comp_I.current;
    if (!e) return;
    let t = new ResizeObserver(() => Comp_D(Math.max(r, e.offsetHeight)));
    return t.observe(e), () => t.disconnect();
  }, [r]), <section id={e} className={`relative w-full overflow-hidden ${a}`} style={{
    height: Comp_O * Comp_L
  }}>{<div ref={Comp_I} className="absolute left-0 top-0" style={{
      width: 1440,
      minHeight: r,
      transform: `scale(${Comp_L})`,
      transformOrigin: "top left"
    }}>{n}</div>}</section>;
}
function Comp_P({
  children: e,
  delay: r = 0,
  className: a = "",
  style: n
}: any) {
  let Comp_L = useRef(null),
    Comp_I = function () {
      let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
      return useEffect(() => {
        let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
          s = () => t(e.matches);
        return e.addEventListener("change", s), () => e.removeEventListener("change", s);
      }, []), e;
    }(),
    [Comp_O, Comp_C] = useState(!1);
  useEffect(() => {
    let e = Comp_L.current;
    if (!e || Comp_I) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_I]);
  let Comp_D = Comp_I || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_L} className={a} style={{
    ...n,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_I ? void 0 : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`,
    willChange: "opacity, transform, filter"
  }}>{e}</div>;
}
function Comp_M({
  src: e,
  alt: s = "",
  w: r,
  h: a,
  Comp_L: n = 0,
  t: Comp_L = 0,
  className: Comp_I = ""
}: any) {
  return <img src={e} alt={s} loading="lazy" draggable={!1} className={`absolute max-w-none ${Comp_I}`} style={{
    width: `${r}%`,
    height: `${a}%`,
    left: `${n}%`,
    top: `${Comp_L}%`
  }} />;
}
let u = "bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[position:100%_92%] bg-[length:100%_2px] hover:bg-[length:0%_2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";
function Comp_F(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
export default function Services() {
  return <Comp_D desktop={<Comp_L />} mobile={<Comp_I />} />;
}