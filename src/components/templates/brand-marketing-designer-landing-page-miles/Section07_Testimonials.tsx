// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = "https://fonts.googleapis.com/css2?family=Gilda+Display&family=Give+You+Glory&family=Inter+Tight:wght@400&family=Instrument+Serif&family=KoHo:wght@400&display=swap",
  i = [{
    quote: "“Our feed went from random posts to a real brand voice. Engagement more than doubled in three months, and it still feels like us.”",
    name: "Daniel Reyes",
    role: "Founder, Quillio",
    photo: "https://cdn.jiro.build/Miles/Image/te1.png"
  }, {
    quote: "“From the logo to the café menus, every detail felt considered. Miles listens first, then designs things that actually work.”",
    name: "James Whitmore",
    role: "CEO, Northbeam Coffee",
    photo: "https://cdn.jiro.build/Miles/Image/te2.png"
  }, {
    quote: "“Miles gave Fernlight a look that finally matches the quality of our formulas. Our new packaging sold out within the first month.”",
    name: "Arif Rahman",
    role: "Founder, Fernlight Skincare",
    photo: "https://cdn.jiro.build/Miles/Image/te3.png"
  }, {
    quote: "“The Move Different campaign stopped people in the street. Sell-through beat our forecast by 40%, and the visuals still get shared.”",
    name: "Lucas Meyer",
    role: "Brand Lead, Kitewise",
    photo: "https://cdn.jiro.build/Miles/Image/te4.png"
  }];
