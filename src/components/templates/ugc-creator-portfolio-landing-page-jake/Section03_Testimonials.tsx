// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = ["All", "Unboxing", "Review", "Tutorial", "Hook variations"],
  a = {
    All: "videos",
    Unboxing: "unboxings",
    Review: "reviews",
    Tutorial: "tutorials",
    "Hook variations": "hooks"
  },
  i = [{
    brand: "GlowLab",
    product: "Niacinamide serum",
    category: "Review",
    hook: "I tested this serum for 30 days…",
    views: "1.2M",
    likes: "84K",
    kind: "serum",
    bg: "#FFD9C7",
    accent: "#FF5400",
    thumb: "https://images.unsplash.com/photo-1573461160327-b450ce3d8e7f?w=420&h=747&fit=crop&crop=entropy&q=60&fm=jpg",
    video: ""
  }, {
    brand: "Petal Pop",
    product: "Lip & cheek tint",
    category: "Unboxing",
    hook: "Unboxing the tint everyone’s asking about",
    views: "640K",
    likes: "41K",
    kind: "lipstick",
    bg: "#F9E2E1",
    accent: "#FF5400",
    thumb: "https://images.unsplash.com/photo-1623676553419-486d2c543386?w=420&h=747&fit=crop&crop=entropy&q=60&fm=jpg",
    video: ""
  }, {
    brand: "Kōra Skin",
    product: "Daily SPF 50",
    category: "Tutorial",
    hook: "How I layer SPF without the white cast",
    views: "890K",
    likes: "57K",
    kind: "tube",
    bg: "#111111",
    accent: "#FFD9C7",
    thumb: "https://images.unsplash.com/photo-1689414748960-0498d6675f20?w=420&h=747&fit=crop&crop=entropy&q=60&fm=jpg",
    video: ""
  }, {
    brand: "Mellow",
    product: "Vanilla body mist",
    category: "Hook variations",
    hook: "Stop scrolling if you love vanilla",
    views: "2.1M",
    likes: "132K",
    kind: "mist",
    bg: "#FF5400",
    accent: "#F9E2E1",
    thumb: "https://images.unsplash.com/photo-1662748716967-88fea581d239?w=420&h=747&fit=crop&crop=entropy&q=60&fm=jpg",
    video: ""
  }, {
    brand: "Lumi",
    product: "Rosemary hair oil",
    category: "Review",
    hook: "Honest review after 8 weeks of oiling",
    views: "760K",
    likes: "49K",
    kind: "oil",
    bg: "#F8EEE8",
    accent: "#FF5400",
    thumb: "https://images.unsplash.com/photo-1608571423539-e951b9b3871e?w=420&h=747&fit=crop&crop=entropy&q=60&fm=jpg",
    video: ""
  }, {
    brand: "Fern Home",
    product: "Fig & cedar candle",
    category: "Unboxing",
    hook: "The candle that made my room a mood",
    views: "410K",
    likes: "26K",
    kind: "candle",
    bg: "#FFD9C7",
    accent: "#FF5400",
    thumb: "https://images.unsplash.com/photo-1612293905607-b003de9e54fb?w=420&h=747&fit=crop&crop=entropy&q=60&fm=jpg",
    video: ""
  }, {
    brand: "Daybreak",
    product: "Gel cleanser",
    category: "Tutorial",
    hook: "My 3-step morning routine (60 sec)",
    views: "1.5M",
    likes: "98K",
    kind: "jar",
    bg: "#F9E2E1",
    accent: "#111111",
    thumb: "https://images.unsplash.com/photo-1567721913486-6585f069b332?w=420&h=747&fit=crop&crop=entropy&q=60&fm=jpg",
    video: ""
  }, {
    brand: "Sora Tea",
    product: "Ceremonial matcha",
    category: "Hook variations",
    hook: "POV: you quit coffee for this",
    views: "980K",
    likes: "63K",
    kind: "matcha",
    bg: "#111111",
    accent: "#FF5400",
    thumb: "https://images.unsplash.com/photo-1785711571852-8edfd71e92ef?w=420&h=747&fit=crop&crop=entropy&q=60&fm=jpg",
    video: ""
  }];
