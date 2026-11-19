// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let n = "https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  r = (e, t = 600) => `https://images.unsplash.com/photo-${e}?auto=format&fit=crop&w=${t}&q=75`,
  a = [{
    title: "The Salt Archive",
    category: "Book",
    year: "2025",
    text: "A family saga set along Portugal's Atlantic coast, shortlisted for the Atlantic Fiction Prize.",
    img: "1491841573634-28140fc7ced7"
  }, {
    title: "On Slowness",
    category: "Essays",
    year: "2024",
    text: "Twelve essays on attention, long walks and the lost art of doing one thing at a time.",
    img: "1455390582262-044cdead277a"
  }, {
    title: "Northfield Coffee — Brand Voice",
    category: "Brand copy",
    year: "2024",
    text: "Full verbal identity, tagline system and packaging copy for a specialty coffee roaster.",
    img: "1586943759341-be5595944989"
  }, {
    title: "The Last Typesetters",
    category: "Journalism",
    year: "2023",
    text: "A long-form feature on Lisbon's final hot-metal print shops and the people keeping them alive.",
    img: "1769167693699-ff3e3b91abb5"
  }, {
    title: "Rooms Full of Books",
    category: "Essays",
    year: "2022",
    text: "A personal history of libraries — borrowed, lost and found again — across four cities.",
    img: "1783945733752-53c02b16434a"
  }, {
    title: "Paper Lanterns",
    category: "Book",
    year: "2021",
    text: "A debut short-story collection about strangers who meet exactly once and never forget it.",
    img: "1457369804613-52c61a468e7d"
  }],
  i = ["1505682634904-d7c8d95cdc50", "1517664121940-f819957bb072", "1550399105-c4db5fb85c18", "1471107340929-a87cd0f5b5f3", "1530819568329-97653eafbbfa", "1758483225009-097478350b9e", "1595123550441-d377e017de6a", "1534289855405-ab820a118fc1", "1524668951403-d44b28200ce0", "1583913836387-ab656f4e0457", "1600181982553-ce7d36051c01", "1556566952-11eff3d06ed4", "1509824189536-24ab5d1ecb00", "1473186505569-9c61870c11f9"];
