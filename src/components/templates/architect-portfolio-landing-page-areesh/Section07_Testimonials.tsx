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