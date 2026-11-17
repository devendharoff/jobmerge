## Add Template: Photography Portfolio Landing Page - Capture

### File 1 of 11: /components/templates/photography-portfolio-landing-page-capture/HeaderHero.tsx

```tsx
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
}) {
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
}) {
  return <video src={n.heroVideo} poster={n.hero} autoPlay={!0} muted={!0} loop={!0} playsInline={!0} preload="auto" aria-hidden={!0} className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${e}`} style={s} />;
}
function Comp_H() {
  return <div className="flex items-center">{n.avatars.map((e, s) => <div key={s} className="relative h-[44px] w-[44px] shrink-0 overflow-hidden rounded-full border border-solid border-white transition-transform duration-300 hover:z-10 hover:-translate-y-[4px]" style={{
      marginRight: s < n.avatars.length - 1 ? -16 : 0
    }}>{3 === s ? <img src={e} alt="" className="absolute left-0 top-[-2.21%] h-[135.87%] w-full max-w-none" /> : <img src={e} alt="" className="absolute inset-0 h-full w-full object-cover" />}</div>)}</div>;
}
function Comp_G({
  height: e
}) {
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
}) {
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
```

### File 2 of 11: /components/templates/photography-portfolio-landing-page-capture/AboutLogos.tsx

```tsx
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
}) {
  let s = e ? `${o} text-[70px] leading-[80px] tracking-[-2.8px]` : `${o} text-[40px] leading-[48px] tracking-[-1.6px] md:text-[60px] md:leading-[68px] md:tracking-[-2.4px]`;
  return <React.Fragment>“I don’t just take photos {<span className={s}>capture</span>} raw emotions, {<span className={s}>subtle moments</span>}, and untold stories that make life {<span className={s}>beautiful.</span>}”</React.Fragment>;
}
function Comp_D({
  size: e = 22
}) {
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
}) {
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
}) {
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
}) {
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
}) {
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
```

### File 3 of 11: /components/templates/photography-portfolio-landing-page-capture/SelectedWorks.tsx

```tsx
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
}) {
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
}) {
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
}) {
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
}) {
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
}) {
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
}) {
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
}) {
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
```

### File 4 of 11: /components/templates/photography-portfolio-landing-page-capture/Services.tsx

```tsx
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
}) {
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
}) {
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
}) {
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
}) {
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
```

### File 5 of 11: /components/templates/photography-portfolio-landing-page-capture/WhyPolaroid.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Playfair+Display:ital,wght@1,400&display=swap",
  a = "https://cdn.jiro.build/Capture",
  n = e => `${a}/All%20Images/${e}.webp`,
  l = e => `${a}/All%20SVG/${e}.svg`,
  i = {
    aperture: l("icon-aperture-light"),
    instagram: l("icon-instagram")
  },
  o = [{
    src: n("why-polaroid-1"),
    box: [0, 0, 180.733, 166.818],
    frame: [145.391, 118.13],
    photo: [140.847, 103.364],
    rot: -23.84,
    crop: {
      Comp_W: 100,
      Comp_H: 170.33,
      l: .22,
      t: -9.92
    }
  }, {
    src: n("why-polaroid-2"),
    box: [139, 4, 167.156, 144.431],
    frame: [148.732, 120.845],
    photo: [144.085, 105.739],
    rot: 9.82
  }, {
    src: n("why-polaroid-3"),
    box: [45.45, 72.98, 159.781, 138.646],
    frame: [141.096, 114.64],
    photo: [136.687, 100.31],
    rot: -10.6,
    crop: {
      Comp_W: 153,
      Comp_H: 312.72,
      l: -44.43,
      t: -106.36
    }
  }, {
    src: n("why-polaroid-4"),
    box: [139.45, 85.33, 151.106, 131.553],
    frame: [132.654, 107.782],
    photo: [128.509, 94.309],
    rot: -11.23
  }],
  c = [{
    offset: -37,
    top: -9,
    tiles: ["why-grid-01", "why-grid-04", "why-grid-07", "why-grid-10"]
  }, {
    offset: -77,
    top: 100,
    tiles: ["why-grid-02", "why-grid-05", "why-grid-08", "why-grid-11", "why-grid-13"]
  }, {
    offset: -27,
    top: 209,
    tiles: ["why-grid-03", "why-grid-06", "why-grid-09", "why-grid-12"]
  }],
  d = [n("avatar-1-alt"), n("avatar-2"), n("avatar-3"), n("avatar-4")],
  x = {
    value: "9659+",
    label: "Photos taken, each telling a unique story"
  },
  p = {
    value: "100+",
    label: "Satisfied clients"
  },
  m = {
    value: "30%",
    label: "Clients book another session within a year"
  },
  u = "font-['Playfair_Display',serif] italic font-normal";
function Comp_F() {
  return <div className="group relative h-[243px] w-[307px]">{o.map((e, s) => {
      let [r, a, n, l] = e.box,
        i = ["group-hover:-translate-x-[14px] group-hover:-translate-y-[6px] group-hover:-rotate-[4deg]", "group-hover:translate-x-[14px] group-hover:-translate-y-[8px] group-hover:rotate-[4deg]", "group-hover:-translate-x-[10px] group-hover:translate-y-[8px]", "group-hover:translate-x-[12px] group-hover:translate-y-[6px] group-hover:rotate-[3deg]"][s];
      return <div className={`absolute flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${i}`} style={{
        left: r,
        top: a,
        width: n,
        height: l
      }}>{<div className="relative shrink-0 rounded-[12px] bg-white shadow-[0_6px_18px_-8px_rgba(0,0,0,0.35)]" style={{
          width: e.frame[0],
          height: e.frame[1],
          transform: `rotate(${e.rot}deg)`
        }}>{<div className="absolute overflow-hidden rounded-[12px]" style={{
            left: (e.frame[0] - e.photo[0]) / 2,
            top: (e.frame[0] - e.photo[0]) / 2,
            width: e.photo[0],
            height: e.photo[1]
          }}>{"crop" in e ? <M src={e.src} Comp_W={e.crop.Comp_W} Comp_H={e.crop.Comp_H} l={e.crop.l} t={e.crop.t} /> : <img src={e.src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}</div>}</div>}</div>;
    })}</div>;
}
function Comp_H({
  value: e,
  label: s,
  big: r = !1,
  className: a = ""
}) {
  return <div className={`flex flex-col ${r ? "gap-[20px]" : ""} ${a}`}>{<p className={r ? "text-[54px] font-semibold leading-[68px] tracking-[-2.16px] text-[#0e1115]" : "text-[32px] font-semibold leading-[40px] tracking-[-0.64px] text-[#040404]"}>{e}</p>}{<p className="text-[16px] leading-[22px] tracking-[-0.16px] text-[#121212]">{s}</p>}</div>;
}
function Comp_G() {
  return <div className="relative h-full w-full overflow-hidden rounded-[16px] bg-white">{c.map((e, s) => <L key={s} copies={3} duration={26e3 + 4e3 * s} reverse={1 === s} className="absolute left-0" style={{
      top: e.top,
      marginLeft: e.offset,
      width: "calc(100% - " + e.offset + "px)"
    }}>{e.tiles.map(e => <div className="relative mr-[1px] h-[108px] w-[134px] shrink-0 overflow-hidden">{<img src={n(e)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-110" />}</div>)}</L>)}</div>;
}
function Comp_B() {
  return <div className="flex items-center">{d.map((e, s) => <div key={s} className="relative h-[44px] w-[44px] shrink-0 overflow-hidden rounded-full border border-solid border-white transition-transform duration-300 hover:z-10 hover:-translate-y-[4px]" style={{
      marginRight: s < d.length - 1 ? -16 : 0
    }}>{3 === s ? <img src={e} alt="" className="absolute left-0 top-[-2.21%] h-[135.87%] w-full max-w-none" /> : <img src={e} alt="" className="absolute inset-0 h-full w-full object-cover" />}</div>)}</div>;
}
function Comp_V() {
  return <a href="https://instagram.com" target="_blank" rel="noreferrer" className="group relative block h-full w-full overflow-hidden rounded-[16px] bg-white">{<img src={n("about-photo")} alt="Photographer holding a camera" loading="lazy" className="absolute left-[-8px] top-[-38px] h-[calc(100%+76px)] w-[calc(100%+16px)] max-w-none object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]" />}{<img src={i.instagram} alt="" className="absolute right-[20px] top-[20px] h-[30px] w-[30px] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />}{<span className="absolute bottom-[24px] left-[26px] whitespace-nowrap text-[26px] font-medium leading-[36px] tracking-[-0.78px] text-[#f2f2f2]">{<span className={_}>Check my insta</span>}</span>}</a>;
}
function Comp_J({
  className: e
}) {
  return <span className={`absolute h-[6px] w-[6px] border-white/70 ${e}`} />;
}
function Comp_W() {
  return <div className="group relative h-full w-full overflow-hidden rounded-[16px] bg-white">{<div className="absolute left-[-8px] top-[-11px] h-[345px] w-[386px] overflow-hidden transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]">{<M src={n("why-grid-01")} alt="Man drinking from a glass with a towel on his shoulders" Comp_W={112.22} Comp_H={151.88} l={-11.08} t={-22.32} />}</div>}{<div className="absolute left-1/2 top-[52px] h-[126px] w-[184px] -translate-x-1/2">{<Comp_J className="left-0 top-0 border-l border-t" />}{<Comp_J className="right-0 top-0 border-r border-t" />}{<Comp_J className="bottom-0 left-0 border-b border-l" />}{<Comp_J className="bottom-0 right-0 border-b border-r" />}</div>}{<p className="absolute bottom-[24px] left-1/2 w-[272px] -translate-x-1/2 text-center text-[16px] font-medium leading-[22px] tracking-[-0.16px] text-white">Enjoy high-resolution photos that capture every detail and emotion beautifully.</p>}</div>;
}
function Comp_Y() {
  return <Comp_Z id="why" height={1343} className="bg-[#f1f1f1]">{<C style={I(390, 120, 660)}>{<p className="h-[146px] text-center text-[54px] font-semibold leading-[68px] tracking-[-2.16px] text-[#030303]">Why choose me as your - {<span className={`${u} text-[70px] leading-[80px] tracking-[-2.8px]`}>Personal Photographer</span>}</p>}</C>}{<C delay={100} style={I(135, 384, 570, 307)}>{<div className="h-full w-full rounded-[16px] bg-white p-[40px]">{<div className="flex w-[311.848px] flex-col gap-[114px]">{<img src={i.aperture} alt="" className="h-[63px] w-[63px] transition-transform duration-1000 hover:rotate-180" />}{<Comp_H {...x} />}</div>}</div>}</C>}{<C delay={250} style={I(378, 326, 307, 243)}>{<Comp_F />}</C>}{<C delay={200} style={I(735, 384, 570, 307)}>{<Comp_G />}</C>}{<C delay={100} style={I(135, 721, 370, 502)}>{<Comp_V />}</C>}{<C delay={200} style={I(535, 721, 370, 327)}>{<Comp_W />}</C>}{<C delay={300} style={I(535, 1078, 370, 145)}>{<div className="relative h-full w-full overflow-hidden rounded-[16px] bg-white">{<Comp_H {...p} className="absolute left-[24px] top-[39px]" />}{<div className="absolute left-[209px] top-[46px]">{<Comp_B />}</div>}</div>}</C>}{<C delay={300} style={I(935, 721, 370, 186)}>{<div className="h-full w-full rounded-[16px] bg-white px-[24px] py-[33px]">{<Comp_H {...m} big={!0} className="w-[258px] [&>p:last-child]:w-[229px]" />}</div>}</C>}{<C delay={400} style={I(935, 937, 370, 286)}>{<div className="group relative h-full w-full overflow-hidden rounded-[16px]">{<M src={n("why-reel")} alt="Vintage reel-to-reel tape recorder" Comp_W={100} Comp_H={171.82} t={-50.69} className="transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]" />}</div>}</C>}</Comp_Z>;
}
function N() {
  return <section id="why" className="bg-[#f1f1f1] px-[16px] pb-[40px] pt-[60px] md:px-[40px] md:pb-[80px] md:pt-[80px]">{<C>{<p className="mx-auto max-w-[343px] text-center text-[32px] font-semibold leading-[40px] tracking-[-1.28px] text-[#030303] md:max-w-[560px] md:text-[48px] md:leading-[58px] md:tracking-[-1.92px]">Why choose me as your - {<span className={`${u} text-[36px] leading-[40px] tracking-[-1.44px] md:text-[60px] md:leading-[68px]`}>Personal Photographer</span>}</p>}</C>}{<div className="mt-[40px] grid grid-cols-1 gap-[30px] md:grid-cols-2 md:gap-[24px]">{<C className="relative pt-[73px]">{<div className="h-[321px] rounded-[16px] bg-white p-[40px]">{<div className="flex h-full flex-col justify-end">{<img src={i.aperture} alt="" className="mb-auto h-[63px] w-[63px]" />}{<Comp_H {...x} className="max-w-[271px]" />}</div>}</div>}{<div className="absolute left-[13px] top-0 md:left-auto md:right-[8px]">{<Comp_F />}</div>}</C>}{<C delay={100} className="h-[307px] md:mt-[73px] md:h-[321px]">{<Comp_G />}</C>}{<C className="h-[502px]">{<Comp_V />}</C>}{<div className="flex flex-col gap-[30px] md:gap-[24px]">{<C delay={100} className="h-[303px] md:h-[327px]">{<Comp_W />}</C>}{<C delay={150}>{<div className="flex h-[145px] items-center justify-between rounded-[16px] bg-white px-[24px]">{<Comp_H {...p} />}{<Comp_B />}</div>}</C>}</div>}{<C>{<div className="rounded-[16px] bg-white px-[24px] py-[33px]">{<Comp_H {...m} big={!0} className="[&>p:last-child]:max-w-[229px]" />}</div>}</C>}{<C delay={100} className="relative h-[265px] overflow-hidden rounded-[16px] md:h-auto md:min-h-[265px]">{<img src={n("why-reel")} alt="Vintage reel-to-reel tape recorder" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[center_60%]" />}</C>}</div>}</section>;
}
function Comp_() {
  return "u" < typeof document ? 1440 : document.documentElement.clientWidth;
}
function Comp_K() {
  let [e, t] = useState(Comp_);
  return useEffect(() => {
    let e = () => t(Comp_());
    e(), window.addEventListener("resize", e);
    let s = new ResizeObserver(e);
    return s.observe(document.documentElement), () => {
      window.removeEventListener("resize", e), s.disconnect();
    };
  }, []), e;
}
function E({
  desktop: e,
  mobile: a
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let n = Comp_K();
  return <div className="font-['Manrope',sans-serif] text-[#030303] antialiased">{n >= 1024 ? e : a}</div>;
}
function Comp_Z({
  id: e,
  height: r,
  className: a = "",
  children: n
}) {
  let l = Comp_K() / 1440,
    i = useRef(null),
    [o, c] = useState(r);
  return useEffect(() => {
    let e = i.current;
    if (!e) return;
    let t = new ResizeObserver(() => c(Math.max(r, e.offsetHeight)));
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
function S() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function C({
  children: e,
  delay: r = 0,
  className: a = "",
  style: n
}) {
  let l = useRef(null),
    i = S(),
    [o, c] = useState(!1);
  useEffect(() => {
    let e = l.current;
    if (!e || i) return;
    let t = new IntersectionObserver(([e]) => c(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [i]);
  let d = i || o,
    x = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={l} className={a} style={{
    ...n,
    opacity: +!!d,
    transform: d ? "none" : "translateY(64px) scale(0.96)",
    filter: d ? "none" : "blur(12px)",
    transition: i ? void 0 : `opacity 1100ms ${x} ${r}ms, transform 1100ms ${x} ${r}ms, filter 1100ms ${x} ${r}ms`,
    willChange: "opacity, transform, filter"
  }}>{e}</div>;
}
function L({
  children: e,
  copies: r = 3,
  duration: a = 3e4,
  reverse: n = !1,
  className: l = "",
  style: i
}) {
  let o = useRef(null),
    c = S();
  return useEffect(() => {
    let e = o.current;
    if (!e || c) return;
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
  }, [r, a, n, c]), <div className={`overflow-hidden ${l}`} style={i}>{<div ref={o} className="flex w-max">{Array.from({
        length: r
      }, (s, r) => <div key={r} className="flex shrink-0" aria-hidden={r > 0 || void 0}>{e}</div>)}</div>}</div>;
}
function M({
  src: e,
  alt: s = "",
  Comp_W: r,
  Comp_H: a,
  l: n = 0,
  t: l = 0,
  className: i = ""
}) {
  return <img src={e} alt={s} loading="lazy" draggable={!1} className={`absolute max-w-none ${i}`} style={{
    width: `${r}%`,
    height: `${a}%`,
    left: `${n}%`,
    top: `${l}%`
  }} />;
}
let _ = "bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[position:100%_92%] bg-[length:100%_2px] hover:bg-[length:0%_2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";
function I(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
export default function WhyPolaroid() {
  return <E desktop={<Comp_Y />} mobile={<N />} />;
}
```

### File 6 of 11: /components/templates/photography-portfolio-landing-page-capture/FAQ.tsx

```tsx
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
}) {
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
}) {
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
}) {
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
}) {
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
}) {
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
```

### File 7 of 11: /components/templates/photography-portfolio-landing-page-capture/Testimonials.tsx

```tsx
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
}) {
  return e ? <p className="h-[146px] w-[366px] text-[54px] font-semibold leading-[68px] tracking-[-2.16px] text-[#030303]">Why clients trust me {<span className={`${i} text-[70px] leading-[80px] tracking-[-2.8px]`}>here</span>}</p> : <p className="text-[32px] font-semibold leading-[40px] tracking-[-1.28px] text-[#030303] md:text-[48px] md:leading-[58px]">Why clients trust me {<span className={`${i} text-[40px] leading-[40px] tracking-[-1.6px] md:text-[60px] md:leading-[68px]`}>here</span>}</p>;
}
function Comp_X({
  index: e,
  children: s
}) {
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
}) {
  return <div className={`flex h-[469px] flex-col justify-between rounded-[16px] bg-white p-[30px] ${s ? "w-[470px]" : "w-full"}`}>{<div className="flex flex-col gap-[21px]">{<img src={n.stars} alt="5 out of 5 stars" className="h-[14px] w-[82px]" />}{<Comp_X index={e}>{e => <p className="text-[20px] font-semibold leading-[30px] tracking-[-0.2px] text-[#3d4858]">{e.quote}</p>}</Comp_X>}</div>}{<Comp_X index={e}>{(e, r) => <div className="flex items-start justify-between gap-[16px]">{<div className={`flex flex-col gap-[4px] ${s ? "w-[308px]" : ""}`}>{<p className="text-[18px] font-semibold leading-[28px] tracking-[-0.18px] text-[#030303]">{e.title}</p>}{<p className={`text-[16px] leading-[22px] tracking-[-0.16px] text-[#505e71] ${s ? "text-right" : ""}`}>{e.subtitle}</p>}</div>}{<p className="whitespace-nowrap text-[20px] leading-[30px] tracking-[-0.2px] text-[#a8a8a8]">{`{0${r + 1}}`}</p>}</div>}</Comp_X>}</div>;
}
function Comp_M({
  dir: e,
  onClick: s,
  small: r
}) {
  return <button type="button" aria-label={"prev" === e ? "Previous testimonial" : "Next testimonial"} onClick={s} className={`group flex items-center justify-center bg-[rgba(255,255,255,0.4)] backdrop-blur-[2px] transition-[background-color,transform] duration-300 hover:bg-[rgba(255,255,255,0.85)] active:scale-95 ${r ? "h-[22.5px] w-[25px] rounded-[4px]" : "h-[44px] w-[49px] rounded-[8px]"}`}>{<img src={n.arrow} alt="" className={`transition-transform duration-300 ${r ? "h-[16px] w-[16px]" : "h-[24px] w-[24px]"} ${"prev" === e ? "rotate-180 group-hover:-translate-x-[3px]" : "group-hover:translate-x-[3px]"}`} />}</button>;
}
function Comp_U({
  index: e,
  className: s = ""
}) {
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
}) {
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
}) {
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
}) {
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
}) {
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
```

### File 8 of 11: /components/templates/photography-portfolio-landing-page-capture/InteractiveGrid.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Manrope:wght@500&display=swap",
  a = e => `https://cdn.jiro.build/Capture/All%20Images/${e}.webp`,
  n = [a("why-grid-12"), a("why-grid-02"), a("why-grid-04"), a("why-grid-09"), a("why-grid-08"), a("why-grid-03"), a("why-grid-06"), a("why-grid-13"), a("why-grid-01"), a("about-photo"), a("why-grid-07"), a("project-professional"), a("why-grid-11"), a("why-grid-05")],
  l = [90, 120, 150, 180, 0, 30, 60];
function Comp_I() {
  let e = useRef(null),
    r = useRef(null),
    a = useRef(null),
    Comp_I = useRef(0),
    [Comp_O, Comp_C] = useState(!1),
    [Comp_D, Comp_X] = useState(!1),
    Comp_P = Comp_U();
  return useEffect(() => {
    let t = r.current;
    if (!t) return;
    let s = 0,
      n = 0,
      l = 0,
      Comp_O = !1,
      Comp_C = 0,
      Comp_D = performance.now(),
      Comp_M = !0,
      Comp_U = () => {
        e.current && (e.current.style.transform = `rotateY(${Comp_I.current}deg)`);
      },
      Comp_F = e => {
        let t = Math.min(64, e - Comp_D) / 16.667;
        Comp_D = e, !Comp_O && Comp_M && (l *= Math.pow(.94, t), Comp_I.current += l * t + (Comp_P ? 0 : .035 * t), Comp_U()), Comp_C = requestAnimationFrame(Comp_F);
      };
    Comp_C = requestAnimationFrame(Comp_F);
    let h = new IntersectionObserver(([e]) => Comp_M = e.isIntersecting);
    h.observe(t);
    let g = e => {
        Comp_O = !0, Comp_X(!0), s = e.clientX, n = performance.now(), l = 0, t.setPointerCapture(e.pointerId);
      },
      b = e => {
        if (a.current) {
          let s = t.getBoundingClientRect(),
            r = s.width / 1670;
          a.current.style.transform = `translate(${(e.clientX - s.left) / r}px, ${(e.clientY - s.top) / r}px) translate(-50%, -50%)`;
        }
        if (!Comp_O) return;
        let r = performance.now(),
          Comp_C = t.getBoundingClientRect().width / 1670,
          Comp_D = (e.clientX - s) / Comp_C * .12;
        Comp_I.current += Comp_D, l = Comp_D / Math.max(1, (r - n) / 16), s = e.clientX, n = r, Comp_U();
      },
      v = () => {
        Comp_O && (Comp_O = !1, Comp_X(!1));
      };
    return t.addEventListener("pointerdown", g), t.addEventListener("pointermove", b), t.addEventListener("pointerup", v), t.addEventListener("pointercancel", v), () => {
      cancelAnimationFrame(Comp_C), h.disconnect(), t.removeEventListener("pointerdown", g), t.removeEventListener("pointermove", b), t.removeEventListener("pointerup", v), t.removeEventListener("pointercancel", v);
    };
  }, [Comp_P]), <div ref={r} onPointerEnter={() => Comp_C(!0)} onPointerLeave={() => Comp_C(!1)} className={`relative select-none touch-pan-y ${Comp_D ? "cursor-grabbing" : "cursor-grab"}`} style={{
    width: 1670,
    height: 640
  }}>{<div className="absolute" style={{
      left: 115,
      top: 200,
      width: 1440,
      height: 240,
      perspective: 500,
      perspectiveOrigin: "720px 120px"
    }}>{<div ref={e} className="absolute inset-0" style={{
        transformStyle: "preserve-3d",
        transformOrigin: "720px 120px"
      }}>{l.map((e, s) => <div key={s} className="absolute" style={{
          left: 20,
          top: 0,
          width: 1400,
          height: 240,
          transformStyle: "preserve-3d",
          transformOrigin: "700px 120px",
          transform: `rotateY(${e}deg)`
        }}>{[0, 1].map(e => <div className="absolute overflow-hidden rounded-[20px] bg-[#e4e4e4]" style={{
            left: 1140 * (0 !== e),
            top: -65,
            width: 260,
            height: 370,
            transform: `rotateY(${0 === e ? 90 : -90}deg)`,
            backfaceVisibility: "hidden"
          }}>{<img src={n[2 * s + e]} alt="" draggable={!1} className="pointer-events-none h-full w-full object-cover" />}</div>)}</div>)}</div>}</div>}{<div ref={a} className="pointer-events-none absolute left-0 top-0 z-10" style={{
      transform: `translate(${1085}px, ${320}px) translate(-50%, -50%)`
    }}>{<div className="whitespace-nowrap rounded-[999px] bg-[rgba(255,255,255,0.75)] px-[20px] py-[11px] text-[18px] font-medium leading-[24px] tracking-[-0.18px] text-[#030303] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.25)] backdrop-blur-[6px] transition-[opacity,transform] duration-300" style={{
        opacity: Comp_O && !Comp_D ? 1 : 0,
        transform: Comp_O && !Comp_D ? "scale(1)" : "scale(0.85)"
      }}>Drag to view</div>}</div>}</div>;
}
function Comp_O() {
  return <Comp_M id="gallery" height={585} className="bg-[#f1f1f1]">{<Comp_F style={{
      position: "absolute",
      left: 94,
      top: 52,
      width: 1252.5,
      height: 480
    }}>{<div style={{
        transform: "scale(0.75)",
        transformOrigin: "top left",
        width: 1670,
        height: 640
      }}>{<Comp_I />}</div>}</Comp_F>}</Comp_M>;
}
function Comp_C() {
  let e = Math.max(Comp_X() / 1670, .42);
  return <section id="gallery" className="relative overflow-hidden bg-[#f1f1f1] py-[24px] md:py-[48px]">{<Comp_F>{<div className="relative" style={{
        height: 440 * e
      }}>{<div className="absolute left-1/2 top-0" style={{
          width: 1670,
          height: 640,
          transform: `translate(-50%, ${-100 * e}px) scale(${e})`,
          transformOrigin: "top center"
        }}>{<Comp_I />}</div>}</div>}</Comp_F>}</section>;
}
function Comp_D() {
  return "u" < typeof document ? 1440 : document.documentElement.clientWidth;
}
function Comp_X() {
  let [e, t] = useState(Comp_D);
  return useEffect(() => {
    let e = () => t(Comp_D());
    e(), window.addEventListener("resize", e);
    let s = new ResizeObserver(e);
    return s.observe(document.documentElement), () => {
      window.removeEventListener("resize", e), s.disconnect();
    };
  }, []), e;
}
function Comp_P({
  desktop: e,
  mobile: a
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let n = Comp_X();
  return <div className="font-['Manrope',sans-serif] text-[#030303] antialiased">{n >= 1024 ? e : a}</div>;
}
function Comp_M({
  id: e,
  height: r,
  className: a = "",
  children: n
}) {
  let l = Comp_X() / 1440,
    Comp_I = useRef(null),
    [Comp_O, Comp_C] = useState(r);
  return useEffect(() => {
    let e = Comp_I.current;
    if (!e) return;
    let t = new ResizeObserver(() => Comp_C(Math.max(r, e.offsetHeight)));
    return t.observe(e), () => t.disconnect();
  }, [r]), <section id={e} className={`relative w-full overflow-hidden ${a}`} style={{
    height: Comp_O * l
  }}>{<div ref={Comp_I} className="absolute left-0 top-0" style={{
      width: 1440,
      minHeight: r,
      transform: `scale(${l})`,
      transformOrigin: "top left"
    }}>{n}</div>}</section>;
}
function Comp_U() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_F({
  children: e,
  delay: r = 0,
  className: a = "",
  style: n
}) {
  let l = useRef(null),
    Comp_I = Comp_U(),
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
export default function InteractiveGrid() {
  return <Comp_P desktop={<Comp_O />} mobile={<Comp_C />} />;
}
```

### File 9 of 11: /components/templates/photography-portfolio-landing-page-capture/ContactBooking.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Playfair+Display:ital,wght@1,400&display=swap",
  a = "capture@gmail.com",
  n = "Wick Million",
  l = "font-['Playfair_Display',serif] italic font-normal";
function Comp_I() {
  return <div className="flex items-center gap-[20px]">{<div className="group relative h-[73px] w-[79px] overflow-hidden rounded-[8px]">{<img src="https://cdn.jiro.build/Capture/All%20Images/about-photo.webp" alt={n} className="absolute inset-0 h-full w-full object-cover object-[center_30%] transition-transform duration-700 group-hover:scale-110" />}</div>}{<div className="flex flex-col">{<p className="text-[18px] font-semibold leading-[28px] tracking-[-0.18px] text-[#040404]">{n}</p>}{<p className="text-[16px] leading-[22px] tracking-[-0.16px] text-[#444]">Professional photographer</p>}</div>}</div>;
}
function Comp_O({
  big: e
}) {
  return e ? <p className="text-center text-[54px] font-semibold leading-[68px] tracking-[-2.16px] text-[#030303]">Have questions or want to book?{<br />}{<span className={`${l} text-[70px] leading-[80px] tracking-[-2.8px]`}>I’m here for you.</span>}</p> : <p className="text-center text-[32px] font-semibold leading-[40px] tracking-[-1.28px] text-[#030303] md:text-[48px] md:leading-[58px]">Have questions or want to book?{<br />}{<span className={`${l} text-[40px] leading-[48px] tracking-[-1.6px] md:text-[60px] md:leading-[68px]`}>I’m here for you.</span>}</p>;
}
let c = "w-full rounded-[10px] border border-solid border-[#e2e2e2] bg-[#f1f1f1] px-[14px] text-[16px] leading-[22px] tracking-[-0.16px] text-[#030303] outline-none transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-[#a8a8a8] hover:border-[#cfcfcf] focus:border-[#030303] focus:bg-white focus:shadow-[0_0_0_4px_rgba(3,3,3,0.06)]",
  d = "text-[16px] font-medium leading-[22px] tracking-[-0.16px] text-[#040404]";
function Comp_X() {
  let [e, r] = useState(!1),
    [n, l] = useState("");
  return <div className="w-full rounded-[16px] bg-white p-[30px] max-[767px]:p-[20px]">{<div className="flex flex-col items-center gap-[8px] text-center">{<p className="text-[16px] font-medium leading-[22px] tracking-[-0.16px] text-[#444]">E-mail me at</p>}{<a href={`mailto:${a}`} className={`text-[26px] font-medium leading-[36px] tracking-[-0.78px] text-[#030303] max-[767px]:text-[22px] max-[767px]:leading-[30px] ${j}`}>{a}</a>}</div>}{<div className="my-[30px] h-px bg-[#ececec]" />}{e ? <div className="flex flex-col items-center gap-[10px] py-[40px] text-center">{<p className="text-[26px] font-medium leading-[36px] tracking-[-0.78px] text-[#030303]">Thank you!</p>}{<p className="max-w-[420px] text-[16px] leading-[22px] tracking-[-0.16px] text-[#444]">Your mail app should open with your message. I’ll get back to you shortly.</p>}{<button type="button" onClick={() => r(!1)} className={`mt-[10px] text-[16px] font-medium text-[#030303] ${j}`}>Send another message</button>}</div> : <form noValidate={!0} onSubmit={e => {
      e.preventDefault();
      let t = new FormData(e.currentTarget),
        s = String(t.get("name") || "").trim(),
        n = String(t.get("email") || "").trim(),
        Comp_I = String(t.get("message") || "").trim();
      if (!s || !n || !Comp_I) return l("Please fill in your name, e-mail and message.");
      if (!/^\S+@\S+\.\S+$/.test(n)) return l("Please enter a valid e-mail address.");
      l("");
      let Comp_O = encodeURIComponent(`${Comp_I}

— ${s} (${n})`);
      window.location.href = `mailto:${a}?subject=${encodeURIComponent("Booking request from " + s)}&body=${Comp_O}`, r(!0);
    }} className="flex flex-col gap-[24px]">{<p className="text-[16px] leading-[22px] tracking-[-0.16px] text-[#444]">Or simply leave your details, and I’ll get back to you shortly.</p>}{<div className="grid grid-cols-1 gap-[24px] md:grid-cols-2 md:gap-[35px]">{<label className="flex flex-col gap-[10px]" htmlFor="cf-name">{<span className={d}>Name</span>}{<input id="cf-name" name="name" type="text" autoComplete="name" placeholder="Jane Smith" className={`${c} h-[44px]`} />}</label>}{<label className="flex flex-col gap-[10px]" htmlFor="cf-email">{<span className={d}>Email</span>}{<input id="cf-email" name="email" type="email" autoComplete="email" placeholder="jane@example.com" className={`${c} h-[44px]`} />}</label>}</div>}{<label className="flex flex-col gap-[10px]" htmlFor="cf-message">{<span className={d}>Message</span>}{<textarea id="cf-message" name="message" rows={4} placeholder="Leave your message" className={`${c} h-[110px] resize-y py-[11px]`} />}</label>}{n && <p className="-mt-[8px] text-[14px] leading-[20px] text-[#c0392b]">{n}</p>}{<Comp_P />}</form>}</div>;
}
function Comp_P() {
  return <button type="submit" className="group relative flex h-[52px] w-full items-center justify-center overflow-hidden rounded-[999px] bg-[#030303] text-[16px] font-medium text-white transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45)] active:scale-[0.98]">{<span aria-hidden={!0} className="absolute inset-0 -translate-x-[101%] rounded-[999px] bg-[#3a3a3a] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0" />}{<span className="relative block h-[22px] overflow-hidden leading-[22px]">{<span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">Send Message</span>}{<span aria-hidden={!0} className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">Send Message</span>}</span>}</button>;
}
function Comp_M() {
  return <Comp_B id="book" height={900} className="bg-[#f1f1f1]">{<div className="relative mx-auto flex w-[770px] flex-col items-center pb-[120px] pt-[80px]">{<Comp_V>{<Comp_I />}</Comp_V>}{<Comp_V delay={200} className="mt-[40px] w-[1000px]">{<Comp_O big={!0} />}</Comp_V>}{<Comp_V delay={300} className="mt-[40px] w-full">{<Comp_X />}</Comp_V>}</div>}</Comp_B>;
}
function Comp_U() {
  return <section id="book" className="bg-[#f1f1f1] px-[16px] pb-[60px] pt-[40px] md:px-[40px] md:pb-[80px] md:pt-[64px]">{<div className="mx-auto flex max-w-[770px] flex-col items-center">{<Comp_V>{<Comp_I />}</Comp_V>}{<Comp_V delay={150} className="mt-[30px]">{<Comp_O big={!1} />}</Comp_V>}{<Comp_V delay={250} className="mt-[30px] w-full">{<Comp_X />}</Comp_V>}</div>}</section>;
}
function Comp_F() {
  return "u" < typeof document ? 1440 : document.documentElement.clientWidth;
}
function Comp_H() {
  let [e, t] = useState(Comp_F);
  return useEffect(() => {
    let e = () => t(Comp_F());
    e(), window.addEventListener("resize", e);
    let s = new ResizeObserver(e);
    return s.observe(document.documentElement), () => {
      window.removeEventListener("resize", e), s.disconnect();
    };
  }, []), e;
}
function Comp_G({
  desktop: e,
  mobile: a
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let n = Comp_H();
  return <div className="font-['Manrope',sans-serif] text-[#030303] antialiased">{n >= 1024 ? e : a}</div>;
}
function Comp_B({
  id: e,
  height: r,
  className: a = "",
  children: n
}) {
  let l = Comp_H() / 1440,
    Comp_I = useRef(null),
    [Comp_O, c] = useState(r);
  return useEffect(() => {
    let e = Comp_I.current;
    if (!e) return;
    let t = new ResizeObserver(() => c(Math.max(r, e.offsetHeight)));
    return t.observe(e), () => t.disconnect();
  }, [r]), <section id={e} className={`relative w-full overflow-hidden ${a}`} style={{
    height: Comp_O * l
  }}>{<div ref={Comp_I} className="absolute left-0 top-0" style={{
      width: 1440,
      minHeight: r,
      transform: `scale(${l})`,
      transformOrigin: "top left"
    }}>{n}</div>}</section>;
}
function Comp_V({
  children: e,
  delay: r = 0,
  className: a = "",
  style: n
}) {
  let l = useRef(null),
    Comp_I = function () {
      let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
      return useEffect(() => {
        let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
          s = () => t(e.matches);
        return e.addEventListener("change", s), () => e.removeEventListener("change", s);
      }, []), e;
    }(),
    [Comp_O, c] = useState(!1);
  useEffect(() => {
    let e = l.current;
    if (!e || Comp_I) return;
    let t = new IntersectionObserver(([e]) => c(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_I]);
  let d = Comp_I || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={l} className={a} style={{
    ...n,
    opacity: +!!d,
    transform: d ? "none" : "translateY(64px) scale(0.96)",
    filter: d ? "none" : "blur(12px)",
    transition: Comp_I ? void 0 : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`,
    willChange: "opacity, transform, filter"
  }}>{e}</div>;
}
let j = "bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[position:0_92%] bg-[length:0%_2px] hover:bg-[length:100%_2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";
export default function ContactBooking() {
  return <Comp_G desktop={<Comp_M />} mobile={<Comp_U />} />;
}
```

### File 10 of 11: /components/templates/photography-portfolio-landing-page-capture/MarqueeStatement.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Manrope:wght@600&family=Playfair+Display:ital,wght@1,400&display=swap";
function Comp_A({
  big: e
}) {
  return <p className={`shrink-0 whitespace-nowrap font-semibold text-[#030303] ${e ? "pr-[96px] text-[120px] leading-[150px] tracking-[-7.2px]" : "pr-[40px] text-[64px] leading-[80px] tracking-[-3.84px] md:text-[88px] md:leading-[110px] md:tracking-[-5.28px]"}`}>I don’t shoot {<span className="font-['Playfair_Display',serif] font-normal italic text-[#a8a8a8]">images</span>}—I shoot truth.</p>;
}
function Comp_N() {
  return <Comp_D height={246} className="bg-[#f1f1f1]">{<Comp_X copies={3} duration={32e3} className="absolute left-0 top-[48px] w-[1440px]">{<Comp_A big={!0} />}</Comp_X>}</Comp_D>;
}
function Comp_L() {
  return <section className="bg-[#f1f1f1] py-[12px] md:py-[32px]">{<Comp_X copies={3} duration={2e4}>{<Comp_A big={!1} />}</Comp_X>}</section>;
}
function Comp_I() {
  return "u" < typeof document ? 1440 : document.documentElement.clientWidth;
}
function Comp_O() {
  let [e, t] = useState(Comp_I);
  return useEffect(() => {
    let e = () => t(Comp_I());
    e(), window.addEventListener("resize", e);
    let s = new ResizeObserver(e);
    return s.observe(document.documentElement), () => {
      window.removeEventListener("resize", e), s.disconnect();
    };
  }, []), e;
}
function Comp_C({
  desktop: e,
  mobile: Comp_A
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_N = Comp_O();
  return <div className="font-['Manrope',sans-serif] text-[#030303] antialiased">{Comp_N >= 1024 ? e : Comp_A}</div>;
}
function Comp_D({
  id: e,
  height: r,
  className: Comp_A = "",
  children: Comp_N
}) {
  let Comp_L = Comp_O() / 1440,
    Comp_I = useRef(null),
    [Comp_C, Comp_X] = useState(r);
  return useEffect(() => {
    let e = Comp_I.current;
    if (!e) return;
    let t = new ResizeObserver(() => Comp_X(Math.max(r, e.offsetHeight)));
    return t.observe(e), () => t.disconnect();
  }, [r]), <section id={e} className={`relative w-full overflow-hidden ${Comp_A}`} style={{
    height: Comp_C * Comp_L
  }}>{<div ref={Comp_I} className="absolute left-0 top-0" style={{
      width: 1440,
      minHeight: r,
      transform: `scale(${Comp_L})`,
      transformOrigin: "top left"
    }}>{Comp_N}</div>}</section>;
}
function Comp_X({
  children: e,
  copies: r = 3,
  duration: Comp_A = 3e4,
  reverse: Comp_N = !1,
  className: Comp_L = "",
  style: Comp_I
}) {
  let Comp_O = useRef(null),
    Comp_C = function () {
      let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
      return useEffect(() => {
        let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
          s = () => t(e.matches);
        return e.addEventListener("change", s), () => e.removeEventListener("change", s);
      }, []), e;
    }();
  return useEffect(() => {
    let e = Comp_O.current;
    if (!e || Comp_C) return;
    let t = e.animate([{
        transform: "translateX(0)"
      }, {
        transform: `translateX(-${100 / r}%)`
      }], {
        duration: Comp_A,
        iterations: 1 / 0,
        direction: Comp_N ? "reverse" : "normal"
      }),
      s = () => t.pause(),
      Comp_L = () => t.play();
    return e.addEventListener("mouseenter", s), e.addEventListener("mouseleave", Comp_L), () => {
      e.removeEventListener("mouseenter", s), e.removeEventListener("mouseleave", Comp_L), t.cancel();
    };
  }, [r, Comp_A, Comp_N, Comp_C]), <div className={`overflow-hidden ${Comp_L}`} style={Comp_I}>{<div ref={Comp_O} className="flex w-max">{Array.from({
        length: r
      }, (s, r) => <div key={r} className="flex shrink-0" aria-hidden={r > 0 || void 0}>{e}</div>)}</div>}</div>;
}
export default function MarqueeStatement() {
  return <Comp_C desktop={<Comp_N />} mobile={<Comp_L />} />;
}
```

### File 11 of 11: /components/templates/photography-portfolio-landing-page-capture/Footer.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useId } from "react";
let r = "https://fonts.googleapis.com/css2?family=Inter:wght@500&family=Manrope:wght@500;600&family=Playfair+Display:ital,wght@1,400&display=swap",
  a = "https://cdn.jiro.build/Capture",
  n = "capture@gmail.com",
  l = "mailto:capture@gmail.com?subject=Booking%20request",
  i = [{
    name: "Facebook",
    href: "https://facebook.com",
    src: `${a}/All%20SVG/social-facebook.svg`,
    Comp_W: 28,
    Comp_H: 29
  }, {
    name: "Instagram",
    href: "https://instagram.com",
    src: `${a}/All%20SVG/social-instagram.svg`,
    Comp_W: 24,
    Comp_H: 25
  }, {
    name: "LinkedIn",
    href: "https://linkedin.com",
    src: `${a}/All%20SVG/social-linkedin.svg`,
    Comp_W: 24,
    Comp_H: 24
  }, {
    name: "X",
    href: "https://x.com",
    src: `${a}/All%20SVG/social-x.svg`,
    Comp_W: 24,
    Comp_H: 24
  }],
  o = [{
    label: "Home",
    href: "#home"
  }, {
    label: "About me",
    href: "#about"
  }, {
    label: "Portfolio",
    href: "#portfolio"
  }],
  c = "font-['Playfair_Display',serif] italic font-normal",
  d = "text-[16px] font-medium leading-[22px] tracking-[-0.16px] text-[#767676]",
  x = "text-[18px] font-semibold leading-[28px] tracking-[-0.18px] text-[#f2f2f2]";
function Comp_P() {
  return <div className="flex items-center gap-[16px]">{i.map(e => <a href={e.href} target="_blank" rel="noreferrer" aria-label={e.name} className="flex h-[48px] w-[48px] items-center justify-center rounded-[27px] bg-white transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[4px] hover:shadow-[0_10px_24px_-8px_rgba(255,255,255,0.45)] active:scale-95">{<img src={e.src} alt="" style={{
        width: e.Comp_W,
        height: e.Comp_H
      }} />}</a>)}</div>;
}
let m = ["c", "a", "p", "t", "u", "r", "e", "®"];
function Comp_U({
  shown: e,
  onLetter: s,
  style: r
}) {
  let a = N(),
    n = a || e;
  return <p aria-hidden={!0} className="absolute select-none text-white whitespace-nowrap font-['Inter',sans-serif] font-medium text-[354.711px] leading-[319.264px] tracking-[-24.8322px]" style={{
    left: 40,
    top: 0,
    ...r
  }}>{m.map((e, r) => <span key={r} data-letter={r} onMouseEnter={s ? () => s(r) : void 0} className="inline-block" style={{
      opacity: +!!n,
      transform: n ? "none" : "translateY(45%) rotate(6deg)",
      transition: a ? void 0 : `opacity 700ms cubic-bezier(0.16,1,0.3,1) ${90 * r}ms, transform 1100ms cubic-bezier(0.16,1,0.3,1) ${90 * r}ms`
    }}>{e}</span>)}</p>;
}
function Comp_F() {
  let e = useRef(null),
    r = N(),
    a = function () {
      let [e, t] = useState("");
      return useEffect(() => {
        let e = document.createElement("canvas");
        e.width = 4, e.height = 173;
        let s = e.getContext("2d");
        if (!s) return;
        let r = 33.92;
        for (let e = 0; e < 173; e++) {
          let t = e + .5,
            a = 173 - e - .5,
            n = 0;
          t < 32 && (n += r * (1 - t / 32) ** 4), a < 32 && (n -= r * (1 - a / 32) ** 4);
          let l = Math.round(128 + n / (2 * r) * 255);
          s.fillStyle = `rgb(128,${Math.max(0, Math.min(255, l))},128)`, s.fillRect(0, e, 4, 1);
        }
        t(e.toDataURL());
      }, []), e;
    }(),
    n = `glass-${useId().replace(/:/g, "")}`,
    [l, i] = useState(!1);
  useEffect(() => {
    let t = e.current;
    if (!t) return;
    let s = new IntersectionObserver(([e]) => i(e.isIntersecting), {
      threshold: .2
    });
    return s.observe(t), () => s.disconnect();
  }, []);
  let o = 67.84;
  return <div ref={e} className="relative overflow-hidden" style={{
    width: 1440,
    height: 313.6
  }}>{<svg width="0" height="0" className="absolute" aria-hidden={!0}>{<filter id={n} x="0" Comp_Y="0" width="100%" height="100%" filterUnits="objectBoundingBox" primitiveUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">{a && <feImage href={a} x="0" Comp_Y="0" width={1440} height={173} preserveAspectRatio="none" result="map" />}{[0, 1, 2].map(e => <feDisplacementMap in="SourceGraphic" in2="map" scale={o * (1 + (2 - e) * .15)} xChannelSelector="R" yChannelSelector="G" result={`d${e}`} />)}{<feColorMatrix in="d0" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />}{<feColorMatrix in="d1" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g" />}{<feColorMatrix in="d2" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b" />}{<feBlend in="r" in2="g" mode="screen" result="rg" />}{<feBlend in="rg" in2="b" mode="screen" />}</filter>}</svg>}{<Comp_U shown={l} onLetter={t => {
      !r && e.current && e.current.querySelectorAll(`[data-letter="${t}"]`).forEach(e => {
        e.getAnimations().some(e => "wave" === e.id) || (e.animate([{
          transform: "translateY(0) rotate(0deg)"
        }, {
          transform: "translateY(-16%) rotate(-4deg)",
          offset: .35
        }, {
          transform: "translateY(4%) rotate(2deg)",
          offset: .7
        }, {
          transform: "translateY(0) rotate(0deg)"
        }], {
          duration: 900,
          easing: "cubic-bezier(0.37,0,0.25,1)",
          composite: "add"
        }).id = "wave");
      });
    }} />}{<div className="pointer-events-none absolute overflow-hidden bg-[#080808]" style={{
      left: 10,
      top: 140.6,
      width: 1440,
      height: 173,
      filter: a ? `url(#${n})` : void 0
    }}>{<Comp_U shown={l} style={{
        left: 30,
        top: -140.6
      }} />}</div>}</div>;
}
function Comp_H() {
  let e = Comp_J() / 1320;
  return <div className="relative mx-[-16px] mt-[40px] overflow-hidden md:mx-[-40px]" style={{
    height: 313.6 * e
  }}>{<div className="absolute left-[-6px] top-0" style={{
      transform: `scale(${e})`,
      transformOrigin: "top left"
    }}>{<Comp_F />}</div>}</div>;
}
function Comp_G() {
  return <Comp_Y id="contact" height={988} className="bg-[#010101]">{<Comp_ style={E(135, 82, 465)}>{<p className="text-[54px] font-semibold leading-[68px] tracking-[-2.16px] text-[#f2f2f2]">Let’s capture your {<span className={`${c} text-[70px] leading-[80px] tracking-[-2.8px]`}>best moment</span>}</p>}</Comp_>}{<Comp_ delay={100} style={E(135, 317, 308)}>{<div className="flex flex-col gap-[14px]">{<p className={d}>Email</p>}{<a href={`mailto:${n}`} className={`${x} w-fit ${k}`}>{n}</a>}</div>}</Comp_>}{<Comp_ delay={200} style={E(556, 317, 308)}>{<div className="flex flex-col gap-[14px]">{<p className={d}>Call me</p>}{<a href={l} className={`${x} w-fit ${k}`}>Book Now</a>}</div>}</Comp_>}{<Comp_ delay={300} style={E(937, 317, 308)}>{<div className="flex flex-col gap-[14px]">{<p className={d}>Social</p>}{<Comp_P />}</div>}</Comp_>}{<div className="h-px bg-[#2c323b]" style={E(135, 458, 1170)} />}{<Comp_ delay={100} style={E(135, 533, 308)}>{<div className="flex flex-col gap-[14px]">{<p className={d}>Menu</p>}{o.map(e => <a href={e.href} className={`${x} w-fit ${k}`}>{e.label}</a>)}</div>}</Comp_>}{<Comp_ delay={200} style={E(937, 538)}>{<p className={`${x} whitespace-nowrap`}>© 2025 capture</p>}</Comp_>}{<div style={E(0, 674.4)}>{<Comp_F />}</div>}</Comp_Y>;
}
function Comp_B() {
  return <footer id="contact" className="relative overflow-hidden bg-[#010101] px-[16px] pt-[60px] md:px-[40px] md:pt-[80px]">{<Comp_>{<p className="max-w-[343px] text-[32px] font-semibold leading-[40px] tracking-[-1.28px] text-[#f2f2f2] md:max-w-[520px] md:text-[48px] md:leading-[58px]">Let’s capture your {<span className={`${c} text-[40px] leading-[40px] tracking-[-1.6px] md:text-[60px] md:leading-[68px]`}>best moment</span>}</p>}</Comp_>}{<div className="mt-[40px] grid grid-cols-1 gap-[30px] md:mt-[56px] md:grid-cols-3 md:gap-[24px]">{<Comp_>{<div className="flex flex-col gap-[10px]">{<p className={d}>Email</p>}{<a href={`mailto:${n}`} className={`${x} w-fit ${k}`}>{n}</a>}</div>}</Comp_>}{<Comp_ delay={100}>{<div className="flex flex-col gap-[10px]">{<p className={d}>Call me</p>}{<a href={l} className={`${x} w-fit ${k}`}>Book Now</a>}</div>}</Comp_>}{<Comp_ delay={200}>{<div className="flex flex-col gap-[14px]">{<p className={d}>Social</p>}{<Comp_P />}</div>}</Comp_>}</div>}{<div className="my-[40px] h-px bg-[#2c323b]" />}{<div className="grid grid-cols-1 gap-[40px] md:grid-cols-3 md:gap-[24px]">{<Comp_>{<div className="flex flex-col gap-[14px]">{<p className={d}>Menu</p>}{o.map(e => <a href={e.href} className={`${x} w-fit ${k}`}>{e.label}</a>)}</div>}</Comp_>}{<Comp_ delay={100} className="md:col-start-3">{<p className={x}>© 2025 capture</p>}</Comp_>}</div>}{<Comp_H />}</footer>;
}
function Comp_V() {
  return "u" < typeof document ? 1440 : document.documentElement.clientWidth;
}
function Comp_J() {
  let [e, t] = useState(Comp_V);
  return useEffect(() => {
    let e = () => t(Comp_V());
    e(), window.addEventListener("resize", e);
    let s = new ResizeObserver(e);
    return s.observe(document.documentElement), () => {
      window.removeEventListener("resize", e), s.disconnect();
    };
  }, []), e;
}
function Comp_W({
  desktop: e,
  mobile: a
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let n = Comp_J();
  return <div className="font-['Manrope',sans-serif] text-[#030303] antialiased">{n >= 1024 ? e : a}</div>;
}
function Comp_Y({
  id: e,
  height: r,
  className: a = "",
  children: n
}) {
  let l = Comp_J() / 1440,
    i = useRef(null),
    [o, c] = useState(r);
  return useEffect(() => {
    let e = i.current;
    if (!e) return;
    let t = new ResizeObserver(() => c(Math.max(r, e.offsetHeight)));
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
function N() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_({
  children: e,
  delay: r = 0,
  className: a = "",
  style: n
}) {
  let l = useRef(null),
    i = N(),
    [o, c] = useState(!1);
  useEffect(() => {
    let e = l.current;
    if (!e || i) return;
    let t = new IntersectionObserver(([e]) => c(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [i]);
  let d = i || o,
    x = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={l} className={a} style={{
    ...n,
    opacity: +!!d,
    transform: d ? "none" : "translateY(64px) scale(0.96)",
    filter: d ? "none" : "blur(12px)",
    transition: i ? void 0 : `opacity 1100ms ${x} ${r}ms, transform 1100ms ${x} ${r}ms, filter 1100ms ${x} ${r}ms`,
    willChange: "opacity, transform, filter"
  }}>{e}</div>;
}
let k = "bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[position:0_92%] bg-[length:0%_2px] hover:bg-[length:100%_2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";
function E(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
export default function Footer() {
  return <Comp_W desktop={<Comp_G />} mobile={<Comp_B />} />;
}
```

### Install Dependencies:
(no external dependencies required)

### Update /app/page.tsx:

Replace the contents of /app/page.tsx with:

```tsx
"use client";

import HeaderHero from "@/components/templates/photography-portfolio-landing-page-capture/HeaderHero";
import AboutLogos from "@/components/templates/photography-portfolio-landing-page-capture/AboutLogos";
import SelectedWorks from "@/components/templates/photography-portfolio-landing-page-capture/SelectedWorks";
import Services from "@/components/templates/photography-portfolio-landing-page-capture/Services";
import WhyPolaroid from "@/components/templates/photography-portfolio-landing-page-capture/WhyPolaroid";
import FAQ from "@/components/templates/photography-portfolio-landing-page-capture/FAQ";
import Testimonials from "@/components/templates/photography-portfolio-landing-page-capture/Testimonials";
import InteractiveGrid from "@/components/templates/photography-portfolio-landing-page-capture/InteractiveGrid";
import ContactBooking from "@/components/templates/photography-portfolio-landing-page-capture/ContactBooking";
import MarqueeStatement from "@/components/templates/photography-portfolio-landing-page-capture/MarqueeStatement";
import Footer from "@/components/templates/photography-portfolio-landing-page-capture/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeaderHero />
      <AboutLogos />
      <SelectedWorks />
      <Services />
      <WhyPolaroid />
      <FAQ />
      <Testimonials />
      <InteractiveGrid />
      <ContactBooking />
      <MarqueeStatement />
      <Footer />
    </main>
  );
}

```

### Rules:
- Copy each file EXACTLY as provided
- Do NOT modify, refactor, or rename anything
- Do NOT change any Tailwind classes
- Do NOT add features or "improvements"
- Just create the 11 files and update page.tsx