function Comp_L() {
  let e = Math.ceil(50),
    t = Math.PI * (3 - Math.sqrt(5)),
    s = [];
  for (let n = 0; n < e; n++) {
    let r = 1 - n / (e - 1) * 2,
      a = Math.sqrt(1 - r * r),
      i = t * n;
    s.push({
      Comp_X: Math.cos(i) * a,
      y: r,
      z: Math.sin(i) * a
    });
  }
  let n = s.filter(e => .55 > Math.abs(e.y)).slice(0, 20),
    r = [...a.map(e => e.img), ...i];
  return n.map((e, t) => ({
    project: t % a.length,
    img: r[t % r.length],
    lon: Math.atan2(e.Comp_X, e.z),
    lat: Math.asin(e.y),
    y: e.y,
    portrait: t % 3 == 1
  }));
}
function Comp_O() {
  let e = useRef(null),
    n = useRef(null),
    i = useRef(null),
    Comp_L = useRef(null),
    Comp_O = useRef(0),
    [Comp_M, Comp_X] = useState(null),
    Comp_U = useRef(0);
  F(e, e => {
    let t = e.width / p;
    if (!t) return;
    let s = window.innerHeight / t,
      r = Math.max(250, Math.min(2240, -e.top / t + s / 2 - 66));
    n.current && (n.current.style.transform = `translateY(${r}px)`);
    let a = Math.max(0, Math.min(1, (.75 * s - (e.top / t + 760)) / (1200 + .5 * s))),
      Comp_C = a < .5 ? 2 * a : (1 - a) * 2,
      Comp_D = Math.max(0, Math.min(1, (a - .12) / .76)),
      Comp_M = 4 * Math.PI * (Comp_D < .5 ? 4 * Comp_D * Comp_D * Comp_D : 1 - Math.pow(-2 * Comp_D + 2, 3) / 2);
    Comp_U.current += (Comp_M - Comp_U.current) * .045, i.current && (Comp_O.current = Array.from(i.current.children).reduce((e, t) => e + t.offsetWidth, 0) + 44);
    let Comp_X = Comp_O.current || 700;
    i.current && (i.current.style.width = `${Comp_X + (1520 - Comp_X) * Comp_C}px`), Comp_L.current && (Comp_L.current.style.opacity = String(1 - Math.min(1, 3 * Comp_C)));
  }), useEffect(() => {
    if (null === Comp_M) return;
    let e = () => Comp_X(null);
    return window.addEventListener("wheel", e, {
      passive: !0
    }), window.addEventListener("touchmove", e, {
      passive: !0
    }), () => {
      window.removeEventListener("wheel", e), window.removeEventListener("touchmove", e);
    };
  }, [Comp_M]);
  let Comp_G = null !== Comp_M ? a[Comp_M] : null;
  return <div ref={e}>{<Comp_F height={2500}>{<Comp_J style={Comp_H(40, 128, 400)}>{<N className="text-[#0F0E0C]/70">(03) Writing portfolio</N>}</Comp_J>}{<p style={Comp_H(1160, 128, 400)} className="text-right font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#0F0E0C]/50">06 projects — 2021 / 2026</p>}{<div style={Comp_H(200, 760, 1200, 1200)}>{<Comp_D onOpen={Comp_X} paused={null !== Comp_M} spin={Comp_U} />}</div>}{<div ref={n} className="pointer-events-none absolute left-0 top-0 z-10 w-[1600px]">{<h2 ref={i} className="mx-auto flex items-center justify-between whitespace-nowrap font-['Anton',sans-serif] text-[132px] uppercase leading-none">{<span>Selected</span>} {<span>Work</span>}</h2>}{<p ref={Comp_L} className="mt-5 text-center font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#0F0E0C]/55">( Drag to spin · Click a card to open )</p>}</div>}{Comp_G && null !== Comp_M && <div className="absolute inset-0 z-20" onClick={() => Comp_X(null)}>{<div className="absolute left-1/2 flex w-[1040px] -translate-x-1/2 items-center gap-12 rounded-[6px] bg-[#0F0E0C] p-6 text-[#F3EEE5] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]" style={{
          top: 1130,
          animation: "none"
        }} onClick={e => e.stopPropagation()}>{<Comp_C src={r(Comp_G.img, 1200)} alt={Comp_G.title} />}{<div className="flex-1 pr-6">{<p className="flex gap-3 font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#F3EEE5]/55">{<span>{Comp_G.category}</span>}{<span className="text-[#E5383B]">/</span>}{<span>{Comp_G.year}</span>}</p>}{<h3 className="mt-4 font-['Anton',sans-serif] text-[52px] uppercase leading-[0.95]">{Comp_G.title}</h3>}{<p className="mt-5 text-[17px] min-[1200px]:text-[20px] leading-[1.6] text-[#F3EEE5]/70">{Comp_G.text}</p>}{<div className="mt-8 flex items-center gap-6">{<E href="#contact" variant="redOnDark" small={!0}>Start a similar project</E>}{<button type="button" onClick={() => Comp_X(null)} className="font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#F3EEE5]/60 hover:text-[#F3EEE5]">Close ✕</button>}</div>}</div>}</div>}</div>}</Comp_F>}</div>;
}
function Comp_C({
  src: e,
  alt: n
}) {
  let [r, a] = useState(!1);
  return useEffect(() => {
    let e = requestAnimationFrame(() => a(!0));
    return () => cancelAnimationFrame(e);
  }, []), <div className="h-[412px] w-[520px] shrink-0 overflow-hidden rounded-[4px]" style={{
    transform: r ? "scale(1) rotate(0deg)" : "scale(0.4) rotate(-6deg)",
    opacity: +!!r,
    transition: "transform 900ms cubic-bezier(0.16,1,0.3,1), opacity 400ms ease"
  }}>{<img loading="lazy" decoding="async" src={e} alt={n} className="h-full w-full object-cover" />}</div>;
}
function Comp_D({
  onOpen: e,
  paused: n,
  spin: i
}) {
  let Comp_O = useMemo(Comp_L, []),
    Comp_C = useRef(null),
    Comp_M = useRef(null),
    p = useRef([]),
    Comp_X = useRef({
      rot: 0,
      auto: .003,
      drag: 0,
      idle: 0,
      inside: !1,
      down: !1,
      moved: !1,
      lastX: 0,
      t: 0,
      reveal: 0,
      revealing: !1
    }),
    Comp_U = useRef(n);
  return Comp_U.current = n, F(Comp_C, (e, t) => {
    let s = Comp_X.current,
      n = Math.min(1, 60 * t);
    !s.revealing && e.top < .85 * window.innerHeight && (s.revealing = !0), s.revealing && s.reveal < 1 && (s.reveal = Math.min(1, s.reveal + t / 1.4)), s.t += .1 * t, s.inside || s.down || Comp_U.current ? s.idle = 0 : s.idle += t;
    let r = .003 * (s.idle > 1);
    s.auto += (r - s.auto) * (s.down ? .18 : .03) * n, s.drag *= Math.pow(s.down ? .9 : .94, n), s.rot += (s.drag + s.auto) * n;
    let a = s.rot + i.current;
    Comp_M.current && (Comp_M.current.style.transform = `rotateY(${a}rad)`);
    let Comp_L = 1 - Math.pow(1 - s.reveal, 3);
    Comp_O.forEach((e, t) => {
      let n = p.current[t];
      if (!n) return;
      let r = .5 * (Math.sin((s.t + 1.5 * e.y) * Math.PI * 2) + 1),
        i = Math.max(0, Math.min(1, 1.6 * Comp_L - t / Comp_O.length * .6));
      n.style.transform = `rotateY(${e.lon}rad) rotateX(${e.lat}rad) translateZ(${(440 * (1 + .054 * r) * Comp_L).toFixed(1)}px) scale(${i.toFixed(3)})`;
      let Comp_C = Math.cos(e.lat) * Math.cos(e.lon + a);
      n.style.opacity = String(((Comp_C > .25 ? 1 : Comp_C > 0 ? .1 + Comp_C / .25 * .9 : .1) * i).toFixed(3)), n.style.pointerEvents = Comp_C > .05 && i > .9 ? "auto" : "none", n.style.zIndex = String(Math.round((Comp_C + 1) * 100));
    });
  }), useEffect(() => {
    let e = Comp_X.current,
      t = t => {
        if (!e.down) return;
        let s = t.clientX - e.lastX;
        Math.abs(s) > 2 && (e.moved = !0), e.drag = Math.max(-.11, Math.min(.11, e.drag + .0035 * s)), e.lastX = t.clientX;
      },
      s = () => {
        e.down = !1;
      };
    return window.addEventListener("pointermove", t), window.addEventListener("pointerup", s), () => {
      window.removeEventListener("pointermove", t), window.removeEventListener("pointerup", s);
    };
  }, []), <div ref={Comp_C} onPointerDown={e => {
    let t = Comp_X.current;
    t.down = !0, t.moved = !1, t.lastX = e.clientX;
  }} onPointerEnter={() => Comp_X.current.inside = !0} onPointerLeave={() => Comp_X.current.inside = !1} className="relative h-full w-full cursor-grab select-none touch-pan-y active:cursor-grabbing [perspective:1200px]">{<div ref={Comp_M} className="absolute left-1/2 top-1/2 h-0 w-0 [transform-style:preserve-3d]">{Comp_O.map((s, n) => {
        let i = s.portrait ? 78 : 104,
          Comp_L = s.portrait ? 104 : 76;
        return <div ref={e => {
          p.current[n] = e;
        }} className="absolute" style={{
          width: i,
          height: Comp_L,
          left: -i / 2,
          top: -Comp_L / 2,
          opacity: 0
        }}>{<button type="button" aria-label={`Open ${a[s.project].title}`} onClick={() => {
            Comp_X.current.moved || e(s.project);
          }} className="block h-full w-full overflow-hidden bg-[#0F0E0C] p-[3px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.18]">{<img loading="lazy" decoding="async" src={r(s.img, 320)} alt="" draggable={!1} className="h-full w-full object-cover" />}</button>}</div>;
      })}</div>}</div>;
}
function Comp_M() {
  return <div className="py-20 md:py-28">{<div className="mx-auto max-w-[1100px] px-5 sm:px-10">{<Comp_J>{<N className="text-[#0F0E0C]/70">(03) Writing portfolio</N>}</Comp_J>}{<Comp_J delay={200}>{<h2 className="mt-5 font-['Anton',sans-serif] text-[60px] uppercase leading-[0.95] md:text-[96px]">Selected work</h2>}</Comp_J>}{<p className="mt-3 font-['JetBrains_Mono',monospace] text-[11px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#0F0E0C]/55">( Swipe to explore )</p>}</div>}{<div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:gap-6 sm:px-10">{a.map((e, s) => <Comp_J delay={80 * s} className="w-[78vw] max-w-[340px] shrink-0 snap-start sm:w-[42vw] sm:max-w-[400px]">{<a href="#contact" className="block">{<div className="aspect-[4/5] overflow-hidden rounded-[4px] bg-[#0F0E0C] p-[4px]">{<img loading="lazy" decoding="async" src={r(e.img, 700)} alt={e.title} className="h-full w-full object-cover" />}</div>}{<p className="mt-4 flex justify-between font-['JetBrains_Mono',monospace] text-[11px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#0F0E0C]/55">{<span>{e.category}</span>}{<span>{e.year}</span>}</p>}{<h3 className="mt-2 font-['Anton',sans-serif] text-[24px] uppercase leading-[1.05] md:text-[28px]">{e.title}</h3>}{<p className="mt-2 text-[14px] leading-[1.5] text-[#0F0E0C]/65 md:text-[16px]">{e.text}</p>}</a>}</Comp_J>)}</div>}</div>;
}
let p = 1600;
function Comp_X() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_U() {
  let [e, t] = useState(() => "u" > typeof document ? document.documentElement.clientWidth : p);
  return useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_H(e, t, s, n) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: n
  };
}
function Comp_F({
  height: e,
  children: s
}) {
  let n = Comp_U() / p;
  return <div className="relative w-full overflow-hidden" style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: p,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function Comp_G({
  id: e,
  className: r,
  desktop: a,
  mobile: i,
  as: Comp_L = "section",
  label: Comp_O
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${n}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = n, document.head.appendChild(e);
  }, []);
  let Comp_C = Comp_U() >= 1200;
  return <Comp_L id={e} aria-label={Comp_O} className={`relative font-['Inter_Tight',sans-serif] antialiased ${r}`}>{Comp_C ? a : i}</Comp_L>;
}
function Comp_B(e = .15) {
  let t = useRef(null),
    [n, r] = useState(!1);
  return useEffect(() => {
    let s = t.current;
    if (!s) return;
    let n = new IntersectionObserver(([e]) => r(e.isIntersecting), {
      threshold: e
    });
    return n.observe(s), () => n.disconnect();
  }, [e]), [t, n];
}
function Comp_J({
  children: e,
  delay: s = 0,
  className: n = "",
  style: r
}) {
  let [a, i] = Comp_B(.15),
    Comp_L = Comp_X(),
    Comp_O = i || Comp_L,
    Comp_C = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={a} className={n} style={{
    ...r,
    opacity: +!!Comp_O,
    transform: Comp_O ? "none" : "translateY(48px) scale(0.97)",
    filter: Comp_O ? "none" : "blur(8px)",
    transition: Comp_L ? "none" : `opacity 1200ms ${Comp_C} ${s}ms, transform 1400ms ${Comp_C} ${s}ms, filter 1000ms ${Comp_C} ${s}ms`
  }}>{e}</div>;
}
function Comp_V({
  className: e = "",
  size: s = 16
}) {
  return <svg width={s} height={s} viewBox="0 0 16 16" fill="none" className={e} aria-hidden={!0}>{<path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
let w = {
    redOnDark: {
      front: "bg-[#FFF8F0] text-[#FB4E2B]",
      back: "bg-[#FB4E2B] text-[#FFF8F0]",
      dotF: "bg-[#FB4E2B]",
      dotB: "bg-[#FFF8F0]"
    },
    creamOnDark: {
      front: "bg-[#FFF8F0] text-[#FB4E2B]",
      back: "bg-[#FB4E2B] text-[#FFF8F0]",
      dotF: "bg-[#FB4E2B]",
      dotB: "bg-[#FFF8F0]"
    },
    outlineLight: {
      front: "bg-transparent text-[#FFF8F0] shadow-[inset_0_0_0_1px_rgba(255,248,240,0.45)]",
      back: "bg-[#FFF8F0] text-[#FB4E2B]",
      dotF: "bg-[#FFF8F0]",
      dotB: "bg-[#FB4E2B]"
    },
    dark: {
      front: "bg-[#0F0E0C] text-[#FFF8F0]",
      back: "bg-[#FB4E2B] text-[#FFF8F0]",
      dotF: "bg-[#FB4E2B]",
      dotB: "bg-[#0F0E0C]"
    },
    red: {
      front: "bg-[#FB4E2B] text-[#FFF8F0]",
      back: "bg-[#0F0E0C] text-[#FFF8F0]",
      dotF: "bg-[#FFF8F0]",
      dotB: "bg-[#FB4E2B]"
    },
    cream: {
      front: "bg-[#FFF8F0] text-[#FB4E2B]",
      back: "bg-[#FB4E2B] text-[#FFF8F0]",
      dotF: "bg-[#FB4E2B]",
      dotB: "bg-[#FFF8F0]"
    },
    outlineDark: {
      front: "bg-transparent text-[#0F0E0C] shadow-[inset_0_0_0_1px_rgba(15,14,12,0.4)]",
      back: "bg-[#0F0E0C] text-[#FFF8F0]",
      dotF: "bg-[#0F0E0C]",
      dotB: "bg-[#FB4E2B]"
    }
  },
  y = ["left-[5px] top-[5px]", "right-[5px] top-[5px]", "bottom-[5px] left-[5px]", "bottom-[5px] right-[5px]"];
function E({
  children: e,
  href: s = "#contact",
  variant: n = "redOnDark",
  small: r = !1,
  type: a,
  onClick: i
}) {
  let Comp_L = w[n],
    Comp_O = r ? 50 : 62,
    Comp_C = r ? "text-[16px] min-[1200px]:text-[19px]" : "text-[19px] min-[1200px]:text-[22px]",
    Comp_D = "absolute inset-0 flex items-center justify-center gap-3 font-['Anton',sans-serif] uppercase tracking-[0.03em] [backface-visibility:hidden]",
    Comp_M = e => y.map(s => <i aria-hidden={!0} className={`absolute h-[5px] w-[5px] ${s} ${e}`} />),
    p = <React.Fragment>{<span aria-hidden={!0} className={`invisible flex h-full items-center gap-3 font-['Anton',sans-serif] uppercase tracking-[0.03em] ${Comp_C} ${r ? "px-7" : "px-9"}`}>{e}{<Comp_V />}</span>}{<span className="absolute inset-0 transition-transform duration-[650ms] ease-[cubic-bezier(0.65,0,0.35,1)] [transform-style:preserve-3d] [transform:translateZ(calc(var(--half)*-1))_rotateX(0deg)] group-hover:[transform:translateZ(calc(var(--half)*-1))_rotateX(90deg)] group-focus-visible:[transform:translateZ(calc(var(--half)*-1))_rotateX(90deg)]">{<span className={`${Comp_D} ${Comp_C} ${Comp_L.front}`} style={{
          transform: `translateZ(${Comp_O / 2}px)`
        }}>{Comp_M(Comp_L.dotF)}{e}{<Comp_V />}</span>}{<span className={`${Comp_D} ${Comp_C} ${Comp_L.back}`} style={{
          transform: `rotateX(-90deg) translateZ(${Comp_O / 2}px)`
        }}>{Comp_M(Comp_L.dotB)}{e}{<Comp_V className="-rotate-45" />}</span>}</span>}</React.Fragment>,
    Comp_X = "group relative inline-flex shrink-0 cursor-pointer outline-none [perspective:700px] transition-transform duration-200 active:scale-[0.97]",
    Comp_U = {
      height: Comp_O,
      "--half": `${Comp_O / 2}px`
    };
  return a ? <button type={a} onClick={i} className={Comp_X} style={Comp_U}>{p}</button> : <a href={s} onClick={i} className={Comp_X} style={Comp_U}>{p}</a>;
}
function F(e, t) {
  let n = useRef(t);
  n.current = t, useEffect(() => {
    let t = e.current;
    if (!t) return;
    let s = null,
      r = performance.now(),
      a = e => {
        let s = Math.min(.05, Math.max(0, (e - r) / 1e3));
        r = e, n.current(t.getBoundingClientRect(), s);
      },
      i = new IntersectionObserver(([e]) => {
        e.isIntersecting && !s ? (r = performance.now(), s = function () {
          let e = window;
          if (e.__ewTicker) return e.__ewTicker;
          let t = [],
            s = 0,
            n = e => {
              for (let s of t.slice()) s.fn(e);
              s = t.length ? requestAnimationFrame(n) : 0;
            };
          return e.__ewTicker = {
            add: (e, r = 0) => (t.push({
              fn: e,
              p: r
            }), t.sort((e, t) => e.p - t.p), s || (s = requestAnimationFrame(n)), () => {
              let s = t.findIndex(t => t.fn === e);
              s >= 0 && t.splice(s, 1);
            })
          }, e.__ewTicker;
        }().add(a)) : !e.isIntersecting && s && (s(), s = null);
      }, {
        rootMargin: "400px 0px"
      });
    return i.observe(t), n.current(t.getBoundingClientRect(), 0), () => {
      i.disconnect(), s?.();
    };
  }, [e]);
}
function N({
  children: e,
  className: s = ""
}) {
  let [n, r] = Comp_B(.3),
    a = Comp_X(),
    i = r || a,
    Comp_L = e.split(" "),
    Comp_O = 0;
  return <p ref={n} onMouseEnter={() => {
    let e = n.current;
    e && !a && window.matchMedia("(hover: hover)").matches && e.querySelectorAll("[data-ch]").forEach((e, t) => {
      e.animate([{
        transform: "rotate(0deg)",
        opacity: 1
      }, {
        transform: "rotate(-45deg)",
        opacity: 0,
        offset: .45
      }, {
        transform: "rotate(0deg)",
        opacity: 1
      }], {
        duration: 640,
        delay: 18 * t,
        easing: "cubic-bezier(0.34,1.4,0.64,1)"
      });
    });
  }} aria-label={e} className={`font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] ${s}`}>{<span aria-hidden={!0} className="text-[#E5383B]">●</span>}{<span aria-hidden={!0}>  </span>}{Comp_L.map((e, s) => <span aria-hidden={!0}>{<span className="inline-block whitespace-nowrap">{e.split("").map(e => {
          let s = Comp_O++;
          return <span data-ch="" className="inline-block origin-[0%_50%]" style={{
            transform: i ? "rotate(0deg)" : "rotate(-45deg)",
            opacity: +!!i,
            transition: a ? "none" : `transform 700ms cubic-bezier(0.34,1.8,0.64,1) ${28 * s}ms, opacity 400ms ease ${28 * s}ms`
          }}>{e}</span>;
        })}</span>}{s < Comp_L.length - 1 ? " " : ""}</span>)}</p>;
}
export default function Section04_About() {
  return <Comp_G id="portfolio" className="bg-[#F3EEE5] text-[#0F0E0C]" desktop={<Comp_O />} mobile={<Comp_M />} />;
}