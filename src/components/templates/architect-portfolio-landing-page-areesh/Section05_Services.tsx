"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let t;
let s = [{
    title: "Site & listening",
    time: "2 weeks",
    gets: ["Topographic & site survey", "Sun and wind study", "Brief workshop with you"],
    text: "We walk the plot at different hours and mark the boundary, the sun angles and the prevailing wind. The first lines on paper are the site itself."
  }, {
    title: "Sketch design",
    time: "3–4 weeks",
    gets: ["3–5 hand-drawn options", "Massing model", "First cost range"],
    text: "Hand sketches on tracing paper. We test three to five ideas with you, then the chosen plan is drawn to scale."
  }, {
    title: "Design development",
    time: "6 weeks",
    gets: ["Plans, sections, elevations", "Structure & MEP coordination", "Updated cost plan"],
    text: "The plan becomes a building. Walls, structure and services are fixed, and the cost plan is updated."
  }, {
    title: "Approvals & documents",
    time: "8–10 weeks",
    gets: ["Dubai Municipality permit", "Civil Defence approval", "120+ construction drawings"],
    text: "Every floor is drawn and checked: Dubai Municipality and Civil Defence submissions, then 120+ construction drawings and a bill of quantities."
  }, {
    title: "On site",
    time: "Until handover",
    gets: ["Weekly site visits", "Stage-by-stage sign-off", "Handover & as-built set"],
    text: "Facades, windows and finishes go in. We visit every week and sign off each stage until the keys are handed over."
  }],
  i = [{
    x0: 0,
    x1: 20,
    z0: 0,
    z1: 6,
    fl: 3
  }, {
    x0: 0,
    x1: 6,
    z0: 6,
    z1: 16,
    fl: 2
  }, {
    x0: 14,
    x1: 20,
    z0: 6,
    z1: 16,
    fl: 1,
    hall: !0
  }],
  n = "#CFCAC0",
  o = "#E0552B",
  l = null;
