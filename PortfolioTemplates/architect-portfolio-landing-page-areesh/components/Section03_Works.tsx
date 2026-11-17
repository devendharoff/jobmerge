"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let t;
let s = "#C39A72",
  i = "#BDB7AC",
  n = [{
    name: "Jumeirah Courtyard Villa",
    type: "Residential",
    location: "Jumeirah, Dubai",
    year: "2024",
    area: "10,500 sq ft",
    status: "Completed",
    sheet: "P-014",
    text: "Four stone wings around an old ghaf tree. Every room opens to a shaded courtyard and the evening sea breeze.",
    scene: e => ({
      parts: [S(-6, -6, 18, -5.8, 0, 1.2, 0, "#E6DCCB"), S(-6, 17.8, 4, 18, 0, 1.2, 0, "#E6DCCB"), S(8, 17.8, 18, 18, 0, 1.2, 0, "#E6DCCB"), S(-6, -6, -5.8, 18, 0, 1.2, 0, "#E6DCCB"), S(17.8, -6, 18, 18, 0, 1.2, 0, "#E6DCCB"), S(3, 3, 9, 9, 0, .08, 9, "#CFC7B8"), S(4.5, 12, 7.5, 18, 0, .06, 9, "#CFC7B8"), ...Comp_K(6, 6, 4.2, 1), ...Comp_K(-3, 14, 3.4, 2), ...Comp_K(15.5, -3, 4.08, 3), ...Comp_K(-3.5, -3, 3.4, 4), ...Comp_K(15, 15, 3.06, 5), ...W([S(0, 0, 12, 3, 0, 6, 2, s), S(0, 3, 3, 9, 0, 3, 2, s), S(9, 3, 12, 9, 0, 3, 2, s), S(0, 9, 4.5, 12, 0, 3, 2, s), S(7.5, 9, 12, 12, 0, 3, 2, s), S(-.3, -.3, 12.3, 3.3, 6, .35, 0, i), S(-.3, 3, 3.3, 9, 3, .3, 0, i), S(8.7, 3, 12.3, 9, 3, .3, 0, i), S(-.3, 9, 4.8, 12.3, 3, .3, 0, i), S(7.2, 9, 12.3, 12.3, 3, .3, 0, i)], e)],
      az: .75,
      el: .6,
      dist: 36,
      target: [6, 1.5, 6],
      time: .55
    })
  }, {
    name: "Al Seef Creekside Library",
    type: "Civic",
    location: "Al Seef, Dubai",
    year: "2023",
    area: "36,600 sq ft",
    status: "Completed",
    sheet: "P-022",
    text: "A reading room lifted on a 20-metre cantilever, so the creek promenade underneath stays open and shaded.",
    scene: e => ({
      parts: [S(-40, 9, 60, 80, 0, .25, 1, "#2E86C1"), S(-40, 6, 60, 9, 0, .45, 9, "#CFC7B8"), [24, .2, 18, 5, .8, 1.6, 0, "#8A5A3B", .3], [6, .2, 26, 4.5, .7, 1.4, 0, "#7A4E33", -.2], ...Comp_K(-6, -4, 4.08, 1), ...Comp_K(24, 3, 3.4, 2), ...Comp_K(28, -6, 4.42, 3), ...Comp_K(-10, 4, 3.4, 4), ...W([S(0, -1, 8, 5, 0, 4, 3, "#E7E2D8"), S(12, 0, 12.6, .6, 0, 4, 0, "#BDB7AC"), S(16, 0, 16.6, .6, 0, 4, 0, "#BDB7AC"), S(12, 4, 12.6, 4.6, 0, 4, 0, "#BDB7AC"), S(16, 4, 16.6, 4.6, 0, 4, 0, "#BDB7AC"), S(-2, -2, 19, 6, 4, 4.5, 3, "#EEEAE2"), S(-2.2, -2.2, 19.2, 6.2, 8.5, .5, 0, i)], e)],
      az: .95,
      el: .4,
      dist: 40,
      target: [8, 3, 3],
      time: .15
    })
  }, {
    name: "Al Barsha Terraced Apartments",
    type: "Housing",
    location: "Al Barsha, Dubai",
    year: "2022",
    area: "84,000 sq ft",
    status: "Completed",
    sheet: "P-031",
    text: "Nine floors stepped by a metre each way, giving every flat a shaded terrace and air from two sides.",
    scene: e => ({
      parts: [S(-16, -16, 24, 12, 0, .25, 9, "#CFC7B8"), S(-13, -2, -2.5, 8, .25, 12, 3, "#E8D9BF"), S(13, -2, 22, 8, .25, 15, 3, "#EFE6D6"), S(-10, -15, 20, -5, .25, 21, 3, "#DCC7A6"), S(2, 15, 6.3, 16.8, .05, 1.5, 0, "#C8302B"), S(11, 17.2, 13.7, 18.6, .05, 1.7, 0, "#E9D9B8"), S(-6, 17.4, -1.7, 19.2, .05, 1.5, 0, "#E9E7E2"), ...Comp_K(-12, 10.5, 3.06, 1), ...Comp_K(4, 10.5, 3.06, 2), ...Comp_K(18, 10.5, 3.06, 3), [-6, .25, 11.6, .18, 6.5, .18, 0, "#4A4F55"], [12, .25, 11.6, .18, 6.5, .18, 0, "#4A4F55"], ...W([S(0, 0, 10, 8, .25, 6, 2, s), S(1, -1, 11, 7, 6.25, 6, 2, s), S(0, 1, 10, 9, 12.25, 6, 2, s), S(1, 0, 9, 7, 18.25, 9, 2, s), S(.8, -.2, 9.2, 7.2, 27.25, .4, 0, i), ...Comp_K(2.5, 8.2, 1.36, 9, 18.25), ...Comp_K(7, 8.3, 1.5, 8, 18.25)], e)],
      az: .8,
      el: .36,
      dist: 56,
      target: [5, 12, 2],
      time: .85,
      ground: "#6F6C69"
    })
  }, {
    name: "Hatta Mountain Pavilion",
    type: "Hospitality",
    location: "Hatta, Dubai",
    year: "2025",
    area: "6,900 sq ft",
    status: "On site",
    sheet: "P-047",
    text: "A thin steel roof floating over a stone plinth in the Hajar foothills. Glass on two sides, mashrabiya screens on the others.",
    scene: e => {
      let t = [];
      for (let e = -4; e <= 6; e++) for (let a = -5; a <= 8; a++) {
        let r = 6 * a,
          s = 6 * e;
        r > -6 && r < 24 && s > -6 && s < 16 || t.push(...Comp_K(r + (A(13 * e + a) - .5) * 2, s, 3.6 + 1.4 * A(e + 7 * a), 31 * e + a));
      }
      return t.push(S(-60, -70, 80, -40, 0, 9, 0, "#B9946A"), S(-40, -90, 40, -60, 0, 16, 0, "#A9845C")), {
        parts: [...t, ...Comp_K(-10, -9, 5.44, 1), ...Comp_K(30, 17, 5.44, 2), ...Comp_K(-14, 20, 4.76, 3), ...Comp_K(34, -10, 5.1, 4), ...W([S(0, 0, 18, 10, 0, .6, 9, "#CFC7B8"), S(4, 3, 13, 7, .6, 3, 2, "#C9A27C"), S(1, 1, 1.4, 1.4, .6, 3.2, 0, "#3B3F44"), S(16.6, 1, 17, 1.4, .6, 3.2, 0, "#3B3F44"), S(1, 8.6, 1.4, 9, .6, 3.2, 0, "#3B3F44"), S(16.6, 8.6, 17, 9, .6, 3.2, 0, "#3B3F44"), S(-1, -1, 19, 11, 3.8, .45, 0, "#3B3F44")], e)],
        az: .85,
        el: .42,
        dist: 40,
        target: [9, 1.5, 5],
        time: 1.2,
        ground: "#D9C7A2"
      };
    }
  }];
