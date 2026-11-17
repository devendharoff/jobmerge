## Add Template: Architect Portfolio Landing Page Areesh

### File 1 of 11: /components/templates/architect-portfolio-landing-page-areesh/Section01_HeaderHero.tsx

```tsx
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
```

### File 2 of 11: /components/templates/architect-portfolio-landing-page-areesh/Section02_About.tsx

```tsx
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
  let [e, t] = (0, a.useState)([0, 0, 0]);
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
  let i = (0, a.useRef)(null),
    Comp_N = Comp_P(),
    Comp_O = (0, a.useRef)([]),
    Comp_L = (0, a.useCallback)(() => {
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
  (0, a.useEffect)(() => {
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
  }, [Comp_L]), (0, a.useEffect)(() => {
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
    return <svg {...Comp_C}>{e.map((e, a) => <rect data-brick={e.order} Comp_X={e.Comp_X + .5} y={e.y + .5} width={e.w - 1} height="7" rx="0.6" />)}</svg>;
  }
  return <svg {...Comp_C}>{<path data-draw={!0} d="M4 48h44" />}{<path data-draw={!0} d="M4 44h44" />}{[12, 20, 32, 40].map(e => <path data-col={!0} d={`M${e} 13v31`} style={{
      transformBox: "fill-box",
      transformOrigin: "bottom"
    }} />)}{<path data-drop={!0} d="M6 12h40l-4-6H10z" strokeLinejoin="round" />}</svg>;
}
function Comp_F() {
  let [e, t] = (0, a.useState)(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return (0, a.useEffect)(() => {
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
  (0, a.useEffect)(() => {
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
    [t, r] = (0, a.useState)(() => window.matchMedia(e).matches);
  return (0, a.useEffect)(() => {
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
  let Comp_N = (0, a.useRef)(null),
    [Comp_O, Comp_L] = (0, a.useState)(!1),
    Comp_C = Comp_P();
  (0, a.useEffect)(() => {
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
```

### File 3 of 11: /components/templates/architect-portfolio-landing-page-areesh/Section03_Works.tsx

```tsx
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
```

### File 4 of 11: /components/templates/architect-portfolio-landing-page-areesh/Section04_Services.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let t;
let s = "#C39A72",
  i = "#BDB7AC",
  n = [{
    title: "Architecture",
    time: "12–24 months",
    text: "New buildings from site study to handover: villas, apartment blocks, schools, offices and civic buildings. One team carries the project from the first sketch to the final inspection.",
    tags: ["Concept design", "Dubai Municipality permits", "Construction documents", "Site supervision"],
    scene: e => ({
      parts: [T(-4, 8, 14, 9, 0, .1, 9, "#CFC7B8"), ...B(-3, -3, 3.4, 1), ...B(13, 1, 3.06, 2), [0, .1, 10.5, .15, 4.5, .15, 0, "#4A4F55"], [0, 4.6, 10.7, .4, .2, .7, 6, "#FFE7B0"], ...X([T(0, 0, 10, 7, 0, 3, 2, s), T(1, 1, 7, 6, 3, 3, 2, s), T(-.5, .5, 7.5, 6.5, 6, .35, 0, i), T(-.3, -.3, 10.3, 7.3, 3, .3, 0, i)], e)],
      az: .8,
      el: .34,
      dist: 23,
      target: [5, 2.8, 3.5],
      time: 1.85,
      fov: 30
    })
  }, {
    title: "Interior design",
    time: "4–8 months",
    text: "Interiors that continue the architecture instead of decorating it: built-in joinery, lighting plans, and material and furniture schedules your contractor can price.",
    tags: ["Space planning", "Joinery details", "Lighting design", "Furniture schedules"],
    scene: e => ({
      parts: [T(0, 0, 10, 8, 0, .2, 9, "#D9C6A8"), T(0, 0, 10, .3, .2, 3.2, 0, "#EDE6DA"), T(0, 0, .3, 8, .2, 3.2, 0, "#E6DCCB"), T(3.5, .3, 6.5, .32, 1.1, 1.4, 6, "#FFE7B0"), ...X([T(2.5, 3, 7.5, 6.5, .2, .03, 0, "#C8302B"), T(2, .7, 7, 1.7, .2, .8, 0, "#2F5FB0"), T(2, .4, 7, .7, .2, 1.3, 0, "#2F5FB0"), T(4, 3.8, 6, 5.2, .2, .45, 0, "#6B5240"), T(.3, 2.5, .8, 6.5, .2, 2.4, 0, "#6B5240"), T(8.2, 6.2, 9, 7, .2, .6, 0, "#C9B9A2"), ...B(8.6, 6.6, .95, 4, .8)], e)],
      az: .85,
      el: .6,
      dist: 19,
      target: [5, .8, 4],
      time: .9,
      fov: 30
    })
  }, {
    title: "Urban & master planning",
    time: "6–12 months",
    text: "Campus and community plans that start with shade, wind and how people walk. We plan for August first and the car last.",
    tags: ["Site analysis", "Master plans", "Phasing strategy", "Public realm"],
    scene: e => {
      let t = [],
        a = 0;
      for (let e = 0; e < 3; e++) for (let r = 0; r < 3; r++) {
        let s = 22 * e,
          i = 22 * r;
        (1 !== e || 1 !== r) && (t.push(T(s, i, s + 8, i + 16, .25, 6 + 12 * C(3 * a), 3, H[a % H.length]), T(s + 10, i, s + 16, i + 8, .25, 9 + 15 * C(5 * a), 3, H[(a + 3) % H.length])), a++);
      }
      return {
        parts: [T(-4, -4, 64, 64, 0, .12, 0, "#6F6C69"), ...[0, 1, 2].flatMap(e => [0, 1, 2].map(t => T(22 * e - 1, 22 * t - 1, 22 * e + 17, 22 * t + 17, 0, .25, 9, "#CFC7B8"))), T(21, 21, 39, 39, .25, .1, 0, "#86AE6A"), T(26, 26, 34, 34, .25, .15, 1, "#2E86C1"), ...B(23, 23, 2.72, 1), ...B(37, 24, 3.06, 2), ...B(24, 37, 2.72, 3), ...B(37, 37, 2.86, 4), ...X(t, e)],
        az: .75,
        el: .55,
        dist: 105,
        target: [28, 4, 28],
        time: 1.1,
        fov: 30
      };
    }
  }, {
    title: "Renovation & adaptive reuse",
    time: "6–14 months",
    text: "Giving old warehouses, souq buildings and family villas a second life. We document what is there, strengthen what must stay and add only what is needed.",
    tags: ["Condition surveys", "Structural retrofit", "Heritage documentation", "Change-of-use permits"],
    scene: e => ({
      parts: [T(-3, -3, 22, 12, 0, .12, 9, "#CFC7B8"), T(0, 0, 12, 7, 0, 5, 3, "#C9B9A2"), T(-.3, -.3, 12.3, 7.3, 5, .4, 0, "#8E7B66"), ...B(-2, 10, 3.06, 3), ...X([T(12, 2, 17, 6, 0, 8, 2, s), T(11.8, 1.8, 17.2, 6.2, 8, .35, 0, i), T(4, 2, 9, 5.5, 5.4, .12, 0, "#22304E")], e)],
      az: .9,
      el: .36,
      dist: 32,
      target: [8.5, 3, 3.5],
      time: 1.35,
      fov: 30
    })
  }, {
    title: "Feasibility studies",
    time: "3 weeks",
    text: "Before you buy or build: what the plot allows, what it will cost and what it could earn. A clear answer in three weeks, with massing options you can show investors and the developer.",
    tags: ["Affection plan & setbacks", "Massing options", "Cost plan", "Approval roadmap"],
    scene: e => ({
      parts: [T(-14, -6, 30, 18, 0, .12, 9, "#CFC7B8"), T(-1, -1, 15, 11, .12, .08, 0, "#D2B48A"), T(-12, -4, -3, 8, .12, 12, 3, "#E8D9BF"), T(18, -4, 28, 9, .12, 18, 3, "#EFE6D6"), T(-1, -1, 15, -.75, .2, .06, 4, "#E0552B"), T(-1, 10.75, 15, 11, .2, .06, 4, "#E0552B"), T(-1, -1, -.75, 11, .2, .06, 4, "#E0552B"), T(14.75, -1, 15, 11, .2, .06, 4, "#E0552B"), ...X([T(0, 0, 14, 10, .2, 3, 0, "#EAD3BD"), T(2, 2, 10, 8, 3.2, 15, 0, "#F1DFCC"), T(11, 2, 14, 8, 3.2, 6, 0, "#E3C6AA")], e)],
      az: .75,
      el: .4,
      dist: 62,
      target: [7, 5, 4],
      time: 1.05,
      fov: 30
    })
  }],
  o = "font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif]",
  l = "font-['Geist_Mono',ui-monospace,monospace] uppercase",
  c = e => String(e).padStart(2, "0");
