// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let n = "https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  r = [{
    date: "Oct 12, 2026",
    category: "Craft",
    read: "6 min read",
    title: "Why your first draft should embarrass you",
    img: "https://images.unsplash.com/photo-1758523668629-84908c91a66c?auto=format&fit=crop&w=1600&q=80",
    pos: "60% 40%"
  }, {
    date: "Sep 28, 2026",
    category: "Reading",
    read: "8 min read",
    title: "The twelve books that taught me how to write a sentence",
    img: "https://images.unsplash.com/photo-1571193161738-deaba9b6cc26?auto=format&fit=crop&w=1600&q=80",
    pos: "50% 35%"
  }, {
    date: "Sep 03, 2026",
    category: "Podcast",
    read: "42 min listen",
    title: "On ghostwriting, ego and deadlines — a conversation",
    img: "https://images.unsplash.com/photo-1576250671051-8937769d186c?auto=format&fit=crop&w=1600&q=80",
    pos: "50% 40%"
  }],
  a = 130 + 760 * r.length + 60;
function Comp_I({
  children: e,
  delay: s = 0
}) {
  let [n, r] = Comp_H(.15),
    a = Comp_M(),
    Comp_L = r || a;
  return <div ref={n} style={{
    opacity: +!!Comp_L,
    transform: Comp_L ? "none" : "translateY(30px) scale(0.9)",
    transition: a ? "none" : `opacity 600ms cubic-bezier(0.16,1,0.3,1) ${s}ms, transform 600ms cubic-bezier(0.16,1,0.3,1) ${s}ms`
  }}>{e}</div>;
}
function Comp_L({
  a: e,
  imgClass: s,
  big: n = !1
}) {
  return <a href="#blog" className="group block">{<div className={`overflow-hidden rounded-[2px] ${s}`}>{<img loading="lazy" decoding="async" src={e.img} alt={e.title} style={{
        objectPosition: e.pos
      }} className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]" />}</div>}{<p className="mt-6 flex gap-3 font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#F3EEE5]/60">{<span className="text-[#F3EEE5]">{e.category}</span>}{<span className="text-[#E5383B]">/</span>}{<span>{e.date}</span>}{<span className="text-[#E5383B]">/</span>}{<span>{e.read}</span>}</p>}{<h3 className={`mt-3 font-['Anton',sans-serif] uppercase leading-[1.04] transition-colors duration-300 group-hover:text-[#E5383B] ${n ? "text-[46px]" : "text-[28px] md:text-[32px]"}`}>{<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">{e.title}</span>}</h3>}</a>;
}
function Comp_O() {
  var e, n;
  let Comp_O,
    Comp_C = useRef(null),
    Comp_M = useRef(null);
  return e = Comp_C, n = e => {
    let t = e.width / d;
    if (!t || !Comp_M.current) return;
    let s = Math.min(window.innerHeight / t - 260, 640),
      n = Math.max(130, Math.min(a - s - 80, -e.top / t + 130));
    Comp_M.current.style.transform = `translateY(${n}px)`, Comp_M.current.style.height = `${s}px`;
  }, (Comp_O = useRef(n)).current = n, useEffect(() => {
    let t = e.current;
    if (!t) return;
    let s = null,
      n = performance.now(),
      r = e => {
        let s = Math.min(.05, Math.max(0, (e - n) / 1e3));
        n = e, Comp_O.current(t.getBoundingClientRect(), s);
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
    return a.observe(t), Comp_O.current(t.getBoundingClientRect(), 0), () => {
      a.disconnect(), s?.();
    };
  }, [e]), <div ref={Comp_C}>{<Comp_X height={a}>{<div ref={Comp_M} className="absolute left-[40px] top-0 flex w-[480px] flex-col justify-between" style={{
        height: 640
      }}>{<div>{<Comp_F>{<Comp_V className="text-[#F3EEE5]/70">(07) Latest articles</Comp_V>}</Comp_F>}{<Comp_J as="h2" lines={["From the", "journal"]} className="mt-6 font-['Anton',sans-serif] text-[120px] uppercase leading-[0.9]" />}{<Comp_F delay={300}>{<p className="mt-8 max-w-[380px] text-[17px] min-[1200px]:text-[20px] leading-[1.6] text-[#F3EEE5]/60">Notes on craft, reading lists and conversations about the strange job of putting words in order.</p>}</Comp_F>}</div>}{<Comp_F delay={200}>{<Comp_B href="#blog" className="font-['JetBrains_Mono',monospace] text-[14px] min-[1200px]:text-[16px] uppercase tracking-[0.06em] hover:text-[#E5383B]">Read all articles</Comp_B>}</Comp_F>}</div>}{r.map((e, s) => <div style={{
        position: "absolute",
        left: 640,
        top: 130 + 760 * s,
        width: 920,
        height: void 0
      }}>{<Comp_I>{<Comp_L a={e} imgClass="h-[540px]" big={!0} />}</Comp_I>}</div>)}</Comp_X>}</div>;
}
function Comp_C() {
  return <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-10 md:py-28">{<Comp_F>{<Comp_V className="text-[#F3EEE5]/70">(07) Latest articles</Comp_V>}</Comp_F>}{<Comp_J as="h2" lines={["From the", "journal"]} className="mt-5 font-['Anton',sans-serif] text-[60px] uppercase leading-[0.9] md:text-[96px]" />}{<div className="mt-10 space-y-12 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-14 md:space-y-0">{r.map((e, s) => <div className={0 === s ? "md:col-span-2" : ""}>{<Comp_I delay={80 * s}>{<Comp_L a={e} imgClass={0 === s ? "aspect-[4/3] md:aspect-[16/8]" : "aspect-[4/3]"} />}</Comp_I>}</div>)}</div>}{<div className="mt-10">{<Comp_B href="#blog" className="font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.06em] hover:text-[#E5383B]">Read all articles</Comp_B>}</div>}</div>;
}
let d = 1600;
function Comp_M() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_P() {
  let [e, t] = useState(() => "u" > typeof document ? document.documentElement.clientWidth : d);
  return useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_X({
  height: e,
  children: s
}) {
  let n = Comp_P() / d;
  return <div className="relative w-full overflow-hidden" style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: d,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_U({
  id: e,
  className: r,
  desktop: a,
  mobile: Comp_I,
  as: Comp_L = "section",
  label: Comp_O
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${n}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = n, document.head.appendChild(e);
  }, []);
  let Comp_C = Comp_P() >= 1200;
  return <Comp_L id={e} aria-label={Comp_O} className={`relative font-['Inter_Tight',sans-serif] antialiased ${r}`}>{Comp_C ? a : Comp_I}</Comp_L>;
}
function Comp_H(e = .15) {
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
function Comp_F({
  children: e,
  delay: s = 0,
  className: n = "",
  style: r
}) {
  let [a, Comp_I] = Comp_H(.15),
    Comp_L = Comp_M(),
    Comp_O = Comp_I || Comp_L,
    Comp_C = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={a} className={n} style={{
    ...r,
    opacity: +!!Comp_O,
    transform: Comp_O ? "none" : "translateY(48px) scale(0.97)",
    filter: Comp_O ? "none" : "blur(8px)",
    transition: Comp_L ? "none" : `opacity 1200ms ${Comp_C} ${s}ms, transform 1400ms ${Comp_C} ${s}ms, filter 1000ms ${Comp_C} ${s}ms`
  }}>{e}</div>;
}
function Comp_G({
  className: e = "",
  size: s = 16
}) {
  return <svg width={s} height={s} viewBox="0 0 16 16" fill="none" className={e} aria-hidden={!0}>{<path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_B({
  children: e,
  href: s,
  className: n = ""
}) {
  return <a href={s} className={`group inline-flex items-center gap-2 bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-[2px] transition-[background-size,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[length:100%_1px] ${n}`}>{e}{<Comp_G size={14} className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-rotate-45" />}</a>;
}
function Comp_J({
  lines: e,
  className: s = "",
  delay: n = 0,
  stagger: r = 110,
  as: a = "div"
}) {
  let [Comp_I, Comp_L] = Comp_H(.2),
    Comp_O = Comp_M(),
    Comp_C = Comp_L || Comp_O;
  return <Comp_A ref={Comp_I} className={s}>{e.map((s, a) => <span className="block overflow-hidden pb-[0.06em]">{<span className="block" style={{
        transform: Comp_C ? "translateY(0%)" : "translateY(105%)",
        transition: Comp_O ? "none" : `transform 1300ms cubic-bezier(0.19,1,0.22,1) ${n + a * r}ms`
      }}>{s}</span>}{a < e.length - 1 ? " " : null}</span>)}</Comp_A>;
}
function Comp_V({
  children: e,
  className: s = ""
}) {
  let [n, r] = Comp_H(.3),
    a = Comp_M(),
    Comp_I = r || a,
    Comp_L = e.split(" "),
    Comp_O = 0;
  return <p ref={n} onMouseEnter={() => {
    let e = n.current;
    e && !a && window.matchMedia("(hover: hover)").matches && e.querySelectorAll("[data-ch]").forEach((e, t) => {
      e.animate([{
        transform: "rotate(0deg)",
        opacity: 1
      }, {
        transform: "rotate(-45deg)",
        opacity: 0,
        offset: .45
      }, {
        transform: "rotate(0deg)",
        opacity: 1
      }], {
        duration: 640,
        delay: 18 * t,
        easing: "cubic-bezier(0.34,1.4,0.64,1)"
      });
    });
  }} aria-label={e} className={`font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] ${s}`}>{<span aria-hidden={!0} className="text-[#E5383B]">●</span>}{<span aria-hidden={!0}>  </span>}{Comp_L.map((e, s) => <span aria-hidden={!0}>{<span className="inline-block whitespace-nowrap">{e.split("").map(e => {
          let s = Comp_O++;
          return <span data-ch="" className="inline-block origin-[0%_50%]" style={{
            transform: Comp_I ? "rotate(0deg)" : "rotate(-45deg)",
            opacity: +!!Comp_I,
            transition: a ? "none" : `transform 700ms cubic-bezier(0.34,1.8,0.64,1) ${28 * s}ms, opacity 400ms ease ${28 * s}ms`
          }}>{e}</span>;
        })}</span>}{s < Comp_L.length - 1 ? " " : ""}</span>)}</p>;
}
export default function Section08_About() {
  return <Comp_U id="blog" className="bg-[#0F0E0C] text-[#F3EEE5]" desktop={<Comp_O />} mobile={<Comp_C />} />;
}