function Comp_C(e) {
  let t = e * s.length,
    a = e => p(m((t - e - .08) / .8)),
    r = a(0),
    Comp_C = a(1),
    Comp_U = a(2),
    Comp_F = a(3),
    Comp_D = a(4),
    Comp_H = [Comp_G(-30, 24, 50, 32, 0, .12, 5, "#6F6C69"), Comp_G(-5, -5, 25, 21, 0, .15, 0, Comp_D > 0 ? "#9C8B6E" : "#D6C29E"), ...Comp_Y(-8, -6, 4.08, 1), ...Comp_Y(28, -4, 4.42, 2), ...Comp_Y(-9, 16, 3.74, 3), ...Comp_Y(29, 18, 3.4, 4), ...Comp_Y(10, 19, 3.4, 5), ...function () {
      if (l) return l;
      let e = [Comp_G(-120, -30, 140, -24, 0, .12, 5, "#6F6C69"), Comp_G(30, -120, 36, 140, 0, .12, 5, "#6F6C69"), Comp_G(-16, -120, -10, 140, 0, .12, 5, "#6F6C69")],
        t = ["#E8D9BF", "#F2EADB", "#DCC7A6", "#EFE6D6", "#C9D6D8", "#E3D2B5", "#B7CBD1", "#F0E2C8"],
        a = 0;
      for (let [r, s] of [[-60, -18], [38, 80]]) for (let i = -70; i < 70; i += 16) for (let n = r; n < s; n += 14) {
        if (.15 > v(1.7 * ++a)) {
          e.push(...Comp_Y(n + 6, i + 6, 5, a));
          continue;
        }
        e.push(Comp_G(n, i, n + 11, i + 12, 0, 6 + 3 * Math.floor(7 * v(3.1 * a)), 3, t[a % t.length]));
      }
      for (let a = -6; a < 30; a += 13) e.push(Comp_G(a, -70, a + 10, -36, 0, 9 + 3 * Math.floor(5 * v(a)), 3, t[(a + 40) % t.length]));
      for (let t = -6; t < 30; t += 9) e.push(...Comp_Y(t, 26, 4, t + 50));
      return l = e, e;
    }()];
  if (r > 0) {
    let e = 4 * r;
    for (let [t, a] of (m(e - 0) > 0 && Comp_H.push(Comp_G(-5, -5, -5 + 30 * m(e - 0), -4.75, .15, .08, 4, o)), m(e - 1) > 0 && Comp_H.push(Comp_G(24.75, -5, 25, -5 + 26 * m(e - 1), .15, .08, 4, o)), m(e - 2) > 0 && Comp_H.push(Comp_G(25 - 30 * m(e - 2), 20.75, 25, 21, .15, .08, 4, o)), m(e - 3) > 0 && Comp_H.push(Comp_G(-5, 21 - 26 * m(e - 3), -4.75, 21, .15, .08, 4, o)), [[-5, -5], [25, -5], [25, 21], [-5, 21]])) Comp_H.push([t, .15, a, .3, 1.2 * r, .3, 4, o]);
  }
  Comp_C > 0 && Comp_F < 1 && i.forEach((e, t) => {
    let a = m(1.4 * Comp_C - .2 * t);
    if (a <= 0) return;
    let r = (e.x1 - e.x0) * a,
      s = (e.z1 - e.z0) * a;
    Comp_H.push(Comp_G(e.x0, e.z0, e.x0 + r, e.z0 + .22, .16, .06, 4, "#F6EEE3"), Comp_G(e.x0, e.z0, e.x0 + .22, e.z0 + s, .16, .06, 4, "#F6EEE3")), Comp_H.push(Comp_G(e.x1 - .22, e.z1 - s, e.x1, e.z1, .16, .06, 4, "#F6EEE3"), Comp_G(e.x1 - r, e.z1 - .22, e.x1, e.z1, .16, .06, 4, "#F6EEE3"));
  });
  let Comp_X = 3 * Comp_U,
    b = 3 * Comp_F;
  if (Comp_U > 0) for (let e of i) Comp_H.push(Comp_G(e.x0 - .5, e.z0 - .5, e.x1 + .5, e.z1 + .5, .15, .5 * m(4 * Comp_U), 0, n));
  for (let e of i) {
    let t = e.hall ? 4.5 : 3,
      a = e.x1 - e.x0,
      r = e.z1 - e.z0,
      s = Math.max(1, Math.round(a / 4)),
      i = Math.max(1, Math.round(r / 4)),
      o = [];
    for (let t = 0; t <= s; t++) o.push([e.x0 + a * t / s, e.z0], [e.x0 + a * t / s, e.z1]);
    for (let t = 1; t < i; t++) o.push([e.x0, e.z0 + r * t / i], [e.x1, e.z0 + r * t / i]);
    for (let a = 0; a < e.fl; a++) {
      let r = .65 + a * t,
        s = m(Comp_X - a),
        i = m(b - a);
      if (s <= 0) break;
      if (i < 1) for (let [e, a] of o) Comp_H.push([e, r, a, .4, (t - .3) * s, .4, 0, n]);
      s >= 1 && Comp_H.push(Comp_G(e.x0 - .2, e.z0 - .2, e.x1 + .2, e.z1 + .2, r + t - .3, .3, 0, n)), i > 0 && Comp_H.push(Comp_G(e.x0 + .1, e.z0 + .1, e.x1 - .1, e.z1 - .1, r, (t - .3) * p(i), 2, "#C39A72"));
    }
    Comp_D > 0 && Comp_H.push(Comp_G(e.x0 - .2, e.z0 - .2, e.x1 + .2, e.z1 + .2, .65 + e.fl * t, .8 * Comp_D, 0, "#BDB7AC"));
  }
  if (Comp_D > 0) {
    Comp_H.push(Comp_G(7, 8, 13, 15, .15, .06, 0, "#2E6B4E"), Comp_G(7.4, 8.4, 12.6, 14.6, .21, .02, 0, "#3E8A5E"));
    for (let e = 0; e < 4; e++) Comp_H.push(...Comp_Y(1 + 6 * e, 19, 2.38 * Comp_D, 20 + e));
  }
  return {
    parts: Comp_H,
    az: .55 + 2 * Math.PI * p(e) + .25 * Math.sin(e * Math.PI),
    el: 1.15 - .47 * p(m((t - 1.4) / 2.2)),
    dist: 48 - 6 * Comp_U + 2 * Comp_D,
    target: [10, 1 + 4 * Comp_U - Comp_D, 8],
    time: Math.min(2, .15 + .7 * p(m((t - 1.5) / 2.5)) + 1.15 * Comp_D),
    fov: 40
  };
}
function Comp_U(e) {
  let t = Comp_C(e);
  return {
    ...t,
    dist: 1.45 * t.dist
  };
}
function Comp_F({
  mobile: e
}) {
  let t = (0, r.useRef)(null),
    {
      progress: i,
      stage: n,
      goTo: o
    } = function (e) {
      let t = (0, r.useRef)(0),
        [a, i] = (0, r.useState)(0);
      return (0, r.useEffect)(() => {
        let a = 0,
          r = () => {
            a = 0;
            let r = e.current;
            if (!r) return;
            let n = r.getBoundingClientRect(),
              o = n.height - window.innerHeight,
              l = o > 0 ? Math.min(1, Math.max(0, -n.top / o)) : 0;
            t.current = l, i(Math.min(s.length - 1, Math.floor(l * s.length)));
          },
          n = () => {
            a || (a = requestAnimationFrame(r));
          };
        return r(), window.addEventListener("scroll", n, {
          passive: !0
        }), window.addEventListener("resize", n), () => {
          cancelAnimationFrame(a), window.removeEventListener("scroll", n), window.removeEventListener("resize", n);
        };
      }, [e]), {
        progress: t,
        stage: a,
        goTo: t => {
          let a = e.current;
          if (!a) return;
          let r = a.getBoundingClientRect().top + window.scrollY,
            i = a.offsetHeight - window.innerHeight;
          window.scrollTo({
            top: r + i * (t + .6) / s.length,
            behavior: "smooth"
          });
        }
      };
    }(t),
    l = (0, r.useRef)([]),
    Comp_D = "font-['Geist_Mono',ui-monospace,monospace] uppercase";
  return <div ref={t} className="relative h-[500vh] bg-[#1B2140]" style={{
    height: "500svh"
  }}>{<div className="sticky top-0 h-screen w-full overflow-hidden" style={{
      height: "100svh"
    }}>{<Comp_X scene={e ? Comp_U : Comp_C} progressRef={i} onFrame={e => {
        l.current.forEach((t, a) => {
          t && (t.style.transform = `scaleX(${Math.min(1, Math.max(0, e * s.length - a))})`);
        });
      }} className="absolute inset-0" />}{<div className="pointer-events-none absolute inset-x-0 top-0 h-[30%] bg-[linear-gradient(to_bottom,rgba(27,33,64,0.3),transparent)]" />}{<div className="pointer-events-none absolute inset-x-0 bottom-0 h-[35%] bg-[linear-gradient(to_top,rgba(27,33,64,0.6),transparent)]" />}{<h2 className="sr-only">From site visit to handover in five stages</h2>}{<ol className={`absolute grid grid-cols-5 overflow-hidden rounded-[14px] bg-[#FBF6EE]/90 backdrop-blur-md shadow-[0_20px_50px_-30px_rgba(27,33,64,0.6)] ${e ? "bottom-4 left-4 right-4" : "bottom-[2.2vw] left-[3vw] right-[3vw]"}`}>{s.map((t, r) => {
          let s = r === n,
            i = r < n;
          return <li className={`relative ${r ? "border-l border-[#1A1916]/10" : ""}`}>{<span className="absolute inset-x-0 top-0 h-[3px] bg-[#1A1916]/10" />}{<span ref={e => {
              l.current[r] = e;
            }} className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[#B5583B]" />}{<button type="button" onClick={() => o(r)} aria-current={s ? "step" : void 0} aria-label={e ? `Stage ${r + 1}: ${t.title}` : void 0} className={`group flex w-full items-center gap-3 text-left transition-colors duration-500 ${e ? "h-[52px] justify-center" : "h-[76px] px-[22px]"} ${s ? "bg-[#B5583B]/10" : "hover:bg-[#1A1916]/5"}`}>{<span className={`flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full border ${Comp_D} text-[11px] transition-colors duration-500 ${s ? "border-[#B5583B] bg-[#B5583B] text-[#FBF3E8]" : i ? "border-[#B5583B] text-[#B5583B]" : "border-[#1A1916]/25 text-[#1A1916]/55"}`}>{i ? <svg viewBox="0 0 12 12" className="h-[11px] w-[11px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">{<path d="M2.5 6.2 5 8.5 9.5 3.5" />}</svg> : `0${r + 1}`}</span>}{!e && <span className="min-w-0">{<span className={`block truncate text-[15px] font-semibold ${s ? "text-[#1A1916]" : "text-[#1A1916]/70 group-hover:text-[#1A1916]"}`}>{t.title}</span>}{<span className={`block ${Comp_D} text-[10px] tracking-[0.12em] text-[#1A1916]/50`}>{t.time}</span>}</span>}</button>}</li>;
        })}</ol>}</div>}</div>;
}
function Comp_D(e) {
  (0, r.useEffect)(() => {
    if (document.querySelector(`link[href="${e}"]`)) return;
    let t = document.createElement("link");
    t.rel = "stylesheet", t.href = e, document.head.appendChild(t);
  }, [e]);
}
function Comp_H({
  id: e,
  desktop: t,
  mobile: s
}) {
  Comp_D("https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@700;800&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap"), Comp_D("https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800&display=swap");
  let i = function () {
    let [e, t] = (0, r.useState)(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
    return (0, r.useEffect)(() => {
      let e = () => t(document.documentElement.clientWidth);
      return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
    }, []), e;
  }() >= 768;
  return <section id={e} className="font-['Geist',system-ui,sans-serif] text-[#1A1916] antialiased">{i ? t : s}</section>;
}
function Comp_X({
  scene: e,
  duration: s = 2800,
  progressRef: i,
  onFrame: n,
  replayKey: o = 0,
  className: l = "",
  needsFrame: Comp_C
}) {
  let Comp_U = (0, r.useRef)(null),
    Comp_F = (0, r.useRef)(null),
    Comp_D = function () {
      let e = "(prefers-reduced-motion: reduce)",
        [t, a] = (0, r.useState)(() => window.matchMedia(e).matches);
      return (0, r.useEffect)(() => {
        let t = window.matchMedia(e),
          r = () => a(t.matches);
        return t.addEventListener("change", r), () => t.removeEventListener("change", r);
      }, []), t;
    }(),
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
  let v = (0, r.useRef)({
    p: 0,
    start: -1,
    visible: !1,
    raf: 0,
    drawn: -1,
    dirty: !0
  });
  return (0, r.useEffect)(() => {
    v.current.start = -1, v.current.dirty = !0;
  }, [o]), (0, r.useEffect)(() => {
    let e = Comp_U.current,
      a = Comp_F.current,
      r = a?.getContext("2d");
    if (!e || !a || !r) return;
    let s = v.current,
      i = () => {
        let t = e.getBoundingClientRect(),
          r = Math.min(window.devicePixelRatio || 1, 1.75);
        a.width = Math.max(1, Math.round(t.width * r)), a.height = Math.max(1, Math.round(t.height * r)), s.dirty = !0;
      },
      n = e => {
        let i = Comp_H.current;
        if (i.progressRef) {
          let e = i.progressRef.current;
          s.p = i.reduce ? e : s.p + (e - s.p) * .1, 5e-4 > Math.abs(e - s.p) && (s.p = e);
        } else {
          s.start < 0 && (s.start = e);
          let t = Math.min(1, (e - s.start) / i.duration);
          s.p = i.reduce ? 1 : 1 - Math.pow(1 - t, 2.2);
        }
        (s.dirty || Math.abs(s.p - s.drawn) > 5e-4 || i.needsFrame?.()) && (function (e, a, r, s) {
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
                r = a(j, C),
                s = a(B, M),
                i = a(R, T),
                n = (t, a) => Object.fromEntries(a.map(a => [a, e.getUniformLocation(t, a)])),
                o = n(r, ["uViewProj", "uLightVP", "uSun", "uSunCol", "uSky", "uBounce", "uFog", "uCam", "uDusk", "uFogNear", "uFogFar", "uShadow", "uPts", "uView"]),
                l = n(s, ["uLightVP"]),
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
              let v = e.createBuffer();
              for (let [t, a, r] of (e.bindBuffer(e.ARRAY_BUFFER, v), [[2, 3, 0], [3, 3, 12], [4, 1, 24], [5, 3, 28], [6, 1, 40]])) e.enableVertexAttribArray(t), e.vertexAttribPointer(t, a, e.FLOAT, !1, 44, r), e.vertexAttribDivisor(t, 1);
              let b = e.createVertexArray(),
                Comp_G = e.createTexture();
              e.bindTexture(e.TEXTURE_2D, Comp_G), e.texImage2D(e.TEXTURE_2D, 0, e.DEPTH_COMPONENT24, 1536, 1536, 0, e.DEPTH_COMPONENT, e.UNSIGNED_INT, null), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_COMPARE_MODE, e.COMPARE_REF_TO_TEXTURE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
              let Comp_Y = e.createFramebuffer();
              e.bindFramebuffer(e.FRAMEBUFFER, Comp_Y), e.framebufferTexture2D(e.FRAMEBUFFER, e.DEPTH_ATTACHMENT, e.TEXTURE_2D, Comp_G, 0), e.bindFramebuffer(e.FRAMEBUFFER, null);
              let E = {
                  day: {
                    top: Comp_W("#9FBDE6"),
                    hor: Comp_W("#F1EADF"),
                    sun: A(Comp_W("#FFF4E2"), 2.1),
                    sky: A(Comp_W("#BFD0EA"), .62),
                    bounce: A(Comp_W("#DCCDB4"), .4)
                  },
                  gold: {
                    top: Comp_W("#5D72AE"),
                    hor: Comp_W("#F3A970"),
                    sun: A(Comp_W("#FFB070"), 1.8),
                    sky: A(Comp_W("#8C98C4"), .45),
                    bounce: A(Comp_W("#C9A27E"), .3)
                  },
                  dusk: {
                    top: Comp_W("#18204D"),
                    hor: Comp_W("#C76E68"),
                    sun: A(Comp_W("#FF8A5A"), .55),
                    sky: A(Comp_W("#4A5690"), .42),
                    bounce: A(Comp_W("#5B4652"), .18)
                  }
                },
                _ = new Float32Array(17600);
              return {
                render(a, n, Comp_U, Comp_F) {
                  var Comp_H, Comp_X, A, j, C;
                  let R, T, B;
                  (t.width < n || t.height < Comp_U) && (t.width = Math.max(t.width, n), t.height = Math.max(t.height, Comp_U));
                  let M = p(m(Comp_F.time)),
                    D = p(m(Comp_F.time - 1)),
                    P = e => F(F(E.day[e], E.gold[e], M), E.dusk[e], D),
                    z = (48 - 34 * M - 9 * D) * Math.PI / 180,
                    L = Comp_F.az + 1.15,
                    I = N([Math.cos(z) * Math.cos(L), Math.sin(z), Math.cos(z) * Math.sin(L)]),
                    U = Math.cos(Comp_F.el),
                    W = Math.sin(Comp_F.el),
                    O = Comp_F.target,
                    $ = [O[0] + Comp_F.dist * U * Math.cos(Comp_F.az), O[1] + Comp_F.dist * W, O[2] + Comp_F.dist * U * Math.sin(Comp_F.az)],
                    G = [[0, -1, 0, 900, 1, 900, 5 * ("#6F6C69" === Comp_F.ground), Comp_F.ground ?? "#DCCAA8"], ...Comp_F.parts];
                  _.length < 11 * G.length && (_ = new Float32Array(22 * G.length)), G.forEach((e, t) => {
                    let a = Comp_W(e[7]);
                    _.set([e[0], e[1], e[2], e[3], e[4], e[5], e[8] ?? 0, a[0], a[1], a[2], e[6]], 11 * t);
                  }), e.bindBuffer(e.ARRAY_BUFFER, v), e.bufferData(e.ARRAY_BUFFER, _.subarray(0, 11 * G.length), e.DYNAMIC_DRAW);
                  let V = Math.max(12, .75 * Comp_F.dist),
                    H = [O[0], 0, O[2]],
                    X = S((Comp_H = 12 * Comp_F.dist, (R = new Float32Array(16))[0] = 1 / V, R[5] = 1 / V, R[10] = -2 / (Comp_H - .5), R[14] = -(Comp_H + .5) / (Comp_H - .5), R[15] = 1, R), Comp_K([H[0] + I[0] * Comp_F.dist * 5, I[1] * Comp_F.dist * 5, H[2] + I[2] * Comp_F.dist * 5], H));
                  e.bindVertexArray(Comp_D), e.enable(e.DEPTH_TEST), e.disable(e.CULL_FACE), e.bindFramebuffer(e.FRAMEBUFFER, Comp_Y), e.viewport(0, 0, 1536, 1536), e.clear(e.DEPTH_BUFFER_BIT), e.enable(e.POLYGON_OFFSET_FILL), e.polygonOffset(2, 4), e.useProgram(s), e.uniformMatrix4fv(l.uLightVP, !1, X), e.drawElementsInstanced(e.TRIANGLES, 36, e.UNSIGNED_SHORT, 0, G.length), e.disable(e.POLYGON_OFFSET_FILL), e.bindFramebuffer(e.FRAMEBUFFER, null), e.viewport(0, 0, n, Comp_U), e.clear(e.COLOR_BUFFER_BIT | e.DEPTH_BUFFER_BIT);
                  let Y = P("hor");
                  e.disable(e.DEPTH_TEST), e.useProgram(i), e.bindVertexArray(b), e.uniform3fv(Comp_C.uTop, P("top")), e.uniform3fv(Comp_C.uHorizon, Y), e.drawArrays(e.TRIANGLES, 0, 3), e.enable(e.DEPTH_TEST), e.bindVertexArray(Comp_D), e.useProgram(r);
                  let q = S((Comp_X = (Comp_F.fov ?? 34) * Math.PI / 180, A = n / Comp_U, j = Math.max(.1, .01 * Comp_F.dist), C = 40 * Comp_F.dist, T = 1 / Math.tan(Comp_X / 2), (B = new Float32Array(16))[0] = T / A, B[5] = T, B[10] = (C + j) / (j - C), B[11] = -1, B[14] = 2 * C * j / (j - C), B), Comp_K($, O));
                  e.uniformMatrix4fv(o.uViewProj, !1, q), e.uniformMatrix4fv(o.uLightVP, !1, X), e.uniform3fv(o.uSun, I), e.uniform3fv(o.uSunCol, P("sun")), e.uniform3fv(o.uSky, P("sky")), e.uniform3fv(o.uBounce, P("bounce")), e.uniform3fv(o.uFog, Y), e.uniform3fv(o.uCam, $), e.uniform1f(o.uDusk, D), e.uniform1f(o.uFogNear, 2.2 * Comp_F.dist), e.uniform1f(o.uFogFar, 7 * Comp_F.dist), e.activeTexture(e.TEXTURE0), e.bindTexture(e.TEXTURE_2D, Comp_G), e.uniform1i(o.uShadow, 0);
                  let K = new Float32Array(36);
                  Comp_F.lights?.slice(0, 12).forEach((e, t) => K.set(e, 3 * t)), e.uniform3fv(o.uPts, K), e.uniform3f(o.uView, n, Comp_U, +!!Comp_F.lights), e.drawElementsInstanced(e.TRIANGLES, 36, e.UNSIGNED_SHORT, 0, G.length), a.clearRect(0, 0, n, Comp_U), a.drawImage(t, 0, t.height - Comp_U, n, Comp_U, 0, 0, n, Comp_U);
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
        }(r, a.width, a.height, i.scene(s.p)), s.drawn = s.p, s.dirty = !1, i.onFrame?.(s.p)), s.visible && (s.raf = requestAnimationFrame(n));
      };
    i();
    let o = new ResizeObserver(i);
    o.observe(e);
    let l = new IntersectionObserver(([e]) => {
      s.visible = e.isIntersecting, cancelAnimationFrame(s.raf), e.isIntersecting ? (Comp_H.current.progressRef || (s.start = -1), s.raf = requestAnimationFrame(n)) : Comp_H.current.progressRef || (s.p = 0, s.drawn = -1);
    }, {
      threshold: .1
    });
    return l.observe(e), () => {
      cancelAnimationFrame(s.raf), o.disconnect(), l.disconnect();
    };
  }, []), <div ref={Comp_U} className={`${/\b(absolute|fixed)\b/.test(l) ? "" : "relative"} ${l}`}>{<canvas ref={Comp_F} className="absolute inset-0 h-full w-full" aria-hidden="true" />}</div>;
}
let m = e => Math.min(1, Math.max(0, e)),
  p = e => e * e * (3 - 2 * e),
  v = e => {
    let t = 43758.5453 * Math.sin(127.1 * e + 311.7);
    return t - Math.floor(t);
  },
  b = ["#5E8F45", "#6B9A4E", "#4F7F3E", "#7AA55A"];
function Comp_G(e, t, a, r, s, i, n, o, l = 0) {
  return [(e + a) / 2, s, (t + r) / 2, a - e, i, r - t, n, o, l];
}
function Comp_Y(e, t, a, r, s = 0) {
  let i = b[Math.floor(v(r) * b.length)],
    n = 1.2 * a,
    o = [[e, s, t, .09 * a, n, .09 * a, 0, "#8A6B4C"]];
  for (let l = 0; l < 4; l++) o.push([e, s + n - .05 * a, t, 1.05 * a, .07 * a, .3 * a, 7, i, l * Math.PI / 4 + .5 * v(r)]);
  return o.push([e, s + n - .12 * a, t, .32 * a, .18 * a, .32 * a, 7, i, v(3 * r)]), o;
}
let E = new Map();
function Comp_W(e) {
  let t = E.get(e);
  return t || (t = [1, 3, 5].map(t => Math.pow(parseInt(e.slice(t, t + 2), 16) / 255, 2.2)), E.set(e, t)), t;
}
let F = (e, t, a) => [e[0] + (t[0] - e[0]) * a, e[1] + (t[1] - e[1]) * a, e[2] + (t[2] - e[2]) * a],
  A = (e, t) => [e[0] * t, e[1] * t, e[2] * t],
  N = e => {
    let t = Math.hypot(e[0], e[1], e[2]) || 1;
    return [e[0] / t, e[1] / t, e[2] / t];
  };
function S(e, t) {
  let a = new Float32Array(16);
  for (let r = 0; r < 4; r++) for (let s = 0; s < 4; s++) {
    let i = 0;
    for (let a = 0; a < 4; a++) i += e[4 * a + s] * t[4 * r + a];
    a[4 * r + s] = i;
  }
  return a;
}
function Comp_K(e, t) {
  let a = N([e[0] - t[0], e[1] - t[1], e[2] - t[2]]),
    r = Math.abs(a[1]) > .999 ? [0, 0, -1] : [0, 1, 0],
    s = N([r[1] * a[2] - r[2] * a[1], r[2] * a[0] - r[0] * a[2], r[0] * a[1] - r[1] * a[0]]),
    i = [a[1] * s[2] - a[2] * s[1], a[2] * s[0] - a[0] * s[2], a[0] * s[1] - a[1] * s[0]],
    n = t => t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
  return new Float32Array([s[0], i[0], a[0], 0, s[1], i[1], a[1], 0, s[2], i[2], a[2], 0, -n(s), -n(i), -n(a), 1]);
}
let j = `#version 300 es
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
  C = `#version 300 es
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
  R = `#version 300 es
out vec2 vNdc;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2.0 - 1.0;
  vNdc = p;
  gl_Position = vec4(p, 0.9999, 1.0);
}`,
  T = `#version 300 es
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
  B = `#version 300 es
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
  M = `#version 300 es
precision mediump float;
void main() {}`;
export default function Section05_Services() {
  return <Comp_H id="process" desktop={<Comp_F mobile={!1} />} mobile={<Comp_F mobile={!0} />} />;
}