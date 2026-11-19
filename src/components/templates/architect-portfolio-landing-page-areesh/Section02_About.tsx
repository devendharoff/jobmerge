// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useCallback } from "react";
let r = [{
    k: "Founded",
    Comp_V: "2011, Dubai"
  }, {
    k: "Partners",
    Comp_V: "Layla Haddad, Omar Al Mansoori"
  }, {
    k: "Team",
    Comp_V: "18 architects & 4 engineers"
  }, {
    k: "Studio",
    Comp_V: "Al Quoz 1, Dubai"
  }],
  s = [{
    icon: "sun",
    title: "Climate first",
    text: "Courtyards, deep shade and wind towers come before any chiller. Our villas stay comfortable through the cooler months with the windows open, and use less cooling in August."
  }, {
    icon: "brick",
    title: "Local material",
    text: "Sand-coloured stone, lime render, palm-frond shading and mashrabiya screens made by UAE craftsmen. Materials that age well in sun, salt and sand."
  }, {
    icon: "column",
    title: "Built to last",
    text: "We stay on site through construction. Every drawing set is checked against Dubai Municipality codes and Al Sa’fat green building rules before it leaves the studio."
  }],
  i = ["bg-[#F6E6C4]", "bg-[#DDEFE6]", "bg-[#DCE7F4]"];
