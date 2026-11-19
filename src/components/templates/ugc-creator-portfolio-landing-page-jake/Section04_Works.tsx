// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = [{
    name: "GlowLab",
    logo: "",
    style: "font-['Bricolage_Grotesque'] font-[800] tracking-[-0.04em]"
  }, {
    name: "petal pop",
    logo: "",
    style: "font-['Bricolage_Grotesque'] font-[500] italic lowercase"
  }, {
    name: "KŌRA SKIN",
    logo: "",
    style: "font-['Inter_Tight'] font-[600] tracking-[0.28em] text-[0.62em]"
  }, {
    name: "Mellow",
    logo: "",
    style: "font-['Bricolage_Grotesque'] font-[400] [font-stretch:75%] uppercase tracking-[0.06em]"
  }, {
    name: "lumi.",
    logo: "",
    style: "font-['Bricolage_Grotesque'] font-[700] lowercase"
  }, {
    name: "Fern Home",
    logo: "",
    style: "font-['Inter_Tight'] font-[500] tracking-[-0.02em]"
  }, {
    name: "SORA TEA",
    logo: "",
    style: "font-['Bricolage_Grotesque'] font-[800] [font-stretch:75%] tracking-[0.04em]"
  }, {
    name: "Daybreak",
    logo: "",
    style: "font-['Bricolage_Grotesque'] font-[600] italic"
  }, {
    name: "ŪNA beauty",
    logo: "",
    style: "font-['Inter_Tight'] font-[600] uppercase tracking-[0.14em] text-[0.62em]"
  }, {
    name: "Bloom & Co.",
    logo: "",
    style: "font-['Bricolage_Grotesque'] font-[500] tracking-[-0.03em]"
  }];
function Comp_A({
  Comp_B: e,
  mobile: s = !1
}) {
  return <div className={`group mr-4 grid shrink-0 place-items-center rounded-[24px] border-[1.5px] border-[#111111]/15 bg-[#FDF8F5] text-[#111111] transition-colors duration-300 hover:border-[#FF5400] hover:bg-[#FF5400] hover:text-[#FDF8F5] ${s ? "h-[84px] w-[180px] text-[26px]" : "h-[132px] w-[300px] text-[42px]"}`}>{e.logo ? <img src={e.logo} alt={e.name} className="max-h-[46%] max-w-[64%] object-contain" /> : <span className={`${e.style} leading-none transition-transform duration-500 group-hover:scale-110`}>{e.name}</span>}</div>;
}
let i = n.slice(0, 5),
  o = n.slice(5);
