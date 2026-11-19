// @ts-nocheck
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
}: any) {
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
}: any) {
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
}: any) {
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