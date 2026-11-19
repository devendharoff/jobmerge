// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = [{
    value: 12,
    decimals: 0,
    prefix: "",
    suffix: "M+",
    label: "Organic views",
    note: "across TikTok & Reels"
  }, {
    value: 3.8,
    decimals: 1,
    prefix: "",
    suffix: "%",
    label: "Average CTR",
    note: "on paid Meta ads"
  }, {
    value: 4.2,
    decimals: 1,
    prefix: "",
    suffix: "x",
    label: "Best ROAS",
    note: "GlowLab serum launch"
  }, {
    value: 9.4,
    decimals: 1,
    prefix: "",
    suffix: "%",
    label: "Engagement rate",
    note: "average, last 90 days"
  }],
  a = ["GlowLab · +212% add-to-carts", "Mellow · 2.1M views on one hook", "Kōra Skin · CPA down 38%", "Petal Pop · sold out in 9 days", "Daybreak · 4 ads still running"];
function Comp_I({
  s: e,
  mobile: s = !1
}) {
  return <div className="group h-full rounded-[28px] bg-[#FDF8F5] p-7 text-[#111111] transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:bg-[#111111] hover:text-[#FDF8F5]">{<div className={`${c} font-[800] leading-[0.9] text-[#FF5400] ${s ? "text-[64px]" : "text-[112px]"}`}>{<Comp_W value={e.value} decimals={e.decimals} prefix={e.prefix} suffix={e.suffix} />}</div>}{<div className="mt-4 text-[20px] font-semibold">{e.label}</div>}{<div className="mt-1 text-[15px] opacity-60">{e.note}</div>}</div>;
}
function Comp_O() {
  return <Comp_U height={1e3} className="bg-[#FDF8F5]">{<Comp_G side="left" className="-z-10" />}{<Comp_G side="right" className="-z-10" />}{<div className="absolute overflow-hidden rounded-[44px] bg-[#FF5400] text-[#FDF8F5]" style={Comp_H(40, 60, 1520, 880)}>{<Comp_V d="M-30 700C120 520 330 640 260 470S20 260 150 180 380 220 330 60" stroke="#FDF8F5" width={18} className="opacity-25" style={Comp_H(1130, -40, 400, 800)} />}{<Comp_P style={Comp_H(60, 90, 360)}>{<Comp_B>Results</Comp_B>}{<p className="mt-4 text-[17px] leading-[1.45] text-[#FDF8F5]/80">Pretty videos are nice. Videos that move numbers are better.</p>}</Comp_P>}{<Comp_P delay={200} style={Comp_H(520, 60, 900)}>{<h2 className={`${c} text-[124px] font-[800] uppercase leading-[0.86]`}>Numbers brands care about</h2>}</Comp_P>}{n.map((e, s) => <Comp_P key={s} delay={200 + 110 * s} style={Comp_H(60 + 356 * s, 380, 336, 300)}>{<Comp_I s={e} />}</Comp_P>)}{<div style={Comp_H(0, 750, 1520)}>{<Comp_J copies={3} duration={32e3}>{a.map((e, s) => <span key={s} className="mr-4 flex items-center gap-3 rounded-full border-[1.5px] border-[#FDF8F5]/60 px-6 py-3 text-[18px] font-medium">{<F className="h-4 w-4" />}{e}</span>)}</Comp_J>}</div>}</div>}</Comp_U>;
}
function Comp_L() {
  return <section className="isolate overflow-hidden relative bg-[#FDF8F5] px-3 py-10">{<Comp_G side="left" k={.42} className="-z-10" />}{<Comp_G side="right" k={.42} className="-z-10" />}{<div className="relative overflow-hidden rounded-[32px] bg-[#FF5400] px-5 py-14 text-[#FDF8F5]">{<Comp_P>{<Comp_B>Results</Comp_B>}{<h2 className={`${c} mt-3 text-[54px] font-[800] uppercase leading-[0.88]`}>Numbers brands care about</h2>}</Comp_P>}{<div className="mt-8 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">{n.map((e, s) => <Comp_P key={s} delay={90 * s}>{<Comp_I s={e} mobile={!0} />}</Comp_P>)}</div>}{<div className="-mx-5 mt-8">{<Comp_J copies={3} duration={26e3}>{a.map((e, s) => <span key={s} className="mr-3 flex items-center gap-2 rounded-full border-[1.5px] border-[#FDF8F5]/60 px-4 py-2 text-[14px] font-medium">{<F className="h-3 w-3" />}{e}</span>)}</Comp_J>}</div>}</div>}</section>;
}
let c = "font-['MD_Nichrome','Bricolage_Grotesque',sans-serif] [font-stretch:75%]";
function Comp_D() {
  let e = () => "u" < typeof document ? 1600 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_H(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_U({
  height: e,
  className: s = "",
  children: r
}) {
  let n = Comp_D() / 1600;
  return <section className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{r}</div>}</section>;
}
function Comp_X({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_I = Comp_D() >= 768;
  return <div id={a} className="font-['Neue_Montreal','Inter_Tight',sans-serif] text-[#111111] antialiased">{Comp_I ? e : n}</div>;
}
function Comp_M() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = useState(() => window.matchMedia(e).matches);
  return useEffect(() => {
    let t = window.matchMedia(e),
      s = () => r(t.matches);
    return t.addEventListener("change", s), () => t.removeEventListener("change", s);
  }, []), t;
}
function Comp_F(e = .15) {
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
}
function Comp_P({
  children: e,
  delay: s = 0,
  className: r = "",
  style: n
}) {
  let [a, Comp_I] = Comp_F(.15),
    Comp_O = Comp_M(),
    Comp_L = Comp_O || Comp_I,
    c = e => `${e} 1100ms cubic-bezier(0.16,1,0.3,1) ${s}ms`;
  return <div ref={a} className={r} style={{
    ...n,
    opacity: +!!Comp_L,
    transform: Comp_L ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_L ? "none" : "blur(12px)",
    transition: Comp_O ? "none" : [c("opacity"), c("transform"), c("filter")].join(", ")
  }}>{e}</div>;
}
function Comp_G({
  side: e,
  k: r = 1,
  stroke: n = "#FF5400",
  className: a = ""
}) {
  let Comp_I = 640 / (2 * Math.PI),
    Comp_O = 1.7 * Comp_I,
    Comp_L = useRef(null),
    c = Comp_M(),
    [Comp_D, Comp_H] = useState({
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
            a = (s.top + window.scrollY) / n;
          Comp_H(e => Math.abs(e.top - a) > .5 || Math.abs(e.Comp_H - t) > .5 ? {
            top: a,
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
  let Comp_F = useMemo(() => {
      if (!Comp_D.Comp_H) return null;
      let t = "left" === e ? 0 : Math.PI,
        s = "left" === e ? 1 : -1,
        r = (Comp_D.top - 2 * Comp_O) / Comp_I,
        n = (Comp_D.top + Comp_D.Comp_H + 2 * Comp_O) / Comp_I,
        a = Math.ceil((n - r) * 24),
        Comp_L = "",
        c = [],
        Comp_H = [],
        Comp_U = 0,
        Comp_X = 0,
        Comp_M = 0;
      for (let e = 0; e <= a; e++) {
        let Comp_F = r + (n - r) * e / a,
          Comp_P = 162 + 140 * s * Math.sin(Comp_F + t),
          Comp_G = Comp_I * Comp_F - Comp_O * Math.sin(Comp_F) - Comp_D.top;
        e && (Comp_U += Math.hypot(Comp_P - Comp_X, Comp_G - Comp_M)), Comp_X = Comp_P, Comp_M = Comp_G, Comp_H.push(Comp_U), c.push(Comp_I * Comp_F), Comp_L += `${e ? "L" : "M"}${Comp_P.toFixed(1)} ${Comp_G.toFixed(1)}`;
      }
      return {
        Comp_D: Comp_L,
        base: c,
        cum: Comp_H,
        len: Comp_U
      };
    }, [Comp_D, e, 324, Comp_I, Comp_O]),
    Comp_P = 1;
  if (Comp_F && !c) {
    let e = Comp_F.base.findIndex(e => e >= Comp_U);
    Comp_P = e < 0 ? 1 : Comp_F.cum[e] / Comp_F.len;
  }
  return <svg ref={Comp_L} aria-hidden={!0} className={`pointer-events-none absolute top-0 ${a}`} style={{
    width: 324 * r,
    height: "100%",
    [e]: -324 * r / 2
  }} viewBox={`0 0 324 ${Comp_D.Comp_H || 1}`} preserveAspectRatio="none" fill="none">{Comp_F && <path d={Comp_F.Comp_D} pathLength={1} stroke={n} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" style={{
      strokeDasharray: 1,
      strokeDashoffset: 1 - Comp_P
    }} />}</svg>;
}
function Comp_J({
  children: e,
  copies: r = 4,
  duration: n = 3e4,
  reverse: a = !1,
  className: Comp_I = ""
}) {
  let Comp_O = useRef(null),
    Comp_L = Comp_M();
  return useEffect(() => {
    let e = Comp_O.current;
    if (!e || Comp_L) return;
    let t = e.animate([{
        transform: "translateX(0)"
      }, {
        transform: `translateX(-${100 / r}%)`
      }], {
        duration: n,
        iterations: 1 / 0,
        easing: "linear",
        direction: a ? "reverse" : "normal"
      }),
      s = () => t.pause(),
      Comp_I = () => t.play();
    return e.addEventListener("mouseenter", s), e.addEventListener("mouseleave", Comp_I), () => {
      t.cancel(), e.removeEventListener("mouseenter", s), e.removeEventListener("mouseleave", Comp_I);
    };
  }, [r, n, a, Comp_L]), <div className={`overflow-hidden ${Comp_I}`}>{<div ref={Comp_O} className="flex w-max">{Array.from({
        length: r
      }, (s, r) => <div className="flex shrink-0" aria-hidden={r > 0}>{e}</div>)}</div>}</div>;
}
function Comp_B({
  children: e,
  className: s = ""
}) {
  return <span className={`block text-[14px] font-semibold uppercase tracking-[0.04em] ${s}`}>{e}</span>;
}
function Comp_V({
  Comp_D: e,
  className: s = "",
  stroke: r = "#FF5400",
  width: n = 22,
  style: a
}) {
  let [Comp_I, Comp_O] = Comp_F(.05),
    Comp_L = Comp_M();
  return <svg ref={Comp_I} className={`pointer-events-none ${s}`} style={a} viewBox="0 0 400 800" fill="none" aria-hidden={!0}>{<path d={e} pathLength={1} stroke={r} strokeWidth={n} strokeLinecap="round" style={{
      strokeDasharray: 1,
      strokeDashoffset: +!(Comp_L || Comp_O),
      transition: Comp_L ? "none" : "stroke-dashoffset 2400ms cubic-bezier(0.65,0,0.35,1)"
    }} />}</svg>;
}
function Comp_W({
  value: e,
  decimals: r = 0,
  prefix: n = "",
  suffix: a = ""
}) {
  let [Comp_I, Comp_O] = Comp_F(.3),
    Comp_L = Comp_M(),
    [c, Comp_D] = useState(0);
  return useEffect(() => {
    if (Comp_L) return Comp_D(e);
    if (!Comp_O) return Comp_D(0);
    let t = 0,
      s = performance.now(),
      r = n => {
        let a = Math.min(1, (n - s) / 1800);
        Comp_D(e * (1 - Math.pow(1 - a, 4))), a < 1 && (t = requestAnimationFrame(r));
      };
    return t = requestAnimationFrame(r), () => cancelAnimationFrame(t);
  }, [Comp_O, Comp_L, e]), <span ref={Comp_I} className="tabular-nums">{n}{c.toFixed(r)}{a}</span>;
}
function F({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" className={e} aria-hidden={!0}>{<path d="M12 2.5c.6 4.7 4.8 8.9 9.5 9.5-4.7.6-8.9 4.8-9.5 9.5-.6-4.7-4.8-8.9-9.5-9.5 4.7-.6 8.9-4.8 9.5-9.5Z" fill="currentColor" />}</svg>;
}
export default function Section06_About() {
  return <Comp_X id="results" desktop={<Comp_O />} mobile={<Comp_L />} />;
}