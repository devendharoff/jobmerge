// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = "#contact",
  a = [{
    name: "Starter",
    price: "$250",
    per: "per project",
    blurb: "Test the waters with one scroll-stopping video.",
    features: ["1 UGC video (up to 45s)", "2 hook variations", "30-day organic usage", "1 round of revisions", "Delivered in 5 days"]
  }, {
    name: "Standard",
    price: "$650",
    per: "per project",
    blurb: "The sweet spot for brands running paid social.",
    features: ["3 UGC videos", "3 hooks per video", "Raw footage included", "90-day paid usage", "2 rounds of revisions"]
  }, {
    name: "Premium",
    price: "$1,200",
    per: "per project",
    blurb: "A full content drop for launches and big campaigns.",
    features: ["5 UGC videos + 10 photos", "5 hooks per video", "Voiceover + raw footage", "6-month paid usage & whitelisting", "Priority 4-day delivery"]
  }];
function Comp_I({
  pk: e,
  on: s,
  Comp_I: r,
  onHover: a
}) {
  return <div onMouseEnter={() => a(r)} onFocus={() => a(r)} className={`relative flex h-full flex-col rounded-[32px] border-[1.5px] p-9 transition-[background-color,color,transform,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${s ? "-translate-y-3 border-[#FF5400] bg-[#FF5400] text-[#FDF8F5]" : "border-[#111111]/20 bg-[#FDF8F5] text-[#111111]"}`}>{1 === r && <Comp_G rotate={6} className="absolute -top-5 right-8 text-[15px]">Most booked</Comp_G>}{<div className="flex items-baseline justify-between">{<h3 className={`${c} text-[52px] font-[800] uppercase leading-none`}>{e.name}</h3>}</div>}{<p className={`mt-3 text-[16px] leading-[1.4] ${s ? "text-[#FDF8F5]/85" : "text-[#111111]/65"}`}>{e.blurb}</p>}{<div className="mt-7 flex items-baseline gap-2">{<span className={`${c} text-[96px] font-[800] leading-[0.85]`}>{e.price}</span>}{<span className="text-[15px] font-medium opacity-75">{e.per}</span>}</div>}{<ul className={`mt-8 flex flex-col gap-3 border-t-[1.5px] pt-7 ${s ? "border-[#FDF8F5]/35" : "border-[#111111]/15"}`}>{e.features.map((feat, fIdx) => <li key={fIdx} className="flex items-center gap-3 text-[17px] font-medium">{<span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${s ? "bg-[#FDF8F5] text-[#FF5400]" : "bg-[#111111] text-[#FDF8F5]"}`}>{<Comp_Y className="h-3.5 w-3.5" />}</span>}{feat}</li>)}</ul>}{<div className="mt-auto pt-9">{<Comp_B label={`Book ${e.name}`} href={n} variant={s ? "dark" : "cream"} />}</div>}</div>;
}
function Comp_O() {
  let [e, r] = useState(1);
  return <Comp_U height={1240} className="bg-[#FDF8F5]">{<Comp_J side="left" className="-z-10" />}{<Comp_J side="right" className="-z-10" />}{<Comp_P style={Comp_H(80, 150, 360)}>{<Comp_W>Packages</Comp_W>}{<p className="mt-4 text-[17px] leading-[1.45] text-[#111111]/70">Clear starting prices. Every brief gets a tailored quote.</p>}</Comp_P>}{<Comp_P delay={200} style={Comp_H(560, 120, 960)}>{<h2 className={`${c} text-[124px] font-[800] uppercase leading-[0.86]`}>Pick your {<span className="text-[#FF5400]">package</span>}</h2>}</Comp_P>}{<div onMouseLeave={() => r(1)}>{a.map((s, n) => <Comp_P key={n} delay={200 + 110 * n} style={Comp_H(80 + 493 * n, 400, 454, 680)}>{<Comp_I pk={s} Comp_I={n} on={e === n} onHover={r} />}</Comp_P>)}</div>}{<Comp_P delay={200} style={Comp_H(0, 1130, 1600)} className="text-center text-[18px] font-medium">Need something custom or a monthly retainer? {<Comp_V href={n} className="text-[#FF5400]">Rates on request →</Comp_V>}</Comp_P>}</Comp_U>;
}
function Comp_L() {
  let [e, r] = useState(1);
  return <section className="isolate overflow-hidden relative bg-[#FDF8F5] px-5 py-20">{<Comp_J side="left" k={.42} className="-z-10" />}{<Comp_J side="right" k={.42} className="-z-10" />}{<Comp_P>{<Comp_W>Packages</Comp_W>}{<h2 className={`${c} mt-3 text-[54px] font-[800] uppercase leading-[0.88]`}>Pick your {<span className="text-[#FF5400]">package</span>}</h2>}</Comp_P>}{<div className="mt-10 flex flex-col gap-6">{a.map((s, n) => <Comp_P key={n} delay={90 * n}>{<div onClick={() => r(n)}>{<Comp_I pk={s} Comp_I={n} on={e === n} onHover={r} />}</div>}</Comp_P>)}</div>}{<p className="mt-8 text-center text-[16px] font-medium">Need something custom? {<Comp_V href={n} className="text-[#FF5400]">Rates on request →</Comp_V>}</p>}</section>;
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
  label: e,
  href: s = "#",
  variant: r = "dark",
  size: n = "md",
  className: a = "",
  type: Comp_I
}) {
  let Comp_O = {
      dark: {
        base: "bg-[#111111] text-[#FDF8F5]",
        fill: "bg-[#FF5400]",
        text: "group-hover:text-[#111111]",
        dot: "bg-[#FF5400] text-[#111111] group-hover:bg-[#111111] group-hover:text-[#FF5400]"
      },
      orange: {
        base: "bg-[#FF5400] text-[#FDF8F5]",
        fill: "bg-[#111111]",
        text: "",
        dot: "bg-[#111111] text-[#FF5400] group-hover:bg-[#FF5400] group-hover:text-[#111111]"
      },
      cream: {
        base: "bg-[#FDF8F5] text-[#111111] shadow-[inset_0_0_0_1.5px_#111111]",
        fill: "bg-[#111111]",
        text: "group-hover:text-[#FDF8F5]",
        dot: "bg-[#111111] text-[#FDF8F5] group-hover:bg-[#FF5400] group-hover:text-[#111111]"
      }
    }[r],
    Comp_L = {
      sm: {
        pad: "pl-4 pr-1 py-1 gap-2 text-[13px]",
        dot: "h-7 w-7"
      },
      md: {
        pad: "pl-6 pr-1.5 py-1.5 gap-3 text-[16px]",
        dot: "h-10 w-10"
      },
      lg: {
        pad: "pl-8 pr-2 py-2 gap-4 text-[20px]",
        dot: "h-14 w-14"
      }
    }[n],
    c = "duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
    Comp_D = <React.Fragment>{<span className={`absolute inset-0 origin-left scale-x-0 rounded-full transition-transform ${c} group-hover:scale-x-100 ${Comp_O.fill}`} />}{<span className={`relative block h-[1.25em] overflow-hidden font-medium leading-[1.25em] transition-colors ${c} ${Comp_O.text}`}>{<span className={`block transition-transform ${c} group-hover:-translate-y-full`}>{e}</span>}{<span className={`absolute left-0 top-full block transition-transform ${c} group-hover:-translate-y-full`}>{e}</span>}</span>}{<span className={`relative grid shrink-0 place-items-center rounded-full transition-colors ${c} ${Comp_L.dot} ${Comp_O.dot}`}>{<F className={`h-[45%] w-[45%] transition-transform ${c} group-hover:-rotate-45`} />}</span>}</React.Fragment>,
    Comp_H = `group relative inline-flex items-center overflow-hidden rounded-full whitespace-nowrap transition-[transform,box-shadow] ${c} hover:-translate-y-[3px] hover:shadow-[0_16px_30px_-14px_rgba(17,17,17,0.55)] active:scale-[0.96] ${Comp_L.pad} ${Comp_O.base} ${a}`;
  return Comp_I ? <button type={Comp_I} className={Comp_H}>{Comp_D}</button> : <a href={s} className={Comp_H}>{Comp_D}</a>;
}
function Comp_V({
  href: e,
  children: s,
  className: r = ""
}) {
  return <a href={e} className={`bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat pb-[2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[length:100%_1.5px] ${r}`}>{s}</a>;
}
function Comp_W({
  children: e,
  className: s = ""
}) {
  return <span className={`block text-[14px] font-semibold uppercase tracking-[0.04em] ${s}`}>{e}</span>;
}
function F({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<path d="M4 12h15M13 5.5 19.5 12 13 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function Comp_Y({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
export default function Section08_Works() {
  return <Comp_X id="pricing" desktop={<Comp_O />} mobile={<Comp_L />} />;
}