function Comp_A({
  className: e = ""
}) {
  return <h2 className={`m-0 font-['Gilda_Display',serif] font-normal capitalize text-[#312c2c] ${e}`}>Kind Words From Kind {<span className="font-['Give_You_Glory',cursive] leading-[0] text-[#e83f20]">Clients.</span>}</h2>;
}
let r = "Don’t just take my word for it. Here’s what the brands I’ve worked with have to say.";
function Comp_L() {
  return <div className="flex items-center gap-[3px]" aria-label="5 out of 5 stars">{Array.from({
      length: 5
    }, (e, n) => <svg width="19.12" height="18" viewBox="0 0 19.1243 18" aria-hidden={!0}>{<path d="M18.105 7.12H11.58L9.565 1.02L7.543 7.12L1.019 7.113L6.303 10.887L4.282 16.981L9.565 13.213L14.843 16.981L12.828 10.887L18.105 7.12Z" fill="#04DA8D" />}{<path d="M13.281 12.267L12.827 10.888L9.565 13.214L13.281 12.267Z" fill="#126849" />}</svg>)}</div>;
}
function Comp_O({
  name: e,
  role: n
}) {
  return <div className="text-[#0e2a2b]">{<p className="m-0 font-['Instrument_Serif',serif] text-[24px] leading-[31px]">{e}</p>}{<p className="m-0 font-['KoHo',sans-serif] text-[16px] leading-[21px]">{n}</p>}</div>;
}
function Comp_C({
  t: e
}) {
  return <figure className="group relative m-0 h-[343px] w-[651px] shrink-0 overflow-hidden rounded-[20px] bg-white">{<div className="absolute left-0 top-0 h-[343px] w-[301px] overflow-hidden">{<img src={e.photo} alt={e.name} className="w-full h-full object-cover object-[50%_30%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]" />}</div>}{<blockquote className="absolute left-[321px] top-[20px] m-0 w-[292px] font-['KoHo',sans-serif] text-[16px] leading-[21px] text-[#0e2a2b]">{e.quote}</blockquote>}{<figcaption className="absolute left-[321px] top-[226px] flex w-[260px] flex-col gap-[17px]">{<Comp_L />}{<Comp_O name={e.name} role={e.role} />}</figcaption>}</figure>;
}
function Comp_D({
  t: e
}) {
  return <figure className="m-0 flex w-[290px] shrink-0 flex-col overflow-hidden rounded-[18px] bg-white">{<div className="flex flex-1 flex-col gap-[16px] p-[18px]">{<blockquote className="m-0 font-['KoHo',sans-serif] text-[15px] leading-[21px] text-[#0e2a2b]">{e.quote}</blockquote>}{<figcaption className="mt-auto flex flex-col gap-[10px]">{<Comp_L />}{<Comp_O name={e.name} role={e.role} />}</figcaption>}</div>}{<img src={e.photo} alt={e.name} className="block h-[220px] w-full object-cover object-[50%_25%]" />}</figure>;
}
function Comp_X() {
  return <Comp_M id="testimonials" height={770} className="bg-[#efdfd1]">{<Comp_J style={Comp_H(80, 78)}>{<Comp_B>Testimonials</Comp_B>}</Comp_J>}{<Comp_J delay={200} style={Comp_H(80, 122, 568)}>{<Comp_A className="text-[60px] leading-[74px] tracking-[-1.8px]" />}</Comp_J>}{<Comp_J delay={300} style={Comp_H(1198, 180, 322)}>{<p className="m-0 text-[20px] capitalize leading-[30px] text-[#595959]">{r}</p>}</Comp_J>}{<Comp_J delay={200} style={Comp_H(0, 330, 1600, 343)}>{<Comp_V offset={-139} gap={20} duration={70} copies={2}>{i.map(e => <Comp_C t={e} />)}</Comp_V>}</Comp_J>}</Comp_M>;
}
function Comp_P() {
  return <section id="testimonials" className="bg-[#efdfd1] py-[64px]">{<div className="px-[20px]">{<Comp_J>{<Comp_B>Testimonials</Comp_B>}</Comp_J>}{<Comp_J delay={200} className="mt-[14px]">{<Comp_A className="text-[40px] leading-[48px] tracking-[-1.2px]" />}</Comp_J>}{<Comp_J delay={300} className="mt-[14px]">{<p className="m-0 text-[17px] capitalize leading-[26px] text-[#595959]">{r}</p>}</Comp_J>}</div>}{<Comp_V className="mt-[32px]" gap={14} duration={40} copies={3}>{i.map(e => <Comp_D t={e} />)}</Comp_V>}</section>;
}
function Comp_U() {
  let [e, t] = React.useState(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return React.useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_H(e, t, n, s) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: n,
    height: s
  };
}
function Comp_M({
  height: e,
  id: n,
  className: s = "",
  children: i
}) {
  let Comp_A = Comp_U() / 1600;
  return <section id={n} className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * Comp_A
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${Comp_A})`,
      transformOrigin: "top left"
    }}>{i}</div>}</section>;
}
function Comp_F({
  desktop: e,
  mobile: i
}) {
  React.useEffect(() => {
    if (document.querySelector(`link[href="${s}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = s, document.head.appendChild(e);
  }, []);
  let Comp_A = Comp_U() >= 768;
  return <div className="font-['Inter_Tight',sans-serif] text-[#312c2c] antialiased">{Comp_A ? e : i}</div>;
}
function Comp_G() {
  return typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
}
function Comp_J({
  children: e,
  delay: s = 0,
  className: i = "",
  style: Comp_A
}) {
  let r = React.useRef(null),
    [Comp_L] = React.useState(Comp_G),
    [Comp_O, Comp_C] = React.useState(!1);
  React.useEffect(() => {
    if (Comp_L) return;
    let e = r.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_L]);
  let Comp_D = Comp_L || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={r} className={i} style={{
    ...Comp_A,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_L ? void 0 : `opacity 1100ms ${Comp_X} ${s}ms, transform 1100ms ${Comp_X} ${s}ms, filter 1100ms ${Comp_X} ${s}ms`
  }}>{e}</div>;
}
function Comp_V({
  children: e,
  copies: s = 2,
  duration: i = 40,
  reverse: Comp_A = !1,
  gap: r = 0,
  offset: Comp_L = 0,
  className: Comp_O = ""
}) {
  let Comp_C = React.useRef(null);
  return React.useEffect(() => {
    let e = Comp_C.current;
    if (!e || Comp_G()) return;
    let t = e.animate([{
        transform: "translateX(0)"
      }, {
        transform: `translateX(-${100 / s}%)`
      }], {
        duration: 1e3 * i,
        iterations: 1 / 0,
        direction: Comp_A ? "reverse" : "normal"
      }),
      n = () => t.pause(),
      r = () => t.play();
    return e.addEventListener("mouseenter", n), e.addEventListener("mouseleave", r), () => {
      e.removeEventListener("mouseenter", n), e.removeEventListener("mouseleave", r), t.cancel();
    };
  }, [s, i, Comp_A]), <div className={`overflow-hidden ${Comp_O}`}>{<div ref={Comp_C} className="flex w-max" style={{
      marginLeft: Comp_L
    }}>{Array.from({
        length: s
      }, (n, s) => <div aria-hidden={s > 0} className="flex shrink-0 items-stretch" style={{
        gap: r,
        paddingRight: r
      }}>{e}</div>)}</div>}</div>;
}
function Comp_B({
  children: e,
  dark: n = !1,
  square: s = "#e83f20"
}) {
  return <div className="flex items-center gap-[5px]">{<span className="block w-[8px] h-[8px] rounded-[2px]" style={{
      background: s
    }} />}{<p className={`whitespace-nowrap text-[18px] capitalize leading-[24px] ${n ? "text-white" : "text-black"}`}>{e}</p>}{<span className="block w-[8px] h-[8px] rounded-[2px]" style={{
      background: s
    }} />}</div>;
}
export default function Section07_Testimonials() {
  return <Comp_F desktop={<Comp_X />} mobile={<Comp_P />} />;
}