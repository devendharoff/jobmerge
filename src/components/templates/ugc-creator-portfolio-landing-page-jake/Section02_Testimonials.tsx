// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = [{
    text: "Skincare nerd",
    rotate: -7,
    left: 1010,
    top: 300
  }, {
    text: "Hook obsessed",
    rotate: 6,
    left: 300,
    top: 540
  }, {
    text: "Camera-ready, always",
    rotate: -4,
    left: 960,
    top: 730
  }],
  a = ["Beauty", "Skincare", "Haircare", "Fashion", "Home & lifestyle", "Wellness"];
function Comp_I({
  className: e = "",
  style: r
}) {
  let [n, a] = function (e = .85, t = .4) {
      let r = useRef(null),
        [n, a] = useState(0);
      return useEffect(() => {
        let s = 0,
          n = () => {
            cancelAnimationFrame(s), s = requestAnimationFrame(() => {
              let s = r.current;
              if (!s) return;
              let n = s.getBoundingClientRect(),
                Comp_I = window.innerHeight;
              a(Math.min(1, Math.max(0, (Comp_I * e - n.top) / (n.height + Comp_I * (e - t)))));
            });
          };
        return n(), window.addEventListener("scroll", n, {
          passive: !0
        }), window.addEventListener("resize", n), () => {
          cancelAnimationFrame(s), window.removeEventListener("scroll", n), window.removeEventListener("resize", n);
        };
      }, [e, t]), [r, n];
    }(.82, .5),
    Comp_O = Comp_M(),
    Comp_L = "I’m Jake, a UGC creator from Dhaka making beauty, skincare and lifestyle videos that feel like a friend’s recommendation, not an ad. Brands choose me for hooks that stop the scroll, honest reviews that build trust, and edits that are ready to run.".split(" "),
    c = Comp_O ? Comp_L.length + 3 : Math.round(a * (Comp_L.length + 3));
  return <p ref={n} className={e} style={r}>{Comp_L.map((e, s) => <span key={s} style={{
      color: s < c - 3 ? "#111111" : s < c ? "#FF5400" : "rgba(255,84,0,0.38)",
      transition: "color 300ms ease"
    }}>{e} </span>)}</p>;
}
function Comp_O() {
  return <Comp_U height={1e3} className="bg-[#FDF8F5]">{<Comp_J side="left" className="-z-10" />}{<Comp_J side="right" className="-z-10" />}{<Comp_P style={Comp_H(0, 150, 1600)} className="text-center">{<Comp_B>A bit about me</Comp_B>}</Comp_P>}{<Comp_I className={`${c} text-center font-[700] tracking-[-0.01em]`} style={{
      ...Comp_H(170, 210, 1260),
      fontSize: 82,
      lineHeight: "88px"
    }} />}{n.map((e, s) => <Comp_G key={s} rotate={e.rotate} tone="orange" delay={300 + 150 * s} className="text-[22px] shadow-[0_0_0_4px_#FDF8F5]" style={Comp_H(e.left, e.top)}>{e.text}</Comp_G>)}{<div className="flex justify-center gap-3" style={Comp_H(0, 840, 1600)}>{a.map((e, s) => <Comp_P key={s} delay={90 * s}>{<span className="inline-block rounded-full border-[1.5px] border-[#111111] px-5 py-2.5 text-[16px] font-medium transition-colors duration-300 hover:bg-[#111111] hover:text-[#FDF8F5]">{e}</span>}</Comp_P>)}</div>}</Comp_U>;
}
function Comp_L() {
  return <section className="isolate overflow-hidden relative bg-[#FDF8F5] px-5 py-20 text-center">{<Comp_J side="left" k={.42} className="-z-10" />}{<Comp_J side="right" k={.42} className="-z-10" />}{<Comp_P>{<Comp_B>A bit about me</Comp_B>}</Comp_P>}{<Comp_I className={`${c} mt-6 text-[38px] font-[700] leading-[1.05] tracking-[-0.01em]`} />}{<div className="mt-6 flex flex-wrap justify-center gap-2">{n.map((e, s) => <Comp_G key={s} rotate={e.rotate / 2} tone="orange" delay={120 * s} className="text-[14px]">{e.text}</Comp_G>)}</div>}{<div className="mt-8 flex flex-wrap justify-center gap-2">{a.map((e, s) => <span key={s} className="rounded-full border-[1.5px] border-[#111111] px-4 py-2 text-[14px] font-medium">{e}</span>)}</div>}</section>;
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
  children: e,
  rotate: r = 0,
  tone: n = "dark",
  delay: a = 0,
  className: Comp_I = "",
  style: Comp_O
}) {
  let [Comp_L, c] = Comp_F(.2),
    Comp_D = Comp_M(),
    Comp_H = (e, t, s = 0, n = 0) => `translateY(${s}px) rotate(${r + n}deg) scale(${e}, ${t})`,
    Comp_U = e => e.animate([{
      transform: Comp_H(1, 1)
    }, {
      transform: Comp_H(1.12, .84, 4),
      offset: .18
    }, {
      transform: Comp_H(.9, 1.12, -26, -3),
      offset: .45
    }, {
      transform: Comp_H(1.14, .86, 2, 2),
      offset: .7
    }, {
      transform: Comp_H(.96, 1.05, -3),
      offset: .85
    }, {
      transform: Comp_H(1, 1)
    }], {
      duration: 900,
      easing: "ease-out"
    });
  return useEffect(() => {
    let e = Comp_L.current;
    if (!e || Comp_D) return;
    if (!c) {
      e.getAnimations().forEach(e => e.cancel()), e.style.opacity = "0";
      return;
    }
    e.style.opacity = "1";
    let t = e.animate([{
        transform: Comp_H(.3, .3, 70, -18),
        opacity: 0
      }, {
        transform: Comp_H(1.22, .78, -22, 4),
        opacity: 1,
        offset: .35
      }, {
        transform: Comp_H(.86, 1.16, 8, -2),
        offset: .55
      }, {
        transform: Comp_H(1.08, .92, -6),
        offset: .72
      }, {
        transform: Comp_H(.97, 1.03, 0),
        offset: .87
      }, {
        transform: Comp_H(1, 1),
        opacity: 1
      }], {
        duration: 1100,
        delay: a,
        easing: "ease-out",
        fill: "backwards"
      }),
      s = 0,
      r = () => {
        s = window.setTimeout(() => {
          Comp_U(e), r();
        }, 3800 + 2600 * Math.random());
      };
    t.onfinish = r;
    let n = () => Comp_U(e);
    return e.addEventListener("mouseenter", n), () => {
      window.clearTimeout(s), e.removeEventListener("mouseenter", n);
    };
  }, [c, Comp_D]), <span ref={Comp_L} className={`inline-block cursor-default whitespace-nowrap rounded-full px-[1.1em] py-[0.6em] font-medium leading-none ${{
    dark: "bg-[#111111] text-[#FDF8F5]",
    orange: "bg-[#FF5400] text-[#FDF8F5]",
    cream: "bg-[#FDF8F5] text-[#111111]"
  }[n]} ${Comp_I}`} style={{
    ...Comp_O,
    opacity: +!!Comp_D,
    transform: Comp_H(1, 1),
    willChange: "transform"
  }}>{e}</span>;
}
function Comp_J({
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
function Comp_B({
  children: e,
  className: s = ""
}) {
  return <span className={`block text-[14px] font-semibold uppercase tracking-[0.04em] ${s}`}>{e}</span>;
}
export default function Section02_Testimonials() {
  return <Comp_X id="about" desktop={<Comp_O />} mobile={<Comp_L />} />;
}