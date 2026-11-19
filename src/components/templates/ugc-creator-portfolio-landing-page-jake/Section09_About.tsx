// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = [{
    title: "Brief",
    when: "Day 1",
    text: "You share the product, goals and must-says. I ask the annoying questions."
  }, {
    title: "Script",
    when: "Day 2",
    text: "Hooks, talking points and a shot list — approved by you before I film."
  }, {
    title: "Shoot",
    when: "Day 3–4",
    text: "Filmed at home, outdoors or in-store with natural light and real routines."
  }, {
    title: "Edit",
    when: "Day 4–5",
    text: "Fast cuts, captions, music and hook variations, ready for every platform."
  }, {
    title: "Delivery",
    when: "Day 5",
    text: "Final files in a shared folder, plus one round of revisions included."
  }];
function Comp_A(e) {
  let t = useRef(null),
    [r, n] = useState(0),
    [Comp_A, Comp_I] = useState("before");
  return useEffect(() => {
    let e = 0,
      s = () => {
        cancelAnimationFrame(e), e = requestAnimationFrame(() => {
          let e = t.current;
          if (!e) return;
          let s = e.getBoundingClientRect(),
            r = s.height - window.innerHeight;
          n(r > 0 ? Math.min(1, Math.max(0, -s.top / r)) : 0), Comp_I(s.top > 0 ? "before" : s.bottom < window.innerHeight ? "after" : "pinned");
        });
      };
    return s(), window.addEventListener("scroll", s, {
      passive: !0
    }), window.addEventListener("resize", s), () => {
      cancelAnimationFrame(e), window.removeEventListener("scroll", s), window.removeEventListener("resize", s);
    };
  }, []), [t, Math.min(e - 1, Math.floor(r * e)), r, Comp_A];
}
function Comp_I(e, t) {
  return "pinned" === e ? {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    height: t
  } : "after" === e ? {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: t
  } : {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: t
  };
}
function Comp_O() {
  let [e, t] = useState(() => window.innerHeight);
  return useEffect(() => {
    let e = () => t(window.innerHeight);
    return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_L({
  s: e,
  Comp_I: s,
  on: r,
  done: n
}) {
  return <div className={`flex h-full flex-col rounded-[28px] border-[1.5px] p-7 transition-[background-color,color,transform,border-color,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${r ? "-translate-y-4 scale-[1.04] border-[#111111] bg-[#111111] text-[#FDF8F5]" : n ? "border-[#111111]/20 bg-[#FDF8F5] text-[#111111] opacity-60" : "border-[#111111]/20 bg-[#FDF8F5] text-[#111111]"}`}>{<div className="flex items-start justify-between">{<span className={`${h} text-[88px] font-[800] leading-[0.8] text-[#FF5400]`}>{String(s + 1).padStart(2, "0")}</span>}{<span className={`rounded-full px-3 py-1 text-[13px] font-semibold transition-colors duration-500 ${r ? "bg-[#FF5400] text-[#111111]" : "bg-[#F8EEE8]"}`}>{n ? "✓ " : ""}{e.when}</span>}</div>}{<h3 className={`${h} mt-auto pt-8 text-[48px] font-[800] uppercase leading-none`}>{e.title}</h3>}{<p className={`mt-3 text-[16px] leading-[1.45] ${r ? "text-[#FDF8F5]/75" : "text-[#111111]/70"}`}>{e.text}</p>}</div>;
}
function Comp_C() {
  let [e, s, r, Comp_C] = Comp_A(n.length),
    Comp_D = Comp_U(),
    Comp_M = Comp_O(),
    Comp_F = Math.min(Comp_D / 1600, Comp_M / 840),
    b = Comp_D / 1600,
    v = Math.min(1, r * n.length / (n.length - .5));
  return <section ref={e} className="relative isolate overflow-hidden bg-[#F8EEE8]" style={{
    height: Comp_M * (1 + .7 * n.length)
  }}>{<Comp_G side="left" k={b} className="-z-10" />}{<Comp_G side="right" k={b} className="-z-10" />}{<div className="overflow-hidden" style={Comp_I(Comp_C, Comp_M)}>{<div className="absolute" style={{
        left: (Comp_D - 1600 * Comp_F) / 2,
        top: (Comp_M - 840 * Comp_F) / 2,
        width: 1600,
        height: 840,
        transform: `scale(${Comp_F})`,
        transformOrigin: "top left"
      }}>{<Comp_P style={Comp_X(80, 90, 360)}>{<Comp_J>Process</Comp_J>}{<p className="mt-4 text-[17px] leading-[1.45] text-[#111111]/70">Five simple steps, about five working days. Keep scrolling to walk through them.</p>}</Comp_P>}{<Comp_P delay={200} style={Comp_X(560, 60, 960)}>{<h2 className={`${h} text-[124px] font-[800] uppercase leading-[0.86]`}>How we’ll {<span className="text-[#FF5400]">work</span>}</h2>}</Comp_P>}{<div className="absolute" style={Comp_X(560, 196, 300)}>{<span className={`${h} text-[30px] font-[800] uppercase text-[#111111]/40`}>Step {<span className="text-[#FF5400]">{String(s + 1).padStart(2, "0")}</span>} / {String(n.length).padStart(2, "0")}</span>}</div>}{<div className="absolute rounded-full bg-[#111111]/15" style={Comp_X(90, 309, 1420, 4)} />}{<div className="absolute origin-left rounded-full bg-[#FF5400] transition-transform duration-300" style={{
          ...Comp_X(90, 309, 1420, 4),
          transform: `scaleX(${v})`
        }} />}{n.map((e, r) => <div key={r}>{<span className="absolute h-5 w-5 rounded-full border-[3px] border-[#111111] transition-[background-color,transform] duration-500" style={{
            ...Comp_X(80 + 293 * r + 24, 301),
            background: r <= s ? "#FF5400" : "#F8EEE8",
            transform: r === s ? "scale(1.4)" : "none"
          }} />}{<Comp_P delay={150 + 100 * r} style={Comp_X(80 + 293 * r, 360, 268, 400)}>{<Comp_L s={e} Comp_I={r} on={s === r} done={r < s} />}</Comp_P>}</div>)}</div>}</div>}</section>;
}
function Comp_D() {
  let [e, s,, r] = Comp_A(n.length),
    Comp_C = Comp_O();
  return <section ref={e} className="relative isolate overflow-hidden bg-[#F8EEE8]" style={{
    height: Comp_C * (1 + .7 * n.length)
  }}>{<Comp_G side="left" k={.42} className="-z-10" />}{<Comp_G side="right" k={.42} className="-z-10" />}{<div className="flex flex-col justify-center overflow-hidden px-5" style={Comp_I(r, Comp_C)}>{<Comp_J>Process</Comp_J>}{<h2 className={`${h} mt-3 text-[54px] font-[800] uppercase leading-[0.88]`}>How we’ll {<span className="text-[#FF5400]">work</span>}</h2>}{<div className="mt-6 flex gap-1.5">{n.map((e, r) => <span key={r} className="h-1.5 flex-1 rounded-full transition-colors duration-500" style={{
          background: r <= s ? "#FF5400" : "rgba(17,17,17,0.15)"
        }} />)}</div>}{<div className="relative mt-6 h-[300px]">{n.map((e, r) => {
          let Comp_A = r - s;
          return <div key={r} className="absolute inset-0" style={{
            transform: 0 === Comp_A ? "none" : Comp_A < 0 ? "translateY(-40px) scale(0.92)" : `translateY(${18 * Comp_A}px) scale(${1 - .04 * Comp_A})`,
            opacity: Comp_A < 0 || Comp_A > 2 ? 0 : 1,
            zIndex: n.length - Math.abs(Comp_A),
            transition: "transform 700ms cubic-bezier(0.16,1,0.3,1), opacity 500ms ease"
          }}>{<Comp_L s={e} Comp_I={r} on={0 === Comp_A} done={!1} />}</div>;
        })}</div>}</div>}</section>;
}
let h = "font-['MD_Nichrome','Bricolage_Grotesque',sans-serif] [font-stretch:75%]";
function Comp_U() {
  let e = () => "u" < typeof document ? 1600 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_X(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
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
  let Comp_I = Comp_U() >= 768;
  return <div id={Comp_A} className="font-['Neue_Montreal','Inter_Tight',sans-serif] text-[#111111] antialiased">{Comp_I ? e : n}</div>;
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
  let [Comp_I, Comp_O] = function (e = .15) {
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
    Comp_C = Comp_L || Comp_O,
    Comp_D = e => `${e} 1100ms cubic-bezier(0.16,1,0.3,1) ${r}ms`;
  return <div ref={Comp_I} className={n} style={{
    ...Comp_A,
    opacity: +!!Comp_C,
    transform: Comp_C ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_C ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : [Comp_D("opacity"), Comp_D("transform"), Comp_D("filter")].join(", ")
  }}>{e}</div>;
}
function Comp_G({
  side: e,
  k: r = 1,
  stroke: n = "#FF5400",
  className: Comp_A = ""
}) {
  let Comp_I = 640 / (2 * Math.PI),
    Comp_O = 1.7 * Comp_I,
    Comp_L = useRef(null),
    Comp_C = Comp_F(),
    [Comp_D, h] = useState({
      top: 0,
      h: 0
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
          h(e => Math.abs(e.top - Comp_A) > .5 || Math.abs(e.h - t) > .5 ? {
            top: Comp_A,
            h: t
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
      if (!Comp_D.h) return null;
      let t = "left" === e ? 0 : Math.PI,
        s = "left" === e ? 1 : -1,
        r = (Comp_D.top - 2 * Comp_O) / Comp_I,
        n = (Comp_D.top + Comp_D.h + 2 * Comp_O) / Comp_I,
        Comp_A = Math.ceil((n - r) * 24),
        Comp_L = "",
        Comp_C = [],
        h = [],
        Comp_U = 0,
        Comp_X = 0,
        Comp_M = 0;
      for (let e = 0; e <= Comp_A; e++) {
        let Comp_F = r + (n - r) * e / Comp_A,
          Comp_P = 162 + 140 * s * Math.sin(Comp_F + t),
          Comp_G = Comp_I * Comp_F - Comp_O * Math.sin(Comp_F) - Comp_D.top;
        e && (Comp_U += Math.hypot(Comp_P - Comp_X, Comp_G - Comp_M)), Comp_X = Comp_P, Comp_M = Comp_G, h.push(Comp_U), Comp_C.push(Comp_I * Comp_F), Comp_L += `${e ? "L" : "M"}${Comp_P.toFixed(1)} ${Comp_G.toFixed(1)}`;
      }
      return {
        Comp_D: Comp_L,
        base: Comp_C,
        cum: h,
        len: Comp_U
      };
    }, [Comp_D, e, 324, Comp_I, Comp_O]),
    Comp_P = 1;
  if (Comp_M && !Comp_C) {
    let e = Comp_M.base.findIndex(e => e >= Comp_U);
    Comp_P = e < 0 ? 1 : Comp_M.cum[e] / Comp_M.len;
  }
  return <svg ref={Comp_L} aria-hidden={!0} className={`pointer-events-none absolute top-0 ${Comp_A}`} style={{
    width: 324 * r,
    height: "100%",
    [e]: -324 * r / 2
  }} viewBox={`0 0 324 ${Comp_D.h || 1}`} preserveAspectRatio="none" fill="none">{Comp_M && <path d={Comp_M.Comp_D} pathLength={1} stroke={n} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" style={{
      strokeDasharray: 1,
      strokeDashoffset: 1 - Comp_P
    }} />}</svg>;
}
function Comp_J({
  children: e,
  className: s = ""
}) {
  return <span className={`block text-[14px] font-semibold uppercase tracking-[0.04em] ${s}`}>{e}</span>;
}
export default function Section09_About() {
  return <Comp_M id="process" desktop={<Comp_C />} mobile={<Comp_D />} />;
}