function Comp_O({
  Comp_P: e,
  small: t = !1
}) {
  let r = [["Location", e.location], ["Year", e.year], ["Area", e.area], ["Status", e.status]];
  return <dl className={`grid ${t ? "grid-cols-2 gap-y-3" : "grid-cols-4"} gap-x-4 border-t border-[#1A1916]/15 pt-[14px]`}>{r.map(([e, t]) => <div>{<dt className="font-['Geist_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[#1A1916]/50">{e}</dt>}{<dd className="mt-[4px] text-[15px] font-medium tabular-nums">{t}</dd>}</div>)}</dl>;
}
function Comp_L({
  Comp_P: e,
  replay: t,
  className: r = ""
}) {
  return <div className={`relative overflow-hidden rounded-[24px] bg-[#DCD6CA] ${r}`}>{<E scene={e.scene} replayKey={t} duration={2600} className="absolute inset-0" />}{<span className="absolute left-[16px] top-[14px] z-10 rounded-full bg-[#F6EEE3]/90 px-3 py-[5px] font-['Geist_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.12em] text-[#1A1916]/70 backdrop-blur">Sheet {e.sheet}</span>}{<span className="absolute right-[16px] top-[14px] z-10 rounded-full bg-[#B5583B] px-3 py-[5px] font-['Geist_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.12em] text-[#F6EEE3]">{e.type}</span>}</div>;
}
function Comp_C() {
  let [e, t] = (0, r.useState)(null),
    [s, i] = (0, r.useState)([0, 0, 0, 0]);
  return <Comp_H height={1960} className="bg-[#F6EEE3]">{<Comp_V style={Comp_D(80, 110)}>{<Comp_Y index="02">Selected work</Comp_Y>}</Comp_V>}{<Comp_V delay={200} style={Comp_D(76, 160, 980)}>{<h2 className="font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[67px] font-extrabold leading-[1] tracking-[-0.035em]">Fifteen years, 54 buildings. Four that taught us the most.</h2>}</Comp_V>}{<Comp_V delay={300} style={Comp_D(1290, 262, 230)} className="text-right">{<Comp_G href="#work" className="text-[15px] font-medium">See all 54 projects</Comp_G>}</Comp_V>}{<div style={Comp_D(80, 390, 1440)} className="grid grid-cols-2 gap-x-[40px] gap-y-[80px]" onMouseLeave={() => t(null)}>{n.map((r, n) => <Comp_V delay={n % 2 * 120}>{<a href="#work" onMouseEnter={() => {
          t(n), i(e => e.map((e, t) => t === n ? e + 1 : e));
        }} className={`group block transition-opacity duration-500 ${null !== e && e !== n ? "opacity-50" : "opacity-100"}`}>{<Comp_L Comp_P={r} replay={s[n]} className="h-[500px] w-[700px] transition-transform duration-700 group-hover:scale-[1.01]" />}{<div className="mt-[26px] flex items-start justify-between gap-6">{<div>{<h3 className="font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[31px] font-bold leading-[1.15] tracking-[-0.01em]">{r.name}</h3>}{<p className="mt-[10px] max-w-[540px] text-[16px] leading-[1.55] text-[#1A1916]/70">{r.text}</p>}</div>}{<span className="mt-[4px] flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full border border-[#1A1916]/25 transition-colors duration-500 group-hover:border-[#B5583B] group-hover:bg-[#B5583B] group-hover:text-[#FBF3E8]">{<Comp_B className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-45" />}</span>}</div>}{<div className="mt-[22px]">{<Comp_O Comp_P={r} />}</div>}</a>}</Comp_V>)}</div>}</Comp_H>;
}
function Comp_U() {
  let [e, t] = (0, r.useState)([0, 0, 0, 0]);
  return <div className="bg-[#F6EEE3] px-5 py-16">{<Comp_V>{<Comp_Y index="02">Selected work</Comp_Y>}</Comp_V>}{<Comp_V delay={200}>{<h2 className="mt-5 font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[35px] font-extrabold leading-[1] tracking-[-0.035em]">Fifteen years, 54 buildings. Four that taught us the most.</h2>}</Comp_V>}{<div className="mt-10 flex flex-col gap-14">{n.map((r, s) => <Comp_V>{<div className="block" onClick={() => t(e => e.map((e, t) => t === s ? e + 1 : e))}>{<h3 className="font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[23px] font-bold leading-[1.15] tracking-[-0.01em]">{r.name}</h3>}{<p className="mt-2 text-[15px] leading-[1.55] text-[#1A1916]/70">{r.text}</p>}{<div className="mt-4">{<Comp_O Comp_P={r} small={!0} />}</div>}{<Comp_L Comp_P={r} replay={e[s]} className="mt-5 aspect-[4/3] w-full" />}</div>}</Comp_V>)}</div>}{<Comp_V className="mt-10">{<Comp_G href="#work" className="text-[15px] font-medium">See all 54 projects</Comp_G>}</Comp_V>}</div>;
}
function Comp_F() {
  let [e, t] = (0, r.useState)(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return (0, r.useEffect)(() => {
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
  children: t,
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
    }}>{t}</div>}</div>;
}
function Comp_X(e) {
  (0, r.useEffect)(() => {
    if (document.querySelector(`link[href="${e}"]`)) return;
    let t = document.createElement("link");
    t.rel = "stylesheet", t.href = e, document.head.appendChild(t);
  }, [e]);
}
function Comp_M({
  id: e,
  desktop: t,
  mobile: r
}) {
  Comp_X("https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@700;800&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap"), Comp_X("https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800&display=swap");
  let s = Comp_F() >= 768;
  return <section id={e} className="font-['Geist',system-ui,sans-serif] text-[#1A1916] antialiased">{s ? t : r}</section>;
}
function Comp_P() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, a] = (0, r.useState)(() => window.matchMedia(e).matches);
  return (0, r.useEffect)(() => {
    let t = window.matchMedia(e),
      r = () => a(t.matches);
    return t.addEventListener("change", r), () => t.removeEventListener("change", r);
  }, []), t;
}
function Comp_V({
  children: e,
  delay: t = 0,
  className: s = "",
  style: i
}) {
  let n = (0, r.useRef)(null),
    [Comp_O, Comp_L] = (0, r.useState)(!1),
    Comp_C = Comp_P();
  (0, r.useEffect)(() => {
    let e = n.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_L(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, []);
  let Comp_U = Comp_O || Comp_C,
    Comp_F = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={n} className={s} style={{
    ...i,
    opacity: +!!Comp_U,
    transform: Comp_U ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_U ? "none" : "blur(12px)",
    transition: Comp_C ? "none" : `opacity 1100ms ${Comp_F} ${t}ms, transform 1100ms ${Comp_F} ${t}ms, filter 1100ms ${Comp_F} ${t}ms`
  }}>{e}</div>;
}
function Comp_B({
  className: e = ""
}) {
  return <svg viewBox="0 0 16 16" fill="none" className={e} aria-hidden="true">{<path d="M2 8h11.5M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" />}</svg>;
}
function Comp_G({
  children: e,
  href: t = "#",
  className: r = ""
}) {
  let s = "ease-[cubic-bezier(0.16,1,0.3,1)]";
  return <a href={t} className={`group inline-flex items-center gap-2 ${r}`}>{<span className={`bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-[3px] transition-[background-size] duration-500 ${s} group-hover:bg-[length:100%_1px]`}>{e}</span>}{<Comp_B className={`h-4 w-4 transition-transform duration-500 ${s} group-hover:translate-x-1 group-hover:-rotate-45`} />}</a>;
}
function Comp_Y({
  index: e,
  children: t,
  dark: r = !1
}) {
  return <div className={`flex items-center gap-3 font-['Geist_Mono',ui-monospace,monospace] text-[13px] uppercase tracking-[0.14em] ${r ? "text-[#FBF3E8]" : "text-[#1A1916]"}`}>{<span className={r ? "text-[#F3A970]" : "text-[#B5583B]"}>[{e}]</span>}{<span>{t}</span>}{<span className={`h-px w-10 ${r ? "bg-[#FBF3E8]/30" : "bg-[#1A1916]/25"}`} />}</div>;
}
function E({
  scene: e,
  duration: s = 2800,
  progressRef: i,
  onFrame: n,
  replayKey: Comp_O = 0,
  className: Comp_L = "",
  needsFrame: Comp_C
}) {
  let Comp_U = (0, r.useRef)(null),
    Comp_F = (0, r.useRef)(null),
    Comp_D = Comp_P(),
    Comp_H = (0, r.useRef)({
      scene: e,
      duration: s,
      progressRef: i,
      onFrame: n,
      reduce: Comp_D,
      needsFrame: Comp_C
    });
  Comp_H.current = {
    scene: e,
    duration: s,
    progressRef: i,
    onFrame: n,
    reduce: Comp_D,
    needsFrame: Comp_C
  };
  let Comp_X = (0, r.useRef)({
    Comp_P: 0,
    start: -1,
    visible: !1,
    raf: 0,
    drawn: -1,
    dirty: !0
  });
  return (0, r.useEffect)(() => {
    Comp_X.current.start = -1, Comp_X.current.dirty = !0;
  }, [Comp_O]), (0, r.useEffect)(() => {
    let e = Comp_U.current,
      a = Comp_F.current,
      r = a?.getContext("2d");
    if (!e || !a || !r) return;
    let s = Comp_X.current,
      i = () => {
        let t = e.getBoundingClientRect(),
          r = Math.min(window.devicePixelRatio || 1, 1.75);
        a.width = Math.max(1, Math.round(t.width * r)), a.height = Math.max(1, Math.round(t.height * r)), s.dirty = !0;
      },
      n = e => {
        let i = Comp_H.current;
        if (i.progressRef) {
          let e = i.progressRef.current;
          s.Comp_P = i.reduce ? e : s.Comp_P + (e - s.Comp_P) * .1, 5e-4 > Math.abs(e - s.Comp_P) && (s.Comp_P = e);
        } else {
          s.start < 0 && (s.start = e);
          let t = Math.min(1, (e - s.start) / i.duration);
          s.Comp_P = i.reduce ? 1 : 1 - Math.pow(1 - t, 2.2);
        }
        (s.dirty || Math.abs(s.Comp_P - s.drawn) > 5e-4 || i.needsFrame?.()) && (function (e, a, r, s) {
          if (void 0 === t) {
            let e = document.createElement("canvas"),
              a = e.getContext("webgl2", {
                antialias: !0,
                alpha: !1,
                preserveDrawingBuffer: !0
              });
            t = a ? function (e, t) {
              let a = (t, a) => {
                  let r = e.createProgram();
                  for (let [s, i] of [[e.VERTEX_SHADER, t], [e.FRAGMENT_SHADER, a]]) {
                    let t = e.createShader(s);
                    e.shaderSource(t, i), e.compileShader(t), e.getShaderParameter(t, e.COMPILE_STATUS) || console.error(e.getShaderInfoLog(t)), e.attachShader(r, t);
                  }
                  return e.linkProgram(r), r;
                },
                r = a(D, P),
                s = a(I, U),
                i = a(z, L),
                n = (t, a) => Object.fromEntries(a.map(a => [a, e.getUniformLocation(t, a)])),
                Comp_O = n(r, ["uViewProj", "uLightVP", "uSun", "uSunCol", "uSky", "uBounce", "uFog", "uCam", "uDusk", "uFogNear", "uFogFar", "uShadow", "uPts", "uView"]),
                Comp_L = n(s, ["uLightVP"]),
                Comp_C = n(i, ["uTop", "uHorizon"]),
                Comp_U = [],
                Comp_F = [];
              [[[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, 1]], [[0, -1, 0], [1, 0, 0], [0, 0, -1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]]].forEach(([e, t, a], r) => {
                for (let [r, s] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) Comp_U.push(...[0, 1, 2].map(i => .5 * e[i] + t[i] * r * .5 + a[i] * s * .5), ...e);
                Comp_F.push(4 * r, 4 * r + 1, 4 * r + 2, 4 * r, 4 * r + 2, 4 * r + 3);
              });
              let Comp_D = e.createVertexArray();
              e.bindVertexArray(Comp_D);
              let Comp_H = e.createBuffer();
              e.bindBuffer(e.ARRAY_BUFFER, Comp_H), e.bufferData(e.ARRAY_BUFFER, new Float32Array(Comp_U), e.STATIC_DRAW), e.enableVertexAttribArray(0), e.vertexAttribPointer(0, 3, e.FLOAT, !1, 24, 0), e.enableVertexAttribArray(1), e.vertexAttribPointer(1, 3, e.FLOAT, !1, 24, 12);
              let Comp_X = e.createBuffer();
              e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, Comp_X), e.bufferData(e.ELEMENT_ARRAY_BUFFER, new Uint16Array(Comp_F), e.STATIC_DRAW);
              let Comp_M = e.createBuffer();
              for (let [t, a, r] of (e.bindBuffer(e.ARRAY_BUFFER, Comp_M), [[2, 3, 0], [3, 3, 12], [4, 1, 24], [5, 3, 28], [6, 1, 40]])) e.enableVertexAttribArray(t), e.vertexAttribPointer(t, a, e.FLOAT, !1, 44, r), e.vertexAttribDivisor(t, 1);
              let Comp_P = e.createVertexArray(),
                Comp_V = e.createTexture();
              e.bindTexture(e.TEXTURE_2D, Comp_V), e.texImage2D(e.TEXTURE_2D, 0, e.DEPTH_COMPONENT24, 1536, 1536, 0, e.DEPTH_COMPONENT, e.UNSIGNED_INT, null), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_COMPARE_MODE, e.COMPARE_REF_TO_TEXTURE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
              let Comp_B = e.createFramebuffer();
              e.bindFramebuffer(e.FRAMEBUFFER, Comp_B), e.framebufferTexture2D(e.FRAMEBUFFER, e.DEPTH_ATTACHMENT, e.TEXTURE_2D, Comp_V, 0), e.bindFramebuffer(e.FRAMEBUFFER, null);
              let Comp_G = {
                  day: {
                    top: C("#9FBDE6"),
                    hor: C("#F1EADF"),
                    sun: T(C("#FFF4E2"), 2.1),
                    sky: T(C("#BFD0EA"), .62),
                    bounce: T(C("#DCCDB4"), .4)
                  },
                  gold: {
                    top: C("#5D72AE"),
                    hor: C("#F3A970"),
                    sun: T(C("#FFB070"), 1.8),
                    sky: T(C("#8C98C4"), .45),
                    bounce: T(C("#C9A27E"), .3)
                  },
                  dusk: {
                    top: C("#18204D"),
                    hor: C("#C76E68"),
                    sun: T(C("#FF8A5A"), .55),
                    sky: T(C("#4A5690"), .42),
                    bounce: T(C("#5B4652"), .18)
                  }
                },
                Comp_Y = new Float32Array(17600);
              return {
                render(a, n, Comp_U, Comp_F) {
                  var Comp_H, Comp_X, E, A, N;
                  let S, Comp_K, j;
                  (t.width < n || t.height < Comp_U) && (t.width = Math.max(t.width, n), t.height = Math.max(t.height, Comp_U));
                  let T = F(w(Comp_F.time)),
                    D = F(w(Comp_F.time - 1)),
                    P = e => R(R(Comp_G.day[e], Comp_G.gold[e], T), Comp_G.dusk[e], D),
                    z = (48 - 34 * T - 9 * D) * Math.PI / 180,
                    L = Comp_F.az + 1.15,
                    I = B([Math.cos(z) * Math.cos(L), Math.sin(z), Math.cos(z) * Math.sin(L)]),
                    U = Math.cos(Comp_F.el),
                    W = Math.sin(Comp_F.el),
                    O = Comp_F.target,
                    $ = [O[0] + Comp_F.dist * U * Math.cos(Comp_F.az), O[1] + Comp_F.dist * W, O[2] + Comp_F.dist * U * Math.sin(Comp_F.az)],
                    G = [[0, -1, 0, 900, 1, 900, 5 * ("#6F6C69" === Comp_F.ground), Comp_F.ground ?? "#DCCAA8"], ...Comp_F.parts];
                  Comp_Y.length < 11 * G.length && (Comp_Y = new Float32Array(22 * G.length)), G.forEach((e, t) => {
                    let a = C(e[7]);
                    Comp_Y.set([e[0], e[1], e[2], e[3], e[4], e[5], e[8] ?? 0, a[0], a[1], a[2], e[6]], 11 * t);
                  }), e.bindBuffer(e.ARRAY_BUFFER, Comp_M), e.bufferData(e.ARRAY_BUFFER, Comp_Y.subarray(0, 11 * G.length), e.DYNAMIC_DRAW);
                  let V = Math.max(12, .75 * Comp_F.dist),
                    H = [O[0], 0, O[2]],
                    X = M((Comp_H = 12 * Comp_F.dist, (S = new Float32Array(16))[0] = 1 / V, S[5] = 1 / V, S[10] = -2 / (Comp_H - .5), S[14] = -(Comp_H + .5) / (Comp_H - .5), S[15] = 1, S), _([H[0] + I[0] * Comp_F.dist * 5, I[1] * Comp_F.dist * 5, H[2] + I[2] * Comp_F.dist * 5], H));
                  e.bindVertexArray(Comp_D), e.enable(e.DEPTH_TEST), e.disable(e.CULL_FACE), e.bindFramebuffer(e.FRAMEBUFFER, Comp_B), e.viewport(0, 0, 1536, 1536), e.clear(e.DEPTH_BUFFER_BIT), e.enable(e.POLYGON_OFFSET_FILL), e.polygonOffset(2, 4), e.useProgram(s), e.uniformMatrix4fv(Comp_L.uLightVP, !1, X), e.drawElementsInstanced(e.TRIANGLES, 36, e.UNSIGNED_SHORT, 0, G.length), e.disable(e.POLYGON_OFFSET_FILL), e.bindFramebuffer(e.FRAMEBUFFER, null), e.viewport(0, 0, n, Comp_U), e.clear(e.COLOR_BUFFER_BIT | e.DEPTH_BUFFER_BIT);
                  let Y = P("hor");
                  e.disable(e.DEPTH_TEST), e.useProgram(i), e.bindVertexArray(Comp_P), e.uniform3fv(Comp_C.uTop, P("top")), e.uniform3fv(Comp_C.uHorizon, Y), e.drawArrays(e.TRIANGLES, 0, 3), e.enable(e.DEPTH_TEST), e.bindVertexArray(Comp_D), e.useProgram(r);
                  let q = M((Comp_X = (Comp_F.fov ?? 34) * Math.PI / 180, E = n / Comp_U, A = Math.max(.1, .01 * Comp_F.dist), N = 40 * Comp_F.dist, Comp_K = 1 / Math.tan(Comp_X / 2), (j = new Float32Array(16))[0] = Comp_K / E, j[5] = Comp_K, j[10] = (N + A) / (A - N), j[11] = -1, j[14] = 2 * N * A / (A - N), j), _($, O));
                  e.uniformMatrix4fv(Comp_O.uViewProj, !1, q), e.uniformMatrix4fv(Comp_O.uLightVP, !1, X), e.uniform3fv(Comp_O.uSun, I), e.uniform3fv(Comp_O.uSunCol, P("sun")), e.uniform3fv(Comp_O.uSky, P("sky")), e.uniform3fv(Comp_O.uBounce, P("bounce")), e.uniform3fv(Comp_O.uFog, Y), e.uniform3fv(Comp_O.uCam, $), e.uniform1f(Comp_O.uDusk, D), e.uniform1f(Comp_O.uFogNear, 2.2 * Comp_F.dist), e.uniform1f(Comp_O.uFogFar, 7 * Comp_F.dist), e.activeTexture(e.TEXTURE0), e.bindTexture(e.TEXTURE_2D, Comp_V), e.uniform1i(Comp_O.uShadow, 0);
                  let K = new Float32Array(36);
                  Comp_F.lights?.slice(0, 12).forEach((e, t) => K.set(e, 3 * t)), e.uniform3fv(Comp_O.uPts, K), e.uniform3f(Comp_O.uView, n, Comp_U, +!!Comp_F.lights), e.drawElementsInstanced(e.TRIANGLES, 36, e.UNSIGNED_SHORT, 0, G.length), a.clearRect(0, 0, n, Comp_U), a.drawImage(t, 0, t.height - Comp_U, n, Comp_U, 0, 0, n, Comp_U);
                }
              };
            }(a, e) : null;
          }
          if (!t) {
            let t = e.createLinearGradient(0, 0, 0, r);
            t.addColorStop(0, "#A9C4E6"), t.addColorStop(1, "#E9E2D2"), e.fillStyle = t, e.fillRect(0, 0, a, r);
            return;
          }
          t.render(e, a, r, s);
        }(r, a.width, a.height, i.scene(s.Comp_P)), s.drawn = s.Comp_P, s.dirty = !1, i.onFrame?.(s.Comp_P)), s.visible && (s.raf = requestAnimationFrame(n));
      };
    i();
    let Comp_O = new ResizeObserver(i);
    Comp_O.observe(e);
    let Comp_L = new IntersectionObserver(([e]) => {
      s.visible = e.isIntersecting, cancelAnimationFrame(s.raf), e.isIntersecting ? (Comp_H.current.progressRef || (s.start = -1), s.raf = requestAnimationFrame(n)) : Comp_H.current.progressRef || (s.Comp_P = 0, s.drawn = -1);
    }, {
      threshold: .1
    });
    return Comp_L.observe(e), () => {
      cancelAnimationFrame(s.raf), Comp_O.disconnect(), Comp_L.disconnect();
    };
  }, []), <div ref={Comp_U} className={`${/\b(absolute|fixed)\b/.test(Comp_L) ? "" : "relative"} ${Comp_L}`}>{<canvas ref={Comp_F} className="absolute inset-0 h-full w-full" aria-hidden="true" />}</div>;
}
let w = e => Math.min(1, Math.max(0, e)),
  F = e => e * e * (3 - 2 * e),
  A = e => {
    let t = 43758.5453 * Math.sin(127.1 * e + 311.7);
    return t - Math.floor(t);
  },
  N = ["#5E8F45", "#6B9A4E", "#4F7F3E", "#7AA55A"];
function S(e, t, a, r, s, i, n, Comp_O, Comp_L = 0) {
  return [(e + a) / 2, s, (t + r) / 2, a - e, i, r - t, n, Comp_O, Comp_L];
}
function Comp_K(e, t, a, r, s = 0) {
  let i = N[Math.floor(A(r) * N.length)],
    n = 1.2 * a,
    Comp_O = [[e, s, t, .09 * a, n, .09 * a, 0, "#8A6B4C"]];
  for (let Comp_L = 0; Comp_L < 4; Comp_L++) Comp_O.push([e, s + n - .05 * a, t, 1.05 * a, .07 * a, .3 * a, 7, i, Comp_L * Math.PI / 4 + .5 * A(r)]);
  return Comp_O.push([e, s + n - .12 * a, t, .32 * a, .18 * a, .32 * a, 7, i, A(3 * r)]), Comp_O;
}
let j = new Map();
function C(e) {
  let t = j.get(e);
  return t || (t = [1, 3, 5].map(t => Math.pow(parseInt(e.slice(t, t + 2), 16) / 255, 2.2)), j.set(e, t)), t;
}
let R = (e, t, a) => [e[0] + (t[0] - e[0]) * a, e[1] + (t[1] - e[1]) * a, e[2] + (t[2] - e[2]) * a],
  T = (e, t) => [e[0] * t, e[1] * t, e[2] * t],
  B = e => {
    let t = Math.hypot(e[0], e[1], e[2]) || 1;
    return [e[0] / t, e[1] / t, e[2] / t];
  };
function M(e, t) {
  let a = new Float32Array(16);
  for (let r = 0; r < 4; r++) for (let s = 0; s < 4; s++) {
    let i = 0;
    for (let a = 0; a < 4; a++) i += e[4 * a + s] * t[4 * r + a];
    a[4 * r + s] = i;
  }
  return a;
}
function _(e, t) {
  let a = B([e[0] - t[0], e[1] - t[1], e[2] - t[2]]),
    r = Math.abs(a[1]) > .999 ? [0, 0, -1] : [0, 1, 0],
    s = B([r[1] * a[2] - r[2] * a[1], r[2] * a[0] - r[0] * a[2], r[0] * a[1] - r[1] * a[0]]),
    i = [a[1] * s[2] - a[2] * s[1], a[2] * s[0] - a[0] * s[2], a[0] * s[1] - a[1] * s[0]],
    n = t => t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
  return new Float32Array([s[0], i[0], a[0], 0, s[1], i[1], a[1], 0, s[2], i[2], a[2], 0, -n(s), -n(i), -n(a), 1]);
}
let D = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNor;
layout(location=2) in vec3 iC;
layout(location=3) in vec3 iS;
layout(location=4) in float iR;
layout(location=5) in vec3 iCol;
layout(location=6) in float iKind;
uniform mat4 uViewProj, uLightVP;
out vec3 vW, vN, vLN, vLocal, vCol, vSize;
out float vKind, vSeed;
out vec4 vLight;
void main() {
  vSize = iS;
  float c = cos(iR), s = sin(iR);
  vec3 p = aPos * iS;
  p.y += 0.5 * iS.y;
  vec3 w = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z) + iC;
  vN = vec3(c * aNor.x + s * aNor.z, aNor.y, -s * aNor.x + c * aNor.z);
  vLN = aNor;
  vLocal = p + vec3(0.5 * iS.x, 0.0, 0.5 * iS.z);
  vCol = iCol;
  vKind = iKind;
  vSeed = iC.x * 0.131 + iC.z * 0.717;
  vW = w;
  vLight = uLightVP * vec4(w, 1.0);
  gl_Position = uViewProj * vec4(w, 1.0);
}`,
  P = `#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 vW, vN, vLN, vLocal, vCol, vSize;
in float vKind, vSeed;
in vec4 vLight;
uniform vec3 uSun, uSunCol, uSky, uBounce, uFog, uCam;
uniform float uDusk, uFogNear, uFogFar;
uniform sampler2DShadow uShadow;
uniform vec3 uPts[12];
uniform vec3 uView;
out vec4 outColor;
float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
float lightMask() {
  if (uView.z <= 0.0) return 1.0;
  float m = 0.0;
  for (int i = 0; i < 12; i++) {
    if (abs(vSeed - (uPts[i].x * 0.131 + uPts[i].y * 0.717)) < 0.004) m = max(m, uPts[i].z);
  }
  return m;
}
vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main() {
  vec3 n = normalize(vN);
  vec3 view = normalize(uCam - vW);
  vec3 alb = vCol;
  vec3 emis = vec3(0.0);
  float gloss = 0.0;
  float kind = floor(vKind + 0.5);
  vec3 warm = vec3(1.0, 0.64, 0.3);
  bool vert = abs(vLN.y) < 0.5;
  float fres = pow(1.0 - max(dot(n, view), 0.0), 3.0);
  if (kind == 4.0) { outColor = vec4(pow(aces(alb * 1.2), vec3(1.0 / 2.2)), 1.0); return; }
  if ((kind == 2.0 || kind == 3.0) && vert) {
    float h = abs(vLN.x) > 0.5 ? vLocal.z : vLocal.x;
    float y = vLocal.y;
    float fy = fract(y / 3.0);
    float fl = floor(y / 3.0);
    float bayW = kind == 2.0 ? 3.0 : 2.6 + 0.9 * hash(vec3(vSeed, 3.0, 1.0));
    float bx = fract(h / bayW);
    float bi = floor(h / bayW);
    float far = smoothstep(0.03, 0.12, length(fwidth(vec2(h, y))));
    if (kind == 2.0) {
      float row = floor(y / 0.075);
      float off = mod(row, 2.0) * 0.12;
      float bxw = fract((h + off) / 0.24);
      float byw = fract(y / 0.075);
      float mortar = max(step(byw, 0.14), step(bxw, 0.06)) * (1.0 - far);
      alb *= 0.82 + 0.3 * hash(vec3(row, floor((h + off) / 0.24), vSeed));
      alb = mix(alb, vec3(0.55, 0.5, 0.44), mortar * 0.6);
    } else {
      float stain = smoothstep(0.55, 1.0, hash(vec3(floor(h * 1.2), 0.0, vSeed))) * (1.0 - fy) * 0.18;
      alb *= (0.93 + 0.07 * hash(vec3(floor(h * 2.0), floor(y * 1.5), vSeed))) * (1.0 - stain);
    }
    float band = 1.0 - step(kind == 2.0 ? 0.1 : 0.07, fy);
    if (vSize.y > 2.0) alb = mix(alb, vec3(0.62, 0.6, 0.56), band * 0.85);
    bool balcony = kind == 3.0 && hash(vec3(vSeed, 1.0, 2.0)) > 0.5 && mod(bi, 2.0) == 0.0 && y > 3.0;
    if (vSize.y < 2.0) {
    } else if (kind == 2.0 && mod(bi, 3.0) == 1.0) {
      float holes = step(0.55, fract(h * 4.0)) * step(0.55, fract(y * 4.0)) * step(0.1, bx) * step(bx, 0.9) * step(0.12, fy) * step(fy, 0.95);
      alb *= 1.0 - 0.6 * holes;
      emis += holes * warm * uDusk * 2.4 * lightMask();
    } else if (balcony) {
      float rail = step(0.08, fy) * step(fy, 0.38) * step(0.04, bx) * step(bx, 0.96);
      float bars = step(0.55, fract(h * 7.0));
      float recess = step(0.38, fy) * step(fy, 0.93) * step(0.04, bx) * step(bx, 0.96);
      alb = mix(alb, mix(alb * 0.5, vec3(0.72), bars * (1.0 - far)), rail * 0.7);
      alb = mix(alb, alb * 0.28, recess);
      float on = step(0.5, hash(vec3(bi, fl, vSeed))) * step(hash(vec3(bi, fl, vSeed + 7.0)) * 0.9, lightMask() - 0.05);
      emis += step(0.3, bx) * step(bx, 0.7) * recess * on * warm * uDusk * 1.4;
    } else {
      float wx0 = kind == 2.0 ? 0.25 : 0.22, wx1 = 1.0 - wx0;
      float frame = step(wx0 - 0.03, bx) * step(bx, wx1 + 0.03) * step(0.26, fy) * step(fy, 0.89);
      float win = step(wx0, bx) * step(bx, wx1) * step(0.3, fy) * step(fy, 0.86);
      float sill = step(wx0 - 0.04, bx) * step(bx, wx1 + 0.04) * step(0.22, fy) * step(fy, 0.26);
      alb = mix(alb, vec3(0.86, 0.85, 0.82), frame * 0.8);
      alb *= 1.0 - sill * 0.45;
      vec3 glass = mix(vec3(0.03, 0.04, 0.05), uSky * 1.1 + uSunCol * 0.04, 0.25 + 0.6 * fres);
      glass *= 1.0 - 0.4 * step(0.78, fy);
      float on = step(kind == 2.0 ? 0.22 : 0.45, hash(vec3(bi, fl, vSeed))) * step(hash(vec3(bi, fl, vSeed + 7.0)) * 0.9, lightMask() - 0.05);
      alb = mix(alb, glass, win);
      gloss = win;
      emis += win * on * warm * uDusk * (kind == 2.0 ? 2.8 : 1.8);
    }
  } else if ((kind == 2.0 || kind == 3.0) && n.y > 0.5) {
    alb = mix(alb, vec3(0.5, 0.48, 0.44), 0.7) * (0.85 + 0.2 * hash(vec3(floor(vW.xz * 0.5), vSeed)));
  } else if (kind == 5.0) {
    alb *= 0.88 + 0.22 * hash(vec3(floor(vW.xz * 2.0), 1.0));
  } else if (kind == 9.0 && n.y > 0.5) {
    vec2 t = fract(vW.xz / 1.2);
    float joint = max(step(t.x, 0.04), step(t.y, 0.04)) * (1.0 - smoothstep(0.05, 0.25, length(fwidth(vW.xz))));
    alb *= (1.0 - joint * 0.12) * (0.94 + 0.08 * hash(vec3(floor(vW.xz / 1.2), 2.0)));
  } else if (kind == 7.0) {
    alb *= 0.78 + 0.4 * hash(floor(vW * 1.6));
  } else if (kind == 6.0) {
    emis += vec3(1.0, 0.8, 0.5) * (0.05 + uDusk * 4.0);
  } else if (kind == 0.0 && n.y > 0.5 && vSize.y < 0.4) {
    alb *= 0.9 + 0.16 * hash(vec3(floor(vW.xz * 1.5), 4.0));
  }
  float ndl = max(dot(n, uSun), 0.0);
  vec3 lc = vLight.xyz / vLight.w * 0.5 + 0.5;
  float sh = 1.0;
  if (lc.x > 0.0 && lc.x < 1.0 && lc.y > 0.0 && lc.y < 1.0 && lc.z < 1.0) {
    vec2 ts = 1.5 / vec2(textureSize(uShadow, 0));
    sh = 0.0;
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) sh += texture(uShadow, vec3(lc.xy + vec2(x, y) * ts, lc.z - 0.0012));
    sh /= 9.0;
  }
  vec3 amb = mix(uBounce, uSky, n.y * 0.5 + 0.5);
  float ao = mix(0.55, 1.0, smoothstep(0.0, 2.5, vW.y));
  if (kind == 7.0) ao = mix(0.6, 1.0, clamp(vLocal.y / max(vSize.y, 0.01), 0.0, 1.0));
  vec3 col = alb * (amb * ao + uSunCol * ndl * sh) + emis;
  if (kind == 1.0) {
    vec3 rn = normalize(n + vec3(sin(vW.x * 2.1 + vW.z * 0.7) * 0.03, 0.0, cos(vW.z * 1.8) * 0.03));
    float wf = 0.08 + 0.7 * pow(1.0 - max(dot(rn, view), 0.0), 4.0);
    col = mix(col, uFog * 0.9 + uSky * 0.3, wf) + uSunCol * pow(max(dot(reflect(-uSun, rn), view), 0.0), 120.0) * sh;
  }
  if (gloss > 0.0) col += uSunCol * pow(max(dot(reflect(-uSun, n), view), 0.0), 60.0) * sh * gloss * 0.5;
  col = mix(col, uFog, smoothstep(uFogNear, uFogFar, length(vW - uCam)));
  outColor = vec4(pow(aces(col * 1.05), vec3(1.0 / 2.2)), 1.0);
}`,
  z = `#version 300 es
out vec2 vNdc;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2.0 - 1.0;
  vNdc = p;
  gl_Position = vec4(p, 0.9999, 1.0);
}`,
  L = `#version 300 es
precision highp float;
in vec2 vNdc;
uniform vec3 uTop, uHorizon;
out vec4 outColor;
void main() {
  float t = clamp(vNdc.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 col = mix(uHorizon, uTop, pow(t, 0.7));
  col = clamp((col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14), 0.0, 1.0);
  outColor = vec4(pow(col, vec3(1.0 / 2.2)), 1.0);
}`,
  I = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=2) in vec3 iC;
layout(location=3) in vec3 iS;
layout(location=4) in float iR;
uniform mat4 uLightVP;
void main() {
  float c = cos(iR), s = sin(iR);
  vec3 p = aPos * iS;
  p.y += 0.5 * iS.y;
  gl_Position = uLightVP * vec4(vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z) + iC, 1.0);
}`,
  U = `#version 300 es
precision mediump float;
void main() {}`;
function W(e, t) {
  let a = e.map((e, t) => ({
      pt: e,
      i: t
    })).sort((e, t) => e.pt[1] - t.pt[1] || e.i - t.i),
    r = [];
  return a.forEach(({
    pt: e
  }, s) => {
    let i = F(w((t - s / Math.max(1, a.length) * .72) / .28));
    i > .01 && r.push([e[0], e[1], e[2], e[3], e[4] * i, e[5], e[6], e[7], e[8]]);
  }), r;
}
export default function Section03_Works() {
  return <Comp_M id="work" desktop={<Comp_C />} mobile={<Comp_U />} />;
}