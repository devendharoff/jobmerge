// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

let r = "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@700;800&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap",
    o = "https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800&display=swap",
    n = [{
      label: "Work",
      href: "#work"
    }, {
      label: "Studio",
      href: "#about"
    }, {
      label: "Services",
      href: "#services"
    }, {
      label: "Process",
      href: "#process"
    }, {
      label: "Journal",
      href: "#journal"
    }];
  function i() {
    let e = z() >= 768,
      i = z() / M,
      [s, l] = useState(!1);
    D(r), D(o);
    let c = "font-['Geist',system-ui,sans-serif] antialiased";
    return e ? <header className={`absolute inset-x-0 top-0 z-50 flex justify-center ${c}`} style={{
      height: 84 * i
    }}>{<div className="relative shrink-0" style={{
        width: M,
        height: 84,
        transform: `scale(${i})`,
        transformOrigin: "top center"
      }}>{<div className="absolute left-[40px] top-[20px] flex h-[46px] items-center gap-3 rounded-full bg-[#FBF6EE]/90 pl-[18px] pr-[16px] text-[#1B2140] shadow-[0_10px_30px_-14px_rgba(27,33,64,0.5)] backdrop-blur-md">{<V />}{<span className="h-5 w-px bg-[#1B2140]/20" />}{<span className="font-['Geist_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[#1B2140]/60">Architecture · Dubai</span>}</div>}{<nav aria-label="Main" className="absolute left-1/2 top-[20px] flex h-[46px] -translate-x-1/2 items-center gap-1 rounded-full bg-[#1B2140]/90 px-[4px] shadow-[0_14px_34px_-14px_rgba(27,33,64,0.7)] backdrop-blur-md">{n.map(e => <a href={e.href} className="group relative flex h-[38px] items-center rounded-full px-[16px] text-[14px] text-[#FBF3E8]/80 transition-colors duration-300 hover:bg-[#FBF3E8]/10 hover:text-[#FBF3E8]">{<span className="mr-2 h-[6px] w-[6px] scale-0 rounded-full bg-[#F3A970] transition-transform duration-300 group-hover:scale-100" />}{e.label}</a>)}</nav>}{<div className="absolute right-[40px] top-[21px]">{<$ href="#contact" variant="blue" size="sm">Start a project</$>}</div>}</div>}</header> : <header className={`absolute inset-x-0 top-0 z-50 px-3 pt-3 ${c}`}>{<div className="flex items-center justify-between gap-3">{<div className="flex h-[42px] items-center rounded-full bg-[#FBF6EE]/90 px-[16px] text-[#1B2140] shadow-[0_10px_30px_-14px_rgba(27,33,64,0.5)] backdrop-blur-md">{<V />}</div>}{<button type="button" aria-label={s ? "Close menu" : "Open menu"} aria-expanded={s} onClick={() => l(e => !e)} className="relative flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#1B2140] shadow-[0_10px_30px_-14px_rgba(27,33,64,0.7)]">{<span className={`absolute h-[1.5px] w-[18px] bg-[#FBF3E8] transition-transform duration-300 ${s ? "rotate-45" : "-translate-y-[4px]"}`} />}{<span className={`absolute h-[1.5px] w-[18px] bg-[#FBF3E8] transition-transform duration-300 ${s ? "-rotate-45" : "translate-y-[4px]"}`} />}</button>}</div>}{<div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${s ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"}`}>{<div className="min-h-0 overflow-hidden">{<nav aria-label="Main" className="mt-3 flex flex-col rounded-[22px] bg-[#1B2140] px-5 pb-5 pt-2 text-[#FBF3E8] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">{n.map((e, a) => <a href={e.href} onClick={() => l(!1)} className="flex items-center justify-between border-b border-[#FBF3E8]/10 py-4 font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[23px] font-bold tracking-[-0.01em]">{e.label}{<span className="font-['Geist_Mono',ui-monospace,monospace] text-[12px] text-[#F3A970]">0{a + 1}</span>}</a>)}{<div className="mt-5">{<$ href="#contact" variant="blue">Start a project</$>}</div>}</nav>}</div>}</div>}</header>;
  }
  function s({
    mobile: e
  }) {
    let r = useRef(null),
      o = useRef(null),
      n = useRef(null),
      i = useRef(null),
      w = useRef(null),
      E = function () {
        let e = "(prefers-reduced-motion: reduce)",
          [t, r] = useState(() => window.matchMedia(e).matches);
        return useEffect(() => {
          let t = window.matchMedia(e),
            a = () => r(t.matches);
          return t.addEventListener("change", a), () => t.removeEventListener("change", a);
        }, []), t;
      }(),
      A = useRef(E);
    A.current = E, useEffect(() => {
      let t = r.current,
        a = o.current,
        s = n.current;
      if (!t || !a || !s) return;
      let E = s.getContext("webgl2", {
          antialias: !0,
          alpha: !1,
          powerPreference: "high-performance"
        }),
        M = E ? function (e) {
          let t = (t, a) => {
              let r = e.createProgram();
              for (let [o, n] of [[e.VERTEX_SHADER, t], [e.FRAGMENT_SHADER, a]]) {
                let t = e.createShader(o);
                e.shaderSource(t, n), e.compileShader(t), e.getShaderParameter(t, e.COMPILE_STATUS) || console.error(e.getShaderInfoLog(t)), e.attachShader(r, t);
              }
              return e.linkProgram(r), r;
            },
            a = t(B, C),
            r = t(j, R),
            o = t(N, T),
            n = (t, a) => Object.fromEntries(a.map(a => [a, e.getUniformLocation(t, a)])),
            i = n(a, ["uViewProj", "uLightVP", "uSun", "uSunCol", "uSky", "uBounce", "uFog", "uCam", "uDusk", "uFogNear", "uFogFar", "uShadow"]),
            s = n(r, ["uLightVP"]),
            w = n(o, ["uInvVP", "uCam", "uTop", "uHorizon", "uSun", "uSunCol"]),
            E = [],
            A = [];
          [[[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, 1]], [[0, -1, 0], [1, 0, 0], [0, 0, -1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]]].forEach(([e, t, a], r) => {
            for (let [r, o] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) E.push(...[0, 1, 2].map(n => .5 * e[n] + t[n] * r * .5 + a[n] * o * .5), ...e);
            A.push(4 * r, 4 * r + 1, 4 * r + 2, 4 * r, 4 * r + 2, 4 * r + 3);
          });
          let M = e.createVertexArray();
          e.bindVertexArray(M);
          let z = e.createBuffer();
          e.bindBuffer(e.ARRAY_BUFFER, z), e.bufferData(e.ARRAY_BUFFER, new Float32Array(E), e.STATIC_DRAW), e.enableVertexAttribArray(0), e.vertexAttribPointer(0, 3, e.FLOAT, !1, 24, 0), e.enableVertexAttribArray(1), e.vertexAttribPointer(1, 3, e.FLOAT, !1, 24, 12);
          let D = e.createBuffer();
          e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, D), e.bufferData(e.ELEMENT_ARRAY_BUFFER, new Uint16Array(A), e.STATIC_DRAW);
          let P = e.createBuffer();
          for (let [t, a, r] of (e.bindBuffer(e.ARRAY_BUFFER, P), [[2, 3, 0], [3, 3, 12], [4, 1, 24], [5, 3, 28], [6, 1, 40]])) e.enableVertexAttribArray(t), e.vertexAttribPointer(t, a, e.FLOAT, !1, 44, r), e.vertexAttribDivisor(t, 1);
          let L = e.createVertexArray(),
            U = e.createTexture();
          e.bindTexture(e.TEXTURE_2D, U), e.texImage2D(e.TEXTURE_2D, 0, e.DEPTH_COMPONENT24, 2048, 2048, 0, e.DEPTH_COMPONENT, e.UNSIGNED_INT, null), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_COMPARE_MODE, e.COMPARE_REF_TO_TEXTURE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
          let I = e.createFramebuffer();
          e.bindFramebuffer(e.FRAMEBUFFER, I), e.framebufferTexture2D(e.FRAMEBUFFER, e.DEPTH_ATTACHMENT, e.TEXTURE_2D, U, 0), e.bindFramebuffer(e.FRAMEBUFFER, null);
          let $ = function () {
              let e = [],
                t = (t, a, r, o, n, i, s, l = 0, c = 0) => e.push([t, a, r, o, n, i, c, s[0], s[1], s[2], l]);
              t(0, -1, 0, 1600, 1, 1600, h.asphalt, 5);
              for (let e = -420; e < 420; e += 20) {
                let a = m(e),
                  r = m(e + 20),
                  o = -Math.atan2(r - a, 20);
                t(e + 10, -.95, (a + r) / 2, 23, 1.1, 92, h.bank, 0, o), t(e + 10, -.7, (a + r) / 2, 23.2, 1, 70, h.river, 1, o);
              }
              for (let e = -6; e <= 6; e++) for (let a = -6; a <= 6; a++) {
                let r = 60 * e,
                  o = 60 * a;
                if (72 > Math.abs(o - m(r))) continue;
                t(r, 0, o, 50, .25, 50, h.pave, 9);
                for (let e = 0; e < 3; e++) {
                  let a = r - 18 + 18 * e;
                  t(a, .25, o + 24.3, .18, 6.5, .18, h.pole), t(a, 6.75, o + 24.6, .5, .25, .9, h.lamp, 6);
                }
                if (0 === e && 0 === a) continue;
                let n = 31 * e + 17 * a;
                if (.09 > f(2.3 * n)) {
                  t(r, .25, o, 46, .2, 46, h.park);
                  for (let e = 0; e < 9; e++) v(t, r - 15 + e % 3 * 15 + (f(n + e) - .5) * 6, o - 15 + 15 * Math.floor(e / 3) + (f(3 * n + e) - .5) * 6, 5 + 3 * f(e + n), 11 * n + e);
                  continue;
                }
                let i = 2 + Math.floor(2 * f(n)),
                  s = 44 / i;
                for (let e = 0; e < i; e++) for (let a = 0; a < 2; a++) {
                  let i = 7 * n + 3 * e + a,
                    l = r - 22 + s * (e + .5),
                    c = o - 22 + 22 * (a + .5);
                  if (.07 > f(1.3 * i)) {
                    v(t, l, c, 6, i);
                    continue;
                  }
                  let u = f(2.1 * i) > .92 ? 22 + Math.floor(28 * f(i)) : 3 + Math.floor(10 * Math.pow(f(3.3 * i), 1.6)),
                    x = 3 * u + .25,
                    d = s - 3 - 2 * f(5.1 * i),
                    p = 19 - 2 * f(6.7 * i),
                    m = h.city[Math.floor(f(9.7 * i) * h.city.length)],
                    b = f(7.7 * i);
                  u > 6 && b > .6 ? (t(l, .25, c, d, 6, p, m, 3, 0), t(l, 6.25, c, d - 3, x - 6, p - 3, m, 3, 0)) : t(l, .25, c, d, x, p, m, 3, 0);
                  let g = x + .25,
                    w = u > 6 && b > .6 ? d - 3 : d,
                    E = u > 6 && b > .6 ? p - 3 : p;
                  t(l, g, c - E / 2 + .1, w, .9, .2, m, 0), t(l, g, c + E / 2 - .1, w, .9, .2, m, 0), t(l - w / 2 + .1, g, c, .2, .9, E, m, 0), t(l + w / 2 - .1, g, c, .2, .9, E, m, 0), f(4.4 * i) > .25 && t(l + (f(i) - .5) * w * .5, g, c + (f(8 * i) - .5) * E * .5, 2.2, 1.7, 2.2, h.tanks[Math.floor(f(2.7 * i) * h.tanks.length)]), f(3.9 * i) > .35 && t(l - .25 * w, g, c + .2 * E, 3, 2.8, 4, m, 3), f(6.1 * i) > .7 && t(l + .18 * w, g, c - .18 * E, .4 * w, .4, .4 * E, h.park);
                }
                for (let e = 0; e < 3; e++) f(13 * n + e) > .4 && v(t, r - 18 + 18 * e + 4, o + 23, 4.5 + 2 * f(n + 9 * e), 5 * n + e);
              }
              return t(0, .25, 0, 46, .2, 38, h.earth), v(t, -21, 16, 6, 1), v(t, 21, 16, 5.5, 2), v(t, 21, -16, 6, 3), e;
            }(),
            O = function () {
              let e = [];
              for (let t = 0; t < 260; t++) {
                let a = f(4.7 * t),
                  r = a < .1 ? "bus" : a < .35 ? "taxi" : a < .45 ? "suv" : "car",
                  o = "bus" === r ? [12, 3.2, 2.5] : "suv" === r ? [4.9, 1.9, 2] : [4.6, 1.5, 1.8],
                  n = "bus" === r ? h.bus[t % h.bus.length] : "taxi" === r ? h.taxi : h.cars[t % h.cars.length],
                  i = f(2.9 * t) > .5 ? 1 : -1;
                e.push({
                  axis: +(f(1.3 * t) > .5),
                  line: (Math.floor(13 * f(3.1 * t)) - 6) * 60 + 30,
                  lane: i,
                  speed: ("bus" === r ? 8 : 12) * (.7 + .6 * f(t)) * i,
                  off: 760 * f(5.3 * t),
                  w: o[0],
                  h: o[1],
                  d: o[2],
                  c: n
                });
              }
              return e;
            }(),
            V = performance.now(),
            W = new Float32Array(($.length + 1200) * 11);
          $.forEach((e, t) => W.set(e, 11 * t));
          let G = {
              top: u("#9DBFE3"),
              hor: u("#F2E4CC"),
              sun: d(u("#FFF4E2"), 2.1),
              sky: d(u("#BFD0EA"), .62),
              bounce: d(u("#DCCDB4"), .4)
            },
            H = {
              top: u("#5D72AE"),
              hor: u("#F3A970"),
              sun: d(u("#FFB070"), 1.8),
              sky: d(u("#8C98C4"), .45),
              bounce: d(u("#C9A27E"), .3)
            },
            X = {
              top: u("#18204D"),
              hor: u("#C76E68"),
              sun: d(u("#FF8A5A"), .55),
              sky: d(u("#4A5690"), .42),
              bounce: d(u("#5B4652"), .18)
            };
          return {
            render(t, n, f, u) {
              var d, v, E;
              let A,
                B,
                C,
                N,
                T,
                j,
                R,
                z,
                D,
                Y,
                K,
                q,
                J,
                Q,
                Z,
                ee,
                et,
                ea = c(l((t - .66) / .2)),
                er = c(l((t - .86) / .14)),
                eo = e => x(x(G[e], H[e], ea), X[e], er),
                en = c(l((t - .84) / .16)),
                ei = (40 - 32 * c(l((t - .6) / .4))) * Math.PI / 180,
                es = (140 + 95 * t) * Math.PI / 180,
                el = g([Math.cos(ei) * Math.cos(es), Math.sin(ei), Math.cos(ei) * Math.sin(es)]),
                ec = _(t, k),
                ef = _(t, S);
              if (u) {
                let e = 1 - c(l((t - .8) / .15));
                ec = [ef[0] + (ec[0] - ef[0]) * (1 + .35 * e), ef[1] + (ec[1] - ef[1]) * (1 + .2 * e), ef[2] + (ec[2] - ef[2]) * (1 + .35 * e)];
              }
              let eu = Math.hypot(...b(ec, ef)),
                ex = .03 * eu;
              ec = [ec[0] + f[0] * ex, Math.max(1.6, ec[1] - f[1] * ex * .5), ec[2]];
              let ed = function (e) {
                let t = [],
                  a = (e, a, r, o, n, i, s, l = 0, c = 0) => t.push([e, a, r, o, n, i, c, s[0], s[1], s[2], l]);
                if (e > .08 && e < .6) {
                  a(0, .5, -16, 44, .35, .6, h.accent, 4), a(0, .5, 16, 44, .35, .6, h.accent, 4), a(-22, .5, 0, .6, .35, 32, h.accent, 4), a(22, .5, 0, .6, .35, 32, h.accent, 4);
                  let t = c(l((e - .1) / .08)) * (1 - c(l((e - .4) / .06)));
                  t > .01 && (a(-22, 0, -16, .8, 70 * t, .8, h.accent, 4), a(-22, 70 * t, -16, 6, 6, 6, h.accent, 4));
                }
                let r = c(l((e - .42) / .04)),
                  o = 8 * l((e - .45) / .15),
                  n = 8 * l((e - .6) / .16),
                  i = c(l((e - .76) / .05));
                if (r > 0) for (let e of p) a((e.x0 + e.x1) / 2, 0, (e.z0 + e.z1) / 2, e.x1 - e.x0 + 1.2, .7 * r, e.z1 - e.z0 + 1.2, h.concrete);
                for (let e of p) {
                  let t = e.x1 - e.x0,
                    r = e.z1 - e.z0,
                    s = (e.x0 + e.x1) / 2,
                    f = (e.z0 + e.z1) / 2,
                    u = Math.max(1, Math.round(t / 4.5)),
                    x = Math.max(1, Math.round(r / 4.5)),
                    d = [];
                  for (let a = 0; a <= u; a++) d.push([e.x0 + t * a / u, e.z0], [e.x0 + t * a / u, e.z1]);
                  for (let t = 1; t < x; t++) d.push([e.x0, e.z0 + r * t / x], [e.x1, e.z0 + r * t / x]);
                  for (let i = 0; i < e.fl; i++) {
                    let e = .7 + 3 * i,
                      u = l(o - i),
                      x = l(n - i);
                    if (u <= 0) break;
                    if (x < 1) for (let [t, r] of d) a(t, e, r, .45, 2.7 * u, .45, h.concrete);
                    u >= 1 && a(s, e + 2.7, f, t + .4, .3, r + .4, h.concrete), x > 0 && a(s, e, f, t - .2, 2.7 * c(x), r - .2, h.brick, 2);
                  }
                  if (i > 0 && n >= e.fl) {
                    let o = .7 + 3 * e.fl;
                    if (a(s, o, f, t + .4, .9 * i, r + .4, h.brick, 0), 3 === e.fl) for (let t = 0; t < 4; t++) a(e.x0 + 2.5 + 4.4 * t, o + .9, f, 2.8, 3 * i, 2.8, h.leaf[t % 4], 7);
                    if (8 === e.fl) for (let t = 0; t < 5; t++) a(e.x0 + 5 + 6.5 * t, o + .9, f, 5, .25 * i, 6, h.solar);
                  }
                }
                i > 0 && (a(0, .45, 1, .8, 4 * i, .8, h.trunk), a(0, 3.5 * i, 1, 8 * i, 6 * i, 8 * i, h.leaf[1], 7, .4), a(1.5, 5.5 * i, 0, 6 * i, 4.5 * i, 6 * i, h.leaf[2], 7, 1.1));
                let s = c(l((e - .42) / .04)) * (1 - c(l((e - .76) / .05)));
                if (s > .01) {
                  let t = 44 * s;
                  if (a(27, 0, -2, 1.6, t, 1.6, h.crane), s > .9) {
                    let r = .6 + 4 * e,
                      o = Math.cos(r),
                      n = -Math.sin(r);
                    a(27 + 12 * o, t, -2 + 12 * n, 38, 1.3, 1.3, h.crane, 0, r), a(27 - 8 * o, t - 1, -2 - 8 * n, 4, 2.4, 3, h.pole, 0, r), a(27 + 24 * o, t - 9, -2 + 24 * n, .15, 9, .15, h.pole, 0, r);
                  }
                }
                return t;
              }(t).concat((d = (performance.now() - V) / 1e3, O.map(e => {
                let t = ((e.off + e.speed * d) % 760 + 760) % 760 - 380,
                  a = e.line + 2.4 * e.lane;
                return [e.axis ? a : t, .05, e.axis ? t : a, e.w, e.h, e.d, e.axis ? Math.PI / 2 : 0, e.c[0], e.c[1], e.c[2], 8];
              }).filter(e => Math.abs(e[2] - m(e[0])) > 38)));
              ed.forEach((e, t) => W.set(e, ($.length + t) * 11));
              let eh = $.length + ed.length;
              e.bindBuffer(e.ARRAY_BUFFER, P), e.bufferData(e.ARRAY_BUFFER, W.subarray(0, 11 * eh), e.DYNAMIC_DRAW);
              let ep = Math.min(320, Math.max(55, .85 * eu)),
                em = [ef[0], 0, ef[2]],
                ev = y(((A = new Float32Array(16))[0] = 1 / ep, A[5] = 1 / ep, A[10] = -2 / 1399, A[14] = -1401 / 1399, A[15] = 1, A), F([em[0] + 600 * el[0], 600 * el[1], em[2] + 600 * el[2]], em));
              e.bindVertexArray(M), e.enable(e.DEPTH_TEST), e.disable(e.CULL_FACE), e.bindFramebuffer(e.FRAMEBUFFER, I), e.viewport(0, 0, 2048, 2048), e.clear(e.DEPTH_BUFFER_BIT), e.enable(e.POLYGON_OFFSET_FILL), e.polygonOffset(2, 4), e.useProgram(r), e.uniformMatrix4fv(s.uLightVP, !1, ev), e.drawElementsInstanced(e.TRIANGLES, 36, e.UNSIGNED_SHORT, 0, eh), e.disable(e.POLYGON_OFFSET_FILL), e.bindFramebuffer(e.FRAMEBUFFER, null), e.viewport(0, 0, n[0], n[1]), e.clear(e.COLOR_BUFFER_BIT | e.DEPTH_BUFFER_BIT);
              let eb = n[0] / n[1],
                eg = y((v = (eb < 1 ? 58 : 38) * Math.PI / 180, E = Math.max(.5, .02 * eu), B = 1 / Math.tan(v / 2), (C = new Float32Array(16))[0] = B / eb, C[5] = B, C[10] = (2500 + E) / (E - 2500), C[11] = -1, C[14] = 5e3 * E / (E - 2500), C), F(ec, ef)),
                ew = eo("hor");
              return e.disable(e.DEPTH_TEST), e.useProgram(o), e.bindVertexArray(L), e.uniformMatrix4fv(w.uInvVP, !1, (N = new Float32Array(16), T = eg[0] * eg[5] - eg[1] * eg[4], j = eg[0] * eg[6] - eg[2] * eg[4], R = eg[0] * eg[7] - eg[3] * eg[4], z = eg[1] * eg[6] - eg[2] * eg[5], D = eg[1] * eg[7] - eg[3] * eg[5], Y = eg[2] * eg[7] - eg[3] * eg[6], K = eg[8] * eg[13] - eg[9] * eg[12], q = eg[8] * eg[14] - eg[10] * eg[12], J = eg[8] * eg[15] - eg[11] * eg[12], Q = eg[9] * eg[14] - eg[10] * eg[13], Z = eg[9] * eg[15] - eg[11] * eg[13], et = 1 / (T * (ee = eg[10] * eg[15] - eg[11] * eg[14]) - j * Z + R * Q + z * J - D * q + Y * K), N[0] = (eg[5] * ee - eg[6] * Z + eg[7] * Q) * et, N[1] = (eg[2] * Z - eg[1] * ee - eg[3] * Q) * et, N[2] = (eg[13] * Y - eg[14] * D + eg[15] * z) * et, N[3] = (eg[10] * D - eg[9] * Y - eg[11] * z) * et, N[4] = (eg[6] * J - eg[4] * ee - eg[7] * q) * et, N[5] = (eg[0] * ee - eg[2] * J + eg[3] * q) * et, N[6] = (eg[14] * R - eg[12] * Y - eg[15] * j) * et, N[7] = (eg[8] * Y - eg[10] * R + eg[11] * j) * et, N[8] = (eg[4] * Z - eg[5] * J + eg[7] * K) * et, N[9] = (eg[1] * J - eg[0] * Z - eg[3] * K) * et, N[10] = (eg[12] * D - eg[13] * R + eg[15] * T) * et, N[11] = (eg[9] * R - eg[8] * D - eg[11] * T) * et, N[12] = (eg[5] * q - eg[4] * Q - eg[6] * K) * et, N[13] = (eg[0] * Q - eg[1] * q + eg[2] * K) * et, N[14] = (eg[13] * j - eg[12] * z - eg[14] * T) * et, N[15] = (eg[8] * z - eg[9] * j + eg[10] * T) * et, N)), e.uniform3fv(w.uCam, ec), e.uniform3fv(w.uTop, eo("top")), e.uniform3fv(w.uHorizon, ew), e.uniform3fv(w.uSun, el), e.uniform3fv(w.uSunCol, eo("sun")), e.drawArrays(e.TRIANGLES, 0, 3), e.enable(e.DEPTH_TEST), e.bindVertexArray(M), e.useProgram(a), e.uniformMatrix4fv(i.uViewProj, !1, eg), e.uniformMatrix4fv(i.uLightVP, !1, ev), e.uniform3fv(i.uSun, el), e.uniform3fv(i.uSunCol, eo("sun")), e.uniform3fv(i.uSky, eo("sky")), e.uniform3fv(i.uBounce, eo("bounce")), e.uniform3fv(i.uFog, ew), e.uniform3fv(i.uCam, ec), e.uniform1f(i.uDusk, en), e.uniform1f(i.uFogNear, 1.1 * eu + 60), e.uniform1f(i.uFogFar, 2.6 * eu + 420), e.activeTexture(e.TEXTURE0), e.bindTexture(e.TEXTURE_2D, U), e.uniform1i(i.uShadow, 0), e.drawElementsInstanced(e.TRIANGLES, 36, e.UNSIGNED_SHORT, 0, eh), ec;
            },
            dispose() {
              for (let t of [z, D, P]) e.deleteBuffer(t);
              for (let t of (e.deleteVertexArray(M), e.deleteVertexArray(L), e.deleteTexture(U), e.deleteFramebuffer(I), [a, r, o])) e.deleteProgram(t);
            }
          };
        }(E) : null,
        z = {
          x: 0,
          y: 0,
          sx: 0,
          sy: 0
        },
        D = -1,
        P = 0,
        L = !0,
        U = () => {
          let e = Math.min(window.devicePixelRatio || 1, 1.75);
          s.width = Math.max(1, Math.round(a.clientWidth * e)), s.height = Math.max(1, Math.round(a.clientHeight * e));
        },
        I = e => {
          let t = a.getBoundingClientRect();
          z.x = (e.clientX - t.left) / t.width * 2 - 1, z.y = (e.clientY - t.top) / t.height * 2 - 1;
        },
        $ = () => {
          let r = t.getBoundingClientRect(),
            o = r.height - a.clientHeight,
            n = o > 0 ? l(-r.top / o) : 0;
          D = D < 0 || A.current ? n : D + (n - D) * .085, 2e-4 > Math.abs(n - D) && (D = n), z.sx += (z.x - z.sx) * .05, z.sy += (z.y - z.sy) * .05;
          let f = D;
          if (M?.render(f, [s.width, s.height], [z.sx, z.sy], e), i.current) {
            let e = l(f / .1);
            i.current.style.opacity = String(1 - e), i.current.style.transform = `translateY(${40 * e}px)`, i.current.style.pointerEvents = e > .5 ? "none" : "auto";
          }
          if (w.current) {
            let e = c(l((f - .88) / .1));
            w.current.style.opacity = String(e), w.current.style.transform = `translateY(${(1 - e) * 60}px)`, w.current.style.pointerEvents = e > .5 ? "auto" : "none";
          }
          L && (P = requestAnimationFrame($));
        };
      U();
      let O = new ResizeObserver(U);
      O.observe(a);
      let V = new IntersectionObserver(([e]) => {
        L = e.isIntersecting, cancelAnimationFrame(P), L && (P = requestAnimationFrame($));
      });
      return V.observe(t), a.addEventListener("pointermove", I), P = requestAnimationFrame($), () => {
        cancelAnimationFrame(P), O.disconnect(), V.disconnect(), a.removeEventListener("pointermove", I), M?.dispose();
      };
    }, [e]);
    let M = "font-['Geist_Mono',ui-monospace,monospace] uppercase",
      z = "bg-[#F6EEE3]/90 backdrop-blur-md";
    return <div ref={r} className="relative h-[500vh] bg-[#F6EEE3]" style={{
      height: "500svh"
    }}>{<div ref={o} className="sticky top-0 h-screen w-full overflow-hidden" style={{
        height: "100svh"
      }}>{<canvas ref={n} aria-hidden="true" className="absolute inset-0 h-full w-full bg-[#F6EEE3]" />}{<div ref={i} className={`absolute border border-[#1A1916] ${z} ${e ? "bottom-4 left-4 right-4 p-4" : "bottom-[3vw] left-[3vw] w-[min(46vw,720px)] p-[1.8vw]"}`}>{<div className={`flex items-center justify-between border-b border-[#1A1916] pb-[10px] ${M} text-[10px] tracking-[0.14em] text-[#1A1916]/70 md:text-[max(10px,0.7vw)]`}>{<span>Sheet 00 · Dubai · 1:5000</span>}{<span className="text-[#B5583B]">● Site</span>}</div>}{<h1 className={`mt-[14px] font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] font-extrabold tracking-[-0.035em] text-[#1A1916] ${e ? "text-[10.28vw] leading-[1]" : "text-[4.5vw] leading-[1]"}`}>Buildings that begin with a {<span className="text-[#B5583B]">place.</span>}</h1>}{<div className={`mt-[16px] flex items-end justify-between gap-4 ${M} text-[10px] tracking-[0.12em] text-[#1A1916]/70 md:text-[max(10px,0.68vw)]`}>{<span className="flex flex-col gap-[6px]">{<svg width="120" height="10" viewBox="0 0 120 10" aria-hidden="true">{<rect x="0.5" y="2.5" width="30" height="5" fill="#1A1916" />}{<rect x="30.5" y="2.5" width="30" height="5" fill="none" stroke="#1A1916" />}{<rect x="60.5" y="2.5" width="59" height="5" fill="#1A1916" />}</svg>}0 · 50 · 100 · 200 m</span>}{<span className="text-right">Scroll to land on site ↓</span>}</div>}</div>}{<div ref={w} className={`absolute opacity-0 ${z} ${e ? "bottom-4 left-4 right-4 rounded-[8px] p-5" : "bottom-[3vw] left-[3vw] right-[calc(3vw+190px)] grid grid-cols-[1.15fr_1fr] items-end gap-[3vw] rounded-[10px] p-[2.2vw]"}`}>{<div>{<p className={`${M} text-[11px] tracking-[0.14em] text-[#B5583B]`}>[ Areesh Studio · Dubai ]</p>}{<h2 className={`mt-2 font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] font-extrabold tracking-[-0.035em] text-[#1A1916] ${e ? "text-[7.25vw] leading-[1]" : "text-[2.64vw] leading-[1]"}`}>We design buildings that belong to their street.</h2>}</div>}{<div>{<p className={`text-[#1A1916]/75 ${e ? "mt-3 text-[14px] leading-[1.5]" : "text-[max(14px,1vw)] leading-[1.6]"}`}>An 18-person studio designing villas, schools and civic places across the UAE. 54 built projects since 2011.</p>}{<div className={`flex flex-wrap items-center gap-5 ${e ? "mt-4" : "mt-[1.4vw]"}`}>{<$ href="#work" size={e ? "sm" : "md"}>View selected work</$>}{<O href="#contact" className="text-[14px] font-medium">Start a project</O>}</div>}</div>}</div>}</div>}</div>;
  }
  let l = e => Math.min(1, Math.max(0, e)),
    c = e => e * e * (3 - 2 * e),
    f = e => {
      let t = 43758.5453 * Math.sin(127.1 * e + 311.7);
      return t - Math.floor(t);
    },
    u = e => [1, 3, 5].map(t => Math.pow(parseInt(e.slice(t, t + 2), 16) / 255, 2.2)),
    x = (e, t, a) => [e[0] + (t[0] - e[0]) * a, e[1] + (t[1] - e[1]) * a, e[2] + (t[2] - e[2]) * a],
    d = (e, t) => [e[0] * t, e[1] * t, e[2] * t],
    h = {
      asphalt: u("#6F6C69"),
      pave: u("#E6DCCB"),
      river: u("#2E86C1"),
      bank: u("#D9CBB2"),
      earth: u("#C89A62"),
      park: u("#86AE6A"),
      leaf: ["#5E8F45", "#6B9A4E", "#4F7F3E", "#7AA55A"].map(u),
      trunk: u("#8A6B4C"),
      concrete: u("#CFCAC0"),
      roof: u("#BDB7AC"),
      brick: u("#C39A72"),
      accent: u("#E0552B"),
      crane: u("#F2B705"),
      solar: u("#22304E"),
      pole: u("#4A4F55"),
      lamp: u("#FFE7B0"),
      city: ["#E8D9BF", "#F2EADB", "#DCC7A6", "#EFE6D6", "#D6BE98", "#F5F1EA", "#C9D6D8", "#E3D2B5", "#B7CBD1", "#F0E2C8", "#DDE3E2"].map(u),
      tanks: ["#F2F2EF", "#B9C0C6", "#F2F2EF", "#8E979F"].map(u),
      cars: ["#F4F4F2", "#1C1F24", "#B9BEC4", "#F4F4F2", "#8C1F1F", "#E9DCC4", "#F4F4F2"].map(u),
      bus: ["#C8302B", "#F4F4F2", "#C8302B"].map(u),
      taxi: u("#E9D9B8")
    },
    p = [{
      x0: -18,
      x1: 18,
      z0: -14,
      z1: -5,
      fl: 8
    }, {
      x0: -18,
      x1: -9,
      z0: -5,
      z1: 14,
      fl: 6
    }, {
      x0: 9,
      x1: 18,
      z0: -5,
      z1: 14,
      fl: 6
    }, {
      x0: -9,
      x1: 9,
      z0: 7,
      z1: 14,
      fl: 3
    }];
  function m(e) {
    return 150 + 38 * Math.sin(e / 115);
  }
  function v(e, t, a, r, o) {
    let n = h.leaf[Math.floor(f(o) * h.leaf.length)],
      i = 1.15 * r;
    e(t, 0, a, .5, i, .5, h.trunk);
    for (let s = 0; s < 4; s++) e(t, i - .2, a, 1.05 * r, .35, .32 * r, n, 7, s * Math.PI / 4 + .5 * f(o));
    e(t, i - .5, a, .35 * r, .8, .35 * r, n, 7, f(3 * o));
  }
  let b = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
    g = e => {
      let t = Math.hypot(e[0], e[1], e[2]) || 1;
      return [e[0] / t, e[1] / t, e[2] / t];
    },
    w = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]],
    E = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
  function y(e, t) {
    let a = new Float32Array(16);
    for (let r = 0; r < 4; r++) for (let o = 0; o < 4; o++) {
      let n = 0;
      for (let a = 0; a < 4; a++) n += e[4 * a + o] * t[4 * r + a];
      a[4 * r + o] = n;
    }
    return a;
  }
  function F(e, t) {
    let a = g(b(e, t)),
      r = g(w(Math.abs(a[1]) > .999 ? [0, 0, -1] : [0, 1, 0], a)),
      o = w(a, r);
    return new Float32Array([r[0], o[0], a[0], 0, r[1], o[1], a[1], 0, r[2], o[2], a[2], 0, -E(r, e), -E(o, e), -E(a, e), 1]);
  }
  let A = [0, .2, .42, .6, .78, 1],
    k = [[30, 520, 150], [-70, 300, 190], [-95, 95, 120], [-72, 58, 74], [78, 52, 30], [42, 3.4, 32]],
    S = [[0, 0, 20], [0, 0, 10], [0, 4, 0], [0, 10, 0], [0, 12, 0], [-2, 10, -3]];
  function _(e, t) {
    var a, r, o, n;
    let i, s;
    if (e <= A[0]) return t[0];
    if (e >= A[A.length - 1]) return t[t.length - 1];
    let l = 0;
    for (; e > A[l + 1];) l++;
    let f = c((e - A[l]) / (A[l + 1] - A[l]));
    return a = t[Math.max(0, l - 1)], r = t[l], o = t[l + 1], n = t[Math.min(t.length - 1, l + 2)], s = (i = f * f) * f, [0, 1, 2].map(e => .5 * (2 * r[e] + (-a[e] + o[e]) * f + (2 * a[e] - 5 * r[e] + 4 * o[e] - n[e]) * i + (-a[e] + 3 * r[e] - 3 * o[e] + n[e]) * s));
  }
  let B = `#version 300 es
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
out vec4 outColor;
float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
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
    float far = smoothstep(0.08, 0.35, length(fwidth(vec2(h, y))));
    if (kind == 2.0) {
      // brick courses with staggered joints, fading out with distance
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
    // slab edge at every floor
    float band = 1.0 - step(kind == 2.0 ? 0.1 : 0.07, fy);
    alb = mix(alb, vec3(0.62, 0.6, 0.56), band * 0.85);
    bool balcony = kind == 3.0 && hash(vec3(vSeed, 1.0, 2.0)) > 0.5 && mod(bi, 2.0) == 0.0 && y > 3.0;
    if (kind == 2.0 && mod(bi, 3.0) == 1.0) {
      float holes = step(0.55, fract(h * 4.0)) * step(0.55, fract(y * 4.0)) * step(0.1, bx) * step(bx, 0.9) * step(0.12, fy) * step(fy, 0.95);
      alb *= 1.0 - 0.6 * holes;
      emis += holes * warm * uDusk * 2.4;
    } else if (balcony) {
      float rail = step(0.08, fy) * step(fy, 0.38) * step(0.04, bx) * step(bx, 0.96);
      float bars = step(0.55, fract(h * 7.0));
      float recess = step(0.38, fy) * step(fy, 0.93) * step(0.04, bx) * step(bx, 0.96);
      alb = mix(alb, mix(alb * 0.5, vec3(0.72), bars * (1.0 - far)) , rail * 0.7);
      alb = mix(alb, alb * 0.28, recess);
      float door = step(0.3, bx) * step(bx, 0.7) * recess;
      float on = step(0.5, hash(vec3(bi, fl, vSeed)));
      emis += door * on * warm * uDusk * 1.4;
    } else {
      float wx0 = kind == 2.0 ? 0.25 : 0.22, wx1 = 1.0 - wx0;
      float frame = step(wx0 - 0.03, bx) * step(bx, wx1 + 0.03) * step(0.26, fy) * step(fy, 0.89);
      float win = step(wx0, bx) * step(bx, wx1) * step(0.3, fy) * step(fy, 0.86);
      float sill = step(wx0 - 0.04, bx) * step(bx, wx1 + 0.04) * step(0.22, fy) * step(fy, 0.26);
      alb = mix(alb, vec3(0.86, 0.85, 0.82), frame * 0.8);
      alb *= 1.0 - sill * 0.45;
      vec3 glass = mix(vec3(0.03, 0.04, 0.05), uSky * 1.1 + uSunCol * 0.04, 0.25 + 0.6 * fres);
      glass *= 1.0 - 0.4 * step(0.78, fy);
      float on = step(kind == 2.0 ? 0.22 : 0.48, hash(vec3(bi, fl, vSeed)));
      alb = mix(alb, glass, win);
      gloss = win;
      emis += win * on * warm * uDusk * (kind == 2.0 ? 2.8 : 1.7);
    }
  } else if ((kind == 2.0 || kind == 3.0) && n.y > 0.5) {
    // concrete roofs with water stains
    alb = mix(alb, vec3(0.5, 0.48, 0.44), 0.7) * (0.85 + 0.2 * hash(vec3(floor(vW.xz * 0.5), vSeed)));
  } else if (kind == 5.0) {
    // asphalt with lane markings and zebra crossings
    vec2 w = vW.xz;
    float dx = mod(w.x - 30.0, 60.0); dx = min(dx, 60.0 - dx);
    float dz = mod(w.y - 30.0, 60.0); dz = min(dz, 60.0 - dz);
    float fade = 1.0 - smoothstep(0.12, 0.5, length(fwidth(w)));
    float line = 0.0;
    line += step(dx, 0.12) * step(0.5, fract(w.y / 6.0)) * step(6.0, dz);
    line += step(dz, 0.12) * step(0.5, fract(w.x / 6.0)) * step(6.0, dx);
    line += step(dx, 4.6) * step(5.4, dz) * step(dz, 8.2) * step(0.5, fract(w.x * 1.1));
    line += step(dz, 4.6) * step(5.4, dx) * step(dx, 8.2) * step(0.5, fract(w.y * 1.1));
    alb *= 0.88 + 0.22 * hash(vec3(floor(w * 2.0), 1.0));
    alb = mix(alb, vec3(0.82, 0.8, 0.74), clamp(line, 0.0, 1.0) * fade * 0.85);
  } else if (kind == 9.0 && n.y > 0.5) {
    vec2 t = fract(vW.xz / 1.2);
    float joint = max(step(t.x, 0.04), step(t.y, 0.04)) * (1.0 - smoothstep(0.05, 0.25, length(fwidth(vW.xz))));
    alb *= (1.0 - joint * 0.12) * (0.94 + 0.08 * hash(vec3(floor(vW.xz / 1.2), 2.0)));
  } else if (kind == 7.0) {
    alb *= 0.78 + 0.4 * hash(floor(vW * 1.3));
  } else if (kind == 8.0) {
    gloss = 0.6;
    if (vert && vLocal.y > vSize.y * 0.52 && vSize.y < 2.0) alb = mix(vec3(0.05, 0.06, 0.08), uSky, 0.35 * fres + 0.1);
    if (vert && vSize.y > 2.5 && vLocal.y > vSize.y * 0.45 && vLocal.y < vSize.y * 0.85) { alb = vec3(0.06, 0.07, 0.09); emis += warm * uDusk * 0.9; }
  } else if (kind == 6.0) {
    emis += vec3(1.0, 0.8, 0.5) * (0.05 + uDusk * 4.0);
  }

  float ndl = max(dot(n, uSun), 0.0);
  vec3 lc = vLight.xyz / vLight.w * 0.5 + 0.5;
  float sh = 1.0;
  if (lc.x > 0.0 && lc.x < 1.0 && lc.y > 0.0 && lc.y < 1.0 && lc.z < 1.0) {
    vec2 ts = 1.5 / vec2(textureSize(uShadow, 0));
    sh = 0.0;
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) sh += texture(uShadow, vec3(lc.xy + vec2(x, y) * ts, lc.z - 0.0008));
    sh /= 9.0;
  }
  vec3 amb = mix(uBounce, uSky, n.y * 0.5 + 0.5);
  float ao = mix(0.55, 1.0, smoothstep(0.0, 6.0, vW.y));
  if (kind == 7.0) ao = mix(0.6, 1.0, clamp(vLocal.y / max(vSize.y, 0.01), 0.0, 1.0));
  vec3 col = alb * (amb * ao + uSunCol * ndl * sh) + emis;
  if (kind == 1.0) {
    vec3 rn = normalize(n + vec3(sin(vW.x * 0.9 + vW.z * 0.3) * 0.03, 0.0, cos(vW.z * 0.8) * 0.03));
    float wf = 0.08 + 0.7 * pow(1.0 - max(dot(rn, view), 0.0), 4.0);
    col = mix(col, uFog * 0.9 + uSky * 0.3, wf) + uSunCol * pow(max(dot(reflect(-uSun, rn), view), 0.0), 120.0) * sh;
  }
  if (gloss > 0.0) col += uSunCol * pow(max(dot(reflect(-uSun, n), view), 0.0), 60.0) * sh * gloss * 0.5;
  float f = smoothstep(uFogNear, uFogFar, length(vW - uCam));
  col = mix(col, uFog, f);
  outColor = vec4(pow(aces(col * 1.05), vec3(1.0 / 2.2)), 1.0);
}`,
    N = `#version 300 es
out vec2 vNdc;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2.0 - 1.0;
  vNdc = p;
  gl_Position = vec4(p, 0.9999, 1.0);
}`,
    T = `#version 300 es
precision highp float;
in vec2 vNdc;
uniform mat4 uInvVP;
uniform vec3 uCam, uTop, uHorizon, uSun, uSunCol;
out vec4 outColor;
void main() {
  vec4 q = uInvVP * vec4(vNdc, 1.0, 1.0);
  vec3 dir = normalize(q.xyz / q.w - uCam);
  float t = clamp(dir.y, 0.0, 1.0);
  vec3 col = mix(uHorizon, uTop, pow(t, 0.55));
  float s = max(dot(dir, uSun), 0.0);
  col += uSunCol * (pow(s, 600.0) * 1.5 + pow(s, 12.0) * 0.12);
  col = clamp((col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14), 0.0, 1.0);
  outColor = vec4(pow(col, vec3(1.0 / 2.2)), 1.0);
}`,
    j = `#version 300 es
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
    R = `#version 300 es
