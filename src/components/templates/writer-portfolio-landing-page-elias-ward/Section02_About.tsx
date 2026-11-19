// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let n = "https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  r = "https://images.unsplash.com/photo-1676278746065-487aa8848410?auto=format&fit=crop&w=1000&q=80",
  a = ["I grew up in a house with more books than chairs, filled my first notebook at nine and never really stopped. Since 2009 I have published twelve books, written for magazines on three continents and helped founders find the words for what they are building.", "Today I split my time between fiction, long-form essays and a small number of brand projects each year. Whatever the format, my job is the same: find the true story, cut everything that gets in its way, and make every sentence earn its place."],
  i = [{
    label: "Based in",
    value: "Lisbon, Portugal"
  }, {
    label: "Writing since",
    value: "2009"
  }, {
    label: "Languages",
    value: "English, Portuguese"
  }, {
    label: "Genres",
    value: "Fiction, Essays, Brand"
  }];
function Comp_L({
  className: e
}) {
  return <p className={`font-['Anton',sans-serif] uppercase leading-[1.02] tracking-[0.005em] ${e}`}>I write the way a good friend talks — clearly, honestly, and with just enough {<span className="text-[#E5383B]">mischief</span>} to keep you turning the page.</p>;
}
function Comp_O() {
  return <Comp_X height={1150}>{<h2 className="sr-only">About the writer</h2>}{<Comp_F style={Comp_P(40, 128, 400)}>{<Comp_W className="text-[#0F0E0C]/70">(01) About the writer</Comp_W>}</Comp_F>}{<Comp_F delay={200} style={Comp_P(520, 110, 1040)}>{<Comp_L className="text-[60px]" />}</Comp_F>}{<Comp_F delay={100} style={Comp_P(40, 440, 440, 600)}>{<div className="group h-full w-full overflow-hidden rounded-[4px]">{<img loading="lazy" decoding="async" src={r} alt="Elias Ward working at his typewriter" className="h-full w-full object-cover object-[40%_50%] transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />}</div>}</Comp_F>}{<p style={Comp_P(40, 1056, 440)} className="font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#0F0E0C]/50">At the desk — most mornings, 6am to noon</p>}{<Comp_F delay={200} style={Comp_P(520, 440, 300, 380)}>{<div className="group h-full w-full overflow-hidden rounded-[4px]">{<img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1505682634904-d7c8d95cdc50?auto=format&fit=crop&w=800&q=80" alt="Vintage typewriter on a wooden floor" className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]" />}</div>}</Comp_F>}{<div style={Comp_P(880, 440, 680)} className="space-y-6">{a.map((e, s) => <Comp_F delay={200 + 100 * s}>{<p className="text-[18px] min-[1200px]:text-[21px] leading-[1.65] text-[#0F0E0C]/75">{e}</p>}</Comp_F>)}{<Comp_F delay={400}>{<p className="pt-2 font-['Instrument_Serif',serif] text-[56px] italic leading-none text-[#E5383B]">Elias Ward</p>}</Comp_F>}</div>}{<div style={Comp_P(520, 872, 1040)} className="grid grid-cols-4 border-t border-[#0F0E0C]/15">{i.map((e, s) => <Comp_F delay={100 * s} className="pt-5">{<p className="font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#0F0E0C]/50">{e.label}</p>}{<p className="mt-2 text-[20px] min-[1200px]:text-[22px] font-medium">{e.value}</p>}</Comp_F>)}</div>}{<Comp_F delay={200} style={Comp_P(520, 990)}>{<Comp_V href="#portfolio" variant="dark">Read my work</Comp_V>}</Comp_F>}</Comp_X>;
}
function Comp_C() {
  return <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-10 md:py-28">{<Comp_F>{<Comp_W className="text-[#0F0E0C]/70">(01) About the writer</Comp_W>}</Comp_F>}{<Comp_F delay={200}>{<Comp_L className="mt-6 text-[34px] md:text-[52px]" />}</Comp_F>}{<Comp_F delay={100}>{<div className="mt-10 aspect-[4/5] overflow-hidden rounded-[4px] md:aspect-[16/10]">{<img loading="lazy" decoding="async" src={r} alt="Elias Ward working at his typewriter" className="h-full w-full object-cover object-[40%_50%]" />}</div>}</Comp_F>}{<div className="mt-8 space-y-5 md:grid md:grid-cols-2 md:gap-10 md:space-y-0">{a.map((e, s) => <Comp_F delay={100 * s}>{<p className="text-[16px] leading-[1.65] text-[#0F0E0C]/75 md:text-[18px]">{e}</p>}</Comp_F>)}</div>}{<Comp_F>{<p className="mt-5 font-['Instrument_Serif',serif] text-[44px] italic leading-none text-[#E5383B]">Elias Ward</p>}</Comp_F>}{<div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-[#0F0E0C]/15 pt-6 md:grid-cols-4">{i.map((e, s) => <Comp_F delay={80 * s}>{<p className="font-['JetBrains_Mono',monospace] text-[11px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#0F0E0C]/50">{e.label}</p>}{<p className="mt-1 text-[17px] font-medium md:text-[19px]">{e.value}</p>}</Comp_F>)}</div>}{<Comp_F>{<div className="mt-10">{<Comp_V href="#portfolio" variant="dark" small={!0}>Read my work</Comp_V>}</div>}</Comp_F>}</div>;
}
function Comp_D() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_M() {
  let [e, t] = useState(() => "u" > typeof document ? document.documentElement.clientWidth : 1600);
  return useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_P(e, t, s, n) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: n
  };
}
function Comp_X({
  height: e,
  children: s
}) {
  let n = Comp_M() / 1600;
  return <div className="relative w-full overflow-hidden" style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_U({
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
  let Comp_C = Comp_M() >= 1200;
  return <Comp_L id={e} aria-label={Comp_O} className={`relative font-['Inter_Tight',sans-serif] antialiased ${r}`}>{Comp_C ? a : i}</Comp_L>;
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
  let [a, i] = Comp_H(.15),
    Comp_L = Comp_D(),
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
function Comp_G({
  className: e = "",
  size: s = 16
}) {
  return <svg width={s} height={s} viewBox="0 0 16 16" fill="none" className={e} aria-hidden={!0}>{<path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
let b = {
    redOnDark: {
      front: "bg-[#FFF8F0] text-[#FB4E2B]",
      back: "bg-[#FB4E2B] text-[#FFF8F0]",
      dotF: "bg-[#FB4E2B]",
      dotB: "bg-[#FFF8F0]"
    },
    creamOnDark: {
      front: "bg-[#FFF8F0] text-[#FB4E2B]",
      back: "bg-[#FB4E2B] text-[#FFF8F0]",
      dotF: "bg-[#FB4E2B]",
      dotB: "bg-[#FFF8F0]"
    },
    outlineLight: {
      front: "bg-transparent text-[#FFF8F0] shadow-[inset_0_0_0_1px_rgba(255,248,240,0.45)]",
      back: "bg-[#FFF8F0] text-[#FB4E2B]",
      dotF: "bg-[#FFF8F0]",
      dotB: "bg-[#FB4E2B]"
    },
    dark: {
      front: "bg-[#0F0E0C] text-[#FFF8F0]",
      back: "bg-[#FB4E2B] text-[#FFF8F0]",
      dotF: "bg-[#FB4E2B]",
      dotB: "bg-[#0F0E0C]"
    },
    red: {
      front: "bg-[#FB4E2B] text-[#FFF8F0]",
      back: "bg-[#0F0E0C] text-[#FFF8F0]",
      dotF: "bg-[#FFF8F0]",
      dotB: "bg-[#FB4E2B]"
    },
    cream: {
      front: "bg-[#FFF8F0] text-[#FB4E2B]",
      back: "bg-[#FB4E2B] text-[#FFF8F0]",
      dotF: "bg-[#FB4E2B]",
      dotB: "bg-[#FFF8F0]"
    },
    outlineDark: {
      front: "bg-transparent text-[#0F0E0C] shadow-[inset_0_0_0_1px_rgba(15,14,12,0.4)]",
      back: "bg-[#0F0E0C] text-[#FFF8F0]",
      dotF: "bg-[#0F0E0C]",
      dotB: "bg-[#FB4E2B]"
    }
  },
  j = ["left-[5px] top-[5px]", "right-[5px] top-[5px]", "bottom-[5px] left-[5px]", "bottom-[5px] right-[5px]"];
function Comp_V({
  children: e,
  href: s = "#contact",
  variant: n = "redOnDark",
  small: r = !1,
  type: a,
  onClick: i
}) {
  let Comp_L = b[n],
    Comp_O = r ? 50 : 62,
    Comp_C = r ? "text-[16px] min-[1200px]:text-[19px]" : "text-[19px] min-[1200px]:text-[22px]",
    Comp_D = "absolute inset-0 flex items-center justify-center gap-3 font-['Anton',sans-serif] uppercase tracking-[0.03em] [backface-visibility:hidden]",
    Comp_M = e => j.map(s => <i aria-hidden={!0} className={`absolute h-[5px] w-[5px] ${s} ${e}`} />),
    Comp_P = <React.Fragment>{<span aria-hidden={!0} className={`invisible flex h-full items-center gap-3 font-['Anton',sans-serif] uppercase tracking-[0.03em] ${Comp_C} ${r ? "px-7" : "px-9"}`}>{e}{<Comp_G />}</span>}{<span className="absolute inset-0 transition-transform duration-[650ms] ease-[cubic-bezier(0.65,0,0.35,1)] [transform-style:preserve-3d] [transform:translateZ(calc(var(--half)*-1))_rotateX(0deg)] group-hover:[transform:translateZ(calc(var(--half)*-1))_rotateX(90deg)] group-focus-visible:[transform:translateZ(calc(var(--half)*-1))_rotateX(90deg)]">{<span className={`${Comp_D} ${Comp_C} ${Comp_L.front}`} style={{
          transform: `translateZ(${Comp_O / 2}px)`
        }}>{Comp_M(Comp_L.dotF)}{e}{<Comp_G />}</span>}{<span className={`${Comp_D} ${Comp_C} ${Comp_L.back}`} style={{
          transform: `rotateX(-90deg) translateZ(${Comp_O / 2}px)`
        }}>{Comp_M(Comp_L.dotB)}{e}{<Comp_G className="-rotate-45" />}</span>}</span>}</React.Fragment>,
    Comp_X = "group relative inline-flex shrink-0 cursor-pointer outline-none [perspective:700px] transition-transform duration-200 active:scale-[0.97]",
    Comp_U = {
      height: Comp_O,
      "--half": `${Comp_O / 2}px`
    };
  return a ? <button type={a} onClick={i} className={Comp_X} style={Comp_U}>{Comp_P}</button> : <a href={s} onClick={i} className={Comp_X} style={Comp_U}>{Comp_P}</a>;
}
function Comp_W({
  children: e,
  className: s = ""
}) {
  let [n, r] = Comp_H(.3),
    a = Comp_D(),
    i = r || a,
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
            transform: i ? "rotate(0deg)" : "rotate(-45deg)",
            opacity: +!!i,
            transition: a ? "none" : `transform 700ms cubic-bezier(0.34,1.8,0.64,1) ${28 * s}ms, opacity 400ms ease ${28 * s}ms`
          }}>{e}</span>;
        })}</span>}{s < Comp_L.length - 1 ? " " : ""}</span>)}</p>;
}
export default function Section02_About() {
  return <Comp_U id="about" className="bg-[#F3EEE5] text-[#0F0E0C]" desktop={<Comp_O />} mobile={<Comp_C />} />;
}