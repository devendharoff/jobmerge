// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Manrope:wght@400;500;600&display=swap",
  a = "https://cdn.jiro.build/Capture",
  n = {
    heroVideo: `${a}/All%20Images/Capture%20Header%20bg.mp4`,
    hero: `${a}/All%20Images/hero-bg.webp`,
    cardBg: `${a}/All%20Images/hero-card-bg.webp`,
    cardPerson: `${a}/All%20Images/hero-card-person.webp`,
    avatars: [`${a}/All%20Images/avatar-1.webp`, `${a}/All%20Images/avatar-2.webp`, `${a}/All%20Images/avatar-3.webp`, `${a}/All%20Images/avatar-4.webp`],
    plus: `${a}/All%20SVG/icon-plus-white.svg`
  },
  l = [{
    label: "Home",
    href: "#home"
  }, {
    label: "About me",
    href: "#about"
  }, {
    label: "Portfolio",
    href: "#portfolio"
  }];
function Comp_I() {
  N();
  let e = Comp_K(),
    [r, a] = useState(0);
  return (useLayoutEffect(() => {
    typeof window !== "undefined" && "scrollRestoration" in history && (history.scrollRestoration = "manual"), typeof window !== "undefined" && (location.hash || window.scrollTo(0, 0));
  }, []), useEffect(() => {
    if (e) return void a(3);
    let t = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    let s = [setTimeout(() => a(1), 450), setTimeout(() => a(2), 1120), setTimeout(() => {
      a(3), document.documentElement.style.overflow = t;
    }, 1820)];
    return () => {
      s.forEach(clearTimeout), document.documentElement.style.overflow = t;
    };
  }, [e]), 3 === r) ? null : <div aria-hidden={!0} className="fixed inset-0 z-[100] font-['Manrope',sans-serif] antialiased" style={{
    pointerEvents: r >= 2 ? "none" : "auto"
  }}>{<div className="absolute inset-0 flex">{Array.from({
        length: 6
      }, (e, s) => <div key={s} className="h-full flex-1 bg-[#010101]" style={{
        marginRight: s < 5 ? -1 : 0,
        transformOrigin: "50% -15.6%",
        transform: r >= 2 ? "scaleY(0)" : "scaleY(1)",
        transition: `transform 580ms cubic-bezier(0.3,0.15,0.45,1) ${105 * s}ms`
      }} />)}</div>}{r < 2 && <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[10px]">{<div className="relative flex h-[60px] items-start">{<div className="flex h-[60px] overflow-hidden">{"capture".split("").map((e, s) => <span key={s} className="block h-[79px] overflow-hidden" style={{
            marginTop: -9
          }}>{<span className="flex flex-col" style={{
              transform: r >= 1 ? "translateY(-158px)" : "none",
              transition: `transform 500ms cubic-bezier(0.25,0.46,0.45,0.94) ${36 * s}ms`
            }}>{[0, 1, 2].map(s => <span key={s} className="block h-[79px] text-[56.33px] font-semibold leading-[78.862px] tracking-[-2.2532px] text-white">{e}</span>)}</span>}</span>)}</div>}{<svg viewBox="0 0 16 16" className="ml-[3px] mt-[13px] h-[16px] w-[17px] text-white" fill="none" aria-hidden={!0}>{<circle cx="8" cy="8" r="6.6" stroke="currentColor" strokeWidth="1.3" />}{<path d="M6.2 11.2V4.8h2.3c1.3 0 2 .7 2 1.8 0 .9-.5 1.5-1.3 1.7l1.5 2.9H9.5L8.2 8.5H7.3v2.7H6.2Zm1.1-3.6h1.2c.7 0 1-.4 1-.9 0-.6-.3-.9-1-.9H7.3v1.8Z" fill="currentColor" />}</svg>}</div>}{<p className="whitespace-nowrap text-[20px] font-medium leading-[30px] tracking-[-0.2px] text-white">Professional photo studio</p>}</div>}</div>;
}
function Comp_O() {
  let e = Comp_K(),
    [t, r] = useState(!1);
  return useEffect(() => {
    let e = requestAnimationFrame(() => r(!0));
    return () => cancelAnimationFrame(e);
  }, []), {
    transform: t || e ? "scale(1)" : "scale(1.1)",
    transition: e ? void 0 : "transform 600ms cubic-bezier(0.12,0.23,0.5,1) 1500ms"
  };
}
function Comp_C() {
  let e = Comp_Y(),
    [r, a] = useState(!1);
  useEffect(() => {
    let e = () => a(window.scrollY > 40);
    return e(), window.addEventListener("scroll", e, {
      passive: !0
    }), () => window.removeEventListener("scroll", e);
  }, []);
  let n = "cubic-bezier(0.16,1,0.3,1)";
  return e >= j ? <header className="fixed left-1/2 top-0 z-50 font-['Manrope',sans-serif] antialiased" style={{
    transform: `translate(-50%, ${r ? 10 : m + 30}px) scale(${e / v})`,
    transformOrigin: "top center",
    transition: `transform 500ms ${n}`
  }}>{<Comp_D />}</header> : <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-[26px] font-['Manrope',sans-serif] antialiased" style={{
    transform: `translateY(${r ? 10 : e >= 768 ? m + 24 : 28}px)`,
    transition: `transform 500ms ${n}`
  }}>{<Comp_X />}</header>;
}
function Comp_D() {
  return <nav className="flex items-center justify-center gap-[80px] rounded-[999px] bg-[#010101] py-[10px] pl-[20px] pr-[10px] ring-1 ring-white/10">{<Comp_P className="text-[19.225px] leading-[24.718px] tracking-[-0.9613px]" />}{<div className="flex items-center gap-[24px] text-[14px] font-medium leading-[20px] tracking-[-0.28px] text-[#f2f2f2]">{l.map(e => <a href={e.href} className={S}>{e.label}</a>)}</div>}{<Comp_Z label="Contact me" bg="#f1f2f4" color="#181c23" fill="#3a3a3a" textClass="text-[14px] leading-[20px] h-[20px]" />}</nav>;
}
function Comp_X() {
  let [e, r] = useState(!1);
  return <div className="relative z-20">{<nav className="flex items-center justify-center gap-[80px] rounded-[999px] bg-[#010101] px-[24px] py-[12px] ring-1 ring-white/10 md:gap-[56px] md:py-[10px] md:pl-[20px] md:pr-[10px]">{<Comp_P className="text-[18.239px] leading-[23.451px] tracking-[-0.912px]" />}{<div className="hidden items-center gap-[24px] text-[14px] font-medium leading-[20px] tracking-[-0.28px] text-[#f2f2f2] md:flex">{l.map(e => <a href={e.href} className={S}>{e.label}</a>)}</div>}{<div className="hidden md:block">{<Comp_Z label="Contact me" bg="#f1f2f4" color="#181c23" fill="#3a3a3a" textClass="text-[14px] leading-[20px] h-[20px]" />}</div>}{<button type="button" aria-label={e ? "Close menu" : "Open menu"} aria-expanded={e} onClick={() => r(e => !e)} className="relative h-[23px] w-[22px] md:hidden">{<span className={`absolute left-[2px] right-[2px] top-[5px] h-[1.6px] rounded bg-white transition-transform duration-300 ${e ? "translate-y-[6px] rotate-45" : ""}`} />}{<span className={`absolute left-[2px] right-[2px] top-[11px] h-[1.6px] rounded bg-white transition-opacity duration-300 ${e ? "opacity-0" : ""}`} />}{<span className={`absolute left-[2px] right-[2px] top-[17px] h-[1.6px] rounded bg-white transition-transform duration-300 ${e ? "-translate-y-[6px] -rotate-45" : ""}`} />}</button>}</nav>}{<div className={`absolute left-0 right-0 top-[calc(100%+8px)] origin-top rounded-[24px] bg-[#010101] p-[8px] shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)] transition-all duration-300 md:hidden ${e ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-2 scale-95 opacity-0"}`}>{l.map(e => <a href={e.href} onClick={() => r(!1)} className="block rounded-[16px] px-[16px] py-[12px] text-[16px] font-medium text-[#f2f2f2] transition-colors hover:bg-white/10">{e.label}</a>)}{<a href="#contact" onClick={() => r(!1)} className="mt-[4px] block rounded-[999px] bg-[#f1f2f4] px-[16px] py-[12px] text-center text-[16px] font-medium text-[#181c23]">Contact me</a>}</div>}</div>;
}
function Comp_P({
  className: e = ""
}: any) {
  return <a href="#home" className={`whitespace-nowrap font-['Inter',sans-serif] text-white ${e}`}>{<span className="font-semibold">capture</span>}{<span className="font-normal">®</span>}</a>;
}
let m = 30;
function Comp_U() {
  let e = Comp_O(),
    r = Comp_Y(),
    a = function () {
      let [e, t] = useState(() => window.innerHeight);
      return useEffect(() => {
        let e = () => t(window.innerHeight);
        return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
      }, []), e;
    }(),
    l = (r - 2 * m) / 1380,
    Comp_I = Math.max(600 * l, a - 2 * m),
    Comp_C = Comp_I / l,
    Comp_D = Comp_C - 800 + 359,
    Comp_X = Comp_K(),
    [Comp_P, Comp_U] = useState(!1);
  return useEffect(() => {
    let e = requestAnimationFrame(() => Comp_U(!0));
    return () => cancelAnimationFrame(e);
  }, []), <section id="home" className="bg-[#f1f1f1]" style={{
    padding: m
  }}>{<div className="relative overflow-hidden rounded-[24px]" style={{
      height: Comp_I
    }}>{<Comp_F style={e} />}{<div className="absolute left-0 top-0" style={{
        width: 1380,
        height: Comp_C,
        transform: `scale(${l})`,
        transformOrigin: "top left"
      }}>{[106, 392, 678, 964, 1250].map((e, s) => <img key={s} src={n.plus} alt="" className="absolute h-[24px] w-[24px] transition-transform duration-700 hover:rotate-90" style={{
          left: e,
          top: Comp_D + 29,
          opacity: Comp_P || Comp_X ? 1 : 0,
          transition: Comp_X ? void 0 : `opacity 900ms ease ${400 + 90 * s}ms, transform 700ms`
        }} />)}{<div className="flex items-center justify-between" style={{
          position: "absolute",
          left: 62,
          top: Comp_D,
          width: 1288,
          height: void 0
        }}>{<div className="flex w-[413px] flex-col gap-[111px]">{<E>{<div className="relative h-[119px] whitespace-nowrap">{<p className="text-[80px] font-semibold leading-[98px] tracking-[-5.6px] text-white">capture®</p>}{<p className="absolute left-[167px] top-[89px] text-right text-[20px] leading-[30px] tracking-[-0.2px] text-[#f2f2f2]">through my lens</p>}</div>}</E>}{<E delay={200}>{<p className="text-[20px] leading-[30px] tracking-[-0.2px] text-white">— {<span className="text-[#d9d9d9]">Capture real emotions and turn fleeting</span>} moments-weddings, family bonds, or shared laughter into lasting memories.</p>}</E>}</div>}{<div className="flex w-[290px] flex-col items-end gap-[28px]">{<E delay={150}>{<div className="flex w-[174px] flex-col items-end gap-[8px]">{<Comp_H />}{<p className="whitespace-nowrap text-[16px] font-medium leading-[22px] tracking-[-0.16px] text-[#f2f2f2]">Happy clients worldwide</p>}</div>}</E>}{<E delay={300} className="w-full">{<Comp_G height={280} />}</E>}</div>}</div>}</div>}</div>}</section>;
}
function Comp_F({
  className: e = "",
  style: s
}: any) {
  return <video src={n.heroVideo} poster={n.hero} autoPlay={!0} muted={!0} loop={!0} playsInline={!0} preload="auto" aria-hidden={!0} className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${e}`} style={s} />;
}
function Comp_H() {
  return <div className="flex items-center">{n.avatars.map((e, s) => <div key={s} className="relative h-[44px] w-[44px] shrink-0 overflow-hidden rounded-full border border-solid border-white transition-transform duration-300 hover:z-10 hover:-translate-y-[4px]" style={{
      marginRight: s < n.avatars.length - 1 ? -16 : 0
    }}>{3 === s ? <img src={e} alt="" className="absolute left-0 top-[-2.21%] h-[135.87%] w-full max-w-none" /> : <img src={e} alt="" className="absolute inset-0 h-full w-full object-cover" />}</div>)}</div>;
}
function Comp_G({
  height: e
}: any) {
  return <div className="group relative flex w-full flex-col items-center justify-between overflow-hidden rounded-[20px] border border-solid border-transparent px-[16px] pb-[16px] pt-[16px]" style={{
    height: e
  }}>{<div className="absolute inset-[-1px_-0.5px_-1.34px_-1px] overflow-hidden opacity-80">{<img src={n.cardBg} alt="" className="absolute left-0 top-0 h-[129.73%] w-full max-w-none" />}{<div className="absolute left-[-123px] top-[-54px] h-[509px] w-[494px] overflow-hidden transition-transform duration-700 group-hover:scale-[1.04]">{<img src={n.cardPerson} alt="" className="absolute left-[22.39%] top-[9.55%] h-[100.69%] w-[77.61%] max-w-none" />}</div>}</div>}{<p className="relative w-full text-[26px] font-medium leading-[36px] tracking-[-0.78px] text-[#f2f2f2]">Professional creative photography</p>}{<div className="relative flex w-full items-end justify-center gap-[12px]">{<p className="flex-1 text-[14px] leading-[20px] tracking-[-0.28px] text-[#f2f2f2]">© 2025</p>}{<Comp_Z label="Let’s chat" />}</div>}</div>;
}
function Comp_B() {
  let e = Comp_O();
  return <section id="home" className="flex flex-col bg-[#f1f1f1] px-[15px] py-[16px] md:h-[100svh] md:min-h-[600px] md:p-[30px]">{<div className="relative flex min-h-[815px] flex-col justify-end overflow-hidden rounded-[24px] px-[16px] pb-[22px] pt-[118px] md:min-h-0 md:flex-1 md:px-[40px] md:pb-[40px] md:pt-[110px]">{<Comp_F className="object-[48%_center]" style={e} />}{<div className="relative flex flex-col gap-[30px] md:gap-[40px] md:landscape:grid md:landscape:grid-cols-[1fr_290px] md:landscape:items-end md:landscape:gap-[32px]">{<div className="flex flex-col items-end gap-[20px] md:items-start md:gap-[40px]">{<E className="self-stretch">{<div className="relative mx-auto w-fit whitespace-nowrap pb-[22px] md:mx-0">{<p className="text-[80px] font-semibold leading-[98px] tracking-[-5.6px] text-white md:text-[120px] md:leading-[130px] md:tracking-[-8px] md:landscape:text-[96px] md:landscape:leading-[110px] md:landscape:tracking-[-6.4px]">capture®</p>}{<p className="absolute bottom-0 right-0 text-[18px] leading-[28px] tracking-[-0.18px] text-[#f2f2f2] md:text-[20px]">through my lens</p>}</div>}</E>}{<E delay={150}>{<p className="text-[18px] leading-[28px] tracking-[-0.18px] text-white md:max-w-[420px] md:text-[20px] md:leading-[30px]">— {<span className="text-[#d9d9d9]">Capture real emotions and turn fleeting</span>} moments-weddings, family bonds, or shared laughter into lasting memories.</p>}</E>}</div>}{<div className="flex flex-col items-end gap-[22px] md:ml-auto md:w-[340px] md:landscape:ml-0 md:landscape:w-full">{<E delay={200}>{<div className="flex flex-col items-end gap-[8px]">{<Comp_H />}{<p className="whitespace-nowrap text-[16px] font-medium leading-[22px] tracking-[-0.16px] text-[#f2f2f2]">Happy clients worldwide</p>}</div>}</E>}{<E delay={300} className="w-full">{<Comp_G height={236} />}</E>}</div>}</div>}</div>}</section>;
}
let v = 1440,
  j = 1024;
function Comp_W() {
  return "u" < typeof document ? v : document.documentElement.clientWidth;
}
function Comp_Y() {
  let [e, t] = useState(Comp_W);
  return useEffect(() => {
    let e = () => t(Comp_W());
    e(), window.addEventListener("resize", e);
    let s = new ResizeObserver(e);
    return s.observe(document.documentElement), () => {
      window.removeEventListener("resize", e), s.disconnect();
    };
  }, []), e;
}
function N() {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
}
function Comp_({
  desktop: e,
  mobile: s
}) {
  N();
  let r = Comp_Y();
  return <div className="font-['Manrope',sans-serif] text-[#030303] antialiased">{r >= j ? e : s}</div>;
}
function Comp_K() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function E({
  children: e,
  delay: r = 0,
  className: a = "",
  style: n
}) {
  let l = useRef(null),
    Comp_I = Comp_K(),
    [Comp_O, Comp_C] = useState(!1);
  useEffect(() => {
    let e = l.current;
    if (!e || Comp_I) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_I]);
  let Comp_D = Comp_I || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={l} className={a} style={{
    ...n,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_I ? void 0 : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`,
    willChange: "opacity, transform, filter"
  }}>{e}</div>;
}
function Comp_Z({
  label: e,
  href: s = "#contact",
  bg: r = "#ffffff",
  color: a = "#030303",
  fill: n = "#030303",
  textClass: l = "text-[16px] leading-[22px] h-[22px]",
  className: Comp_I = "",
  style: Comp_O
}: any) {
  return <a href={s} className={`group relative inline-flex shrink-0 items-center justify-center overflow-hidden whitespace-nowrap rounded-[999px] px-[28px] py-[10px] font-medium transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45)] active:scale-[0.96] ${Comp_I}`} style={{
    ...Comp_O,
    background: r,
    color: a
  }}>{<span aria-hidden={!0} className="absolute inset-0 -translate-x-[101%] rounded-[999px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0" style={{
      background: n
    }} />}{<span className={`relative block overflow-hidden ${l}`}>{<span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{e}</span>}{<span aria-hidden={!0} className="absolute left-0 top-full block text-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{e}</span>}</span>}</a>;
}
let S = "bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[position:0_92%] bg-[length:0%_2px] hover:bg-[length:100%_2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";
export default function HeaderHero() {
  return <React.Fragment>{<Comp_I />}{<Comp_C />}{<Comp_ desktop={<Comp_U />} mobile={<Comp_B />} />}</React.Fragment>;
}