precision mediump float;
void main() {}`,
    M = 1600;
  function z() {
    let [e, t] = useState(() => "u" < typeof document ? M : document.documentElement.clientWidth);
    return useEffect(() => {
      let e = () => t(document.documentElement.clientWidth);
      return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
    }, []), e;
  }
  function D(e) {
    useEffect(() => {
      if (document.querySelector(`link[href="${e}"]`)) return;
      let t = document.createElement("link");
      t.rel = "stylesheet", t.href = e, document.head.appendChild(t);
    }, [e]);
  }
  function P({
    id: e,
    desktop: a,
    mobile: n
  }) {
    D(r), D(o);
    let i = z() >= 768;
    return <section id={e} className="font-['Geist',system-ui,sans-serif] text-[#1A1916] antialiased">{i ? a : n}</section>;
  }
  function L({
    className: e = ""
  }) {
    return <svg viewBox="0 0 16 16" fill="none" className={e} aria-hidden="true">{<path d="M2 8h11.5M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" />}</svg>;
  }
  let U = {
      blue: {
        base: "bg-[#B5583B] text-[#FBF3E8]",
        sweep: "bg-[#1B2140]"
      },
      ink: {
        base: "bg-[#1B2140] text-[#FBF3E8]",
        sweep: "bg-[#B5583B]"
      },
      light: {
        base: "bg-[#FBF3E8] text-[#1B2140] hover:text-[#FBF3E8]",
        sweep: "bg-[#1B2140]"
      }
    },
    I = {
      md: "h-[56px] px-7 text-[15px]",
      sm: "h-[44px] px-5 text-[14px]"
    };
  function $({
    children: e,
    href: a = "#",
    variant: r = "blue",
    size: o = "md",
    className: n = ""
  }) {
    let i = U[r],
      s = "ease-[cubic-bezier(0.16,1,0.3,1)]";
    return <a href={a} className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-full font-medium ${I[o]} transition-[transform,box-shadow,color] duration-500 ${s} hover:-translate-y-[3px] hover:shadow-[0_16px_32px_-14px_rgba(26,25,22,0.55)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5583B] active:scale-[0.97] ${i.base} ${n}`}>{<span className={`absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ${s} group-hover:scale-x-100 ${i.sweep}`} />}{<span className="relative block h-[1.3em] overflow-hidden leading-[1.3em]">{<span className={`block transition-transform duration-500 ${s} group-hover:-translate-y-full`}>{e}</span>}{<span className={`absolute left-0 top-full block transition-transform duration-500 ${s} group-hover:-translate-y-full`}>{e}</span>}</span>}{<L className={`relative h-4 w-4 transition-transform duration-500 ${s} group-hover:translate-x-1 group-hover:-rotate-45`} />}</a>;
  }
  function O({
    children: e,
    href: a = "#",
    className: r = ""
  }) {
    let o = "ease-[cubic-bezier(0.16,1,0.3,1)]";
    return <a href={a} className={`group inline-flex items-center gap-2 ${r}`}>{<span className={`bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-[3px] transition-[background-size] duration-500 ${o} group-hover:bg-[length:100%_1px]`}>{e}</span>}{<L className={`h-4 w-4 transition-transform duration-500 ${o} group-hover:translate-x-1 group-hover:-rotate-45`} />}</a>;
  }
  function V({
    className: e = ""
  }) {
    return <a href="#top" className={`inline-flex items-center gap-[10px] ${e}`} aria-label="Areesh Studio home">{<svg viewBox="0 0 28 28" className="h-[26px] w-[26px]" fill="none" aria-hidden="true">{<path d="M3 25V11L14 3l11 8v14" stroke="currentColor" strokeWidth="1.8" />}{<path d="M3 25h22M9 25v-8h10v8" stroke="currentColor" strokeWidth="1.8" />}{<path d="M14 3v6" stroke="#B5583B" strokeWidth="1.8" />}</svg>}{<span className="font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[20px] font-bold tracking-[-0.01em]">areesh</span>}</a>;
  }
  export default (function () {
    return <React.Fragment>{<i />}{<P id="top" desktop={<s mobile={!1} />} mobile={<s mobile={!0} />} />}</React.Fragment>;
  });