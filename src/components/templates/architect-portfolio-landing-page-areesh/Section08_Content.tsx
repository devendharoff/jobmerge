// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let t;
let s = "#C39A72",
  i = "#BDB7AC",
  n = [{
    tag: "Field notes",
    date: "12 Sep 2026",
    title: "Why our courtyard villas turn their backs to the south",
    read: "6 min read",
    scene: e => ({
      parts: [N(3, 3, 9, 9, 0, .08, 9, "#CFC7B8"), ...S(6, 6, 3.4, 1), ...S(-4, 12, 3.06, 2), ...S(15, -3, 3.4, 3), ...U([N(0, 0, 12, 3, 0, 6, 2, s), N(0, 3, 3, 9, 0, 3, 2, s), N(9, 3, 12, 9, 0, 3, 2, s), N(0, 9, 12, 12, 0, 3, 2, s), N(-.3, -.3, 12.3, 3.3, 6, .35, 0, i), N(-.3, 3, 3.3, 12.3, 3, .3, 0, i), N(8.7, 3, 12.3, 12.3, 3, .3, 0, i)], e)],
      az: .6,
      el: .95,
      dist: 34,
      target: [6, 1, 6],
      time: .75
    })
  }, {
    tag: "Material",
    date: "28 Aug 2026",
    title: "Mashrabiya screens: a field guide for clients",
    read: "8 min read",
    scene: e => ({
      parts: [N(-6, -3, 16, 6, 0, .12, 9, "#CFC7B8"), ...S(-3.5, -1.5, 2.72, 5), N(1, 2.2, 3.4, 2.8, .12, .45, 0, "#6B5240"), ...U([N(0, 0, 9, .4, .12, 6, 2, s), N(-.1, -.1, 9.1, .5, 6.12, .25, 0, i)], e)],
      az: 1.3,
      el: .16,
      dist: 7.5,
      target: [4.2, 2.3, .2],
      time: .85
    })
  }, {
    tag: "Practice",
    date: "03 Aug 2026",
    title: "What a Dubai building permit actually takes in 2026",
    read: "5 min read",
    scene: e => ({
      parts: [N(-16, -12, 28, 22, 0, .2, 9, "#CFC7B8"), N(-14, -10, -4, 2, .2, 15, 3, "#E8D9BF"), N(16, -10, 26, 4, .2, 21, 3, "#F2EADB"), N(-10, -26, 20, -14, .2, 24, 3, "#DCC7A6"), ...S(-12, 14, 2.72, 1), ...S(22, 14, 2.72, 2), ...U([N(0, 0, 12, 9, .2, 3, 3, "#F0E2C8"), N(1, 1, 11, 8, 3.2, 12, 3, "#F0E2C8"), N(2, 2, 10, 7, 15.2, 6, 3, "#F0E2C8"), N(3, 3, 9, 6, 21.2, 3, 3, "#F0E2C8")], e)],
      az: .75,
      el: .42,
      dist: 56,
      target: [6, 10, 4],
      time: .25
    })
  }];
