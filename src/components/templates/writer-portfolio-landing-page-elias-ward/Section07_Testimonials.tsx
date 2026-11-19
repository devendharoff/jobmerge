// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let n = "https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  r = [{
    quote: "Elias found the story inside our brand that we had been circling for years. Our packaging finally sounds like us — and customers noticed within a week.",
    name: "Daniel Okafor",
    role: "Founder, Northfield Coffee",
    img: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png"
  }, {
    quote: "The cleanest copy that has ever landed in my inbox. I barely touched it, readers wrote in for weeks, and he hit every single deadline.",
    name: "Marco Bellini",
    role: "Editor-in-chief, Margin Notes",
    img: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2002.png"
  }, {
    quote: "Six coaching sessions with Elias did more for my novel than two years of rewriting it alone. He is honest, generous and annoyingly right.",
    name: "Thomas Reid",
    role: "Author, Small Hours",
    img: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2003.png"
  }, {
    quote: "Our new website copy doubled demo requests in a month. More importantly, people finally remember what we actually do.",
    name: "Kenji Ito",
    role: "CEO, Atlas Travel Co.",
    img: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2004.png"
  }, {
    quote: "He took a messy brief, asked the three questions nobody else asked, and came back with exactly the right story. We have worked together ever since.",
    name: "James Whitfield",
    role: "Publisher, Kestrel Books",
    img: "https://cdn.jiro.build/Jahid/Extra/Img/avater%2005.png"
  }],
  a = ["Words", "Worth", "Quoting"],
  i = 720 + 760 * (r.length - 1) + 1500;