function Comp_O({
  Comp_V: e,
  compact: r = !1
}) {
  let [n, a] = useState(!1),
    i = "#111111" === e.bg || "#FF5400" === e.bg;
  return <div className="group relative h-full w-full cursor-pointer overflow-hidden rounded-[28px] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:-rotate-1 hover:shadow-[0_30px_50px_-28px_rgba(17,17,17,0.6)]" style={{
    background: e.bg
  }} onMouseEnter={() => a(!0)} onMouseLeave={() => a(!1)}>{e.thumb ? <img src={e.thumb} alt={`${e.brand} ${e.product}`} className="absolute inset-0 h-full w-full object-cover" /> : <Comp_Y kind={e.kind} accent={e.accent} className="absolute left-1/2 top-[30%] h-[46%] -translate-x-1/2 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110" />}{e.video && n && <video src={e.video} poster={e.thumb || void 0} autoPlay={!0} muted={!0} loop={!0} playsInline={!0} className="absolute inset-0 h-full w-full object-cover" />}{<div className={`absolute left-0 right-0 top-0 flex items-center gap-2 font-semibold ${r ? "p-2.5 text-[11px]" : "p-4 text-[13px]"} ${i ? "text-[#FDF8F5]" : "text-[#111111]"}`}>{<span className={`rounded-full border-2 border-current bg-[#FF5400] ${r ? "h-5 w-5" : "h-7 w-7"}`} />}@jake.ugc</div>}{<div className={`absolute -rotate-2 rounded-[12px] bg-[#FDF8F5] text-center font-semibold ${r ? "left-2.5 right-2.5 top-[13%] px-2 py-1.5 text-[11.5px]" : "left-4 right-4 top-[15%] px-3 py-2 text-[15px]"} leading-tight text-[#111111] shadow-[0_5px_0_#111111]`}>{e.hook}</div>}{<div className={`absolute right-3 top-[52%] ${r ? "hidden" : "flex"} flex-col items-center gap-1 text-[12px] font-semibold ${i ? "text-[#FDF8F5]" : "text-[#111111]"}`}>{<N className="h-6 w-6" />}{e.likes}</div>}{<span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 scale-75 place-items-center rounded-full bg-[#FDF8F5]/90 text-[#111111] opacity-0 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-hover:opacity-100">{<F className="ml-1 h-7 w-7" />}</span>}{<div className={`absolute bottom-0 left-0 right-0 bg-[linear-gradient(to_top,rgba(17,17,17,0.82),transparent)] text-[#FDF8F5] ${r ? "p-2.5 pt-10" : "p-4 pt-14"}`}>{<div className={`flex items-center justify-between font-semibold uppercase tracking-[0.06em] ${r ? "text-[9px]" : "text-[12px]"}`}>{<span className="rounded-full bg-[#FF5400] px-2.5 py-1">{e.category}</span>}{<span className="flex items-center gap-1">{<F className="h-3 w-3" />}{e.views}</span>}</div>}{<div className={`${h} mt-2 font-[800] uppercase leading-none ${r ? "text-[22px]" : "text-[30px]"}`}>{e.brand}</div>}{<div className={`text-[#FDF8F5]/75 ${r ? "text-[11px]" : "text-[14px]"}`}>{e.product}</div>}</div>}</div>;
}
function Comp_L({
  active: e,
  onChange: s,
  className: r = ""
}) {
  return <div className={`flex flex-wrap gap-2 ${r}`} role="tablist">{n.map(r => {
      let n = "All" === r ? i.length : i.filter(e => e.category === r).length,
        a = e === r;
      return <button key={r} type="button" role="tab" aria-selected={a} onClick={() => s(r)} className={`rounded-full border-[1.5px] px-5 py-2.5 text-[15px] font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-95 ${a ? "border-[#FF5400] bg-[#FF5400] text-[#FDF8F5]" : "border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-[#FDF8F5]"}`}>{r}{<sup className="ml-1 text-[10px]">{n}</sup>}</button>;
    })}</div>;
}
function Comp_C() {
  let [e, r] = useState("All"),
    n = i.map(t => "All" === e || t.category === e),
    Comp_C = 0,
    Comp_D = n.map(e => e ? Comp_C++ : -1);
  return <Comp_M height={1820} className="bg-[#F8EEE8]">{<Comp_J side="left" className="-z-10" />}{<Comp_J side="right" className="-z-10" />}{<Comp_G style={Comp_X(80, 150, 360)}>{<Comp_V>Portfolio</Comp_V>}{<p className="mt-4 text-[17px] leading-[1.45] text-[#111111]/70">Vertical 9:16 videos made for TikTok, Reels and paid social. Hover a card to play.</p>}</Comp_G>}{<Comp_G delay={200} style={Comp_X(560, 120, 960)}>{<h2 className={`${h} text-[124px] font-[800] uppercase leading-[0.86]`}>Videos that do{<br />}{<span className="text-[#FF5400]">the selling</span>}</h2>}</Comp_G>}{<Comp_G delay={300} style={Comp_X(80, 380, 1440)}>{<Comp_L active={e} onChange={r} />}</Comp_G>}{i.map((e, s) => {
      let r = Comp_D[s],
        n = r >= 0,
        a = n ? r : s,
        i = Math.floor(a / 4);
      return <div key={s} style={{
        ...Comp_X(80 + a % 4 * 371, 470 + 628 * i, 326, 580),
        opacity: +!!n,
        transform: n ? "none" : "scale(0.85)",
        pointerEvents: n ? "auto" : "none",
        transition: "left 700ms cubic-bezier(0.16,1,0.3,1), top 700ms cubic-bezier(0.16,1,0.3,1), opacity 500ms ease, transform 700ms cubic-bezier(0.16,1,0.3,1)"
      }}>{<Comp_G delay={s % 4 * 100} className="h-full w-full">{<Comp_O Comp_V={e} />}</Comp_G>}</div>;
    })}{<div style={{
      ...Comp_X(80 + Comp_C % 4 * 371, 470 + 628 * Math.floor(Comp_C / 4), 326, 580),
      opacity: +(Comp_C < i.length),
      transform: Comp_C < i.length ? "none" : "scale(0.85)",
      pointerEvents: Comp_C < i.length ? "auto" : "none",
      transition: "opacity 500ms ease 200ms, transform 700ms cubic-bezier(0.16,1,0.3,1) 200ms"
    }} className="flex flex-col justify-between rounded-[28px] bg-[#FF5400] p-7 text-[#FDF8F5]">{<span className="text-[14px] font-semibold uppercase tracking-[0.04em]">Your brand next?</span>}{<span className={`${h} text-[64px] font-[800] uppercase leading-[0.88]`}>Want {a[e]} like these?</span>}{<Comp_B label="Let’s talk" href="#contact" className="self-start" />}</div>}</Comp_M>;
}
function Comp_D() {
  let [e, r] = useState("All"),
    n = i.filter(t => "All" === e || t.category === e);
  return <section className="isolate overflow-hidden relative bg-[#F8EEE8] px-5 py-20">{<Comp_J side="left" k={.42} className="-z-10" />}{<Comp_J side="right" k={.42} className="-z-10" />}{<Comp_G>{<Comp_V>Portfolio</Comp_V>}{<h2 className={`${h} mt-3 text-[54px] font-[800] uppercase leading-[0.88]`}>Videos that do {<span className="text-[#FF5400]">the selling</span>}</h2>}</Comp_G>}{<div className="-mx-5 mt-6 overflow-x-auto px-5 [scrollbar-width:none]">{<Comp_L active={e} onChange={r} className="w-max flex-nowrap" />}</div>}{<div className="mt-6 grid grid-cols-2 gap-3">{n.map((s, r) => <Comp_G key={r} delay={r % 2 * 100} className="aspect-[9/16]">{<Comp_O Comp_V={s} compact={!0} />}</Comp_G>)}</div>}</section>;
}
let h = "font-['MD_Nichrome','Bricolage_Grotesque',sans-serif] [font-stretch:75%]";
function Comp_U() {
  let e = () => "u" < typeof document ? 1600 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_X(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_M({
  height: e,
  className: s = "",
  children: r
}) {
  let n = Comp_U() / 1600;
  return <section className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{r}</div>}</section>;
}
function Comp_F({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let i = Comp_U() >= 768;
  return <div id={a} className="font-['Neue_Montreal','Inter_Tight',sans-serif] text-[#111111] antialiased">{i ? e : n}</div>;
}
function Comp_P() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = useState(() => window.matchMedia(e).matches);
  return useEffect(() => {
    let t = window.matchMedia(e),
      s = () => r(t.matches);
    return t.addEventListener("change", s), () => t.removeEventListener("change", s);
  }, []), t;
}
function Comp_G({
  children: e,
  delay: r = 0,
  className: n = "",
  style: a
}) {
  let [i, Comp_O] = function (e = .15) {
      let t = useRef(null),
        [r, n] = useState(!1);
      return useEffect(() => {
        let s = t.current;
        if (!s) return;
        let r = new IntersectionObserver(([e]) => n(e.isIntersecting), {
          threshold: e
        });
        return r.observe(s), () => r.disconnect();
      }, [e]), [t, r];
    }(.15),
    Comp_L = Comp_P(),
    Comp_C = Comp_L || Comp_O,
    Comp_D = e => `${e} 1100ms cubic-bezier(0.16,1,0.3,1) ${r}ms`;
  return <div ref={i} className={n} style={{
    ...a,
    opacity: +!!Comp_C,
    transform: Comp_C ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_C ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : [Comp_D("opacity"), Comp_D("transform"), Comp_D("filter")].join(", ")
  }}>{e}</div>;
}
function Comp_J({
  side: e,
  k: r = 1,
  stroke: n = "#FF5400",
  className: a = ""
}) {
  let i = 640 / (2 * Math.PI),
    Comp_O = 1.7 * i,
    Comp_L = useRef(null),
    Comp_C = Comp_P(),
    [Comp_D, h] = useState({
      top: 0,
      h: 0
    }),
    [Comp_U, Comp_X] = useState(0);
  useEffect(() => {
    let e = 0,
      t = () => {
        cancelAnimationFrame(e), e = requestAnimationFrame(() => {
          let e = Comp_L.current;
          if (!e) return;
          let t = e.clientHeight / r;
          if (!t) return;
          let s = e.getBoundingClientRect(),
            n = s.height / t,
            a = (s.top + window.scrollY) / n;
          h(e => Math.abs(e.top - a) > .5 || Math.abs(e.h - t) > .5 ? {
            top: a,
            h: t
          } : e), Comp_X((window.scrollY + .8 * window.innerHeight) / n);
        });
      };
    t();
    let s = new ResizeObserver(t);
    return Comp_L.current && s.observe(Comp_L.current), window.addEventListener("scroll", t, {
      passive: !0
    }), window.addEventListener("resize", t), () => {
      cancelAnimationFrame(e), s.disconnect(), window.removeEventListener("scroll", t), window.removeEventListener("resize", t);
    };
  }, [r]);
  let Comp_M = useMemo(() => {
      if (!Comp_D.h) return null;
      let t = "left" === e ? 0 : Math.PI,
        s = "left" === e ? 1 : -1,
        r = (Comp_D.top - 2 * Comp_O) / i,
        n = (Comp_D.top + Comp_D.h + 2 * Comp_O) / i,
        a = Math.ceil((n - r) * 24),
        Comp_L = "",
        Comp_C = [],
        h = [],
        Comp_U = 0,
        Comp_X = 0,
        Comp_M = 0;
      for (let e = 0; e <= a; e++) {
        let Comp_F = r + (n - r) * e / a,
          Comp_P = 162 + 140 * s * Math.sin(Comp_F + t),
          Comp_G = i * Comp_F - Comp_O * Math.sin(Comp_F) - Comp_D.top;
        e && (Comp_U += Math.hypot(Comp_P - Comp_X, Comp_G - Comp_M)), Comp_X = Comp_P, Comp_M = Comp_G, h.push(Comp_U), Comp_C.push(i * Comp_F), Comp_L += `${e ? "L" : "M"}${Comp_P.toFixed(1)} ${Comp_G.toFixed(1)}`;
      }
      return {
        Comp_D: Comp_L,
        base: Comp_C,
        cum: h,
        len: Comp_U
      };
    }, [Comp_D, e, 324, i, Comp_O]),
    Comp_F = 1;
  if (Comp_M && !Comp_C) {
    let e = Comp_M.base.findIndex(e => e >= Comp_U);
    Comp_F = e < 0 ? 1 : Comp_M.cum[e] / Comp_M.len;
  }
  return <svg ref={Comp_L} aria-hidden={!0} className={`pointer-events-none absolute top-0 ${a}`} style={{
    width: 324 * r,
    height: "100%",
    [e]: -324 * r / 2
  }} viewBox={`0 0 324 ${Comp_D.h || 1}`} preserveAspectRatio="none" fill="none">{Comp_M && <path d={Comp_M.Comp_D} pathLength={1} stroke={n} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" style={{
      strokeDasharray: 1,
      strokeDashoffset: 1 - Comp_F
    }} />}</svg>;
}
function Comp_B({
  label: e,
  href: s = "#",
  variant: r = "dark",
  size: n = "md",
  className: a = "",
  type: i
}) {
  let Comp_O = {
      dark: {
        base: "bg-[#111111] text-[#FDF8F5]",
        fill: "bg-[#FF5400]",
        text: "group-hover:text-[#111111]",
        dot: "bg-[#FF5400] text-[#111111] group-hover:bg-[#111111] group-hover:text-[#FF5400]"
      },
      orange: {
        base: "bg-[#FF5400] text-[#FDF8F5]",
        fill: "bg-[#111111]",
        text: "",
        dot: "bg-[#111111] text-[#FF5400] group-hover:bg-[#FF5400] group-hover:text-[#111111]"
      },
      cream: {
        base: "bg-[#FDF8F5] text-[#111111] shadow-[inset_0_0_0_1.5px_#111111]",
        fill: "bg-[#111111]",
        text: "group-hover:text-[#FDF8F5]",
        dot: "bg-[#111111] text-[#FDF8F5] group-hover:bg-[#FF5400] group-hover:text-[#111111]"
      }
    }[r],
    Comp_L = {
      sm: {
        pad: "pl-4 pr-1 py-1 gap-2 text-[13px]",
        dot: "h-7 w-7"
      },
      md: {
        pad: "pl-6 pr-1.5 py-1.5 gap-3 text-[16px]",
        dot: "h-10 w-10"
      },
      lg: {
        pad: "pl-8 pr-2 py-2 gap-4 text-[20px]",
        dot: "h-14 w-14"
      }
    }[n],
    Comp_C = "duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
    Comp_D = <React.Fragment>{<span className={`absolute inset-0 origin-left scale-x-0 rounded-full transition-transform ${Comp_C} group-hover:scale-x-100 ${Comp_O.fill}`} />}{<span className={`relative block h-[1.25em] overflow-hidden font-medium leading-[1.25em] transition-colors ${Comp_C} ${Comp_O.text}`}>{<span className={`block transition-transform ${Comp_C} group-hover:-translate-y-full`}>{e}</span>}{<span className={`absolute left-0 top-full block transition-transform ${Comp_C} group-hover:-translate-y-full`}>{e}</span>}</span>}{<span className={`relative grid shrink-0 place-items-center rounded-full transition-colors ${Comp_C} ${Comp_L.dot} ${Comp_O.dot}`}>{<Comp_W className={`h-[45%] w-[45%] transition-transform ${Comp_C} group-hover:-rotate-45`} />}</span>}</React.Fragment>,
    h = `group relative inline-flex items-center overflow-hidden rounded-full whitespace-nowrap transition-[transform,box-shadow] ${Comp_C} hover:-translate-y-[3px] hover:shadow-[0_16px_30px_-14px_rgba(17,17,17,0.55)] active:scale-[0.96] ${Comp_L.pad} ${Comp_O.base} ${a}`;
  return i ? <button type={i} className={h}>{Comp_D}</button> : <a href={s} className={h}>{Comp_D}</a>;
}
function Comp_V({
  children: e,
  className: s = ""
}) {
  return <span className={`block text-[14px] font-semibold uppercase tracking-[0.04em] ${s}`}>{e}</span>;
}
function Comp_W({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<path d="M4 12h15M13 5.5 19.5 12 13 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function F({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" className={e} aria-hidden={!0}>{<path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor" />}</svg>;
}
function Comp_Y({
  kind: e,
  accent: s = "#FF5400",
  className: r = ""
}) {
  let n = "#111111",
    a = "#FDF8F5",
    i = {
      stroke: n,
      strokeWidth: 4,
      strokeLinejoin: "round",
      strokeLinecap: "round"
    },
    Comp_O = {
      serum: <React.Fragment>{<rect x="70" y="40" width="60" height="44" rx="14" fill={n} {...i} />}{<rect x="88" y="84" width="24" height="20" fill={a} {...i} />}{<rect x="52" y="104" width="96" height="156" rx="26" fill={s} {...i} />}{<rect x="70" y="150" width="60" height="64" rx="8" fill={a} {...i} />}{<path d="M82 172h36M82 190h24" {...i} />}</React.Fragment>,
      jar: <React.Fragment>{<rect x="40" y="110" width="120" height="40" rx="12" fill={n} {...i} />}{<rect x="34" y="150" width="132" height="110" rx="30" fill={s} {...i} />}{<ellipse cx="100" cy="205" rx="34" ry="24" fill={a} {...i} />}{<path d="M86 205h28" {...i} />}</React.Fragment>,
      lipstick: <React.Fragment>{<path d="M78 70 122 52v70H78Z" fill={s} {...i} />}{<rect x="70" y="122" width="60" height="40" rx="6" fill={a} {...i} />}{<rect x="62" y="162" width="76" height="100" rx="14" fill={n} {...i} />}{<path d="M82 190v44" stroke={a} strokeWidth={4} strokeLinecap="round" />}</React.Fragment>,
      tube: <React.Fragment>{<path d="M60 40h80l-8 170H68Z" fill={s} {...i} />}{<path d="M60 40h80" {...i} />}{<rect x="74" y="210" width="52" height="50" rx="10" fill={n} {...i} />}{<path d="M84 90h32M88 112h24" stroke={a} strokeWidth={4} strokeLinecap="round" />}</React.Fragment>,
      mist: <React.Fragment>{<rect x="84" y="36" width="32" height="34" rx="6" fill={n} {...i} />}{<path d="M70 70h60v14H70Z" fill={a} {...i} />}{<rect x="56" y="84" width="88" height="176" rx="44" fill={s} {...i} />}{<circle cx="100" cy="170" r="22" fill={a} {...i} />}{<path d="M40 40c-10 6-12 16-4 22M28 30c-16 10-18 28-4 40" {...i} fill="none" />}</React.Fragment>,
      candle: <React.Fragment>{<path d="M100 40c16 18 14 34 0 40-14-6-16-22 0-40Z" fill={s} {...i} />}{<path d="M100 80v26" {...i} />}{<rect x="46" y="106" width="108" height="154" rx="18" fill={a} {...i} />}{<rect x="46" y="150" width="108" height="64" fill={s} {...i} />}</React.Fragment>,
      oil: <React.Fragment>{<circle cx="100" cy="56" r="20" fill={n} {...i} />}{<rect x="90" y="76" width="20" height="30" fill={n} {...i} />}{<path d="M84 106h32l26 44v96a14 14 0 0 1-14 14H72a14 14 0 0 1-14-14v-96Z" fill={s} {...i} />}{<path d="M78 190c14-14 30-14 44 0" stroke={a} strokeWidth={4} strokeLinecap="round" fill="none" />}</React.Fragment>,
      matcha: <React.Fragment>{<path d="M42 120h116l-14 120a20 20 0 0 1-20 18H76a20 20 0 0 1-20-18Z" fill={a} {...i} />}{<path d="M48 150h104l-6 50H54Z" fill={s} {...i} />}{<path d="M158 140c26 0 26 44 0 44" {...i} fill="none" />}{<path d="M80 70c0 14 12 14 12 28M108 60c0 14 12 14 12 28" {...i} fill="none" />}</React.Fragment>
    };
  return <svg viewBox="0 0 200 300" className={r} aria-hidden={!0}>{Comp_O[e]}</svg>;
}
function N({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" className={e} aria-hidden={!0}>{<path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 3.8 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.2 0 5.4 3.1 4.2 6.6-1.7 4.8-9.2 9.4-9.2 9.4Z" fill="currentColor" />}</svg>;
}
export default function Section03_Testimonials() {
  return <Comp_F id="portfolio" desktop={<Comp_C />} mobile={<Comp_D />} />;
}