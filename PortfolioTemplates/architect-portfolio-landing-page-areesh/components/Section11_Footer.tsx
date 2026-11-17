"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let t;
let s = [{
    title: "Studio",
    lines: ["Warehouse 21, Street 8", "Al Quoz 1, Dubai", "United Arab Emirates"]
  }, {
    title: "Contact",
    links: [{
      label: "hello@areesh.studio",
      href: "mailto:hello@areesh.studio"
    }, {
      label: "careers@areesh.studio",
      href: "mailto:careers@areesh.studio"
    }]
  }, {
    title: "Follow",
    links: [{
      label: "Instagram",
      href: "#"
    }, {
      label: "LinkedIn",
      href: "#"
    }, {
      label: "Behance",
      href: "#"
    }]
  }, {
    title: "Sitemap",
    links: [{
      label: "Work",
      href: "#work"
    }, {
      label: "Studio",
      href: "#about"
    }, {
      label: "Services",
      href: "#services"
    }, {
      label: "Journal",
      href: "#journal"
    }]
  }],
  i = null;
function Comp_N() {
  if (i) return i;
  let e = [R(-700, -60, 700, 120, 0, .3, 1, "#2E86C1"), R(-700, -66, 700, -60, 0, .6, 9, "#CFC7B8"), R(-4e3, -4e3, 4e3, -66, -.4, .42, 0, "#2B2A3A")],
    t = [],
    a = ["#E8D9BF", "#DCC7A6", "#EFE6D6", "#C9D6D8", "#E3D2B5", "#B7CBD1", "#F0E2C8"],
    r = 0;
  for (let e = 0; e < 3; e++) {
    let s = -80 - 26 * e;
    for (let i = -560; i < 560; i += 15 + 3 * e) {
      if (r++, 16 > Math.abs(i - 150) && 0 === e) continue;
      let Comp_N = 1 - Math.min(1, Math.abs(i - 150) / 420),
        o = 12 + 30 * j(2.7 * r) + 40 * Comp_N + 14 * e,
        l = 9 + 5 * j(1.3 * r),
        Comp_C = R(i, s - l, i + l, s, 0, o, 3, a[r % a.length]);
      t.push({
        boxes: [Comp_C],
        Comp_X: Comp_C[0],
        Comp_Z: Comp_C[2],
        x0: i,
        x1: i + l,
        z0: s - l,
        z1: s,
        Comp_H: o,
        at: 0
      });
    }
  }
  let s = [],
    Comp_N = 0;
  for (let [e, t] of [[14, 70], [11, 50], [8, 40], [5.5, 30], [3.5, 25], [1.6, 30]]) s.push(R(150 - e, -100 - e, 150 + e, -100 + e, Comp_N, t, 3, "#E7E2D8")), Comp_N += t;
  s.push([150, Comp_N, -100, .6, 22, .6, 6, "#FFE7B0"]), t.push({
    boxes: s,
    Comp_X: 150,
    Comp_Z: -100,
    x0: 136,
    x1: 164,
    z0: -114,
    z1: -86,
    Comp_H: Comp_N,
    at: 0
  }), t.forEach((e, t) => {
    e.at = .8 * S((e.Comp_X + 560) / 1120) + .12 * j(5.1 * t);
  }), t[t.length - 1].at = .9;
  for (let t = -560; t <= 560; t += 18) e.push(...function (e, t, a, r = 0) {
    let s = C[Math.floor(j(a) * C.length)],
      i = 1.2 * t,
      Comp_N = [[e, r, -63, .09 * t, i, .09 * t, 0, "#8A6B4C"]];
    for (let o = 0; o < 4; o++) Comp_N.push([e, r + i - .05 * t, -63, 1.05 * t, .07 * t, .3 * t, 7, s, o * Math.PI / 4 + .5 * j(a)]);
    return Comp_N.push([e, r + i - .12 * t, -63, .32 * t, .18 * t, .32 * t, 7, s, j(3 * a)]), Comp_N;
  }(t, 5 + 1.5 * j(t), t + 300));
  for (let t = -560; t <= 560; t += 36) e.push([t, .6, -61, .25, 4.5, .25, 0, "#3B3F44"], [t, 5, -61, .5, .3, .5, 6, "#FFE7B0"]);
  return i = {
    fixed: e,
    buildings: t
  };
}
let o = {
    az: Math.PI / 2,
    el: .07,
    dist: 330,
    target: [0, 78, -100],
    fov: 38
  },
  l = {
    az: Math.PI / 2,
    el: .12,
    dist: 300,
    target: [60, 70, -90],
    fov: 38
  };
