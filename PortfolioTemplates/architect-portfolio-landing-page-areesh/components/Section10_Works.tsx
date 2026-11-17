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