function Comp_O({
  a: e,
  replay: t,
  className: r = ""
}) {
  return <div className={`relative overflow-hidden rounded-[20px] bg-[#DCD6CA] ${r}`}>{<Comp_Y scene={e.scene} replayKey={t} duration={2400} className="absolute inset-0" />}</div>;
}
function Comp_L() {
  let [e, t] = React.useState([0, 0, 0]);
  return <Comp_D height={927} className="bg-[#F6EEE3]">{<Comp_P style={Comp_F(80, 110)}>{<Comp_G index="07">Journal</Comp_G>}</Comp_P>}{<Comp_P delay={200} style={Comp_F(76, 160, 1150)}>{<h2 className="font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[67px] font-extrabold leading-[1] tracking-[-0.035em]">Notes from the studio and the site.</h2>}</Comp_P>}{<Comp_P delay={300} style={Comp_F(1300, 196, 220)} className="text-right">{<Comp_B href="#journal" className="text-[15px] font-medium">All articles</Comp_B>}</Comp_P>}{<div style={Comp_F(80, 287, 1440)} className="grid grid-cols-3 gap-[40px]">{n.map((r, s) => <Comp_P delay={110 * s}>{<a href="#journal" className="group block" onMouseEnter={() => t(e => e.map((e, t) => t === s ? e + 1 : e))}>{<Comp_O a={r} replay={e[s]} className="h-[340px] w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[6px]" />}{<div className="mt-[22px] flex items-center gap-[12px] font-['Geist_Mono',ui-monospace,monospace] text-[12px] uppercase tracking-[0.12em]">{<span className="text-[#B5583B]">{r.tag}</span>}{<span className="h-px w-[18px] bg-[#1A1916]/30" />}{<span className="text-[#1A1916]/55">{r.date}</span>}</div>}{<h3 className="mt-[14px] font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[26px] font-bold leading-[1.15] tracking-[-0.01em]">{<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat transition-[background-size] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[length:100%_1.5px]">{r.title}</span>}</h3>}{<p className="mt-[14px] flex items-center gap-2 text-[14px] text-[#1A1916]/60">{r.read}{<Comp_V className="h-[14px] w-[14px] transition-transform duration-500 group-hover:translate-x-1 group-hover:-rotate-45" />}</p>}</a>}</Comp_P>)}</div>}</Comp_D>;
}
function Comp_C() {
  return <div className="bg-[#F6EEE3] px-5 py-16">{<Comp_P>{<Comp_G index="07">Journal</Comp_G>}</Comp_P>}{<Comp_P delay={200}>{<h2 className="mt-5 font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[35px] font-extrabold leading-[1] tracking-[-0.035em]">Notes from the studio and the site.</h2>}</Comp_P>}{<div className="mt-[60px] flex flex-col gap-12">{n.map(e => <Comp_P>{<a href="#journal" className="block">{<div className="flex items-center gap-3 font-['Geist_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.12em]">{<span className="text-[#B5583B]">{e.tag}</span>}{<span className="text-[#1A1916]/55">{e.date}</span>}</div>}{<h3 className="mt-2 font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[22px] font-bold leading-[1.15] tracking-[-0.01em]">{e.title}</h3>}{<p className="mt-1 text-[14px] text-[#1A1916]/60">{e.read}</p>}{<Comp_O a={e} replay={0} className="mt-4 aspect-[4/3] w-full" />}</a>}</Comp_P>)}</div>}{<Comp_P className="mt-10">{<Comp_B href="#journal" className="text-[15px] font-medium">All articles</Comp_B>}</Comp_P>}</div>;
}
function Comp_U() {
  let [e, t] = React.useState(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return React.useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_F(e, t, a, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: a,
    height: r
  };
}
function Comp_D({
  height: e,
  children: t,
  className: r = ""
}) {
  let s = Comp_U() / 1600;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * s
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${s})`,
      transformOrigin: "top left"
    }}>{t}</div>}</div>;
}
function Comp_H(e) {
  React.useEffect(() => {
    if (document.querySelector(`link[href="${e}"]`)) return;
    let t = document.createElement("link");
    t.rel = "stylesheet", t.href = e, document.head.appendChild(t);
  }, [e]);
}
function Comp_X({
  id: e,
  desktop: t,
  mobile: r
}) {
  Comp_H("https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@700;800&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap"), Comp_H("https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800&display=swap");
  let s = Comp_U() >= 768;
  return <section id={e} className="font-['Geist',system-ui,sans-serif] text-[#1A1916] antialiased">{s ? t : r}</section>;
}
function Comp_M() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, a] = React.useState(() => window.matchMedia(e).matches);
  return React.useEffect(() => {
    let t = window.matchMedia(e),
      r = () => a(t.matches);
    return t.addEventListener("change", r), () => t.removeEventListener("change", r);
  }, []), t;
}
function Comp_P({
  children: e,
  delay: t = 0,
  className: s = "",
  style: i
}) {
  let n = React.useRef(null),
    [Comp_O, Comp_L] = React.useState(!1),
    Comp_C = Comp_M();
  React.useEffect(() => {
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
function Comp_V({
  className: e = ""
}) {
  return <svg viewBox="0 0 16 16" fill="none" className={e} aria-hidden="true">{<path d="M2 8h11.5M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" />}</svg>;
}
function Comp_B({
  children: e,
  href: t = "#",
  className: r = ""
}) {
  let s = "ease-[cubic-bezier(0.16,1,0.3,1)]";
  return <a href={t} className={`group inline-flex items-center gap-2 ${r}`}>{<span className={`bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-[3px] transition-[background-size] duration-500 ${s} group-hover:bg-[length:100%_1px]`}>{e}</span>}{<Comp_V className={`h-4 w-4 transition-transform duration-500 ${s} group-hover:translate-x-1 group-hover:-rotate-45`} />}</a>;
}
function Comp_G({
  index: e,
  children: t,
  dark: r = !1
}) {
  return <div className={`flex items-center gap-3 font-['Geist_Mono',ui-monospace,monospace] text-[13px] uppercase tracking-[0.14em] ${r ? "text-[#FBF3E8]" : "text-[#1A1916]"}`}>{<span className={r ? "text-[#F3A970]" : "text-[#B5583B]"}>[{e}]</span>}{<span>{t}</span>}{<span className={`h-px w-10 ${r ? "bg-[#FBF3E8]/30" : "bg-[#1A1916]/25"}`} />}</div>;
}
function Comp_Y({
  scene: e,
  duration: s = 2800,
  progressRef: i,
  onFrame: n,
  replayKey: Comp_O = 0,
  className: Comp_L = "",
  needsFrame: Comp_C
}) {
  let Comp_U = React.useRef(null),
    Comp_F = React.useRef(null),
    Comp_D = Comp_M(),
    Comp_H = React.useRef({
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
  let Comp_X = React.useRef({
    Comp_P: 0,
    start: -1,
    visible: !1,
    raf: 0,
    drawn: -1,
    dirty: !0
  });
  return React.useEffect(() => {
    Comp_X.current.start = -1, Comp_X.current.dirty = !0;
  }, [Comp_O]), React.useEffect(() => {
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
                r = a(_, D),
                s = a(L, I),
                i = a(P, z),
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
                    top: Comp_J("#9FBDE6"),
                    hor: Comp_J("#F1EADF"),
                    sun: R(Comp_J("#FFF4E2"), 2.1),
                    sky: R(Comp_J("#BFD0EA"), .62),
                    bounce: R(Comp_J("#DCCDB4"), .4)
                  },
                  gold: {
                    top: Comp_J("#5D72AE"),
                    hor: Comp_J("#F3A970"),
                    sun: R(Comp_J("#FFB070"), 1.8),
                    sky: R(Comp_J("#8C98C4"), .45),
                    bounce: R(Comp_J("#C9A27E"), .3)
                  },
                  dusk: {
                    top: Comp_J("#18204D"),
                    hor: Comp_J("#C76E68"),
                    sun: R(Comp_J("#FF8A5A"), .55),
                    sky: R(Comp_J("#4A5690"), .42),
                    bounce: R(Comp_J("#5B4652"), .18)
                  }
                },
                Comp_Y = new Float32Array(17600);
              return {
                render(a, n, Comp_U, Comp_F) {
                  var Comp_H, Comp_X, F, A, N;
                  let S, k, R;
                  (t.width < n || t.height < Comp_U) && (t.width = Math.max(t.width, n), t.height = Math.max(t.height, Comp_U));
                  let _ = w(E(Comp_F.time)),
                    D = w(E(Comp_F.time - 1)),
                    P = e => C(C(Comp_G.day[e], Comp_G.gold[e], _), Comp_G.dusk[e], D),
                    z = (48 - 34 * _ - 9 * D) * Math.PI / 180,
                    L = Comp_F.az + 1.15,
                    I = T([Math.cos(z) * Math.cos(L), Math.sin(z), Math.cos(z) * Math.sin(L)]),
                    U = Math.cos(Comp_F.el),
                    W = Math.sin(Comp_F.el),
                    O = Comp_F.target,
                    $ = [O[0] + Comp_F.dist * U * Math.cos(Comp_F.az), O[1] + Comp_F.dist * W, O[2] + Comp_F.dist * U * Math.sin(Comp_F.az)],
                    G = [[0, -1, 0, 900, 1, 900, 5 * ("#6F6C69" === Comp_F.ground), Comp_F.ground ?? "#DCCAA8"], ...Comp_F.parts];
                  Comp_Y.length < 11 * G.length && (Comp_Y = new Float32Array(22 * G.length)), G.forEach((e, t) => {
                    let a = Comp_J(e[7]);
                    Comp_Y.set([e[0], e[1], e[2], e[3], e[4], e[5], e[8] ?? 0, a[0], a[1], a[2], e[6]], 11 * t);
                  }), e.bindBuffer(e.ARRAY_BUFFER, Comp_M), e.bufferData(e.ARRAY_BUFFER, Comp_Y.subarray(0, 11 * G.length), e.DYNAMIC_DRAW);
                  let V = Math.max(12, .75 * Comp_F.dist),
                    H = [O[0], 0, O[2]],
                    X = B((Comp_H = 12 * Comp_F.dist, (S = new Float32Array(16))[0] = 1 / V, S[5] = 1 / V, S[10] = -2 / (Comp_H - .5), S[14] = -(Comp_H + .5) / (Comp_H - .5), S[15] = 1, S), M([H[0] + I[0] * Comp_F.dist * 5, I[1] * Comp_F.dist * 5, H[2] + I[2] * Comp_F.dist * 5], H));
                  e.bindVertexArray(Comp_D), e.enable(e.DEPTH_TEST), e.disable(e.CULL_FACE), e.bindFramebuffer(e.FRAMEBUFFER, Comp_B), e.viewport(0, 0, 1536, 1536), e.clear(e.DEPTH_BUFFER_BIT), e.enable(e.POLYGON_OFFSET_FILL), e.polygonOffset(2, 4), e.useProgram(s), e.uniformMatrix4fv(Comp_L.uLightVP, !1, X), e.drawElementsInstanced(e.TRIANGLES, 36, e.UNSIGNED_SHORT, 0, G.length), e.disable(e.POLYGON_OFFSET_FILL), e.bindFramebuffer(e.FRAMEBUFFER, null), e.viewport(0, 0, n, Comp_U), e.clear(e.COLOR_BUFFER_BIT | e.DEPTH_BUFFER_BIT);
                  let Y = P("hor");
                  e.disable(e.DEPTH_TEST), e.useProgram(i), e.bindVertexArray(Comp_P), e.uniform3fv(Comp_C.uTop, P("top")), e.uniform3fv(Comp_C.uHorizon, Y), e.drawArrays(e.TRIANGLES, 0, 3), e.enable(e.DEPTH_TEST), e.bindVertexArray(Comp_D), e.useProgram(r);
                  let q = B((Comp_X = (Comp_F.fov ?? 34) * Math.PI / 180, F = n / Comp_U, A = Math.max(.1, .01 * Comp_F.dist), N = 40 * Comp_F.dist, k = 1 / Math.tan(Comp_X / 2), (R = new Float32Array(16))[0] = k / F, R[5] = k, R[10] = (N + A) / (A - N), R[11] = -1, R[14] = 2 * N * A / (A - N), R), M($, O));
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
let E = e => Math.min(1, Math.max(0, e)),
  w = e => e * e * (3 - 2 * e),
  F = e => {
    let t = 43758.5453 * Math.sin(127.1 * e + 311.7);
    return t - Math.floor(t);
  },
  A = ["#5E8F45", "#6B9A4E", "#4F7F3E", "#7AA55A"];
function N(e, t, a, r, s, i, n, Comp_O, Comp_L = 0) {
  return [(e + a) / 2, s, (t + r) / 2, a - e, i, r - t, n, Comp_O, Comp_L];
}
function S(e, t, a, r, s = 0) {
  let i = A[Math.floor(F(r) * A.length)],
    n = 1.2 * a,
    Comp_O = [[e, s, t, .09 * a, n, .09 * a, 0, "#8A6B4C"]];
  for (let Comp_L = 0; Comp_L < 4; Comp_L++) Comp_O.push([e, s + n - .05 * a, t, 1.05 * a, .07 * a, .3 * a, 7, i, Comp_L * Math.PI / 4 + .5 * F(r)]);
  return Comp_O.push([e, s + n - .12 * a, t, .32 * a, .18 * a, .32 * a, 7, i, F(3 * r)]), Comp_O;
}
let k = new Map();
function Comp_J(e) {
  let t = k.get(e);
  return t || (t = [1, 3, 5].map(t => Math.pow(parseInt(e.slice(t, t + 2), 16) / 255, 2.2)), k.set(e, t)), t;
}
let C = (e, t, a) => [e[0] + (t[0] - e[0]) * a, e[1] + (t[1] - e[1]) * a, e[2] + (t[2] - e[2]) * a],
  R = (e, t) => [e[0] * t, e[1] * t, e[2] * t],
  T = e => {
    let t = Math.hypot(e[0], e[1], e[2]) || 1;
    return [e[0] / t, e[1] / t, e[2] / t];
  };
function B(e, t) {
  let a = new Float32Array(16);
  for (let r = 0; r < 4; r++) for (let s = 0; s < 4; s++) {
    let i = 0;
    for (let a = 0; a < 4; a++) i += e[4 * a + s] * t[4 * r + a];
    a[4 * r + s] = i;
  }
  return a;
}
function M(e, t) {
  let a = T([e[0] - t[0], e[1] - t[1], e[2] - t[2]]),
    r = Math.abs(a[1]) > .999 ? [0, 0, -1] : [0, 1, 0],
    s = T([r[1] * a[2] - r[2] * a[1], r[2] * a[0] - r[0] * a[2], r[0] * a[1] - r[1] * a[0]]),
    i = [a[1] * s[2] - a[2] * s[1], a[2] * s[0] - a[0] * s[2], a[0] * s[1] - a[1] * s[0]],
    n = t => t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
  return new Float32Array([s[0], i[0], a[0], 0, s[1], i[1], a[1], 0, s[2], i[2], a[2], 0, -n(s), -n(i), -n(a), 1]);
}
let _ = `#version 300 es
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
  D = `#version 300 es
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
  P = `#version 300 es
out vec2 vNdc;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2.0 - 1.0;
  vNdc = p;
  gl_Position = vec4(p, 0.9999, 1.0);
}`,
  z = `#version 300 es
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
  L = `#version 300 es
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
  I = `#version 300 es
precision mediump float;
void main() {}`;
function U(e, t) {
  let a = e.map((e, t) => ({
      pt: e,
      i: t
    })).sort((e, t) => e.pt[1] - t.pt[1] || e.i - t.i),
    r = [];
  return a.forEach(({
    pt: e
  }, s) => {
    let i = w(E((t - s / Math.max(1, a.length) * .72) / .28));
    i > .01 && r.push([e[0], e[1], e[2], e[3], e[4] * i, e[5], e[6], e[7], e[8]]);
  }), r;
}
export default function Section08_Content() {
  return <Comp_X id="journal" desktop={<Comp_L />} mobile={<Comp_C />} />;
}