function Comp_U({
  open: e,
  size: t
}) {
  return <span className={`flex shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${e ? "rotate-45 border-[#F3A970] bg-[#F3A970] text-[#1B2140]" : "border-[#FBF3E8]/25 group-hover:border-[#F3A970] group-hover:text-[#F3A970]"}`} style={{
    width: t,
    height: t
  }} aria-hidden="true">{<svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">{<path d="M8 2v12M2 8h12" />}</svg>}</span>;
}
function Comp_F(e) {
  let t = (0, r.useRef)(null),
    a = Comp_W();
  return (0, r.useEffect)(() => {
    let r = t.current;
    e && !a && r && r.querySelectorAll("[data-st]").forEach((e, t) => {
      e.animate([{
        opacity: 0,
        transform: "translateY(16px)"
      }, {
        opacity: 1,
        transform: "none"
      }], {
        duration: 600,
        delay: 160 + 60 * t,
        easing: "cubic-bezier(0.16,1,0.3,1)",
        fill: "backwards"
      });
    });
  }, [e, a]), t;
}
function Comp_D({
  sv: e,
  i: t,
  height: r
}) {
  return <figure className="rounded-[22px] bg-[#FBF6EE] p-[8px] text-[#1A1916] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.75)]">{<div className="relative overflow-hidden rounded-[16px] bg-[#DCD6CA]" style={{
      height: r
    }}>{<S scene={e.scene} duration={2600} className="absolute inset-0" />}{<span className="pointer-events-none absolute inset-0 rounded-[16px] shadow-[inset_0_0_60px_rgba(27,33,64,0.25)]" />}{<span className={`absolute left-[12px] top-[12px] flex items-center gap-2 rounded-full bg-[#FBF6EE]/90 px-[10px] py-[5px] ${l} text-[10px] tracking-[0.12em] text-[#1A1916] backdrop-blur-sm`}>{<span className="h-[6px] w-[6px] rounded-full bg-[#B5583B]" />}Live model</span>}</div>}{<figcaption className="flex items-center justify-between px-[10px] pb-[4px] pt-[10px]">{<span className={`${l} text-[11px] tracking-[0.12em]`}>{<span className="text-[#B5583B]">{c(t + 1)}</span>} {<span className="text-[#1A1916]/35">/ {c(n.length)}</span>} {<span className="text-[#1A1916]/70">· {e.title}</span>}</span>}{<span className={`rounded-full border border-[#1A1916]/12 px-[10px] py-[4px] ${l} text-[10px] tracking-[0.1em] text-[#1A1916]/65`}>{e.time}</span>}</figcaption>}</figure>;
}
function Comp_H({
  sv: e,
  i: t,
  open: r,
  onOpen: s,
  onCancel: i
}) {
  let n = Comp_F(r);
  return <div onMouseEnter={s} onMouseLeave={i} className={`group relative overflow-hidden rounded-[22px] transition-[height,background-color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${r ? "bg-[#FBF3E8]/[0.06]" : "hover:bg-[#FBF3E8]/[0.03]"}`} style={{
    height: r ? 400 : 104
  }}>{<span className={`pointer-events-none absolute inset-x-[24px] bottom-0 h-px bg-[#FBF3E8]/15 transition-opacity duration-500 ${r ? "opacity-0" : ""}`} />}{<span className={`pointer-events-none absolute left-[24px] right-[24px] top-0 h-[2px] origin-left bg-[#F3A970] transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${r ? "scale-x-100" : "scale-x-0"}`} />}{<button type="button" onClick={s} aria-expanded={r} className="absolute left-0 top-0 flex w-full items-center px-[24px] text-left" style={{
      height: 104
    }}>{<span className={`w-[96px] ${l} text-[13px] tracking-[0.1em] transition-colors duration-500 ${r ? "text-[#F3A970]" : "text-[#FBF3E8]/40"}`}>{c(t + 1)}</span>}{<span className={`flex-1 ${o} text-[40px] font-extrabold tracking-[-0.035em] transition-[color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${r ? "translate-x-2 text-[#FBF3E8]" : "text-[#FBF3E8]/55 group-hover:translate-x-2 group-hover:text-[#FBF3E8]"}`}>{e.title}</span>}{<span className={`mr-6 ${l} text-[12px] tracking-[0.12em] text-[#FBF3E8]/50 transition-opacity duration-500 ${r ? "opacity-0" : "opacity-0 group-hover:opacity-100"}`}>{e.tags.length} deliverables</span>}{<Comp_U open={r} size={48} />}</button>}{<div ref={n} className={`absolute left-[120px] top-[112px] w-[560px] transition-opacity duration-500 ${r ? "opacity-100" : "pointer-events-none opacity-0"}`}>{<p data-st={!0} className="text-[18px] leading-[1.65] text-[#FBF3E8]/75">{e.text}</p>}{<ul className="mt-[24px] flex flex-wrap gap-[10px]">{e.tags.map(e => <li data-st={!0} className={`flex items-center gap-2 rounded-full border border-[#FBF3E8]/20 bg-[#FBF3E8]/[0.04] px-[14px] py-[8px] ${l} text-[12px] tracking-[0.08em] text-[#FBF3E8]/85`}>{<span className="h-[5px] w-[5px] rounded-full bg-[#F3A970]" />}{e}</li>)}</ul>}{<a data-st={!0} href="#contact" className="group/l mt-[30px] inline-flex items-center gap-3 text-[15px] font-medium text-[#F3A970]">{<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-[2px] transition-[background-size] duration-500 group-hover/l:bg-[length:100%_1px]">Start a project like this</span>}{<A className="h-[14px] w-[14px] transition-transform duration-500 group-hover/l:translate-x-1 group-hover/l:-rotate-45" />}</a>}</div>}{r && <div className="absolute right-[24px] top-[104px] w-[560px]">{<Comp_D sv={e} i={t} height={226} />}</div>}</div>;
}
function Comp_X() {
  let [e, t] = (0, r.useState)(0),
    s = (0, r.useRef)(0),
    i = () => window.clearTimeout(s.current);
  return (0, r.useEffect)(() => () => window.clearTimeout(s.current), []), <Comp_G height={1310} className="bg-[#1B2140] bg-[radial-gradient(60%_50%_at_85%_0%,rgba(243,169,112,0.14),transparent_70%)] text-[#FBF3E8]">{<F style={Comp_B(80, 120)}>{<N index="03" dark={!0}>Services</N>}</F>}{<F delay={200} style={Comp_B(76, 170, 820)}>{<h2 className={`${o} text-[67px] font-extrabold leading-[1] tracking-[-0.035em]`}>Five ways we can {<span className="text-[#F3A970]">work with you.</span>}</h2>}</F>}{<F delay={300} style={Comp_B(1e3, 184, 520)}>{<p className="text-[17px] leading-[1.65] text-[#FBF3E8]/70">Most clients come to us with a plot of land and a budget. Some come with a building that needs a second life. We can take on the whole project or a single stage of it.</p>}</F>}{<div style={Comp_B(56, 380, 1488)} className="flex flex-col gap-[6px]">{n.map((r, n) => <F delay={80 * n}>{<Comp_H sv={r} i={n} open={e === n} onOpen={() => {
          window.clearTimeout(s.current), s.current = window.setTimeout(() => t(n), 140);
        }} onCancel={i} />}</F>)}</div>}</Comp_G>;
}
function Comp_M({
  sv: e,
  i: t,
  open: r,
  toggle: s
}) {
  let i = Comp_F(r);
  return <div className={`rounded-[18px] px-4 transition-colors duration-500 ${r ? "bg-[#FBF3E8]/[0.06]" : ""}`}>{<button type="button" onClick={s} aria-expanded={r} className={`group flex w-full items-center gap-4 py-5 text-left ${r ? "" : "border-b border-[#FBF3E8]/15"}`}>{<span className={`${l} text-[12px] ${r ? "text-[#F3A970]" : "text-[#FBF3E8]/45"}`}>{c(t + 1)}</span>}{<span className={`flex-1 ${o} text-[20px] font-bold tracking-[-0.01em]`}>{e.title}</span>}{<Comp_U open={r} size={36} />}</button>}{<div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${r ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>{<div ref={i} className="min-h-0 overflow-hidden">{r && <Comp_D sv={e} i={t} height={200} />}{<p data-st={!0} className="mt-4 text-[15px] leading-[1.6] text-[#FBF3E8]/75">{e.text}</p>}{<ul className="mt-4 flex flex-wrap gap-2">{e.tags.map(e => <li data-st={!0} className={`flex items-center gap-2 rounded-full border border-[#FBF3E8]/20 px-3 py-[6px] ${l} text-[10px] tracking-[0.08em] text-[#FBF3E8]/85`}>{<span className="h-[4px] w-[4px] rounded-full bg-[#F3A970]" />}{e}</li>)}</ul>}{<a data-st={!0} href="#contact" className="mt-5 inline-flex items-center gap-2 pb-6 text-[14px] font-medium text-[#F3A970]">Start a project like this {<A className="h-[13px] w-[13px]" />}</a>}</div>}</div>}</div>;
}
function Comp_P() {
  let [e, t] = (0, r.useState)(0);
  return <div className="bg-[#1B2140] px-5 py-16 text-[#FBF3E8]">{<F>{<N index="03" dark={!0}>Services</N>}</F>}{<F delay={200}>{<h2 className={`mt-5 ${o} text-[35px] font-extrabold leading-[1] tracking-[-0.035em]`}>Five ways we can {<span className="text-[#F3A970]">work with you.</span>}</h2>}</F>}{<F delay={260}>{<p className="mt-4 text-[15px] leading-[1.6] text-[#FBF3E8]/70">Take on the whole project with us, or a single stage of it.</p>}</F>}{<div className="-mx-4 mt-8 flex flex-col gap-1">{n.map((r, s) => <Comp_M sv={r} i={s} open={e === s} toggle={() => t(e === s ? -1 : s)} />)}</div>}</div>;
}
function Comp_V() {
  let [e, t] = (0, r.useState)(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return (0, r.useEffect)(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_B(e, t, a, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: a,
    height: r
  };
}
function Comp_G({
  height: e,
  children: t,
  className: r = ""
}) {
  let s = Comp_V() / 1600;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * s
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${s})`,
      transformOrigin: "top left"
    }}>{t}</div>}</div>;
}
function Comp_Y(e) {
  (0, r.useEffect)(() => {
    if (document.querySelector(`link[href="${e}"]`)) return;
    let t = document.createElement("link");
    t.rel = "stylesheet", t.href = e, document.head.appendChild(t);
  }, [e]);
}
function E({
  id: e,
  desktop: t,
  mobile: r
}) {
  Comp_Y("https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@700;800&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap"), Comp_Y("https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800&display=swap");
  let s = Comp_V() >= 768;
  return <section id={e} className="font-['Geist',system-ui,sans-serif] text-[#1A1916] antialiased">{s ? t : r}</section>;
}
function Comp_W() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, a] = (0, r.useState)(() => window.matchMedia(e).matches);
  return (0, r.useEffect)(() => {
    let t = window.matchMedia(e),
      r = () => a(t.matches);
    return t.addEventListener("change", r), () => t.removeEventListener("change", r);
  }, []), t;
}
function F({
  children: e,
  delay: t = 0,
  className: s = "",
  style: i
}) {
  let n = (0, r.useRef)(null),
    [o, l] = (0, r.useState)(!1),
    c = Comp_W();
  (0, r.useEffect)(() => {
    let e = n.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => l(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, []);
  let Comp_U = o || c,
    Comp_F = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={n} className={s} style={{
    ...i,
    opacity: +!!Comp_U,
    transform: Comp_U ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_U ? "none" : "blur(12px)",
    transition: c ? "none" : `opacity 1100ms ${Comp_F} ${t}ms, transform 1100ms ${Comp_F} ${t}ms, filter 1100ms ${Comp_F} ${t}ms`
  }}>{e}</div>;
}
function A({
  className: e = ""
}) {
  return <svg viewBox="0 0 16 16" fill="none" className={e} aria-hidden="true">{<path d="M2 8h11.5M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" />}</svg>;
}
function N({
  index: e,
  children: t,
  dark: r = !1
}) {
  return <div className={`flex items-center gap-3 font-['Geist_Mono',ui-monospace,monospace] text-[13px] uppercase tracking-[0.14em] ${r ? "text-[#FBF3E8]" : "text-[#1A1916]"}`}>{<span className={r ? "text-[#F3A970]" : "text-[#B5583B]"}>[{e}]</span>}{<span>{t}</span>}{<span className={`h-px w-10 ${r ? "bg-[#FBF3E8]/30" : "bg-[#1A1916]/25"}`} />}</div>;
}
function S({
  scene: e,
  duration: s = 2800,
  progressRef: i,
  onFrame: n,
  replayKey: o = 0,
  className: l = "",
  needsFrame: c
}) {
  let Comp_U = (0, r.useRef)(null),
    Comp_F = (0, r.useRef)(null),
    Comp_D = Comp_W(),
    Comp_H = (0, r.useRef)({
      scene: e,
      duration: s,
      progressRef: i,
      onFrame: n,
      reduce: Comp_D,
      needsFrame: c
    });
  Comp_H.current = {
    scene: e,
    duration: s,
    progressRef: i,
    onFrame: n,
    reduce: Comp_D,
    needsFrame: c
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
                r = a(U, W),
                s = a(G, V),
                i = a(O, $),
                n = (t, a) => Object.fromEntries(a.map(a => [a, e.getUniformLocation(t, a)])),
                o = n(r, ["uViewProj", "uLightVP", "uSun", "uSunCol", "uSky", "uBounce", "uFog", "uCam", "uDusk", "uFogNear", "uFogFar", "uShadow", "uPts", "uView"]),
                l = n(s, ["uLightVP"]),
                c = n(i, ["uTop", "uHorizon"]),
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
                    top: _("#9FBDE6"),
                    hor: _("#F1EADF"),
                    sun: P(_("#FFF4E2"), 2.1),
                    sky: P(_("#BFD0EA"), .62),
                    bounce: P(_("#DCCDB4"), .4)
                  },
                  gold: {
                    top: _("#5D72AE"),
                    hor: _("#F3A970"),
                    sun: P(_("#FFB070"), 1.8),
                    sky: P(_("#8C98C4"), .45),
                    bounce: P(_("#C9A27E"), .3)
                  },
                  dusk: {
                    top: _("#18204D"),
                    hor: _("#C76E68"),
                    sun: P(_("#FF8A5A"), .55),
                    sky: P(_("#4A5690"), .42),
                    bounce: P(_("#5B4652"), .18)
                  }
                },
                Comp_Y = new Float32Array(17600);
              return {
                render(a, n, Comp_U, Comp_F) {
                  var Comp_H, Comp_X, E, Comp_W, F;
                  let A, N, S;
                  (t.width < n || t.height < Comp_U) && (t.width = Math.max(t.width, n), t.height = Math.max(t.height, Comp_U));
                  let C = j(k(Comp_F.time)),
                    R = j(k(Comp_F.time - 1)),
                    T = e => D(D(Comp_G.day[e], Comp_G.gold[e], C), Comp_G.dusk[e], R),
                    B = (48 - 34 * C - 9 * R) * Math.PI / 180,
                    M = Comp_F.az + 1.15,
                    P = z([Math.cos(B) * Math.cos(M), Math.sin(B), Math.cos(B) * Math.sin(M)]),
                    U = Math.cos(Comp_F.el),
                    W = Math.sin(Comp_F.el),
                    O = Comp_F.target,
                    $ = [O[0] + Comp_F.dist * U * Math.cos(Comp_F.az), O[1] + Comp_F.dist * W, O[2] + Comp_F.dist * U * Math.sin(Comp_F.az)],
                    G = [[0, -1, 0, 900, 1, 900, 5 * ("#6F6C69" === Comp_F.ground), Comp_F.ground ?? "#DCCAA8"], ...Comp_F.parts];
                  Comp_Y.length < 11 * G.length && (Comp_Y = new Float32Array(22 * G.length)), G.forEach((e, t) => {
                    let a = _(e[7]);
                    Comp_Y.set([e[0], e[1], e[2], e[3], e[4], e[5], e[8] ?? 0, a[0], a[1], a[2], e[6]], 11 * t);
                  }), e.bindBuffer(e.ARRAY_BUFFER, Comp_M), e.bufferData(e.ARRAY_BUFFER, Comp_Y.subarray(0, 11 * G.length), e.DYNAMIC_DRAW);
                  let V = Math.max(12, .75 * Comp_F.dist),
                    H = [O[0], 0, O[2]],
                    X = L((Comp_H = 12 * Comp_F.dist, (A = new Float32Array(16))[0] = 1 / V, A[5] = 1 / V, A[10] = -2 / (Comp_H - .5), A[14] = -(Comp_H + .5) / (Comp_H - .5), A[15] = 1, A), I([H[0] + P[0] * Comp_F.dist * 5, P[1] * Comp_F.dist * 5, H[2] + P[2] * Comp_F.dist * 5], H));
                  e.bindVertexArray(Comp_D), e.enable(e.DEPTH_TEST), e.disable(e.CULL_FACE), e.bindFramebuffer(e.FRAMEBUFFER, Comp_B), e.viewport(0, 0, 1536, 1536), e.clear(e.DEPTH_BUFFER_BIT), e.enable(e.POLYGON_OFFSET_FILL), e.polygonOffset(2, 4), e.useProgram(s), e.uniformMatrix4fv(l.uLightVP, !1, X), e.drawElementsInstanced(e.TRIANGLES, 36, e.UNSIGNED_SHORT, 0, G.length), e.disable(e.POLYGON_OFFSET_FILL), e.bindFramebuffer(e.FRAMEBUFFER, null), e.viewport(0, 0, n, Comp_U), e.clear(e.COLOR_BUFFER_BIT | e.DEPTH_BUFFER_BIT);
                  let Y = T("hor");
                  e.disable(e.DEPTH_TEST), e.useProgram(i), e.bindVertexArray(Comp_P), e.uniform3fv(c.uTop, T("top")), e.uniform3fv(c.uHorizon, Y), e.drawArrays(e.TRIANGLES, 0, 3), e.enable(e.DEPTH_TEST), e.bindVertexArray(Comp_D), e.useProgram(r);
                  let q = L((Comp_X = (Comp_F.fov ?? 34) * Math.PI / 180, E = n / Comp_U, Comp_W = Math.max(.1, .01 * Comp_F.dist), F = 40 * Comp_F.dist, N = 1 / Math.tan(Comp_X / 2), (S = new Float32Array(16))[0] = N / E, S[5] = N, S[10] = (F + Comp_W) / (Comp_W - F), S[11] = -1, S[14] = 2 * F * Comp_W / (Comp_W - F), S), I($, O));
                  e.uniformMatrix4fv(o.uViewProj, !1, q), e.uniformMatrix4fv(o.uLightVP, !1, X), e.uniform3fv(o.uSun, P), e.uniform3fv(o.uSunCol, T("sun")), e.uniform3fv(o.uSky, T("sky")), e.uniform3fv(o.uBounce, T("bounce")), e.uniform3fv(o.uFog, Y), e.uniform3fv(o.uCam, $), e.uniform1f(o.uDusk, R), e.uniform1f(o.uFogNear, 2.2 * Comp_F.dist), e.uniform1f(o.uFogFar, 7 * Comp_F.dist), e.activeTexture(e.TEXTURE0), e.bindTexture(e.TEXTURE_2D, Comp_V), e.uniform1i(o.uShadow, 0);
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
        }(r, a.width, a.height, i.scene(s.Comp_P)), s.drawn = s.Comp_P, s.dirty = !1, i.onFrame?.(s.Comp_P)), s.visible && (s.raf = requestAnimationFrame(n));
      };
    i();
    let o = new ResizeObserver(i);
    o.observe(e);
    let l = new IntersectionObserver(([e]) => {
      s.visible = e.isIntersecting, cancelAnimationFrame(s.raf), e.isIntersecting ? (Comp_H.current.progressRef || (s.start = -1), s.raf = requestAnimationFrame(n)) : Comp_H.current.progressRef || (s.Comp_P = 0, s.drawn = -1);
    }, {
      threshold: .1
    });
    return l.observe(e), () => {
      cancelAnimationFrame(s.raf), o.disconnect(), l.disconnect();
    };
  }, []), <div ref={Comp_U} className={`${/\b(absolute|fixed)\b/.test(l) ? "" : "relative"} ${l}`}>{<canvas ref={Comp_F} className="absolute inset-0 h-full w-full" aria-hidden="true" />}</div>;
}
let k = e => Math.min(1, Math.max(0, e)),
  j = e => e * e * (3 - 2 * e),
  C = e => {
    let t = 43758.5453 * Math.sin(127.1 * e + 311.7);
    return t - Math.floor(t);
  },
  R = ["#5E8F45", "#6B9A4E", "#4F7F3E", "#7AA55A"];
function T(e, t, a, r, s, i, n, o, l = 0) {
  return [(e + a) / 2, s, (t + r) / 2, a - e, i, r - t, n, o, l];
}
function B(e, t, a, r, s = 0) {
  let i = R[Math.floor(C(r) * R.length)],
    n = 1.2 * a,
    o = [[e, s, t, .09 * a, n, .09 * a, 0, "#8A6B4C"]];
  for (let l = 0; l < 4; l++) o.push([e, s + n - .05 * a, t, 1.05 * a, .07 * a, .3 * a, 7, i, l * Math.PI / 4 + .5 * C(r)]);
  return o.push([e, s + n - .12 * a, t, .32 * a, .18 * a, .32 * a, 7, i, C(3 * r)]), o;
}
let M = new Map();
function _(e) {
  let t = M.get(e);
  return t || (t = [1, 3, 5].map(t => Math.pow(parseInt(e.slice(t, t + 2), 16) / 255, 2.2)), M.set(e, t)), t;
}
let D = (e, t, a) => [e[0] + (t[0] - e[0]) * a, e[1] + (t[1] - e[1]) * a, e[2] + (t[2] - e[2]) * a],
  P = (e, t) => [e[0] * t, e[1] * t, e[2] * t],
  z = e => {
    let t = Math.hypot(e[0], e[1], e[2]) || 1;
    return [e[0] / t, e[1] / t, e[2] / t];
  };
function L(e, t) {
  let a = new Float32Array(16);
  for (let r = 0; r < 4; r++) for (let s = 0; s < 4; s++) {
    let i = 0;
    for (let a = 0; a < 4; a++) i += e[4 * a + s] * t[4 * r + a];
    a[4 * r + s] = i;
  }
  return a;
}
function I(e, t) {
  let a = z([e[0] - t[0], e[1] - t[1], e[2] - t[2]]),
    r = Math.abs(a[1]) > .999 ? [0, 0, -1] : [0, 1, 0],
    s = z([r[1] * a[2] - r[2] * a[1], r[2] * a[0] - r[0] * a[2], r[0] * a[1] - r[1] * a[0]]),
    i = [a[1] * s[2] - a[2] * s[1], a[2] * s[0] - a[0] * s[2], a[0] * s[1] - a[1] * s[0]],
    n = t => t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
  return new Float32Array([s[0], i[0], a[0], 0, s[1], i[1], a[1], 0, s[2], i[2], a[2], 0, -n(s), -n(i), -n(a), 1]);
}
let U = `#version 300 es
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
  W = `#version 300 es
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
  O = `#version 300 es
out vec2 vNdc;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2.0 - 1.0;
  vNdc = p;
  gl_Position = vec4(p, 0.9999, 1.0);
}`,
  $ = `#version 300 es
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
  G = `#version 300 es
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
  V = `#version 300 es
precision mediump float;
void main() {}`,
  H = ["#E8D9BF", "#F2EADB", "#DCC7A6", "#EFE6D6", "#C9D6D8", "#E3D2B5", "#B7CBD1", "#F0E2C8"];
function X(e, t) {
  let a = e.map((e, t) => ({
      pt: e,
      i: t
    })).sort((e, t) => e.pt[1] - t.pt[1] || e.i - t.i),
    r = [];
  return a.forEach(({
    pt: e
  }, s) => {
    let i = j(k((t - s / Math.max(1, a.length) * .72) / .28));
    i > .01 && r.push([e[0], e[1], e[2], e[3], e[4] * i, e[5], e[6], e[7], e[8]]);
  }), r;
}
export default function Section04_Services() {
  return <E id="services" desktop={<Comp_X />} mobile={<Comp_P />} />;
}
```

### File 5 of 11: /components/templates/architect-portfolio-landing-page-areesh/Section05_Services.tsx

```tsx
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
```

### File 6 of 11: /components/templates/architect-portfolio-landing-page-areesh/Section06_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = [{
  year: "2025",
  award: "World Architecture Festival",
  project: "Hatta Mountain Pavilion",
  result: "Shortlist · Hotel & leisure"
}, {
  year: "2024",
  award: "Middle East Architect Awards",
  project: "Jumeirah Courtyard Villa",
  result: "Winner · Residential"
}, {
  year: "2024",
  award: "Cityscape Awards",
  project: "Al Seef Creekside Library",
  result: "Winner · Institutional"
}, {
  year: "2023",
  award: "Dubai Design Week · Abwab",
  project: "Al Seef Creekside Library",
  result: "Honourable mention"
}, {
  year: "2022",
  award: "Middle East Architect Awards",
  project: "Al Barsha Terraced Apartments",
  result: "Winner · Multi-family housing"
}, {
  year: "2021",
  award: "Cityscape Awards",
  project: "Al Barsha Terraced Apartments",
  result: "Commendation"
}, {
  year: "2019",
  award: "Middle East Architect Awards",
  project: "Al Warqa Primary School",
  result: "Winner · Educational"
}, {
  year: "2016",
  award: "Cityscape Awards",
  project: "Mirdif Family Villa",
  result: "Commendation"
}];
function Comp_S() {
  return <Comp_L height={1e3} className="bg-[#EAF2EC]">{<Comp_F style={Comp_O(80, 110)}>{<Comp_H index="05">Recognition</Comp_H>}</Comp_F>}{<Comp_F delay={200} style={Comp_O(76, 160, 900)}>{<h2 className="font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[67px] font-extrabold leading-[1] tracking-[-0.035em]">Recognised by our peers, at home and abroad.</h2>}</Comp_F>}{<Comp_F delay={260} style={Comp_O(80, 340, 1440)}>{<div className="grid grid-cols-[120px_520px_420px_1fr] border-b border-[#1A1916] pb-[12px] text-[#1A1916]/55 font-['Geist_Mono',ui-monospace,monospace] text-[12px] uppercase tracking-[0.14em]">{<span>Year</span>}{<span>Award</span>}{<span>Project</span>}{<span>Result</span>}</div>}</Comp_F>}{<ul style={Comp_O(80, 378, 1440)}>{r.map((e, a) => <Comp_F delay={70 * a}>{<li className="group relative grid h-[68px] grid-cols-[120px_520px_420px_1fr] items-center overflow-hidden border-b border-[#1A1916]/15 transition-colors duration-500 hover:text-[#FBF3E8]">{<span className="absolute inset-0 origin-left scale-x-0 bg-[#B5583B] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />}{<span className="relative pl-[4px] font-['Geist_Mono',ui-monospace,monospace] text-[14px] tabular-nums transition-transform duration-500 group-hover:translate-x-[16px]">{e.year}</span>}{<span className="relative font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[20px] font-bold tracking-[-0.01em]">{e.award}</span>}{<span className="relative text-[16px] text-[#1A1916]/75 transition-colors duration-500 group-hover:text-[#FBF3E8]/85">{e.project}</span>}{<span className="relative flex items-center justify-between pr-[16px] text-[15px]">{e.result}{<Comp_D className="h-4 w-4 -translate-x-3 opacity-0 transition-all duration-500 group-hover:-rotate-45 group-hover:translate-x-0 group-hover:opacity-100" />}</span>}</li>}</Comp_F>)}</ul>}</Comp_L>;
}
function Comp_I() {
  return <div className="bg-[#EAF2EC] px-5 py-16">{<Comp_F>{<Comp_H index="05">Recognition</Comp_H>}</Comp_F>}{<Comp_F delay={200}>{<h2 className="mt-5 font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[35px] font-extrabold leading-[1] tracking-[-0.035em]">Recognised by our peers, at home and abroad.</h2>}</Comp_F>}{<ul className="mt-8 border-t border-[#1A1916]">{r.map((e, a) => <Comp_F delay={60 * a}>{<li className="border-b border-[#1A1916]/15 py-4">{<div className="flex items-baseline justify-between gap-3">{<span className="font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[18px] font-bold leading-[1.15] tracking-[-0.01em]">{e.award}</span>}{<span className="font-['Geist_Mono',ui-monospace,monospace] text-[13px] text-[#B5583B]">{e.year}</span>}</div>}{<p className="mt-1 text-[14px] text-[#1A1916]/65">{e.project} · {e.result}</p>}</li>}</Comp_F>)}</ul>}</div>;
}
function Comp_N() {
  let [e, t] = (0, a.useState)(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return (0, a.useEffect)(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_O(e, t, a, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: a,
    height: r
  };
}
function Comp_L({
  height: e,
  children: a,
  className: r = ""
}) {
  let Comp_S = Comp_N() / 1600;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * Comp_S
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${Comp_S})`,
      transformOrigin: "top left"
    }}>{a}</div>}</div>;
}
function Comp_C(e) {
  (0, a.useEffect)(() => {
    if (document.querySelector(`link[href="${e}"]`)) return;
    let t = document.createElement("link");
    t.rel = "stylesheet", t.href = e, document.head.appendChild(t);
  }, [e]);
}
function Comp_U({
  id: e,
  desktop: a,
  mobile: r
}) {
  Comp_C("https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@700;800&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap"), Comp_C("https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800&display=swap");
  let Comp_S = Comp_N() >= 768;
  return <section id={e} className="font-['Geist',system-ui,sans-serif] text-[#1A1916] antialiased">{Comp_S ? a : r}</section>;
}
function Comp_F({
  children: e,
  delay: r = 0,
  className: Comp_S = "",
  style: Comp_I
}) {
  let Comp_N = (0, a.useRef)(null),
    [Comp_O, Comp_L] = (0, a.useState)(!1),
    Comp_C = function () {
      let e = "(prefers-reduced-motion: reduce)",
        [t, r] = (0, a.useState)(() => window.matchMedia(e).matches);
      return (0, a.useEffect)(() => {
        let t = window.matchMedia(e),
          a = () => r(t.matches);
        return t.addEventListener("change", a), () => t.removeEventListener("change", a);
      }, []), t;
    }();
  (0, a.useEffect)(() => {
    let e = Comp_N.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_L(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, []);
  let Comp_U = Comp_O || Comp_C,
    Comp_D = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={Comp_N} className={Comp_S} style={{
    ...Comp_I,
    opacity: +!!Comp_U,
    transform: Comp_U ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_U ? "none" : "blur(12px)",
    transition: Comp_C ? "none" : `opacity 1100ms ${Comp_D} ${r}ms, transform 1100ms ${Comp_D} ${r}ms, filter 1100ms ${Comp_D} ${r}ms`
  }}>{e}</div>;
}
function Comp_D({
  className: e = ""
}) {
  return <svg viewBox="0 0 16 16" fill="none" className={e} aria-hidden="true">{<path d="M2 8h11.5M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" />}</svg>;
}
function Comp_H({
  index: e,
  children: a,
  dark: r = !1
}) {
  return <div className={`flex items-center gap-3 font-['Geist_Mono',ui-monospace,monospace] text-[13px] uppercase tracking-[0.14em] ${r ? "text-[#FBF3E8]" : "text-[#1A1916]"}`}>{<span className={r ? "text-[#F3A970]" : "text-[#B5583B]"}>[{e}]</span>}{<span>{a}</span>}{<span className={`h-px w-10 ${r ? "bg-[#FBF3E8]/30" : "bg-[#1A1916]/25"}`} />}</div>;
}
export default function Section06_Works() {
  return <Comp_U id="awards" desktop={<Comp_S />} mobile={<Comp_I />} />;
}
```

### File 7 of 11: /components/templates/architect-portfolio-landing-page-areesh/Section07_Testimonials.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let t;
let s = "#C39A72",
  i = "#BDB7AC",
  n = [{
    quote: "They spent two full days on our land before drawing anything. The house they gave us feels like it was always there.",
    name: "Mariam Al Suwaidi",
    role: "Homeowner",
    project: "Jumeirah Courtyard Villa",
    place: "Jumeirah",
    tint: "#A9D8C4",
    scene: e => ({
      parts: [M(3, 3, 9, 9, 0, .08, 9, "#CFC7B8"), ..._(6, 6, 4, 1), ..._(-4, 13, 3.4, 2), ..._(16, -3, 4, 3), ...Y([M(0, 0, 12, 3, 0, 6, 2, s), M(0, 3, 3, 9, 0, 3, 2, s), M(9, 3, 12, 9, 0, 3, 2, s), M(0, 9, 4.5, 12, 0, 3, 2, s), M(7.5, 9, 12, 12, 0, 3, 2, s), M(-.3, -.3, 12.3, 3.3, 6, .35, 0, i), M(-.3, 3, 3.3, 12.3, 3, .3, 0, i), M(8.7, 3, 12.3, 12.3, 3, .3, 0, i)], e)],
      az: .8,
      el: .45,
      dist: 32,
      target: [6, 2, 6],
      time: .9
    })
  }, {
    quote: "Areesh kept the budget honest from the first meeting. The final cost landed within four percent of their cost plan.",
    name: "Karim Nassar",
    role: "MD, Sandline Developments",
    project: "Al Barsha Terraced Apartments",
    place: "Al Barsha",
    tint: "#EFD38A",
    scene: e => ({
      parts: [M(-16, -16, 24, 12, 0, .25, 9, "#CFC7B8"), M(-13, -2, -2.5, 8, .25, 12, 3, "#E8D9BF"), M(13, -2, 22, 8, .25, 15, 3, "#EFE6D6"), M(-10, -15, 20, -5, .25, 21, 3, "#DCC7A6"), M(2, 15, 6.3, 16.8, .05, 1.5, 0, "#C8302B"), ..._(-12, 10.5, 3, 1), ..._(18, 10.5, 3, 3), ...Y([M(0, 0, 10, 8, .25, 6, 2, s), M(1, -1, 11, 7, 6.25, 6, 2, s), M(0, 1, 10, 9, 12.25, 6, 2, s), M(1, 0, 9, 7, 18.25, 9, 2, s), M(.8, -.2, 9.2, 7.2, 27.25, .4, 0, i)], e)],
      az: .8,
      el: .34,
      dist: 54,
      target: [5, 12, 2],
      time: 1.1,
      ground: "#6F6C69"
    })
  }, {
    quote: "Children choose to sit in the shaded courtyard at break time. That tells you everything about how this school was designed.",
    name: "Fatima Rahimi",
    role: "Principal",
    project: "Al Warqa Primary School",
    place: "Al Warqa",
    tint: "#A9C8E8",
    scene: e => ({
      parts: [M(-5, -5, 25, 21, 0, .15, 0, "#D6C29E"), M(7, 8, 13, 15, .15, .06, 0, "#2E6B4E"), ..._(-8, -6, 4, 1), ..._(28, -4, 4.4, 2), ..._(2, 19, 3, 3), ..._(9, 19, 3, 4), ...Y([M(0, 0, 20, 6, .15, 9, 2, s), M(0, 6, 6, 16, .15, 6, 2, s), M(14, 6, 20, 16, .15, 4.5, 2, s), M(-.3, -.3, 20.3, 6.3, 9.15, .5, 0, i), M(-.3, 6, 6.3, 16.3, 6.15, .5, 0, i), M(13.7, 6, 20.3, 16.3, 4.65, .5, 0, i)], e)],
      az: .7,
      el: .5,
      dist: 44,
      target: [10, 2, 8],
      time: .35
    })
  }, {
    quote: "On Fridays the space under the cantilever is full of families. The library changed how the neighbourhood uses the creek.",
    name: "Ahmed Al Falasi",
    role: "Project Director, Creekside Library Trust",
    project: "Al Seef Creekside Library",
    place: "Al Seef",
    tint: "#F3C1A9",
    scene: e => ({
      parts: [M(-40, 9, 60, 80, 0, .25, 1, "#2E86C1"), M(-40, 6, 60, 9, 0, .45, 9, "#CFC7B8"), [24, .2, 18, 5, .8, 1.6, 0, "#8A5A3B", .3], ..._(-6, -4, 4, 1), ..._(24, 3, 3.4, 2), ...Y([M(0, -1, 8, 5, 0, 4, 3, "#E7E2D8"), M(12, 0, 12.6, .6, 0, 4, 0, i), M(16, 0, 16.6, .6, 0, 4, 0, i), M(12, 4, 12.6, 4.6, 0, 4, 0, i), M(16, 4, 16.6, 4.6, 0, 4, 0, i), M(-2, -2, 19, 6, 4, 4.5, 3, "#EEEAE2"), M(-2.2, -2.2, 19.2, 6.2, 8.5, .5, 0, i)], e)],
      az: .95,
      el: .38,
      dist: 40,
      target: [8, 3, 3],
      time: 1.7
    })
  }, {
    quote: "Clear drawings, quick answers on site and no surprises. Our engineers asked to work with this team again.",
    name: "Rohan Mehta",
    role: "Director, Gulfbuild Contracting",
    project: "Hatta Mountain Pavilion",
    place: "Hatta",
    tint: "#C3DB98",
    scene: e => {
      let t = [];
      for (let e = -4; e <= 6; e++) for (let a = -5; a <= 8; a++) {
        let r = 6 * a,
          s = 6 * e;
        r > -6 && r < 24 && s > -6 && s < 16 || t.push(..._(r + (T(13 * e + a) - .5) * 2, s, 3.6 + 1.4 * T(e + 7 * a), 31 * e + a));
      }
      return t.push(M(-60, -70, 80, -40, 0, 9, 0, "#B9946A"), M(-40, -90, 40, -60, 0, 16, 0, "#A9845C")), {
        parts: [...t, ..._(-10, -9, 5.4, 1), ..._(30, 17, 5.4, 2), ...Y([M(0, 0, 18, 10, 0, .6, 9, "#CFC7B8"), M(4, 3, 13, 7, .6, 3, 2, "#C9A27C"), M(1, 1, 1.4, 1.4, .6, 3.2, 0, "#3B3F44"), M(16.6, 1, 17, 1.4, .6, 3.2, 0, "#3B3F44"), M(1, 8.6, 1.4, 9, .6, 3.2, 0, "#3B3F44"), M(16.6, 8.6, 17, 9, .6, 3.2, 0, "#3B3F44"), M(-1, -1, 19, 11, 3.8, .45, 0, "#3B3F44")], e)],
        az: .85,
        el: .4,
        dist: 38,
        target: [9, 1.5, 5],
        time: 1.25,
        ground: "#D9C7A2"
      };
    }
  }, {
    quote: "They turned my father's old Al Quoz warehouse into a studio without losing a single original steel truss.",
    name: "Noura Al Hashimi",
    role: "Ceramicist",
    project: "Al Quoz Warehouse Studio",
    place: "Al Quoz",
    tint: "#CDBDE6",
    scene: e => ({
      parts: [M(-3, -3, 22, 12, 0, .12, 9, "#CFC7B8"), M(0, 0, 12, 7, 0, 5, 3, "#C9B9A2"), M(-.3, -.3, 12.3, 7.3, 5, .4, 0, "#8E7B66"), ..._(-2, 10, 3, 3), ..._(20, 10, 3.4, 4), ...Y([M(12, 2, 17, 6, 0, 8, 2, s), M(11.8, 1.8, 17.2, 6.2, 8, .35, 0, i), M(4, 2, 9, 5.5, 5.4, .12, 0, "#22304E")], e)],
      az: .9,
      el: .4,
      dist: 30,
      target: [8.5, 3, 3.5],
      time: .6
    })
  }];
function Comp_O(e) {
  return e.split(" ").map(e => e[0]).slice(0, 2).join("");
}
let l = "font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif]",
  c = "font-['Geist_Mono',ui-monospace,monospace] uppercase",
  u = e => String(e).padStart(2, "0");
function Comp_F(e) {
  let [t, a] = (0, r.useState)(0),
    s = A(),
    i = (0, r.useRef)(!1),
    n = (0, r.useRef)(!1),
    Comp_O = (0, r.useRef)(null),
    l = (0, r.useRef)([]),
    c = (0, r.useRef)(0);
  return (0, r.useEffect)(() => {
    let e = Comp_O.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => {
      n.current = e.isIntersecting;
    }, {
      threshold: .35
    });
    return t.observe(e), () => t.disconnect();
  }, []), (0, r.useEffect)(() => {
    if (c.current = 0, l.current.forEach((e, a) => {
      e && (e.style.transform = `scaleX(${+(a < t)})`);
    }), s) {
      let e = l.current[t];
      e && (e.style.transform = "scaleX(1)");
      return;
    }
    let r = 0,
      Comp_O = performance.now(),
      u = s => {
        let Comp_F = s - Comp_O;
        Comp_O = s, !i.current && n.current && (c.current += Comp_F);
        let Comp_D = l.current[t];
        Comp_D && (Comp_D.style.transform = `scaleX(${Math.min(1, c.current / 7e3)})`), c.current >= 7e3 ? a(t => (t + 1) % e) : r = requestAnimationFrame(u);
      };
    return r = requestAnimationFrame(u), () => cancelAnimationFrame(r);
  }, [t, e, s]), {
    idx: t,
    go: t => a((t % e + e) % e),
    root: Comp_O,
    fills: l,
    hold: {
      onMouseEnter: () => {
        i.current = !0;
      },
      onMouseLeave: () => {
        i.current = !1;
      },
      onFocus: () => {
        i.current = !0;
      },
      onBlur: () => {
        i.current = !1;
      }
    },
    reduce: s
  };
}
function Comp_D(e, t) {
  let a = (0, r.useRef)(null),
    s = (0, r.useRef)(!0);
  return (0, r.useEffect)(() => {
    if (s.current) {
      s.current = !1;
      return;
    }
    !t && a.current && a.current.animate([{
      opacity: 0,
      transform: "translateY(18px)",
      filter: "blur(6px)"
    }, {
      opacity: 1,
      transform: "none",
      filter: "blur(0)"
    }], {
      duration: 700,
      easing: "cubic-bezier(0.16,1,0.3,1)"
    });
  }, [e, t]), a;
}
function Comp_H({
  className: e = ""
}) {
  return <svg viewBox="0 0 32 24" className={e} fill="currentColor" aria-hidden="true">{<path d="M0 24V13.6C0 5.9 4.1 1.3 12.2 0l1.3 3.4C9.3 4.6 7.2 7 7 10.6h6V24H0Zm18.5 0V13.6c0-7.7 4.1-12.3 12.2-13.6L32 3.4c-4.2 1.2-6.3 3.6-6.5 7.2h6V24h-13Z" />}</svg>;
}
function Comp_X({
  go: e,
  idx: t,
  size: r
}) {
  let s = "group flex items-center justify-center rounded-full border border-[#1A1916]/20 text-[#1A1916] transition-colors duration-500 hover:border-[#B5583B] hover:bg-[#B5583B] hover:text-[#FBF3E8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5583B]";
  return <div className="flex gap-3">{<button type="button" aria-label="Previous client" onClick={() => e(t - 1)} className={s} style={{
      width: r,
      height: r
    }}>{<S className="h-[18px] w-[18px] rotate-180 transition-transform duration-500 group-hover:-translate-x-[3px]" />}</button>}{<button type="button" aria-label="Next client" onClick={() => e(t + 1)} className={s} style={{
      width: r,
      height: r
    }}>{<S className="h-[18px] w-[18px] transition-transform duration-500 group-hover:translate-x-[3px]" />}</button>}</div>;
}
function Comp_M({
  idx: e,
  go: t,
  fills: r,
  labels: s
}) {
  return <div className={`grid grid-cols-6 ${s ? "gap-[20px]" : "gap-[6px]"}`} role="tablist" aria-label="Clients">{n.map((i, n) => <button type="button" role="tab" aria-selected={n === e} aria-label={`${i.name}, ${i.project}`} onClick={() => t(n)} className="group text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5583B]">{<span className="relative block h-[3px] overflow-hidden rounded-full bg-[#1A1916]/10">{<span ref={e => {
          r.current[n] = e;
        }} className="absolute inset-0 origin-left scale-x-0 rounded-full bg-[#B5583B]" />}</span>}{s && <span className="mt-[14px] flex items-center gap-[10px]">{<span className={`${c} text-[11px] tracking-[0.12em] ${n === e ? "text-[#B5583B]" : "text-[#1A1916]/45"}`}>{u(n + 1)}</span>}{<span className={`truncate text-[14px] transition-colors duration-300 ${n === e ? "font-semibold text-[#1A1916]" : "text-[#1A1916]/55 group-hover:text-[#1A1916]"}`}>{i.name}</span>}</span>}</button>)}</div>;
}
let p = "bg-[#F6E6C4]";
function Comp_V() {
  let {
      idx: e,
      go: t,
      root: r,
      fills: s,
      hold: i,
      reduce: Comp_V
    } = Comp_F(n.length),
    Comp_B = Comp_D(e, Comp_V),
    Comp_G = n[e];
  return <E height={1100} className={p}>{<N style={Comp_Y(80, 110)}>{<Comp_K index="06">Clients</Comp_K>}</N>}{<N delay={150} style={Comp_Y(76, 160, 980)}>{<h2 className={`${l} text-[67px] font-extrabold leading-[1] tracking-[-0.035em] text-[#1A1916]`}>Six buildings, in the words of the people {<span className="text-[#B5583B]">who use them.</span>}</h2>}</N>}{<N delay={250} style={Comp_Y(1280, 228, 240)}>{<div className="flex items-center justify-end gap-6">{<span className={`${c} text-[13px] tracking-[0.14em] text-[#1A1916]/60`}>{<span className="text-[#1A1916]">{u(e + 1)}</span>} / {u(n.length)}</span>}{<Comp_X go={t} idx={e} size={56} />}</div>}</N>}{<div ref={r} {...i} style={Comp_Y(80, 360, 1440, 580)} aria-roledescription="carousel" aria-label="Client stories">{<N className="h-full">{<figure className="grid h-full grid-cols-[700px_1fr] overflow-hidden rounded-[28px] bg-[#FFFBF4] p-[14px]">{<div className="relative overflow-hidden rounded-[18px]">{<Comp_J scene={Comp_G.scene} duration={2600} replayKey={e} className="absolute inset-0" />}{<span className={`absolute left-4 top-4 rounded-full bg-[#FFFBF4]/90 px-4 py-[7px] ${c} text-[11px] tracking-[0.12em] text-[#1B2140] backdrop-blur-sm`}>{Comp_G.project} · {Comp_G.place}</span>}</div>}{<div ref={Comp_B} className="flex flex-col px-[56px] pb-[30px] pt-[40px]" aria-live="polite">{<span className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#B5583B] text-[#FBF3E8]">{<Comp_H className="h-[18px] w-[24px]" />}</span>}{<blockquote className={`mt-[30px] ${l} text-[38px] font-bold leading-[1.14] tracking-[-0.02em] text-[#1A1916]`}>“{Comp_G.quote}”</blockquote>}{<figcaption className="mt-auto flex items-center gap-4 border-t border-dashed border-[#1A1916]/15 pt-[24px]">{<span className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full ${l} text-[18px] font-bold text-[#1B2140]`} style={{
                background: Comp_G.tint
              }}>{Comp_O(Comp_G.name)}</span>}{<span>{<span className="block text-[17px] font-semibold text-[#1A1916]">{Comp_G.name}</span>}{<span className="block text-[14px] text-[#1A1916]/60">{Comp_G.role}</span>}</span>}</figcaption>}</div>}</figure>}</N>}</div>}{<div style={Comp_Y(80, 980, 1440)}>{<Comp_M idx={e} go={t} fills={s} labels={!0} />}</div>}</E>;
}
function Comp_B() {
  let {
      idx: e,
      go: t,
      root: r,
      fills: s,
      hold: i,
      reduce: Comp_V
    } = Comp_F(n.length),
    Comp_B = Comp_D(e, Comp_V),
    Comp_G = n[e];
  return <div className={`${p} px-5 py-16`}>{<N>{<Comp_K index="06">Clients</Comp_K>}</N>}{<N delay={150}>{<h2 className={`mt-5 ${l} text-[34px] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#1A1916]`}>Six buildings, in the words of the people {<span className="text-[#B5583B]">who use them.</span>}</h2>}</N>}{<div ref={r} {...i} className="mt-8" aria-roledescription="carousel" aria-label="Client stories">{<figure className="overflow-hidden rounded-[22px] bg-[#FFFBF4] p-[10px]">{<div className="relative h-[230px] overflow-hidden rounded-[14px]">{<Comp_J scene={Comp_G.scene} duration={2600} replayKey={e} className="absolute inset-0" />}{<span className={`absolute left-3 top-3 max-w-[calc(100%-24px)] truncate rounded-full bg-[#FFFBF4]/90 px-3 py-[5px] ${c} text-[10px] tracking-[0.12em] text-[#1B2140]`}>{Comp_G.project}</span>}</div>}{<div ref={Comp_B} className="px-[10px] pb-[8px] pt-[22px]" aria-live="polite">{<Comp_H className="h-[16px] w-[22px] text-[#B5583B]" />}{<blockquote className={`mt-4 ${l} text-[23px] font-bold leading-[1.2] tracking-[-0.015em] text-[#1A1916]`} style={{
            minHeight: 168
          }}>“{Comp_G.quote}”</blockquote>}{<figcaption className="mt-5 flex items-center gap-3 border-t border-dashed border-[#1A1916]/15 pt-4">{<span className={`flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full ${l} text-[15px] font-bold text-[#1B2140]`} style={{
              background: Comp_G.tint
            }}>{Comp_O(Comp_G.name)}</span>}{<span className="min-w-0">{<span className="block text-[15px] font-semibold text-[#1A1916]">{Comp_G.name}</span>}{<span className="block truncate text-[13px] text-[#1A1916]/60">{Comp_G.role}</span>}</span>}</figcaption>}</div>}</figure>}{<div className="mt-6 flex items-center gap-5">{<div className="flex-1">{<Comp_M idx={e} go={t} fills={s} labels={!1} />}{<p className={`mt-3 ${c} text-[11px] tracking-[0.14em] text-[#1A1916]/60`}>{<span className="text-[#1A1916]">{u(e + 1)}</span>} / {u(n.length)}</p>}</div>}{<Comp_X go={t} idx={e} size={48} />}</div>}</div>}</div>;
}
function Comp_G() {
  let [e, t] = (0, r.useState)(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return (0, r.useEffect)(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_Y(e, t, a, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: a,
    height: r
  };
}
function E({
  height: e,
  children: t,
  className: r = ""
}) {
  let s = Comp_G() / 1600;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * s
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${s})`,
      transformOrigin: "top left"
    }}>{t}</div>}</div>;
}
function Comp_W(e) {
  (0, r.useEffect)(() => {
    if (document.querySelector(`link[href="${e}"]`)) return;
    let t = document.createElement("link");
    t.rel = "stylesheet", t.href = e, document.head.appendChild(t);
  }, [e]);
}
function F({
  id: e,
  desktop: t,
  mobile: r
}) {
  Comp_W("https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@700;800&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap"), Comp_W("https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800&display=swap");
  let s = Comp_G() >= 768;
  return <section id={e} className="font-['Geist',system-ui,sans-serif] text-[#1A1916] antialiased">{s ? t : r}</section>;
}
function A() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, a] = (0, r.useState)(() => window.matchMedia(e).matches);
  return (0, r.useEffect)(() => {
    let t = window.matchMedia(e),
      r = () => a(t.matches);
    return t.addEventListener("change", r), () => t.removeEventListener("change", r);
  }, []), t;
}
function N({
  children: e,
  delay: t = 0,
  className: s = "",
  style: i
}) {
  let n = (0, r.useRef)(null),
    [Comp_O, l] = (0, r.useState)(!1),
    c = A();
  (0, r.useEffect)(() => {
    let e = n.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => l(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, []);
  let u = Comp_O || c,
    Comp_F = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={n} className={s} style={{
    ...i,
    opacity: +!!u,
    transform: u ? "none" : "translateY(64px) scale(0.96)",
    filter: u ? "none" : "blur(12px)",
    transition: c ? "none" : `opacity 1100ms ${Comp_F} ${t}ms, transform 1100ms ${Comp_F} ${t}ms, filter 1100ms ${Comp_F} ${t}ms`
  }}>{e}</div>;
}
function S({
  className: e = ""
}) {
  return <svg viewBox="0 0 16 16" fill="none" className={e} aria-hidden="true">{<path d="M2 8h11.5M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" />}</svg>;
}
function Comp_K({
  index: e,
  children: t,
  dark: r = !1
}) {
  return <div className={`flex items-center gap-3 font-['Geist_Mono',ui-monospace,monospace] text-[13px] uppercase tracking-[0.14em] ${r ? "text-[#FBF3E8]" : "text-[#1A1916]"}`}>{<span className={r ? "text-[#F3A970]" : "text-[#B5583B]"}>[{e}]</span>}{<span>{t}</span>}{<span className={`h-px w-10 ${r ? "bg-[#FBF3E8]/30" : "bg-[#1A1916]/25"}`} />}</div>;
}
function Comp_J({
  scene: e,
  duration: s = 2800,
  progressRef: i,
  onFrame: n,
  replayKey: Comp_O = 0,
  className: l = "",
  needsFrame: c
}) {
  let u = (0, r.useRef)(null),
    Comp_F = (0, r.useRef)(null),
    Comp_D = A(),
    Comp_H = (0, r.useRef)({
      scene: e,
      duration: s,
      progressRef: i,
      onFrame: n,
      reduce: Comp_D,
      needsFrame: c
    });
  Comp_H.current = {
    scene: e,
    duration: s,
    progressRef: i,
    onFrame: n,
    reduce: Comp_D,
    needsFrame: c
  };
  let Comp_X = (0, r.useRef)({
    p: 0,
    start: -1,
    visible: !1,
    raf: 0,
    drawn: -1,
    dirty: !0
  });
  return (0, r.useEffect)(() => {
    Comp_X.current.start = -1, Comp_X.current.dirty = !0;
  }, [Comp_O]), (0, r.useEffect)(() => {
    let e = u.current,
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
                r = a(O, $),
                s = a(H, X),
                i = a(G, V),
                n = (t, a) => Object.fromEntries(a.map(a => [a, e.getUniformLocation(t, a)])),
                Comp_O = n(r, ["uViewProj", "uLightVP", "uSun", "uSunCol", "uSky", "uBounce", "uFog", "uCam", "uDusk", "uFogNear", "uFogFar", "uShadow", "uPts", "uView"]),
                l = n(s, ["uLightVP"]),
                c = n(i, ["uTop", "uHorizon"]),
                u = [],
                Comp_F = [];
              [[[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, 1]], [[0, -1, 0], [1, 0, 0], [0, 0, -1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]]].forEach(([e, t, a], r) => {
                for (let [r, s] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) u.push(...[0, 1, 2].map(i => .5 * e[i] + t[i] * r * .5 + a[i] * s * .5), ...e);
                Comp_F.push(4 * r, 4 * r + 1, 4 * r + 2, 4 * r, 4 * r + 2, 4 * r + 3);
              });
              let Comp_D = e.createVertexArray();
              e.bindVertexArray(Comp_D);
              let Comp_H = e.createBuffer();
              e.bindBuffer(e.ARRAY_BUFFER, Comp_H), e.bufferData(e.ARRAY_BUFFER, new Float32Array(u), e.STATIC_DRAW), e.enableVertexAttribArray(0), e.vertexAttribPointer(0, 3, e.FLOAT, !1, 24, 0), e.enableVertexAttribArray(1), e.vertexAttribPointer(1, 3, e.FLOAT, !1, 24, 12);
              let Comp_X = e.createBuffer();
              e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, Comp_X), e.bufferData(e.ELEMENT_ARRAY_BUFFER, new Uint16Array(Comp_F), e.STATIC_DRAW);
              let Comp_M = e.createBuffer();
              for (let [t, a, r] of (e.bindBuffer(e.ARRAY_BUFFER, Comp_M), [[2, 3, 0], [3, 3, 12], [4, 1, 24], [5, 3, 28], [6, 1, 40]])) e.enableVertexAttribArray(t), e.vertexAttribPointer(t, a, e.FLOAT, !1, 44, r), e.vertexAttribDivisor(t, 1);
              let p = e.createVertexArray(),
                Comp_V = e.createTexture();
              e.bindTexture(e.TEXTURE_2D, Comp_V), e.texImage2D(e.TEXTURE_2D, 0, e.DEPTH_COMPONENT24, 1536, 1536, 0, e.DEPTH_COMPONENT, e.UNSIGNED_INT, null), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_COMPARE_MODE, e.COMPARE_REF_TO_TEXTURE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
              let Comp_B = e.createFramebuffer();
              e.bindFramebuffer(e.FRAMEBUFFER, Comp_B), e.framebufferTexture2D(e.FRAMEBUFFER, e.DEPTH_ATTACHMENT, e.TEXTURE_2D, Comp_V, 0), e.bindFramebuffer(e.FRAMEBUFFER, null);
              let Comp_G = {
                  day: {
                    top: P("#9FBDE6"),
                    hor: P("#F1EADF"),
                    sun: L(P("#FFF4E2"), 2.1),
                    sky: L(P("#BFD0EA"), .62),
                    bounce: L(P("#DCCDB4"), .4)
                  },
                  gold: {
                    top: P("#5D72AE"),
                    hor: P("#F3A970"),
                    sun: L(P("#FFB070"), 1.8),
                    sky: L(P("#8C98C4"), .45),
                    bounce: L(P("#C9A27E"), .3)
                  },
                  dusk: {
                    top: P("#18204D"),
                    hor: P("#C76E68"),
                    sun: L(P("#FF8A5A"), .55),
                    sky: L(P("#4A5690"), .42),
                    bounce: L(P("#5B4652"), .18)
                  }
                },
                Comp_Y = new Float32Array(17600);
              return {
                render(a, n, u, Comp_F) {
                  var Comp_H, Comp_X, E, Comp_W, F;
                  let A, N, S;
                  (t.width < n || t.height < u) && (t.width = Math.max(t.width, n), t.height = Math.max(t.height, u));
                  let Comp_K = R(C(Comp_F.time)),
                    Comp_J = R(C(Comp_F.time - 1)),
                    T = e => z(z(Comp_G.day[e], Comp_G.gold[e], Comp_K), Comp_G.dusk[e], Comp_J),
                    B = (48 - 34 * Comp_K - 9 * Comp_J) * Math.PI / 180,
                    M = Comp_F.az + 1.15,
                    _ = I([Math.cos(B) * Math.cos(M), Math.sin(B), Math.cos(B) * Math.sin(M)]),
                    D = Math.cos(Comp_F.el),
                    L = Math.sin(Comp_F.el),
                    O = Comp_F.target,
                    $ = [O[0] + Comp_F.dist * D * Math.cos(Comp_F.az), O[1] + Comp_F.dist * L, O[2] + Comp_F.dist * D * Math.sin(Comp_F.az)],
                    G = [[0, -1, 0, 900, 1, 900, 5 * ("#6F6C69" === Comp_F.ground), Comp_F.ground ?? "#DCCAA8"], ...Comp_F.parts];
                  Comp_Y.length < 11 * G.length && (Comp_Y = new Float32Array(22 * G.length)), G.forEach((e, t) => {
                    let a = P(e[7]);
                    Comp_Y.set([e[0], e[1], e[2], e[3], e[4], e[5], e[8] ?? 0, a[0], a[1], a[2], e[6]], 11 * t);
                  }), e.bindBuffer(e.ARRAY_BUFFER, Comp_M), e.bufferData(e.ARRAY_BUFFER, Comp_Y.subarray(0, 11 * G.length), e.DYNAMIC_DRAW);
                  let V = Math.max(12, .75 * Comp_F.dist),
                    H = [O[0], 0, O[2]],
                    X = U((Comp_H = 12 * Comp_F.dist, (A = new Float32Array(16))[0] = 1 / V, A[5] = 1 / V, A[10] = -2 / (Comp_H - .5), A[14] = -(Comp_H + .5) / (Comp_H - .5), A[15] = 1, A), W([H[0] + _[0] * Comp_F.dist * 5, _[1] * Comp_F.dist * 5, H[2] + _[2] * Comp_F.dist * 5], H));
                  e.bindVertexArray(Comp_D), e.enable(e.DEPTH_TEST), e.disable(e.CULL_FACE), e.bindFramebuffer(e.FRAMEBUFFER, Comp_B), e.viewport(0, 0, 1536, 1536), e.clear(e.DEPTH_BUFFER_BIT), e.enable(e.POLYGON_OFFSET_FILL), e.polygonOffset(2, 4), e.useProgram(s), e.uniformMatrix4fv(l.uLightVP, !1, X), e.drawElementsInstanced(e.TRIANGLES, 36, e.UNSIGNED_SHORT, 0, G.length), e.disable(e.POLYGON_OFFSET_FILL), e.bindFramebuffer(e.FRAMEBUFFER, null), e.viewport(0, 0, n, u), e.clear(e.COLOR_BUFFER_BIT | e.DEPTH_BUFFER_BIT);
                  let Y = T("hor");
                  e.disable(e.DEPTH_TEST), e.useProgram(i), e.bindVertexArray(p), e.uniform3fv(c.uTop, T("top")), e.uniform3fv(c.uHorizon, Y), e.drawArrays(e.TRIANGLES, 0, 3), e.enable(e.DEPTH_TEST), e.bindVertexArray(Comp_D), e.useProgram(r);
                  let q = U((Comp_X = (Comp_F.fov ?? 34) * Math.PI / 180, E = n / u, Comp_W = Math.max(.1, .01 * Comp_F.dist), F = 40 * Comp_F.dist, N = 1 / Math.tan(Comp_X / 2), (S = new Float32Array(16))[0] = N / E, S[5] = N, S[10] = (F + Comp_W) / (Comp_W - F), S[11] = -1, S[14] = 2 * F * Comp_W / (Comp_W - F), S), W($, O));
                  e.uniformMatrix4fv(Comp_O.uViewProj, !1, q), e.uniformMatrix4fv(Comp_O.uLightVP, !1, X), e.uniform3fv(Comp_O.uSun, _), e.uniform3fv(Comp_O.uSunCol, T("sun")), e.uniform3fv(Comp_O.uSky, T("sky")), e.uniform3fv(Comp_O.uBounce, T("bounce")), e.uniform3fv(Comp_O.uFog, Y), e.uniform3fv(Comp_O.uCam, $), e.uniform1f(Comp_O.uDusk, Comp_J), e.uniform1f(Comp_O.uFogNear, 2.2 * Comp_F.dist), e.uniform1f(Comp_O.uFogFar, 7 * Comp_F.dist), e.activeTexture(e.TEXTURE0), e.bindTexture(e.TEXTURE_2D, Comp_V), e.uniform1i(Comp_O.uShadow, 0);
                  let K = new Float32Array(36);
                  Comp_F.lights?.slice(0, 12).forEach((e, t) => K.set(e, 3 * t)), e.uniform3fv(Comp_O.uPts, K), e.uniform3f(Comp_O.uView, n, u, +!!Comp_F.lights), e.drawElementsInstanced(e.TRIANGLES, 36, e.UNSIGNED_SHORT, 0, G.length), a.clearRect(0, 0, n, u), a.drawImage(t, 0, t.height - u, n, u, 0, 0, n, u);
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
    let Comp_O = new ResizeObserver(i);
    Comp_O.observe(e);
    let l = new IntersectionObserver(([e]) => {
      s.visible = e.isIntersecting, cancelAnimationFrame(s.raf), e.isIntersecting ? (Comp_H.current.progressRef || (s.start = -1), s.raf = requestAnimationFrame(n)) : Comp_H.current.progressRef || (s.p = 0, s.drawn = -1);
    }, {
      threshold: .1
    });
    return l.observe(e), () => {
      cancelAnimationFrame(s.raf), Comp_O.disconnect(), l.disconnect();
    };
  }, []), <div ref={u} className={`${/\b(absolute|fixed)\b/.test(l) ? "" : "relative"} ${l}`}>{<canvas ref={Comp_F} className="absolute inset-0 h-full w-full" aria-hidden="true" />}</div>;
}
let C = e => Math.min(1, Math.max(0, e)),
  R = e => e * e * (3 - 2 * e),
  T = e => {
    let t = 43758.5453 * Math.sin(127.1 * e + 311.7);
    return t - Math.floor(t);
  },
  B = ["#5E8F45", "#6B9A4E", "#4F7F3E", "#7AA55A"];
function M(e, t, a, r, s, i, n, Comp_O, l = 0) {
  return [(e + a) / 2, s, (t + r) / 2, a - e, i, r - t, n, Comp_O, l];
}
function _(e, t, a, r, s = 0) {
  let i = B[Math.floor(T(r) * B.length)],
    n = 1.2 * a,
    Comp_O = [[e, s, t, .09 * a, n, .09 * a, 0, "#8A6B4C"]];
  for (let l = 0; l < 4; l++) Comp_O.push([e, s + n - .05 * a, t, 1.05 * a, .07 * a, .3 * a, 7, i, l * Math.PI / 4 + .5 * T(r)]);
  return Comp_O.push([e, s + n - .12 * a, t, .32 * a, .18 * a, .32 * a, 7, i, T(3 * r)]), Comp_O;
}
let D = new Map();
function P(e) {
  let t = D.get(e);
  return t || (t = [1, 3, 5].map(t => Math.pow(parseInt(e.slice(t, t + 2), 16) / 255, 2.2)), D.set(e, t)), t;
}
let z = (e, t, a) => [e[0] + (t[0] - e[0]) * a, e[1] + (t[1] - e[1]) * a, e[2] + (t[2] - e[2]) * a],
  L = (e, t) => [e[0] * t, e[1] * t, e[2] * t],
  I = e => {
    let t = Math.hypot(e[0], e[1], e[2]) || 1;
    return [e[0] / t, e[1] / t, e[2] / t];
  };
function U(e, t) {
  let a = new Float32Array(16);
  for (let r = 0; r < 4; r++) for (let s = 0; s < 4; s++) {
    let i = 0;
    for (let a = 0; a < 4; a++) i += e[4 * a + s] * t[4 * r + a];
    a[4 * r + s] = i;
  }
  return a;
}
function W(e, t) {
  let a = I([e[0] - t[0], e[1] - t[1], e[2] - t[2]]),
    r = Math.abs(a[1]) > .999 ? [0, 0, -1] : [0, 1, 0],
    s = I([r[1] * a[2] - r[2] * a[1], r[2] * a[0] - r[0] * a[2], r[0] * a[1] - r[1] * a[0]]),
    i = [a[1] * s[2] - a[2] * s[1], a[2] * s[0] - a[0] * s[2], a[0] * s[1] - a[1] * s[0]],
    n = t => t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
  return new Float32Array([s[0], i[0], a[0], 0, s[1], i[1], a[1], 0, s[2], i[2], a[2], 0, -n(s), -n(i), -n(a), 1]);
}
let O = `#version 300 es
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
  $ = `#version 300 es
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
  G = `#version 300 es
out vec2 vNdc;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2.0 - 1.0;
  vNdc = p;
  gl_Position = vec4(p, 0.9999, 1.0);
}`,
  V = `#version 300 es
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
  H = `#version 300 es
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
  X = `#version 300 es
precision mediump float;
void main() {}`;
function Y(e, t) {
  let a = e.map((e, t) => ({
      pt: e,
      i: t
    })).sort((e, t) => e.pt[1] - t.pt[1] || e.i - t.i),
    r = [];
  return a.forEach(({
    pt: e
  }, s) => {
    let i = R(C((t - s / Math.max(1, a.length) * .72) / .28));
    i > .01 && r.push([e[0], e[1], e[2], e[3], e[4] * i, e[5], e[6], e[7], e[8]]);
  }), r;
}
export default function Section07_Testimonials() {
  return <F id="testimonials" desktop={<Comp_V />} mobile={<Comp_B />} />;
}
```

### File 8 of 11: /components/templates/architect-portfolio-landing-page-areesh/Section08_Content.tsx

```tsx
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
  let [e, t] = (0, r.useState)([0, 0, 0]);
  return <Comp_D height={927} className="bg-[#F6EEE3]">{<Comp_P style={Comp_F(80, 110)}>{<Comp_G index="07">Journal</Comp_G>}</Comp_P>}{<Comp_P delay={200} style={Comp_F(76, 160, 1150)}>{<h2 className="font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[67px] font-extrabold leading-[1] tracking-[-0.035em]">Notes from the studio and the site.</h2>}</Comp_P>}{<Comp_P delay={300} style={Comp_F(1300, 196, 220)} className="text-right">{<Comp_B href="#journal" className="text-[15px] font-medium">All articles</Comp_B>}</Comp_P>}{<div style={Comp_F(80, 287, 1440)} className="grid grid-cols-3 gap-[40px]">{n.map((r, s) => <Comp_P delay={110 * s}>{<a href="#journal" className="group block" onMouseEnter={() => t(e => e.map((e, t) => t === s ? e + 1 : e))}>{<Comp_O a={r} replay={e[s]} className="h-[340px] w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[6px]" />}{<div className="mt-[22px] flex items-center gap-[12px] font-['Geist_Mono',ui-monospace,monospace] text-[12px] uppercase tracking-[0.12em]">{<span className="text-[#B5583B]">{r.tag}</span>}{<span className="h-px w-[18px] bg-[#1A1916]/30" />}{<span className="text-[#1A1916]/55">{r.date}</span>}</div>}{<h3 className="mt-[14px] font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[26px] font-bold leading-[1.15] tracking-[-0.01em]">{<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat transition-[background-size] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[length:100%_1.5px]">{r.title}</span>}</h3>}{<p className="mt-[14px] flex items-center gap-2 text-[14px] text-[#1A1916]/60">{r.read}{<Comp_V className="h-[14px] w-[14px] transition-transform duration-500 group-hover:translate-x-1 group-hover:-rotate-45" />}</p>}</a>}</Comp_P>)}</div>}</Comp_D>;
}
function Comp_C() {
  return <div className="bg-[#F6EEE3] px-5 py-16">{<Comp_P>{<Comp_G index="07">Journal</Comp_G>}</Comp_P>}{<Comp_P delay={200}>{<h2 className="mt-5 font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[35px] font-extrabold leading-[1] tracking-[-0.035em]">Notes from the studio and the site.</h2>}</Comp_P>}{<div className="mt-[60px] flex flex-col gap-12">{n.map(e => <Comp_P>{<a href="#journal" className="block">{<div className="flex items-center gap-3 font-['Geist_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.12em]">{<span className="text-[#B5583B]">{e.tag}</span>}{<span className="text-[#1A1916]/55">{e.date}</span>}</div>}{<h3 className="mt-2 font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[22px] font-bold leading-[1.15] tracking-[-0.01em]">{e.title}</h3>}{<p className="mt-1 text-[14px] text-[#1A1916]/60">{e.read}</p>}{<Comp_O a={e} replay={0} className="mt-4 aspect-[4/3] w-full" />}</a>}</Comp_P>)}</div>}{<Comp_P className="mt-10">{<Comp_B href="#journal" className="text-[15px] font-medium">All articles</Comp_B>}</Comp_P>}</div>;
}
function Comp_U() {
  let [e, t] = (0, r.useState)(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return (0, r.useEffect)(() => {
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
  (0, r.useEffect)(() => {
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
    [t, a] = (0, r.useState)(() => window.matchMedia(e).matches);
  return (0, r.useEffect)(() => {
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
  let n = (0, r.useRef)(null),
    [Comp_O, Comp_L] = (0, r.useState)(!1),
    Comp_C = Comp_M();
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
  let Comp_U = (0, r.useRef)(null),
    Comp_F = (0, r.useRef)(null),
    Comp_D = Comp_M(),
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
```

### File 9 of 11: /components/templates/architect-portfolio-landing-page-areesh/Section09_FAQ.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = [{
    q: "What does a project with Areesh cost?",
    a: "Our fee is usually 8–12% of the construction cost, depending on size and complexity. After the first site visit we send a fixed fee proposal split by stage, so you always know what the next step costs."
  }, {
    q: "How long does it take from first meeting to handover?",
    a: "Design and approvals take around 5–6 months for a villa and 8–10 months for larger buildings. Construction then takes 12–24 months. The Process section above shows each stage and how long it lasts."
  }, {
    q: "Do you handle Dubai Municipality and Civil Defence approvals?",
    a: "Yes. We prepare and submit every drawing for Dubai Municipality, Civil Defence, DEWA and, where needed, the master developer (Nakheel, Emaar, Meraas and others). We follow each submission until the permit is issued."
  }, {
    q: "Can you work on a plot outside Dubai?",
    a: "We work across the UAE, mostly in Dubai, Abu Dhabi, Sharjah and Ras Al Khaimah, and take on a few projects in Oman each year. For each emirate we work with the local authority rules from day one."
  }, {
    q: "Do you also do interiors and landscape?",
    a: "Yes. Interiors, joinery, lighting and landscape are designed in the studio by the same team, so the building, the rooms and the garden are drawn together rather than handed between offices."
  }, {
    q: "Will you help choose and manage the contractor?",
    a: "We run the tender, compare the offers with you line by line and recommend a contractor. During construction we visit the site every week, check the work against the drawings and approve each payment."
  }, {
    q: "Can I renovate or extend an existing villa?",
    a: "Often, yes. We start with a survey of the existing building and check what the community rules and setbacks allow. Many of our projects are extensions, new floors or full renovations of older villas."
  }, {
    q: "What do I need to bring to the first meeting?",
    a: "Your affection plan (plot plan) if you have it, a rough budget and a list of how you want to live or work in the building. Photos of places you like help too. The first meeting is free."
  }],
  s = "font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif]";
function Comp_I({
  open: e
}) {
  return <span className={`relative flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${e ? "border-[#B5583B] bg-[#B5583B] text-[#FBF3E8]" : "border-[#1A1916]/20 text-[#1A1916] group-hover:border-[#B5583B] group-hover:text-[#B5583B]"}`} aria-hidden="true">{<span className="absolute h-[1.5px] w-[14px] bg-current" />}{<span className={`absolute h-[14px] w-[1.5px] bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${e ? "rotate-90 scale-y-0" : ""}`} />}</span>;
}
function Comp_N({
  Comp_F: e,
  Comp_I: a,
  open: r,
  toggle: Comp_O,
  mobile: Comp_L
}) {
  let Comp_C = `faq-${Comp_L ? "m" : "d"}-${a}`;
  return <div className={`relative rounded-[16px] transition-colors duration-500 ${r && !Comp_L ? "bg-[#FFFBF4]/70" : ""}`}>{<span className={`pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#1A1916]/15 transition-opacity duration-500 ${r && !Comp_L ? "opacity-0" : ""}`} aria-hidden="true" />}{<h3>{<button type="button" aria-expanded={r} aria-controls={Comp_C} onClick={Comp_O} className={`group flex w-full items-center text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5583B] ${Comp_L ? "gap-3 py-5" : "gap-[24px] px-[20px] py-[24px]"}`}>{<span className={`font-['Geist_Mono',ui-monospace,monospace] uppercase shrink-0 text-[12px] tracking-[0.12em] transition-colors duration-500 ${r ? "text-[#B5583B]" : "text-[#1A1916]/45"}`}>{String(a + 1).padStart(2, "0")}</span>}{<span className={`flex-1 ${s} font-bold tracking-[-0.01em] text-[#1A1916] ${Comp_L ? "text-[18px] leading-[1.2]" : "text-[24px] leading-[1.2]"}`}>{e.q}</span>}{<Comp_I open={r} />}</button>}</h3>}{<div id={Comp_C} role="region" className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{
      gridTemplateRows: r ? "1fr" : "0fr"
    }}>{<div className="overflow-hidden">{<p className={`text-[#1A1916]/70 transition-opacity duration-500 ${r ? "opacity-100" : "opacity-0"} ${Comp_L ? "pb-5 pl-[34px] pr-2 text-[15px] leading-[1.6]" : "pb-[28px] pl-[70px] pr-[84px] text-[16px] leading-[1.65]"}`}>{e.a}</p>}</div>}</div>}</div>;
}
function Comp_O({
  mobile: e
}) {
  let [s, Comp_I] = (0, a.useState)(0);
  return <div>{r.map((a, r) => <Comp_N Comp_F={a} Comp_I={r} open={s === r} toggle={() => Comp_I(s === r ? -1 : r)} mobile={e} />)}</div>;
}
function Comp_L() {
  return <Comp_D height={1200} className="bg-[#EFE5D5]">{<Comp_M style={Comp_F(0, 110, 1600)} className="flex justify-center">{<Comp_P index="08">FAQ</Comp_P>}</Comp_M>}{<Comp_M delay={150} style={Comp_F(0, 160, 1600)}>{<h2 className={`text-center ${s} text-[67px] font-extrabold leading-[1] tracking-[-0.035em] text-[#1A1916]`}>Questions we hear {<span className="text-[#B5583B]">before every project.</span>}</h2>}</Comp_M>}{<Comp_M delay={250} style={Comp_F(300, 300, 1e3)}>{<Comp_O mobile={!1} />}</Comp_M>}</Comp_D>;
}
function Comp_C() {
  return <div className="bg-[#EFE5D5] px-5 py-16">{<Comp_M className="flex justify-center">{<Comp_P index="08">FAQ</Comp_P>}</Comp_M>}{<Comp_M delay={150}>{<h2 className={`mt-5 text-center ${s} text-[34px] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#1A1916]`}>Questions we hear {<span className="text-[#B5583B]">before every project.</span>}</h2>}</Comp_M>}{<Comp_M className="mt-8">{<Comp_O mobile={!0} />}</Comp_M>}</div>;
}
function Comp_U() {
  let [e, t] = (0, a.useState)(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return (0, a.useEffect)(() => {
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
  children: a,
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
    }}>{a}</div>}</div>;
}
function Comp_H(e) {
  (0, a.useEffect)(() => {
    if (document.querySelector(`link[href="${e}"]`)) return;
    let t = document.createElement("link");
    t.rel = "stylesheet", t.href = e, document.head.appendChild(t);
  }, [e]);
}
function Comp_X({
  id: e,
  desktop: a,
  mobile: r
}) {
  Comp_H("https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@700;800&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap"), Comp_H("https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800&display=swap");
  let s = Comp_U() >= 768;
  return <section id={e} className="font-['Geist',system-ui,sans-serif] text-[#1A1916] antialiased">{s ? a : r}</section>;
}
function Comp_M({
  children: e,
  delay: r = 0,
  className: s = "",
  style: Comp_I
}) {
  let Comp_N = (0, a.useRef)(null),
    [Comp_O, Comp_L] = (0, a.useState)(!1),
    Comp_C = function () {
      let e = "(prefers-reduced-motion: reduce)",
        [t, r] = (0, a.useState)(() => window.matchMedia(e).matches);
      return (0, a.useEffect)(() => {
        let t = window.matchMedia(e),
          a = () => r(t.matches);
        return t.addEventListener("change", a), () => t.removeEventListener("change", a);
      }, []), t;
    }();
  (0, a.useEffect)(() => {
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
    ...Comp_I,
    opacity: +!!Comp_U,
    transform: Comp_U ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_U ? "none" : "blur(12px)",
    transition: Comp_C ? "none" : `opacity 1100ms ${Comp_F} ${r}ms, transform 1100ms ${Comp_F} ${r}ms, filter 1100ms ${Comp_F} ${r}ms`
  }}>{e}</div>;
}
function Comp_P({
  index: e,
  children: a,
  dark: r = !1
}) {
  return <div className={`flex items-center gap-3 font-['Geist_Mono',ui-monospace,monospace] text-[13px] uppercase tracking-[0.14em] ${r ? "text-[#FBF3E8]" : "text-[#1A1916]"}`}>{<span className={r ? "text-[#F3A970]" : "text-[#B5583B]"}>[{e}]</span>}{<span>{a}</span>}{<span className={`h-px w-10 ${r ? "bg-[#FBF3E8]/30" : "bg-[#1A1916]/25"}`} />}</div>;
}
export default function Section09_FAQ() {
  return <Comp_X id="faq" desktop={<Comp_L />} mobile={<Comp_C />} />;
}
```

### File 10 of 11: /components/templates/architect-portfolio-landing-page-areesh/Section10_Works.tsx

```tsx
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let t;
function Comp_S(e) {
  var t, a;
  let r,
    Comp_S,
    i = ["#E8D9BF", "#F2EADB", "#DCC7A6", "#EFE6D6", "#C9D6D8", "#E3D2B5"],
    n = [],
    o = 0;
  for (let [e, t, a, r] of [[-60, -14, -40, 14], [32, 80, -40, 14], [-20, 30, -60, -16]]) for (let Comp_S = e; Comp_S < t; Comp_S += 12) for (let e = a; e < r; e += 13) o++, n.push(Comp_K(Comp_S, e, Comp_S + 9.5, e + 10, .12, 6 + 3 * Math.floor(6 * N(2.3 * o)), 3, i[o % i.length]));
  return {
    parts: [Comp_K(-80, 16, 100, 22, 0, .12, 5, "#6F6C69"), Comp_K(-8, -10, 26, 16, 0, .25, 0, "#D9C7A2"), Comp_K(6, 10, 10, 16, .25, .06, 9, "#CFC7B8"), ...n, ...Comp_J(-5, -4, 4, 1), ...Comp_J(22, -2, 3.7, 2), ...Comp_J(-4, 12, 3, 3), ...Comp_J(21, 12, 2.7, 4), ...Comp_J(-20, 24, 3.5, 5), ...Comp_J(36, 24, 3.5, 6), ...[-30, -6, 20, 44].flatMap(e => [[e, .12, 16.6, .15, 5, .15, 0, "#4A4F55"], [e, 5.1, 16.9, .4, .2, .7, 6, "#FFE7B0"]]), Comp_K(1, 17.5, 5.3, 19.3, .12, 1.5, 0, "#C8302B"), Comp_K(24, 19.6, 26.7, 21, .12, 1.7, 0, "#E9D9B8"), ...(t = [Comp_K(0, 0, 16, 10, .25, 3, 2, "#C39A72"), Comp_K(0, 0, 10, 10, 3.25, 3, 2, "#C39A72"), Comp_K(-.3, -.3, 16.3, 10.3, 3.25, .3, 0, "#BDB7AC"), Comp_K(-.4, -.4, 10.4, 10.4, 6.25, .35, 0, "#BDB7AC"), ...Comp_J(13, 5, 1.6, 7, 3.55)], a = e, r = t.map((e, t) => ({
      pt: e,
      i: t
    })).sort((e, t) => e.pt[1] - t.pt[1] || e.i - t.i), Comp_S = [], r.forEach(({
      pt: e
    }, t) => {
      let i = A(F((a - t / Math.max(1, r.length) * .72) / .28));
      i > .01 && Comp_S.push([e[0], e[1], e[2], e[3], e[4] * i, e[5], e[6], e[7], e[8]]);
    }), Comp_S)],
    az: .92,
    el: .33,
    dist: 52,
    target: [4, 3, 6],
    time: 1.7
  };
}
let i = ["Villa", "Apartments", "School", "Office", "Renovation"],
  n = ["Dubai", "Abu Dhabi", "Sharjah", "Elsewhere"],
  o = ["Under 5,000 sq ft", "5–10k sq ft", "10–20k sq ft", "20k+ sq ft"];
function Comp_L({
  label: e,
  options: t,
  value: r,
  onChange: Comp_S
}) {
  return <fieldset>{<legend className="font-['Geist_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[#1B2140]/60">{e}</legend>}{<div className="mt-2 flex flex-wrap gap-2">{t.map(e => <button type="button" onClick={() => Comp_S(e)} aria-pressed={r === e} className={`rounded-full border px-[14px] py-[7px] text-[14px] transition-colors duration-300 ${r === e ? "border-[#B5583B] bg-[#B5583B] text-[#FBF3E8]" : "border-[#1B2140]/20 bg-[#FFFBF4] text-[#1B2140] hover:border-[#B5583B]"}`}>{e}</button>)}</div>}</fieldset>;
}
function Comp_C({
  compact: e = !1
}) {
  let [t, Comp_S] = (0, r.useState)("Villa"),
    [Comp_U, Comp_F] = (0, r.useState)("Dubai"),
    [Comp_D, Comp_H] = (0, r.useState)("5–10k sq ft"),
    [Comp_X, Comp_M] = (0, r.useState)(""),
    [Comp_P, Comp_V] = (0, r.useState)(""),
    [Comp_B, Comp_G] = (0, r.useState)(!1),
    E = "mt-2 w-full rounded-[10px] border border-[#1B2140]/20 bg-[#FFFBF4] px-[14px] py-[11px] text-[15px] text-[#1B2140] outline-none transition-colors placeholder:text-[#1B2140]/40 focus:border-[#B5583B]";
  return <form onSubmit={e => {
    e.preventDefault();
    let a = `Hello Areesh,

Project: ${t}
Location: ${Comp_U}
Plot size: ${Comp_D}

Name: ${Comp_X}
Email: ${Comp_P}
`;
    window.location.href = `mailto:hello@areesh.studio?subject=${encodeURIComponent(`Plot brief: ${t} in ${Comp_U}`)}&body=${encodeURIComponent(a)}`, Comp_G(!0);
  }} className={`rounded-[18px] bg-[#FBF6EE]/95 text-[#1B2140] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] backdrop-blur-md ${e ? "p-5" : "p-[34px]"}`}>{<div className="flex items-center justify-between">{<p className="font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[23px] font-bold tracking-[-0.01em]">Your plot brief</p>}{<span className="font-['Geist_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[#B5583B]">2 min</span>}</div>}{<div className="mt-5 flex flex-col gap-5">{<Comp_L label="What are you building?" options={i} value={t} onChange={Comp_S} />}{<Comp_L label="Where is the plot?" options={n} value={Comp_U} onChange={Comp_F} />}{<Comp_L label="Plot size" options={o} value={Comp_D} onChange={Comp_H} />}{<div className={`grid gap-3 ${e ? "grid-cols-1" : "grid-cols-2"}`}>{<label className="font-['Geist_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[#1B2140]/60">Your name{<input id={e ? "brief-name-m" : "brief-name"} required={!0} value={Comp_X} onChange={e => Comp_M(e.target.value)} placeholder="Layla Haddad" className={`${E} font-['Geist',system-ui,sans-serif] normal-case tracking-normal`} />}</label>}{<label className="font-['Geist_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[#1B2140]/60">Email{<input id={e ? "brief-email-m" : "brief-email"} required={!0} type="email" value={Comp_P} onChange={e => Comp_V(e.target.value)} placeholder="you@example.com" className={`${E} font-['Geist',system-ui,sans-serif] normal-case tracking-normal`} />}</label>}</div>}</div>}{<button type="submit" className="group relative mt-6 inline-flex h-[56px] w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-[#B5583B] text-[15px] font-medium text-[#FBF3E8] transition-transform duration-300 hover:-translate-y-[2px] active:scale-[0.98]">{<span className="absolute inset-0 origin-left scale-x-0 bg-[#1B2140] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />}{<span className="relative">Book a site visit</span>}{<Comp_Y className="relative h-4 w-4 transition-transform duration-500 group-hover:-rotate-45" />}</button>}{<p className="mt-3 text-center text-[13px] text-[#1B2140]/60" aria-live="polite">{Comp_B ? "Your email app should open with the brief filled in. If it does not, write to hello@areesh.studio." : "We reply within two working days. The first site visit in Dubai is free."}</p>}</form>;
}
function Comp_U({
  compact: e = !1
}) {
  return <dl className={`grid gap-x-8 gap-y-4 border-t border-[#FBF3E8]/25 pt-5 ${e ? "grid-cols-1" : "grid-cols-3"}`}>{[["Email", "hello@areesh.studio"], ["Studio", "Warehouse 21, Al Quoz 1, Dubai"], ["Hours", "Mon–Fri, 9 am – 6 pm"]].map(([e, t]) => <div>{<dt className="font-['Geist_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.14em] text-[#F3A970]">{e}</dt>}{<dd className="mt-1 select-text text-[15px] text-[#FBF3E8]">{t}</dd>}</div>)}</dl>;
}
function Comp_F() {
  return <Comp_M height={900} className="bg-[#1B2140]">{<Comp_W scene={Comp_S} duration={3200} className="absolute inset-0" />}{<div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(27,33,64,0.92)_0%,rgba(27,33,64,0.55)_38%,rgba(27,33,64,0)_62%)]" />}{<div className="pointer-events-none absolute inset-x-0 bottom-0 h-[260px] bg-[linear-gradient(to_top,rgba(27,33,64,0.85),transparent)]" />}{<Comp_G style={Comp_X(80, 120)}>{<E index="09" dark={!0}>Start a project</E>}</Comp_G>}{<Comp_G delay={200} style={Comp_X(76, 170, 720)}>{<h2 className="font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[86px] font-extrabold leading-[1] tracking-[-0.035em] text-[#FBF3E8]">Have a site? Let’s draw the {<span className="text-[#F3A970]">first line.</span>}</h2>}</Comp_G>}{<Comp_G delay={300} style={Comp_X(80, 520, 520)}>{<p className="text-[18px] leading-[1.6] text-[#FBF3E8]/80">Tell us what you want to build and where. A partner reads every brief, and the first site visit in Dubai is on us.</p>}</Comp_G>}{<Comp_G delay={380} style={Comp_X(80, 700, 820)}>{<Comp_U />}</Comp_G>}{<Comp_G delay={250} style={Comp_X(1e3, 120, 520)}>{<Comp_C />}</Comp_G>}{<span className="absolute bottom-[34px] right-[80px] rounded-full bg-[#1B2140]/60 px-3 py-[6px] font-['Geist_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.12em] text-[#FBF3E8]/85 backdrop-blur">An Areesh villa, 6:40 pm</span>}</Comp_M>;
}
function Comp_D() {
  return <div className="bg-[#1B2140] text-[#FBF3E8]">{<div className="relative aspect-[4/3] w-full">{<Comp_W scene={Comp_S} duration={3200} className="absolute inset-0" />}{<div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,#1B2140,transparent)]" />}</div>}{<div className="-mt-10 px-5 pb-16">{<Comp_G>{<E index="09" dark={!0}>Start a project</E>}</Comp_G>}{<Comp_G delay={200}>{<h2 className="mt-4 font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] text-[41px] font-extrabold leading-[1] tracking-[-0.035em]">Have a site? Let’s draw the {<span className="text-[#F3A970]">first line.</span>}</h2>}</Comp_G>}{<Comp_G delay={260}>{<p className="mt-4 text-[15px] leading-[1.6] text-[#FBF3E8]/80">Tell us what you want to build and where. The first site visit in Dubai is on us.</p>}</Comp_G>}{<Comp_G delay={200} className="mt-7">{<Comp_C compact={!0} />}</Comp_G>}{<Comp_G className="mt-8">{<Comp_U compact={!0} />}</Comp_G>}</div>}</div>;
}
function Comp_H() {
  let [e, t] = (0, r.useState)(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return (0, r.useEffect)(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_X(e, t, a, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: a,
    height: r
  };
}
function Comp_M({
  height: e,
  children: t,
  className: r = ""
}) {
  let Comp_S = Comp_H() / 1600;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * Comp_S
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${Comp_S})`,
      transformOrigin: "top left"
    }}>{t}</div>}</div>;
}
function Comp_P(e) {
  (0, r.useEffect)(() => {
    if (document.querySelector(`link[href="${e}"]`)) return;
    let t = document.createElement("link");
    t.rel = "stylesheet", t.href = e, document.head.appendChild(t);
  }, [e]);
}
function Comp_V({
  id: e,
  desktop: t,
  mobile: r
}) {
  Comp_P("https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@700;800&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap"), Comp_P("https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800&display=swap");
  let Comp_S = Comp_H() >= 768;
  return <section id={e} className="font-['Geist',system-ui,sans-serif] text-[#1A1916] antialiased">{Comp_S ? t : r}</section>;
}
function Comp_B() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, a] = (0, r.useState)(() => window.matchMedia(e).matches);
  return (0, r.useEffect)(() => {
    let t = window.matchMedia(e),
      r = () => a(t.matches);
    return t.addEventListener("change", r), () => t.removeEventListener("change", r);
  }, []), t;
}
function Comp_G({
  children: e,
  delay: t = 0,
  className: Comp_S = "",
  style: i
}) {
  let n = (0, r.useRef)(null),
    [o, Comp_L] = (0, r.useState)(!1),
    Comp_C = Comp_B();
  (0, r.useEffect)(() => {
    let e = n.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_L(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, []);
  let Comp_U = o || Comp_C,
    Comp_F = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={n} className={Comp_S} style={{
    ...i,
    opacity: +!!Comp_U,
    transform: Comp_U ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_U ? "none" : "blur(12px)",
    transition: Comp_C ? "none" : `opacity 1100ms ${Comp_F} ${t}ms, transform 1100ms ${Comp_F} ${t}ms, filter 1100ms ${Comp_F} ${t}ms`
  }}>{e}</div>;
}
function Comp_Y({
  className: e = ""
}) {
  return <svg viewBox="0 0 16 16" fill="none" className={e} aria-hidden="true">{<path d="M2 8h11.5M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" />}</svg>;
}
function E({
  index: e,
  children: t,
  dark: r = !1
}) {
  return <div className={`flex items-center gap-3 font-['Geist_Mono',ui-monospace,monospace] text-[13px] uppercase tracking-[0.14em] ${r ? "text-[#FBF3E8]" : "text-[#1A1916]"}`}>{<span className={r ? "text-[#F3A970]" : "text-[#B5583B]"}>[{e}]</span>}{<span>{t}</span>}{<span className={`h-px w-10 ${r ? "bg-[#FBF3E8]/30" : "bg-[#1A1916]/25"}`} />}</div>;
}
function Comp_W({
  scene: e,
  duration: Comp_S = 2800,
  progressRef: i,
  onFrame: n,
  replayKey: o = 0,
  className: Comp_L = "",
  needsFrame: Comp_C
}) {
  let Comp_U = (0, r.useRef)(null),
    Comp_F = (0, r.useRef)(null),
    Comp_D = Comp_B(),
    Comp_H = (0, r.useRef)({
      scene: e,
      duration: Comp_S,
      progressRef: i,
      onFrame: n,
      reduce: Comp_D,
      needsFrame: Comp_C
    });
  Comp_H.current = {
    scene: e,
    duration: Comp_S,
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
  }, [o]), (0, r.useEffect)(() => {
    let e = Comp_U.current,
      a = Comp_F.current,
      r = a?.getContext("2d");
    if (!e || !a || !r) return;
    let Comp_S = Comp_X.current,
      i = () => {
        let t = e.getBoundingClientRect(),
          r = Math.min(window.devicePixelRatio || 1, 1.75);
        a.width = Math.max(1, Math.round(t.width * r)), a.height = Math.max(1, Math.round(t.height * r)), Comp_S.dirty = !0;
      },
      n = e => {
        let i = Comp_H.current;
        if (i.progressRef) {
          let e = i.progressRef.current;
          Comp_S.Comp_P = i.reduce ? e : Comp_S.Comp_P + (e - Comp_S.Comp_P) * .1, 5e-4 > Math.abs(e - Comp_S.Comp_P) && (Comp_S.Comp_P = e);
        } else {
          Comp_S.start < 0 && (Comp_S.start = e);
          let t = Math.min(1, (e - Comp_S.start) / i.duration);
          Comp_S.Comp_P = i.reduce ? 1 : 1 - Math.pow(1 - t, 2.2);
        }
        (Comp_S.dirty || Math.abs(Comp_S.Comp_P - Comp_S.drawn) > 5e-4 || i.needsFrame?.()) && (function (e, a, r, Comp_S) {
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
                  for (let [Comp_S, i] of [[e.VERTEX_SHADER, t], [e.FRAGMENT_SHADER, a]]) {
                    let t = e.createShader(Comp_S);
                    e.shaderSource(t, i), e.compileShader(t), e.getShaderParameter(t, e.COMPILE_STATUS) || console.error(e.getShaderInfoLog(t)), e.attachShader(r, t);
                  }
                  return e.linkProgram(r), r;
                },
                r = a(P, z),
                Comp_S = a(U, W),
                i = a(L, I),
                n = (t, a) => Object.fromEntries(a.map(a => [a, e.getUniformLocation(t, a)])),
                o = n(r, ["uViewProj", "uLightVP", "uSun", "uSunCol", "uSky", "uBounce", "uFog", "uCam", "uDusk", "uFogNear", "uFogFar", "uShadow", "uPts", "uView"]),
                Comp_L = n(Comp_S, ["uLightVP"]),
                Comp_C = n(i, ["uTop", "uHorizon"]),
                Comp_U = [],
                Comp_F = [];
              [[[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, 1]], [[0, -1, 0], [1, 0, 0], [0, 0, -1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]]].forEach(([e, t, a], r) => {
                for (let [r, Comp_S] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) Comp_U.push(...[0, 1, 2].map(i => .5 * e[i] + t[i] * r * .5 + a[i] * Comp_S * .5), ...e);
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
                    top: R("#9FBDE6"),
                    hor: R("#F1EADF"),
                    sun: B(R("#FFF4E2"), 2.1),
                    sky: B(R("#BFD0EA"), .62),
                    bounce: B(R("#DCCDB4"), .4)
                  },
                  gold: {
                    top: R("#5D72AE"),
                    hor: R("#F3A970"),
                    sun: B(R("#FFB070"), 1.8),
                    sky: B(R("#8C98C4"), .45),
                    bounce: B(R("#C9A27E"), .3)
                  },
                  dusk: {
                    top: R("#18204D"),
                    hor: R("#C76E68"),
                    sun: B(R("#FF8A5A"), .55),
                    sky: B(R("#4A5690"), .42),
                    bounce: B(R("#5B4652"), .18)
                  }
                },
                Comp_Y = new Float32Array(17600);
              return {
                render(a, n, Comp_U, Comp_F) {
                  var Comp_H, Comp_X, E, Comp_W, N;
                  let S, Comp_K, Comp_J;
                  (t.width < n || t.height < Comp_U) && (t.width = Math.max(t.width, n), t.height = Math.max(t.height, Comp_U));
                  let C = A(F(Comp_F.time)),
                    B = A(F(Comp_F.time - 1)),
                    P = e => T(T(Comp_G.day[e], Comp_G.gold[e], C), Comp_G.dusk[e], B),
                    z = (48 - 34 * C - 9 * B) * Math.PI / 180,
                    L = Comp_F.az + 1.15,
                    I = M([Math.cos(z) * Math.cos(L), Math.sin(z), Math.cos(z) * Math.sin(L)]),
                    U = Math.cos(Comp_F.el),
                    W = Math.sin(Comp_F.el),
                    O = Comp_F.target,
                    $ = [O[0] + Comp_F.dist * U * Math.cos(Comp_F.az), O[1] + Comp_F.dist * W, O[2] + Comp_F.dist * U * Math.sin(Comp_F.az)],
                    G = [[0, -1, 0, 900, 1, 900, 5 * ("#6F6C69" === Comp_F.ground), Comp_F.ground ?? "#DCCAA8"], ...Comp_F.parts];
                  Comp_Y.length < 11 * G.length && (Comp_Y = new Float32Array(22 * G.length)), G.forEach((e, t) => {
                    let a = R(e[7]);
                    Comp_Y.set([e[0], e[1], e[2], e[3], e[4], e[5], e[8] ?? 0, a[0], a[1], a[2], e[6]], 11 * t);
                  }), e.bindBuffer(e.ARRAY_BUFFER, Comp_M), e.bufferData(e.ARRAY_BUFFER, Comp_Y.subarray(0, 11 * G.length), e.DYNAMIC_DRAW);
                  let V = Math.max(12, .75 * Comp_F.dist),
                    H = [O[0], 0, O[2]],
                    X = _((Comp_H = 12 * Comp_F.dist, (S = new Float32Array(16))[0] = 1 / V, S[5] = 1 / V, S[10] = -2 / (Comp_H - .5), S[14] = -(Comp_H + .5) / (Comp_H - .5), S[15] = 1, S), D([H[0] + I[0] * Comp_F.dist * 5, I[1] * Comp_F.dist * 5, H[2] + I[2] * Comp_F.dist * 5], H));
                  e.bindVertexArray(Comp_D), e.enable(e.DEPTH_TEST), e.disable(e.CULL_FACE), e.bindFramebuffer(e.FRAMEBUFFER, Comp_B), e.viewport(0, 0, 1536, 1536), e.clear(e.DEPTH_BUFFER_BIT), e.enable(e.POLYGON_OFFSET_FILL), e.polygonOffset(2, 4), e.useProgram(Comp_S), e.uniformMatrix4fv(Comp_L.uLightVP, !1, X), e.drawElementsInstanced(e.TRIANGLES, 36, e.UNSIGNED_SHORT, 0, G.length), e.disable(e.POLYGON_OFFSET_FILL), e.bindFramebuffer(e.FRAMEBUFFER, null), e.viewport(0, 0, n, Comp_U), e.clear(e.COLOR_BUFFER_BIT | e.DEPTH_BUFFER_BIT);
                  let Y = P("hor");
                  e.disable(e.DEPTH_TEST), e.useProgram(i), e.bindVertexArray(Comp_P), e.uniform3fv(Comp_C.uTop, P("top")), e.uniform3fv(Comp_C.uHorizon, Y), e.drawArrays(e.TRIANGLES, 0, 3), e.enable(e.DEPTH_TEST), e.bindVertexArray(Comp_D), e.useProgram(r);
                  let q = _((Comp_X = (Comp_F.fov ?? 34) * Math.PI / 180, E = n / Comp_U, Comp_W = Math.max(.1, .01 * Comp_F.dist), N = 40 * Comp_F.dist, Comp_K = 1 / Math.tan(Comp_X / 2), (Comp_J = new Float32Array(16))[0] = Comp_K / E, Comp_J[5] = Comp_K, Comp_J[10] = (N + Comp_W) / (Comp_W - N), Comp_J[11] = -1, Comp_J[14] = 2 * N * Comp_W / (Comp_W - N), Comp_J), D($, O));
                  e.uniformMatrix4fv(o.uViewProj, !1, q), e.uniformMatrix4fv(o.uLightVP, !1, X), e.uniform3fv(o.uSun, I), e.uniform3fv(o.uSunCol, P("sun")), e.uniform3fv(o.uSky, P("sky")), e.uniform3fv(o.uBounce, P("bounce")), e.uniform3fv(o.uFog, Y), e.uniform3fv(o.uCam, $), e.uniform1f(o.uDusk, B), e.uniform1f(o.uFogNear, 2.2 * Comp_F.dist), e.uniform1f(o.uFogFar, 7 * Comp_F.dist), e.activeTexture(e.TEXTURE0), e.bindTexture(e.TEXTURE_2D, Comp_V), e.uniform1i(o.uShadow, 0);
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
          t.render(e, a, r, Comp_S);
        }(r, a.width, a.height, i.scene(Comp_S.Comp_P)), Comp_S.drawn = Comp_S.Comp_P, Comp_S.dirty = !1, i.onFrame?.(Comp_S.Comp_P)), Comp_S.visible && (Comp_S.raf = requestAnimationFrame(n));
      };
    i();
    let o = new ResizeObserver(i);
    o.observe(e);
    let Comp_L = new IntersectionObserver(([e]) => {
      Comp_S.visible = e.isIntersecting, cancelAnimationFrame(Comp_S.raf), e.isIntersecting ? (Comp_H.current.progressRef || (Comp_S.start = -1), Comp_S.raf = requestAnimationFrame(n)) : Comp_H.current.progressRef || (Comp_S.Comp_P = 0, Comp_S.drawn = -1);
    }, {
      threshold: .1
    });
    return Comp_L.observe(e), () => {
      cancelAnimationFrame(Comp_S.raf), o.disconnect(), Comp_L.disconnect();
    };
  }, []), <div ref={Comp_U} className={`${/\b(absolute|fixed)\b/.test(Comp_L) ? "" : "relative"} ${Comp_L}`}>{<canvas ref={Comp_F} className="absolute inset-0 h-full w-full" aria-hidden="true" />}</div>;
}
let F = e => Math.min(1, Math.max(0, e)),
  A = e => e * e * (3 - 2 * e),
  N = e => {
    let t = 43758.5453 * Math.sin(127.1 * e + 311.7);
    return t - Math.floor(t);
  },
  S = ["#5E8F45", "#6B9A4E", "#4F7F3E", "#7AA55A"];
function Comp_K(e, t, a, r, Comp_S, i, n, o, Comp_L = 0) {
  return [(e + a) / 2, Comp_S, (t + r) / 2, a - e, i, r - t, n, o, Comp_L];
}
function Comp_J(e, t, a, r, Comp_S = 0) {
  let i = S[Math.floor(N(r) * S.length)],
    n = 1.2 * a,
    o = [[e, Comp_S, t, .09 * a, n, .09 * a, 0, "#8A6B4C"]];
  for (let Comp_L = 0; Comp_L < 4; Comp_L++) o.push([e, Comp_S + n - .05 * a, t, 1.05 * a, .07 * a, .3 * a, 7, i, Comp_L * Math.PI / 4 + .5 * N(r)]);
  return o.push([e, Comp_S + n - .12 * a, t, .32 * a, .18 * a, .32 * a, 7, i, N(3 * r)]), o;
}
let C = new Map();
function R(e) {
  let t = C.get(e);
  return t || (t = [1, 3, 5].map(t => Math.pow(parseInt(e.slice(t, t + 2), 16) / 255, 2.2)), C.set(e, t)), t;
}
let T = (e, t, a) => [e[0] + (t[0] - e[0]) * a, e[1] + (t[1] - e[1]) * a, e[2] + (t[2] - e[2]) * a],
  B = (e, t) => [e[0] * t, e[1] * t, e[2] * t],
  M = e => {
    let t = Math.hypot(e[0], e[1], e[2]) || 1;
    return [e[0] / t, e[1] / t, e[2] / t];
  };
function _(e, t) {
  let a = new Float32Array(16);
  for (let r = 0; r < 4; r++) for (let Comp_S = 0; Comp_S < 4; Comp_S++) {
    let i = 0;
    for (let a = 0; a < 4; a++) i += e[4 * a + Comp_S] * t[4 * r + a];
    a[4 * r + Comp_S] = i;
  }
  return a;
}
function D(e, t) {
  let a = M([e[0] - t[0], e[1] - t[1], e[2] - t[2]]),
    r = Math.abs(a[1]) > .999 ? [0, 0, -1] : [0, 1, 0],
    Comp_S = M([r[1] * a[2] - r[2] * a[1], r[2] * a[0] - r[0] * a[2], r[0] * a[1] - r[1] * a[0]]),
    i = [a[1] * Comp_S[2] - a[2] * Comp_S[1], a[2] * Comp_S[0] - a[0] * Comp_S[2], a[0] * Comp_S[1] - a[1] * Comp_S[0]],
    n = t => t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
  return new Float32Array([Comp_S[0], i[0], a[0], 0, Comp_S[1], i[1], a[1], 0, Comp_S[2], i[2], a[2], 0, -n(Comp_S), -n(i), -n(a), 1]);
}
let P = `#version 300 es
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
  z = `#version 300 es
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
  L = `#version 300 es
out vec2 vNdc;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2.0 - 1.0;
  vNdc = p;
  gl_Position = vec4(p, 0.9999, 1.0);
}`,
  I = `#version 300 es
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
  U = `#version 300 es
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
  W = `#version 300 es
precision mediump float;
void main() {}`;
export default function Section10_Works() {
  return <Comp_V id="contact" desktop={<Comp_F />} mobile={<Comp_D />} />;
}
```

### File 11 of 11: /components/templates/architect-portfolio-landing-page-areesh/Section11_Footer.tsx

```tsx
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
```

### Install Dependencies:
(no external dependencies required)

### Update /app/page.tsx:

Replace the contents of /app/page.tsx with:

```tsx
"use client";

import Section01_HeaderHero from "@/components/templates/architect-portfolio-landing-page-areesh/Section01_HeaderHero";
import Section02_About from "@/components/templates/architect-portfolio-landing-page-areesh/Section02_About";
import Section03_Works from "@/components/templates/architect-portfolio-landing-page-areesh/Section03_Works";
import Section04_Services from "@/components/templates/architect-portfolio-landing-page-areesh/Section04_Services";
import Section05_Services from "@/components/templates/architect-portfolio-landing-page-areesh/Section05_Services";
import Section06_Works from "@/components/templates/architect-portfolio-landing-page-areesh/Section06_Works";
import Section07_Testimonials from "@/components/templates/architect-portfolio-landing-page-areesh/Section07_Testimonials";
import Section08_Content from "@/components/templates/architect-portfolio-landing-page-areesh/Section08_Content";
import Section09_FAQ from "@/components/templates/architect-portfolio-landing-page-areesh/Section09_FAQ";
import Section10_Works from "@/components/templates/architect-portfolio-landing-page-areesh/Section10_Works";
import Section11_Footer from "@/components/templates/architect-portfolio-landing-page-areesh/Section11_Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Section01_HeaderHero />
      <Section02_About />
      <Section03_Works />
      <Section04_Services />
      <Section05_Services />
      <Section06_Works />
      <Section07_Testimonials />
      <Section08_Content />
      <Section09_FAQ />
      <Section10_Works />
      <Section11_Footer />
    </main>
  );
}

```

### Rules:
- Copy each file EXACTLY as provided
- Do NOT modify, refactor, or rename anything
- Do NOT change any Tailwind classes
- Do NOT add features or "improvements"
- Just create the 11 files and update page.tsx