function Comp_L({
  text: e,
  className: s = ""
}) {
  let [n, r] = Comp_F(.55),
    a = Comp_P(),
    i = r || a,
    Comp_O = e.split(" ");
  return <blockquote ref={n} className={s}>{Comp_O.map((e, s) => <span>{<span className="inline-block" style={{
        opacity: +!!i,
        transform: i ? "translateY(0) rotate(0deg)" : `translateY(${.55 + .25 * Math.sin(.9 * s)}em) rotate(${s % 2 ? 4 : -4}deg)`,
        filter: i ? "blur(0px)" : "blur(6px)",
        transition: a ? "none" : `opacity 700ms ease ${38 * s}ms, transform 900ms cubic-bezier(0.34,1.4,0.64,1) ${38 * s}ms, filter 700ms ease ${38 * s}ms`
      }}>{e}</span>}{s < Comp_O.length - 1 ? " " : ""}</span>)}</blockquote>;
}
function Comp_O({
  t: e,
  n: s,
  small: n = !1
}) {
  return <figure className={`flex flex-col justify-between rounded-[6px] border border-[#F3EEE5]/10 bg-[linear-gradient(180deg,rgba(26,25,22,0.94)_0%,rgba(58,52,43,0.94)_100%)] text-[#F3EEE5] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] backdrop-blur-xl ${n ? "min-h-[400px] p-6 md:min-h-[460px] md:p-10" : "h-[540px] w-[540px] p-10"}`}>{<span className={`font-['Anton',sans-serif] leading-none ${n ? "text-[56px]" : "text-[84px]"}`}>{String(s).padStart(2, "0")}</span>}{<Comp_L text={`“${e.quote}”`} className={`font-normal leading-[1.4] tracking-[-0.01em] text-[#F3EEE5]/90 ${n ? "text-[18px] md:text-[22px]" : "text-[24px]"}`} />}{<figcaption className="flex items-center gap-4">{<img loading="lazy" decoding="async" src={e.img} alt={e.name} className={`rounded-[4px] bg-[#F3EEE5]/10 object-cover ${n ? "h-11 w-11" : "h-14 w-14"}`} />}{<div>{<p className={`${n ? "text-[16px] min-[1200px]:text-[19px]" : "text-[19px] min-[1200px]:text-[22px]"}`}>{e.name}</p>}{<p className="font-['JetBrains_Mono',monospace] text-[11px] min-[1200px]:text-[15px] uppercase tracking-[0.06em] text-[#F3EEE5]/55">{e.role}</p>}</div>}</figcaption>}</figure>;
}
function Comp_C() {
  var e, n;
  let Comp_L,
    Comp_C = useRef(null),
    Comp_D = useRef(null),
    Comp_P = useRef([]);
  return e = Comp_C, n = e => {
    let t = e.width / m;
    if (!t) return;
    let s = window.innerHeight / t,
      n = Math.max(0, Math.min(i - s, -e.top / t));
    Comp_D.current && (Comp_D.current.style.transform = `translateY(${n}px)`, Comp_D.current.style.height = `${s}px`);
    let r = s / 2 - 270 + 35;
    Comp_P.current.forEach((e, t) => {
      if (!e) return;
      let s = Math.max(0, 720 + 760 * t - n);
      e.style.transform = `translateY(${(r + s).toFixed(1)}px)`;
    });
  }, (Comp_L = useRef(n)).current = n, useEffect(() => {
    let t = e.current;
    if (!t) return;
    let s = null,
      n = performance.now(),
      r = e => {
        let s = Math.min(.05, Math.max(0, (e - n) / 1e3));
        n = e, Comp_L.current(t.getBoundingClientRect(), s);
      },
      a = new IntersectionObserver(([e]) => {
        e.isIntersecting && !s ? (n = performance.now(), s = function () {
          let e = window;
          if (e.__ewTicker) return e.__ewTicker;
          let t = [],
            s = 0,
            n = e => {
              for (let s of t.slice()) s.fn(e);
              s = t.length ? requestAnimationFrame(n) : 0;
            };
          return e.__ewTicker = {
            add: (e, r = 0) => (t.push({
              fn: e,
              Comp_P: r
            }), t.sort((e, t) => e.Comp_P - t.Comp_P), s || (s = requestAnimationFrame(n)), () => {
              let s = t.findIndex(t => t.fn === e);
              s >= 0 && t.splice(s, 1);
            })
          }, e.__ewTicker;
        }().add(r)) : !e.isIntersecting && s && (s(), s = null);
      }, {
        rootMargin: "400px 0px"
      });
    return a.observe(t), Comp_L.current(t.getBoundingClientRect(), 0), () => {
      a.disconnect(), s?.();
    };
  }, [e]), <div ref={Comp_C}>{<Comp_U height={i}>{<div ref={Comp_D} className="absolute left-0 top-0 w-[1600px] overflow-hidden" style={{
        height: 900
      }}>{<div className="absolute inset-0 flex flex-col items-center justify-center pt-[70px]">{<Comp_G>{<p className="font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.1em] text-[#0F0E0C]/60">[ (06) Testimonials ]</p>}</Comp_G>}{<Comp_B as="h2" lines={a} className="mt-4 text-center font-['Anton',sans-serif] text-[226px] uppercase leading-[0.86] tracking-[-0.01em]" stagger={120} />}</div>}{r.map((e, s) => <div ref={e => {
          Comp_P.current[s] = e;
        }} className="absolute left-[530px] top-0 will-change-transform" style={{
          transform: "translateY(2000px)",
          zIndex: s + 1
        }}>{<Comp_O t={e} n={s + 1} />}</div>)}</div>}</Comp_U>}</div>;
}
function Comp_D() {
  return <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-10 md:py-28">{<div className="sticky top-[90px] z-0 text-center">{<p className="font-['JetBrains_Mono',monospace] text-[11px] min-[1200px]:text-[15px] uppercase tracking-[0.1em] text-[#0F0E0C]/60">[ (06) Testimonials ]</p>}{<Comp_B as="h2" lines={a} className="mt-3 font-['Anton',sans-serif] text-[25vw] uppercase leading-[0.86] md:text-[19vw]" />}</div>}{<div className="relative z-10 mx-auto mt-[30vh] max-w-[640px] space-y-[30vh] pb-[10vh]">{r.map((e, s) => <div className="sticky top-[110px]">{<Comp_O t={e} n={s + 1} small={!0} />}</div>)}</div>}</div>;
}
let m = 1600;
function Comp_P() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_X() {
  let [e, t] = useState(() => "u" > typeof document ? document.documentElement.clientWidth : m);
  return useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_U({
  height: e,
  children: s
}) {
  let n = Comp_X() / m;
  return <div className="relative w-full overflow-hidden" style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: m,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_H({
  id: e,
  className: r,
  desktop: a,
  mobile: i,
  as: Comp_L = "section",
  label: Comp_O
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${n}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = n, document.head.appendChild(e);
  }, []);
  let Comp_C = Comp_X() >= 1200;
  return <Comp_L id={e} aria-label={Comp_O} className={`relative font-['Inter_Tight',sans-serif] antialiased ${r}`}>{Comp_C ? a : i}</Comp_L>;
}
function Comp_F(e = .15) {
  let t = useRef(null),
    [n, r] = useState(!1);
  return useEffect(() => {
    let s = t.current;
    if (!s) return;
    let n = new IntersectionObserver(([e]) => r(e.isIntersecting), {
      threshold: e
    });
    return n.observe(s), () => n.disconnect();
  }, [e]), [t, n];
}
function Comp_G({
  children: e,
  delay: s = 0,
  className: n = "",
  style: r
}) {
  let [a, i] = Comp_F(.15),
    Comp_L = Comp_P(),
    Comp_O = i || Comp_L,
    Comp_C = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={a} className={n} style={{
    ...r,
    opacity: +!!Comp_O,
    transform: Comp_O ? "none" : "translateY(48px) scale(0.97)",
    filter: Comp_O ? "none" : "blur(8px)",
    transition: Comp_L ? "none" : `opacity 1200ms ${Comp_C} ${s}ms, transform 1400ms ${Comp_C} ${s}ms, filter 1000ms ${Comp_C} ${s}ms`
  }}>{e}</div>;
}
function Comp_B({
  lines: e,
  className: s = "",
  delay: n = 0,
  stagger: r = 110,
  as: a = "div"
}) {
  let [i, Comp_L] = Comp_F(.2),
    Comp_O = Comp_P(),
    Comp_C = Comp_L || Comp_O;
  return <Comp_A ref={i} className={s}>{e.map((s, a) => <span className="block overflow-hidden pb-[0.06em]">{<span className="block" style={{
        transform: Comp_C ? "translateY(0%)" : "translateY(105%)",
        transition: Comp_O ? "none" : `transform 1300ms cubic-bezier(0.19,1,0.22,1) ${n + a * r}ms`
      }}>{s}</span>}{a < e.length - 1 ? " " : null}</span>)}</Comp_A>;
}
export default function Section07_Testimonials() {
  return <Comp_H id="testimonials" className="bg-[#F3EEE5] text-[#0F0E0C]" desktop={<Comp_C />} mobile={<Comp_D />} />;
}