function Comp_L() {
  return <Comp_X height={720} className="bg-[#FDF8F5]">{<Comp_G side="left" className="-z-10" />}{<Comp_G side="right" className="-z-10" />}{<Comp_P style={Comp_U(80, 130, 360)}>{<Comp_B>Brands I’ve worked with</Comp_B>}</Comp_P>}{<Comp_P delay={200} style={Comp_U(560, 100, 960)}>{<h2 className={`${d} text-[124px] font-[800] uppercase leading-[0.86]`}>40+ brands{<br />}{<span className="text-[#FF5400]">keep coming back</span>}</h2>}</Comp_P>}{<div style={Comp_U(0, 360, 1600)}>{<Comp_J copies={3} duration={38e3}>{i.map((e, idx) => <Comp_A key={idx} Comp_B={e} />)}</Comp_J>}{<Comp_J copies={3} duration={38e3} reverse={!0} className="mt-4">{o.map((e, idx) => <Comp_A key={idx} Comp_B={e} />)}</Comp_J>}</div>}</Comp_X>;
}
function Comp_C() {
  return <section className="isolate overflow-hidden relative bg-[#FDF8F5] py-20">{<Comp_G side="left" k={.42} className="-z-10" />}{<Comp_G side="right" k={.42} className="-z-10" />}{<Comp_P className="px-5">{<Comp_B>Brands I’ve worked with</Comp_B>}{<h2 className={`${d} mt-3 text-[54px] font-[800] uppercase leading-[0.88]`}>40+ brands {<span className="text-[#FF5400]">keep coming back</span>}</h2>}</Comp_P>}{<div className="mt-8">{<Comp_J copies={3} duration={3e4}>{i.map((e, idx) => <Comp_A key={idx} Comp_B={e} mobile={!0} />)}</Comp_J>}{<Comp_J copies={3} duration={3e4} reverse={!0} className="mt-3">{o.map((e, idx) => <Comp_A key={idx} Comp_B={e} mobile={!0} />)}</Comp_J>}</div>}</section>;
}
let d = "font-['MD_Nichrome','Bricolage_Grotesque',sans-serif] [font-stretch:75%]";
function Comp_H() {
  let e = () => "u" < typeof document ? 1600 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_U(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_X({
  height: e,
  className: s = "",
  children: r
}) {
  let n = Comp_H() / 1600;
  return <section className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{r}</div>}</section>;
}
function Comp_M({
  desktop: e,
  mobile: n,
  id: Comp_A
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let i = Comp_H() >= 768;
  return <div id={Comp_A} className="font-['Neue_Montreal','Inter_Tight',sans-serif] text-[#111111] antialiased">{i ? e : n}</div>;
}
function Comp_F() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = useState(() => window.matchMedia(e).matches);
  return useEffect(() => {
    let t = window.matchMedia(e),
      s = () => r(t.matches);
    return t.addEventListener("change", s), () => t.removeEventListener("change", s);
  }, []), t;
}
function Comp_P({
  children: e,
  delay: r = 0,
  className: n = "",
  style: Comp_A
}) {
  let [i, o] = function (e = .15) {
      let t = useRef(null),
        [r, n] = useState(!1);
      return useEffect(() => {
        let s = t.current;
        if (!s) return;
        let r = new IntersectionObserver(([e]) => n(e.isIntersecting), {
          threshold: e
        });
        return r.observe(s), () => r.disconnect();
      }, [e]), [t, r];
    }(.15),
    Comp_L = Comp_F(),
    Comp_C = Comp_L || o,
    d = e => `${e} 1100ms cubic-bezier(0.16,1,0.3,1) ${r}ms`;
  return <div ref={i} className={n} style={{
    ...Comp_A,
    opacity: +!!Comp_C,
    transform: Comp_C ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_C ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : [d("opacity"), d("transform"), d("filter")].join(", ")
  }}>{e}</div>;
}
function Comp_G({
  side: e,
  k: r = 1,
  stroke: n = "#FF5400",
  className: Comp_A = ""
}) {
  let i = 640 / (2 * Math.PI),
    o = 1.7 * i,
    Comp_L = useRef(null),
    Comp_C = Comp_F(),
    [d, Comp_H] = useState({
      top: 0,
      Comp_H: 0
    }),
    [Comp_U, Comp_X] = useState(0);
  useEffect(() => {
    let e = 0,
      t = () => {
        cancelAnimationFrame(e), e = requestAnimationFrame(() => {
          let e = Comp_L.current;
          if (!e) return;
          let t = e.clientHeight / r;
          if (!t) return;
          let s = e.getBoundingClientRect(),
            n = s.height / t,
            Comp_A = (s.top + window.scrollY) / n;
          Comp_H(e => Math.abs(e.top - Comp_A) > .5 || Math.abs(e.Comp_H - t) > .5 ? {
            top: Comp_A,
            Comp_H: t
          } : e), Comp_X((window.scrollY + .8 * window.innerHeight) / n);
        });
      };
    t();
    let s = new ResizeObserver(t);
    return Comp_L.current && s.observe(Comp_L.current), window.addEventListener("scroll", t, {
      passive: !0
    }), window.addEventListener("resize", t), () => {
      cancelAnimationFrame(e), s.disconnect(), window.removeEventListener("scroll", t), window.removeEventListener("resize", t);
    };
  }, [r]);
  let Comp_M = useMemo(() => {
      if (!d.Comp_H) return null;
      let t = "left" === e ? 0 : Math.PI,
        s = "left" === e ? 1 : -1,
        r = (d.top - 2 * o) / i,
        n = (d.top + d.Comp_H + 2 * o) / i,
        Comp_A = Math.ceil((n - r) * 24),
        Comp_L = "",
        Comp_C = [],
        Comp_H = [],
        Comp_U = 0,
        Comp_X = 0,
        Comp_M = 0;
      for (let e = 0; e <= Comp_A; e++) {
        let Comp_F = r + (n - r) * e / Comp_A,
          Comp_P = 162 + 140 * s * Math.sin(Comp_F + t),
          Comp_G = i * Comp_F - o * Math.sin(Comp_F) - d.top;
        e && (Comp_U += Math.hypot(Comp_P - Comp_X, Comp_G - Comp_M)), Comp_X = Comp_P, Comp_M = Comp_G, Comp_H.push(Comp_U), Comp_C.push(i * Comp_F), Comp_L += `${e ? "L" : "M"}${Comp_P.toFixed(1)} ${Comp_G.toFixed(1)}`;
      }
      return {
        d: Comp_L,
        base: Comp_C,
        cum: Comp_H,
        len: Comp_U
      };
    }, [d, e, 324, i, o]),
    Comp_P = 1;
  if (Comp_M && !Comp_C) {
    let e = Comp_M.base.findIndex(e => e >= Comp_U);
    Comp_P = e < 0 ? 1 : Comp_M.cum[e] / Comp_M.len;
  }
  return <svg ref={Comp_L} aria-hidden={!0} className={`pointer-events-none absolute top-0 ${Comp_A}`} style={{
    width: 324 * r,
    height: "100%",
    [e]: -324 * r / 2
  }} viewBox={`0 0 324 ${d.Comp_H || 1}`} preserveAspectRatio="none" fill="none">{Comp_M && <path d={Comp_M.d} pathLength={1} stroke={n} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" style={{
      strokeDasharray: 1,
      strokeDashoffset: 1 - Comp_P
    }} />}</svg>;
}
function Comp_J({
  children: e,
  copies: r = 4,
  duration: n = 3e4,
  reverse: Comp_A = !1,
  className: i = ""
}) {
  let o = useRef(null),
    Comp_L = Comp_F();
  return useEffect(() => {
    let e = o.current;
    if (!e || Comp_L) return;
    let t = e.animate([{
        transform: "translateX(0)"
      }, {
        transform: `translateX(-${100 / r}%)`
      }], {
        duration: n,
        iterations: 1 / 0,
        easing: "linear",
        direction: Comp_A ? "reverse" : "normal"
      }),
      s = () => t.pause(),
      i = () => t.play();
    return e.addEventListener("mouseenter", s), e.addEventListener("mouseleave", i), () => {
      t.cancel(), e.removeEventListener("mouseenter", s), e.removeEventListener("mouseleave", i);
    };
  }, [r, n, Comp_A, Comp_L]), <div className={`overflow-hidden ${i}`}>{<div ref={o} className="flex w-max">{Array.from({
        length: r
      }, (s, r) => <div className="flex shrink-0" aria-hidden={r > 0}>{e}</div>)}</div>}</div>;
}
function Comp_B({
  children: e,
  className: s = ""
}) {
  return <span className={`block text-[14px] font-semibold uppercase tracking-[0.04em] ${s}`}>{e}</span>;
}
export default function Section04_Works() {
  return <Comp_M id="brands" desktop={<Comp_L />} mobile={<Comp_C />} />;
}