function Comp_N({
  size: e
}) {
  return <p className={"lg" === e ? "font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[54px] font-extrabold leading-[1] tracking-[-0.035em]" : "font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[30px] font-bold leading-[1.15] tracking-[-0.01em]"}>We draw by hand first. Every project starts on {<span className="text-[#B5583B]">tracing paper</span>}, on the site, with the people who will use it. {<span className="text-[#1A1916]/45">Then we build it to outlast a hundred summers.</span>}</p>;
}
function Comp_O() {
  let [e, t] = React.useState([0, 0, 0]);
  return {
    replay: e,
    bump: e => t(t => t.map((t, a) => a === e ? t + 1 : t))
  };
}
function Comp_L() {
  let {
    replay: e,
    bump: a
  } = Comp_O();
  return <Comp_H height={900} className="bg-[#F6EEE3]">{<div style={Comp_D(80, 0, 1440)} className="h-px bg-[#1A1916]/15" />}{<Comp_V style={Comp_D(80, 110)}>{<Comp_B index="01">Studio</Comp_B>}</Comp_V>}{<Comp_V delay={200} style={Comp_D(80, 170, 1040)}>{<Comp_N size="lg" />}</Comp_V>}{<Comp_V delay={300} style={Comp_D(1220, 176, 300)}>{<dl className="border-t border-[#1A1916]/15">{r.map(e => <div className="flex flex-col gap-1 border-b border-[#1A1916]/15 py-[14px]">{<dt className="font-['Geist_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[#1A1916]/55">{e.k}</dt>}{<dd className="text-[15px] font-medium">{e.Comp_V}</dd>}</div>)}</dl>}</Comp_V>}{<div style={Comp_D(80, 540, 1440)} className="grid grid-cols-3 gap-[40px]">{s.map((r, s) => <Comp_V delay={110 * s} className="border-t border-[#1A1916] pt-[28px]">{<div className="group flex items-start justify-between" onMouseEnter={() => a(s)}>{<span className={`flex h-[76px] w-[76px] items-center justify-center rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6 group-hover:scale-110 ${i[s]}`}>{<Comp_U name={r.icon} replay={e[s]} className="h-[42px] w-[42px] text-[#B5583B]" />}</span>}{<span className="font-['Geist_Mono',ui-monospace,monospace] text-[12px] text-[#1A1916]/50">0{s + 1}</span>}</div>}{<h3 className="mt-[26px] font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[26px] font-bold tracking-[-0.01em]">{r.title}</h3>}{<p className="mt-[12px] max-w-[400px] text-[16px] leading-[1.6] text-[#1A1916]/70">{r.text}</p>}</Comp_V>)}</div>}</Comp_H>;
}
function Comp_C() {
  let {
    replay: e,
    bump: a
  } = Comp_O();
  return <div className="border-t border-[#1A1916]/15 bg-[#F6EEE3] px-5 py-16">{<Comp_V>{<Comp_B index="01">Studio</Comp_B>}</Comp_V>}{<Comp_V delay={200} className="mt-6">{<Comp_N size="sm" />}</Comp_V>}{<Comp_V delay={260} className="mt-8">{<dl className="grid grid-cols-2 gap-x-4 border-t border-[#1A1916]/15">{r.map(e => <div className="border-b border-[#1A1916]/15 py-3">{<dt className="font-['Geist_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.14em] text-[#1A1916]/55">{e.k}</dt>}{<dd className="mt-1 text-[14px] font-medium">{e.Comp_V}</dd>}</div>)}</dl>}</Comp_V>}{<div className="mt-12 flex flex-col gap-10">{s.map((r, s) => <Comp_V delay={90 * s} className="border-t border-[#1A1916] pt-5">{<button type="button" aria-label={`Replay the ${r.title} animation`} onClick={() => a(s)} className={`flex h-[64px] w-[64px] items-center justify-center rounded-full ${i[s]}`}>{<Comp_U name={r.icon} replay={e[s]} className="h-[36px] w-[36px] text-[#B5583B]" />}</button>}{<h3 className="mt-4 font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[22px] font-bold tracking-[-0.01em]">{r.title}</h3>}{<p className="mt-2 text-[15px] leading-[1.6] text-[#1A1916]/70">{r.text}</p>}</Comp_V>)}</div>}</div>;
}
function Comp_U({
  name: e,
  className: r = "",
  replay: s = 0
}) {
  let i = React.useRef(null),
    Comp_N = Comp_P(),
    Comp_O = React.useRef([]),
    Comp_L = React.useCallback(() => {
      let e = i.current;
      if (Comp_O.current.forEach(e => e.cancel()), Comp_O.current = [], !e || Comp_N) return;
      let t = "cubic-bezier(0.16,1,0.3,1)",
        a = (e, t, a) => Comp_O.current.push(e.animate(t, a));
      e.querySelectorAll("[data-draw]").forEach((e, r) => {
        let s = e.getTotalLength();
        a(e, [{
          strokeDasharray: `${s}`,
          strokeDashoffset: s
        }, {
          strokeDasharray: `${s}`,
          strokeDashoffset: 0
        }], {
          duration: 900,
          delay: 160 * r,
          easing: t,
          fill: "backwards"
        });
      });
      let r = e.querySelector("[data-arc]");
      r && a(r, [{
        strokeDashoffset: 0
      }, {
        strokeDashoffset: -12
      }], {
        duration: 1400,
        iterations: 1 / 0
      });
      let s = e.querySelector("[data-sun]");
      if (s) {
        let e = [];
        for (let t = 180; t >= 0; t -= 15) {
          let a = t * Math.PI / 180;
          e.push({
            transform: `translate(${26 + 18 * Math.cos(a)}px, ${40 - 18 * Math.sin(a)}px)`
          });
        }
        a(s, e, {
          duration: 6e3,
          iterations: 1 / 0,
          direction: "alternate",
          easing: "ease-in-out"
        });
      }
      let Comp_L = e.querySelector("[data-rays]");
      Comp_L && a(Comp_L, [{
        transform: "rotate(0deg)"
      }, {
        transform: "rotate(360deg)"
      }], {
        duration: 9e3,
        iterations: 1 / 0
      }), Array.from(e.querySelectorAll("[data-brick]")).sort((e, t) => Number(e.dataset.brick) - Number(t.dataset.brick)).forEach((e, r) => a(e, [{
        opacity: 0,
        transform: "translateY(-7px)"
      }, {
        opacity: 1,
        transform: "none"
      }], {
        duration: 450,
        delay: 100 + 55 * r,
        easing: t,
        fill: "backwards"
      })), e.querySelectorAll("[data-col]").forEach((e, r) => a(e, [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }], {
        duration: 750,
        delay: 350 + 130 * r,
        easing: t,
        fill: "backwards"
      }));
      let Comp_C = e.querySelector("[data-drop]");
      Comp_C && a(Comp_C, [{
        opacity: 0,
        transform: "translateY(-14px)"
      }, {
        opacity: 1,
        transform: "translateY(2px)",
        offset: .7
      }, {
        opacity: 1,
        transform: "none"
      }], {
        duration: 700,
        delay: 1e3,
        easing: "ease-out",
        fill: "backwards"
      });
    }, [Comp_N]);
  React.useEffect(() => {
    let e = i.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => {
      e.isIntersecting ? Comp_L() : (Comp_O.current.forEach(e => e.cancel()), Comp_O.current = []);
    }, {
      threshold: .4
    });
    return t.observe(e), () => {
      t.disconnect(), Comp_O.current.forEach(e => e.cancel());
    };
  }, [Comp_L]), React.useEffect(() => {
    s && Comp_L();
  }, [s, Comp_L]);
  let Comp_C = {
    ref: i,
    viewBox: "0 0 52 52",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    className: r,
    "aria-hidden": !0,
    strokeLinecap: "round"
  };
  if ("sun" === e) return <svg {...Comp_C}>{<path data-arc={!0} d="M8 40a18 18 0 0 1 36 0" strokeDasharray="3 3" opacity="0.7" />}{<path data-draw={!0} d="M4 40h44" />}{<path data-draw={!0} d="M10 30h32M14 30v10M38 30v10" />}{<g data-sun={!0} style={{
      transform: "translate(8px, 40px)"
    }}>{<circle r="4" fill="currentColor" fillOpacity="0.15" />}{<g data-rays={!0} style={{
        transformOrigin: "0px 0px"
      }}>{[0, 45, 90, 135, 180, 225, 270, 315].map(e => {
          let a = e * Math.PI / 180;
          return <path d={`M${6 * Math.cos(a)} ${6 * Math.sin(a)}L${8.5 * Math.cos(a)} ${8.5 * Math.sin(a)}`} strokeWidth="1.2" />;
        })}</g>}</g>}</svg>;
  if ("brick" === e) {
    let e = [];
    for (let t = 0; t < 4; t++) {
      let a = 10 + 8 * t;
      for (let r = 4 - (t % 2 ? 6 : 0); r < 48; r += 12) {
        let s = Math.max(4, r),
          i = Math.min(48, r + 12);
        e.push({
          Comp_X: s,
          y: a,
          w: i - s,
          order: (3 - t) * 10 + e.length
        });
      }
    }
    return <svg {...Comp_C}>{e.map((e, a) => <rect data-brick={e.order} x={e.Comp_X + .5} y={e.y + .5} width={e.w - 1} height="7" rx="0.6" />)}</svg>;
  }
  return <svg {...Comp_C}>{<path data-draw={!0} d="M4 48h44" />}{<path data-draw={!0} d="M4 44h44" />}{[12, 20, 32, 40].map(e => <path data-col={!0} d={`M${e} 13v31`} style={{
      transformBox: "fill-box",
      transformOrigin: "bottom"
    }} />)}{<path data-drop={!0} d="M6 12h40l-4-6H10z" strokeLinejoin="round" />}</svg>;
}
function Comp_F() {
  let [e, t] = React.useState(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return React.useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_D(e, t, a, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: a,
    height: r
  };
}
function Comp_H({
  height: e,
  children: a,
  className: r = ""
}) {
  let s = Comp_F() / 1600;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * s
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${s})`,
      transformOrigin: "top left"
    }}>{a}</div>}</div>;
}
function Comp_X(e) {
  React.useEffect(() => {
    if (document.querySelector(`link[href="${e}"]`)) return;
    let t = document.createElement("link");
    t.rel = "stylesheet", t.href = e, document.head.appendChild(t);
  }, [e]);
}
function Comp_M({
  id: e,
  desktop: a,
  mobile: r
}) {
  Comp_X("https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@700;800&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap"), Comp_X("https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800&display=swap");
  let s = Comp_F() >= 768;
  return <section id={e} className="font-['Geist',system-ui,sans-serif] text-[#1A1916] antialiased">{s ? a : r}</section>;
}
function Comp_P() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = React.useState(() => window.matchMedia(e).matches);
  return React.useEffect(() => {
    let t = window.matchMedia(e),
      a = () => r(t.matches);
    return t.addEventListener("change", a), () => t.removeEventListener("change", a);
  }, []), t;
}
function Comp_V({
  children: e,
  delay: r = 0,
  className: s = "",
  style: i
}) {
  let Comp_N = React.useRef(null),
    [Comp_O, Comp_L] = React.useState(!1),
    Comp_C = Comp_P();
  React.useEffect(() => {
    let e = Comp_N.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_L(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, []);
  let Comp_U = Comp_O || Comp_C,
    Comp_F = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_N} className={s} style={{
    ...i,
    opacity: +!!Comp_U,
    transform: Comp_U ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_U ? "none" : "blur(12px)",
    transition: Comp_C ? "none" : `opacity 1100ms ${Comp_F} ${r}ms, transform 1100ms ${Comp_F} ${r}ms, filter 1100ms ${Comp_F} ${r}ms`
  }}>{e}</div>;
}
function Comp_B({
  index: e,
  children: a,
  dark: r = !1
}) {
  return <div className={`flex items-center gap-3 font-['Geist_Mono',ui-monospace,monospace] text-[13px] uppercase tracking-[0.14em] ${r ? "text-[#FBF3E8]" : "text-[#1A1916]"}`}>{<span className={r ? "text-[#F3A970]" : "text-[#B5583B]"}>[{e}]</span>}{<span>{a}</span>}{<span className={`h-px w-10 ${r ? "bg-[#FBF3E8]/30" : "bg-[#1A1916]/25"}`} />}</div>;
}
export default function Section02_About() {
  return <Comp_M id="about" desktop={<Comp_L />} mobile={<Comp_C />} />;
}