function Comp_C({
  cam: e,
  className: t = ""
}) {
  let s = (0, r.useRef)([]),
    i = (0, r.useRef)(null),
    o = (0, r.useRef)(0),
    l = t => {
      let a = i.current;
      if (!a) return;
      let r = a.getBoundingClientRect(),
        o = function (e, t, a, r) {
          let s = e.target,
            i = Math.cos(e.el),
            o = [s[0] + e.dist * i * Math.cos(e.az), s[1] + e.dist * Math.sin(e.el), s[2] + e.dist * i * Math.sin(e.az)],
            l = D([o[0] - s[0], o[1] - s[1], o[2] - s[2]]),
            Comp_C = D([l[2], 0, -l[0]]),
            u = [l[1] * Comp_C[2] - l[2] * Comp_C[1], l[2] * Comp_C[0] - l[0] * Comp_C[2], l[0] * Comp_C[1] - l[1] * Comp_C[0]],
            f = Math.tan(e.fov * Math.PI / 360),
            Comp_D = (2 * t - 1) * f * r,
            Comp_H = (1 - 2 * a) * f,
            Comp_X = D([Comp_C[0] * Comp_D + u[0] * Comp_H - l[0], Comp_C[1] * Comp_D + u[1] * Comp_H - l[1], Comp_C[2] * Comp_D + u[2] * Comp_H - l[2]]),
            Comp_M = null,
            Comp_P = 1 / 0;
          for (let e of Comp_N().buildings) {
            let t = [e.x0, 0, e.z0],
              a = [e.x1, e.Comp_H, e.z1],
              r = 0,
              s = 1 / 0;
            for (let e = 0; e < 3; e++) {
              if (1e-9 > Math.abs(Comp_X[e])) {
                if (o[e] < t[e] || o[e] > a[e]) {
                  r = 1 / 0;
                  break;
                }
                continue;
              }
              let i = (t[e] - o[e]) / Comp_X[e],
                Comp_N = (a[e] - o[e]) / Comp_X[e];
              i > Comp_N && ([i, Comp_N] = [Comp_N, i]), r = Math.max(r, i), s = Math.min(s, Comp_N);
            }
            r <= s && r < Comp_P && (Comp_P = r, Comp_M = e);
          }
          return Comp_M;
        }(e, (t.clientX - r.left) / r.width, (t.clientY - r.top) / r.height, r.width / r.height);
      s.current.forEach(e => {
        e.on = e.Comp_B === o;
      }), o && !s.current.some(e => e.Comp_B === o) && (s.current.length >= 12 && s.current.sort((e, t) => t.s - e.s).pop(), s.current.push({
        Comp_B: o,
        s: 0,
        on: !0
      }));
    },
    u = t => ({
      parts: function (e) {
        let {
            fixed: t,
            buildings: a
          } = Comp_N(),
          r = [...t];
        for (let t of a) {
          let a = k(S((1.1 * e - t.at) / .2));
          if (!(a <= .01)) for (let e of t.boxes) r.push([e[0], e[1] * a, e[2], e[3], e[4] * a, e[5], e[6], e[7], e[8]]);
        }
        return r;
      }(t),
      ...e,
      time: 2,
      ground: "#2B2A3A"
    });
  return <div ref={i} onPointerMove={l} onPointerDown={l} onPointerLeave={() => s.current.forEach(e => {
    e.on = !1;
  })} className={`absolute inset-0 ${t}`}>{<N scene={e => ({
      ...u(e),
      lights: s.current.map(e => [e.Comp_B.Comp_X, e.Comp_B.Comp_Z, e.s])
    })} needsFrame={() => {
      let e = performance.now(),
        t = Math.min(64, e - (o.current || e));
      return o.current = e, !!s.current.length && (s.current.forEach(e => {
        e.s = S(e.s + (e.on ? t / 600 : -t / 1200));
      }), s.current = s.current.filter(e => e.on || e.s > 0), !0);
    }} duration={6e3} className="absolute inset-0" />}</div>;
}
let u = "font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif]",
  f = "font-['Geist_Mono',ui-monospace,monospace] uppercase";
