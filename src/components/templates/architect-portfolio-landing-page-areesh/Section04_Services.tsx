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