function Comp_D({
  Comp_C: e
}) {
  return <div>{<p className={`${f} text-[11px] tracking-[0.14em] text-[#F3A970]`}>{e.title}</p>}{<ul className="mt-4 flex flex-col gap-[10px] text-[15px] text-[#FBF3E8]/80">{e.lines?.map(e => <li>{e}</li>)}{e.links?.map(e => <li>{<a href={e.href} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-[2px] transition-[background-size,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[length:100%_1px] hover:text-[#F3A970]">{e.label}</a>}</li>)}</ul>}</div>;
}
function Comp_H({
  mobile: e
}) {
  let [t, s] = (0, r.useState)(""),
    [i, Comp_N] = (0, r.useState)(!1);
  return <form onSubmit={e => {
    e.preventDefault(), t.includes("@") && Comp_N(!0);
  }} className={e ? "" : "w-full"}>{<label htmlFor={e ? "nl-m" : "nl-d"} className={`${f} text-[11px] tracking-[0.14em] text-[#F3A970]`}>Site notes, once a month</label>}{<div className="mt-4 flex h-[60px] items-center rounded-full border border-[#FBF3E8]/20 bg-[#FBF3E8]/5 pl-6 pr-[6px] transition-colors focus-within:border-[#F3A970]">{i ? <p className="flex-1 text-[15px] text-[#FBF3E8]" role="status">Thank you. The next note arrives on the first Monday of the month.</p> : <React.Fragment>{<input id={e ? "nl-m" : "nl-d"} type="email" required={!0} value={t} onChange={e => s(e.target.value)} placeholder="Your email" className="min-w-0 flex-1 bg-transparent text-[15px] text-[#FBF3E8] placeholder:text-[#FBF3E8]/40 focus:outline-none" />}{<button type="submit" className="group flex h-[48px] shrink-0 items-center gap-2 rounded-full bg-[#B5583B] px-5 text-[14px] font-medium text-[#FBF3E8] transition-colors duration-500 hover:bg-[#F3A970] hover:text-[#1B2140]">Subscribe{<F className="h-[14px] w-[14px] transition-transform duration-500 group-hover:translate-x-[3px]" />}</button>}</React.Fragment>}</div>}</form>;
}
function Comp_X() {
  return <Comp_B height={1100} className="bg-[#1B2140] text-[#FBF3E8]">{<Comp_W style={Comp_V(80, 110, 760)}>{<div className="text-[#FBF3E8]">{<A />}</div>}{<p className={`mt-[28px] ${u} text-[56px] font-extrabold leading-[1.02] tracking-[-0.035em]`}>Every building starts with {<span className="text-[#F3A970]">a walk on the site.</span>}</p>}</Comp_W>}{<Comp_W delay={150} style={Comp_V(980, 150, 540)}>{<Comp_H mobile={!1} />}</Comp_W>}{<div style={Comp_V(80, 330, 1440)} className="h-px bg-[#FBF3E8]/15" />}{<div style={Comp_V(80, 380, 1440)} className="grid grid-cols-4 gap-[40px]">{s.map((e, t) => <Comp_W delay={90 * t}>{<Comp_D Comp_C={e} />}</Comp_W>)}</div>}{<div style={Comp_V(0, 560, 1600, 540)} className="overflow-hidden">{<Comp_C cam={o} />}{<div className="pointer-events-none absolute inset-x-0 top-0 h-[200px] bg-[linear-gradient(to_bottom,#1B2140,rgba(27,33,64,0))]" />}{<p className={`pointer-events-none absolute left-[62px] top-[20px] select-none ${u} text-[300px] font-extrabold leading-[0.8] tracking-[-0.035em] text-[#FBF3E8]`} aria-hidden="true">areesh{<span className="text-[#F3A970]">.</span>}</p>}</div>}</Comp_B>;
}
function Comp_M() {
  return <div className="bg-[#1B2140] text-[#FBF3E8]">{<div className="px-5 pt-14">{<A />}{<p className={`mt-6 ${u} text-[32px] font-extrabold leading-[1.04] tracking-[-0.035em]`}>Every building starts with {<span className="text-[#F3A970]">a walk on the site.</span>}</p>}{<div className="mt-8">{<Comp_H mobile={!0} />}</div>}{<div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-9 border-t border-[#FBF3E8]/15 pt-10">{s.map(e => <Comp_D Comp_C={e} />)}</div>}</div>}{<div className="relative mt-10 h-[300px] overflow-hidden">{<Comp_C cam={l} className="touch-pan-y" />}{<div className="pointer-events-none absolute inset-x-0 top-0 h-[110px] bg-[linear-gradient(to_bottom,#1B2140,rgba(27,33,64,0))]" />}{<p className={`pointer-events-none absolute left-4 top-2 select-none ${u} text-[25vw] font-extrabold leading-[1] tracking-[-0.035em] text-[#FBF3E8]`} aria-hidden="true">areesh{<span className="text-[#F3A970]">.</span>}</p>}</div>}</div>;
}
function Comp_P() {
  let [e, t] = (0, r.useState)(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return (0, r.useEffect)(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_V(e, t, a, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: a,
    height: r
  };
}
function Comp_B({
  height: e,
  children: t,
  className: r = ""
}) {
  let s = Comp_P() / 1600;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * s
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${s})`,
      transformOrigin: "top left"
    }}>{t}</div>}</div>;
}
function Comp_G(e) {
  (0, r.useEffect)(() => {
    if (document.querySelector(`link[href="${e}"]`)) return;
    let t = document.createElement("link");
    t.rel = "stylesheet", t.href = e, document.head.appendChild(t);
  }, [e]);
}
function Comp_Y({
  id: e,
  desktop: t,
  mobile: r
}) {
  Comp_G("https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@700;800&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap"), Comp_G("https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800&display=swap");
  let s = Comp_P() >= 768;
  return <section id={e} className="font-['Geist',system-ui,sans-serif] text-[#1A1916] antialiased">{s ? t : r}</section>;
}
function E() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, a] = (0, r.useState)(() => window.matchMedia(e).matches);
  return (0, r.useEffect)(() => {
    let t = window.matchMedia(e),
      r = () => a(t.matches);
    return t.addEventListener("change", r), () => t.removeEventListener("change", r);
  }, []), t;
}
function Comp_W({
  children: e,
  delay: t = 0,
  className: s = "",
  style: i
}) {
  let Comp_N = (0, r.useRef)(null),
    [o, l] = (0, r.useState)(!1),
    Comp_C = E();
  (0, r.useEffect)(() => {
    let e = Comp_N.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => l(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, []);
  let u = o || Comp_C,
    f = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_N} className={s} style={{
    ...i,
    opacity: +!!u,
    transform: u ? "none" : "translateY(64px) scale(0.96)",
    filter: u ? "none" : "blur(12px)",
    transition: Comp_C ? "none" : `opacity 1100ms ${f} ${t}ms, transform 1100ms ${f} ${t}ms, filter 1100ms ${f} ${t}ms`
  }}>{e}</div>;
}
function F({
  className: e = ""
}) {
  return <svg viewBox="0 0 16 16" fill="none" className={e} aria-hidden="true">{<path d="M2 8h11.5M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" />}</svg>;
}
function A({
  className: e = ""
}) {
  return <a href="#top" className={`inline-flex items-center gap-[10px] ${e}`} aria-label="Areesh Studio home">{<svg viewBox="0 0 28 28" className="h-[26px] w-[26px]" fill="none" aria-hidden="true">{<path d="M3 25V11L14 3l11 8v14" stroke="currentColor" strokeWidth="1.8" />}{<path d="M3 25h22M9 25v-8h10v8" stroke="currentColor" strokeWidth="1.8" />}{<path d="M14 3v6" stroke="#B5583B" strokeWidth="1.8" />}</svg>}{<span className="font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[20px] font-bold tracking-[-0.01em]">areesh</span>}</a>;
}
function N({
  scene: e,
  duration: s = 2800,
  progressRef: i,
  onFrame: Comp_N,
  replayKey: o = 0,
  className: l = "",
  needsFrame: Comp_C
}) {
  let u = (0, r.useRef)(null),
    f = (0, r.useRef)(null),
    Comp_D = E(),
    Comp_H = (0, r.useRef)({
      scene: e,
      duration: s,
      progressRef: i,
      onFrame: Comp_N,
      reduce: Comp_D,
      needsFrame: Comp_C
    });
  Comp_H.current = {
    scene: e,
    duration: s,
    progressRef: i,
    onFrame: Comp_N,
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
  }, [o]), (0, r.useEffect)(() => {
    let e = u.current,
      a = f.current,
      r = a?.getContext("2d");
    if (!e || !a || !r) return;
    let s = Comp_X.current,
      i = () => {
        let t = e.getBoundingClientRect(),
          r = Math.min(window.devicePixelRatio || 1, 1.75);
        a.width = Math.max(1, Math.round(t.width * r)), a.height = Math.max(1, Math.round(t.height * r)), s.dirty = !0;
      },
      Comp_N = e => {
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
                r = a(L, I),
                s = a(O, $),
                i = a(U, W),
                Comp_N = (t, a) => Object.fromEntries(a.map(a => [a, e.getUniformLocation(t, a)])),
                o = Comp_N(r, ["uViewProj", "uLightVP", "uSun", "uSunCol", "uSky", "uBounce", "uFog", "uCam", "uDusk", "uFogNear", "uFogFar", "uShadow", "uPts", "uView"]),
                l = Comp_N(s, ["uLightVP"]),
                Comp_C = Comp_N(i, ["uTop", "uHorizon"]),
                u = [],
                f = [];
              [[[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, 1]], [[0, -1, 0], [1, 0, 0], [0, 0, -1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]]].forEach(([e, t, a], r) => {
                for (let [r, s] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) u.push(...[0, 1, 2].map(i => .5 * e[i] + t[i] * r * .5 + a[i] * s * .5), ...e);
                f.push(4 * r, 4 * r + 1, 4 * r + 2, 4 * r, 4 * r + 2, 4 * r + 3);
              });
              let Comp_D = e.createVertexArray();
              e.bindVertexArray(Comp_D);
              let Comp_H = e.createBuffer();
              e.bindBuffer(e.ARRAY_BUFFER, Comp_H), e.bufferData(e.ARRAY_BUFFER, new Float32Array(u), e.STATIC_DRAW), e.enableVertexAttribArray(0), e.vertexAttribPointer(0, 3, e.FLOAT, !1, 24, 0), e.enableVertexAttribArray(1), e.vertexAttribPointer(1, 3, e.FLOAT, !1, 24, 12);
              let Comp_X = e.createBuffer();
              e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, Comp_X), e.bufferData(e.ELEMENT_ARRAY_BUFFER, new Uint16Array(f), e.STATIC_DRAW);
              let Comp_M = e.createBuffer();
              for (let [t, a, r] of (e.bindBuffer(e.ARRAY_BUFFER, Comp_M), [[2, 3, 0], [3, 3, 12], [4, 1, 24], [5, 3, 28], [6, 1, 40]])) e.enableVertexAttribArray(t), e.vertexAttribPointer(t, a, e.FLOAT, !1, 44, r), e.vertexAttribDivisor(t, 1);
              let Comp_P = e.createVertexArray(),
                Comp_V = e.createTexture();
              e.bindTexture(e.TEXTURE_2D, Comp_V), e.texImage2D(e.TEXTURE_2D, 0, e.DEPTH_COMPONENT24, 1536, 1536, 0, e.DEPTH_COMPONENT, e.UNSIGNED_INT, null), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_COMPARE_MODE, e.COMPARE_REF_TO_TEXTURE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
              let Comp_B = e.createFramebuffer();
              e.bindFramebuffer(e.FRAMEBUFFER, Comp_B), e.framebufferTexture2D(e.FRAMEBUFFER, e.DEPTH_ATTACHMENT, e.TEXTURE_2D, Comp_V, 0), e.bindFramebuffer(e.FRAMEBUFFER, null);
              let Comp_G = {
                  day: {
                    top: B("#9FBDE6"),
                    hor: B("#F1EADF"),
                    sun: _(B("#FFF4E2"), 2.1),
                    sky: _(B("#BFD0EA"), .62),
                    bounce: _(B("#DCCDB4"), .4)
                  },
                  gold: {
                    top: B("#5D72AE"),
                    hor: B("#F3A970"),
                    sun: _(B("#FFB070"), 1.8),
                    sky: _(B("#8C98C4"), .45),
                    bounce: _(B("#C9A27E"), .3)
                  },
                  dusk: {
                    top: B("#18204D"),
                    hor: B("#C76E68"),
                    sun: _(B("#FF8A5A"), .55),
                    sky: _(B("#4A5690"), .42),
                    bounce: _(B("#5B4652"), .18)
                  }
                },
                Comp_Y = new Float32Array(17600);
              return {
                render(a, Comp_N, u, f) {
                  var Comp_H, Comp_X, E, Comp_W, F;
                  let A, N, j;
                  (t.width < Comp_N || t.height < u) && (t.width = Math.max(t.width, Comp_N), t.height = Math.max(t.height, u));
                  let C = k(S(f.time)),
                    R = k(S(f.time - 1)),
                    T = e => M(M(Comp_G.day[e], Comp_G.gold[e], C), Comp_G.dusk[e], R),
                    _ = (48 - 34 * C - 9 * R) * Math.PI / 180,
                    L = f.az + 1.15,
                    I = D([Math.cos(_) * Math.cos(L), Math.sin(_), Math.cos(_) * Math.sin(L)]),
                    U = Math.cos(f.el),
                    W = Math.sin(f.el),
                    O = f.target,
                    $ = [O[0] + f.dist * U * Math.cos(f.az), O[1] + f.dist * W, O[2] + f.dist * U * Math.sin(f.az)],
                    G = [[0, -1, 0, 900, 1, 900, 5 * ("#6F6C69" === f.ground), f.ground ?? "#DCCAA8"], ...f.parts];
                  Comp_Y.length < 11 * G.length && (Comp_Y = new Float32Array(22 * G.length)), G.forEach((e, t) => {
                    let a = B(e[7]);
                    Comp_Y.set([e[0], e[1], e[2], e[3], e[4], e[5], e[8] ?? 0, a[0], a[1], a[2], e[6]], 11 * t);
                  }), e.bindBuffer(e.ARRAY_BUFFER, Comp_M), e.bufferData(e.ARRAY_BUFFER, Comp_Y.subarray(0, 11 * G.length), e.DYNAMIC_DRAW);
                  let V = Math.max(12, .75 * f.dist),
                    H = [O[0], 0, O[2]],
                    X = P((Comp_H = 12 * f.dist, (A = new Float32Array(16))[0] = 1 / V, A[5] = 1 / V, A[10] = -2 / (Comp_H - .5), A[14] = -(Comp_H + .5) / (Comp_H - .5), A[15] = 1, A), Comp_Z([H[0] + I[0] * f.dist * 5, I[1] * f.dist * 5, H[2] + I[2] * f.dist * 5], H));
                  e.bindVertexArray(Comp_D), e.enable(e.DEPTH_TEST), e.disable(e.CULL_FACE), e.bindFramebuffer(e.FRAMEBUFFER, Comp_B), e.viewport(0, 0, 1536, 1536), e.clear(e.DEPTH_BUFFER_BIT), e.enable(e.POLYGON_OFFSET_FILL), e.polygonOffset(2, 4), e.useProgram(s), e.uniformMatrix4fv(l.uLightVP, !1, X), e.drawElementsInstanced(e.TRIANGLES, 36, e.UNSIGNED_SHORT, 0, G.length), e.disable(e.POLYGON_OFFSET_FILL), e.bindFramebuffer(e.FRAMEBUFFER, null), e.viewport(0, 0, Comp_N, u), e.clear(e.COLOR_BUFFER_BIT | e.DEPTH_BUFFER_BIT);
                  let Y = T("hor");
                  e.disable(e.DEPTH_TEST), e.useProgram(i), e.bindVertexArray(Comp_P), e.uniform3fv(Comp_C.uTop, T("top")), e.uniform3fv(Comp_C.uHorizon, Y), e.drawArrays(e.TRIANGLES, 0, 3), e.enable(e.DEPTH_TEST), e.bindVertexArray(Comp_D), e.useProgram(r);
                  let q = P((Comp_X = (f.fov ?? 34) * Math.PI / 180, E = Comp_N / u, Comp_W = Math.max(.1, .01 * f.dist), F = 40 * f.dist, N = 1 / Math.tan(Comp_X / 2), (j = new Float32Array(16))[0] = N / E, j[5] = N, j[10] = (F + Comp_W) / (Comp_W - F), j[11] = -1, j[14] = 2 * F * Comp_W / (Comp_W - F), j), Comp_Z($, O));
                  e.uniformMatrix4fv(o.uViewProj, !1, q), e.uniformMatrix4fv(o.uLightVP, !1, X), e.uniform3fv(o.uSun, I), e.uniform3fv(o.uSunCol, T("sun")), e.uniform3fv(o.uSky, T("sky")), e.uniform3fv(o.uBounce, T("bounce")), e.uniform3fv(o.uFog, Y), e.uniform3fv(o.uCam, $), e.uniform1f(o.uDusk, R), e.uniform1f(o.uFogNear, 2.2 * f.dist), e.uniform1f(o.uFogFar, 7 * f.dist), e.activeTexture(e.TEXTURE0), e.bindTexture(e.TEXTURE_2D, Comp_V), e.uniform1i(o.uShadow, 0);
                  let K = new Float32Array(36);
                  f.lights?.slice(0, 12).forEach((e, t) => K.set(e, 3 * t)), e.uniform3fv(o.uPts, K), e.uniform3f(o.uView, Comp_N, u, +!!f.lights), e.drawElementsInstanced(e.TRIANGLES, 36, e.UNSIGNED_SHORT, 0, G.length), a.clearRect(0, 0, Comp_N, u), a.drawImage(t, 0, t.height - u, Comp_N, u, 0, 0, Comp_N, u);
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
        }(r, a.width, a.height, i.scene(s.Comp_P)), s.drawn = s.Comp_P, s.dirty = !1, i.onFrame?.(s.Comp_P)), s.visible && (s.raf = requestAnimationFrame(Comp_N));
      };
    i();
    let o = new ResizeObserver(i);
    o.observe(e);
    let l = new IntersectionObserver(([e]) => {
      s.visible = e.isIntersecting, cancelAnimationFrame(s.raf), e.isIntersecting ? (Comp_H.current.progressRef || (s.start = -1), s.raf = requestAnimationFrame(Comp_N)) : Comp_H.current.progressRef || (s.Comp_P = 0, s.drawn = -1);
    }, {
      threshold: .1
    });
    return l.observe(e), () => {
      cancelAnimationFrame(s.raf), o.disconnect(), l.disconnect();
    };
  }, []), <div ref={u} className={`${/\b(absolute|fixed)\b/.test(l) ? "" : "relative"} ${l}`}>{<canvas ref={f} className="absolute inset-0 h-full w-full" aria-hidden="true" />}</div>;
}
let S = e => Math.min(1, Math.max(0, e)),
  k = e => e * e * (3 - 2 * e),
  j = e => {
    let t = 43758.5453 * Math.sin(127.1 * e + 311.7);
    return t - Math.floor(t);
  },
  C = ["#5E8F45", "#6B9A4E", "#4F7F3E", "#7AA55A"];
function R(e, t, a, r, s, i, Comp_N, o, l = 0) {
  return [(e + a) / 2, s, (t + r) / 2, a - e, i, r - t, Comp_N, o, l];
}
let T = new Map();
function B(e) {
  let t = T.get(e);
  return t || (t = [1, 3, 5].map(t => Math.pow(parseInt(e.slice(t, t + 2), 16) / 255, 2.2)), T.set(e, t)), t;
}
let M = (e, t, a) => [e[0] + (t[0] - e[0]) * a, e[1] + (t[1] - e[1]) * a, e[2] + (t[2] - e[2]) * a],
  _ = (e, t) => [e[0] * t, e[1] * t, e[2] * t],
  D = e => {
    let t = Math.hypot(e[0], e[1], e[2]) || 1;
    return [e[0] / t, e[1] / t, e[2] / t];
  };
function P(e, t) {
  let a = new Float32Array(16);
  for (let r = 0; r < 4; r++) for (let s = 0; s < 4; s++) {
    let i = 0;
    for (let a = 0; a < 4; a++) i += e[4 * a + s] * t[4 * r + a];
    a[4 * r + s] = i;
  }
  return a;
}
function Comp_Z(e, t) {
  let a = D([e[0] - t[0], e[1] - t[1], e[2] - t[2]]),
    r = Math.abs(a[1]) > .999 ? [0, 0, -1] : [0, 1, 0],
    s = D([r[1] * a[2] - r[2] * a[1], r[2] * a[0] - r[0] * a[2], r[0] * a[1] - r[1] * a[0]]),
    i = [a[1] * s[2] - a[2] * s[1], a[2] * s[0] - a[0] * s[2], a[0] * s[1] - a[1] * s[0]],
    Comp_N = t => t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
  return new Float32Array([s[0], i[0], a[0], 0, s[1], i[1], a[1], 0, s[2], i[2], a[2], 0, -Comp_N(s), -Comp_N(i), -Comp_N(a), 1]);
}
let L = `#version 300 es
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
  I = `#version 300 es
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
  U = `#version 300 es
out vec2 vNdc;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2.0 - 1.0;
  vNdc = p;
  gl_Position = vec4(p, 0.9999, 1.0);
}`,
  W = `#version 300 es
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
  O = `#version 300 es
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
  $ = `#version 300 es
precision mediump float;
void main() {}`;
export default function Section11_Footer() {
  return <Comp_Y id="footer" desktop={<Comp_X />} mobile={<Comp_M />} />;
}