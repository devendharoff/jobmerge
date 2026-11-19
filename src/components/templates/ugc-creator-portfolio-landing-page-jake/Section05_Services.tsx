// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = [{
    title: "UGC videos",
    text: "Native-feeling 15–60s videos for TikTok, Reels and Shorts — scripted, shot and edited by me.",
    image: "https://images.unsplash.com/photo-1545081576-5b7e640c083a?w=360&h=460&fit=crop&crop=entropy&q=60&fm=jpg"
  }, {
    title: "Photo content",
    text: "Lifestyle and in-hand product photos for ads, PDPs, emails and your feed.",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=360&h=460&fit=crop&crop=entropy&q=60&fm=jpg"
  }, {
    title: "Hook variations",
    text: "3–5 different openings per video so you can A/B test what stops the scroll.",
    image: "https://images.unsplash.com/photo-1615006801329-249dcef6aa0f?w=360&h=460&fit=crop&crop=entropy&q=60&fm=jpg"
  }, {
    title: "Voiceover",
    text: "Clear, warm English or Bangla voiceover for demos, explainers and faceless edits.",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=360&h=460&fit=crop&crop=entropy&q=60&fm=jpg"
  }, {
    title: "Raw footage",
    text: "All usable clips delivered unedited, so your team can cut new ads any time.",
    image: "https://images.unsplash.com/photo-1579109652910-99b9be06aaec?w=360&h=460&fit=crop&crop=entropy&q=60&fm=jpg"
  }, {
    title: "Usage rights",
    text: "Organic, paid and whitelisting licences for 30 days to 12 months, or in perpetuity.",
    image: "https://images.unsplash.com/photo-1726594701898-c420e01a3a62?w=360&h=460&fit=crop&crop=entropy&q=60&fm=jpg"
  }],
  a = [[1640, 330], [1160, 470], [420, 650], [1120, 830], [380, 1010], [1160, 1190], [560, 1370], [-40, 1480]],
  i = function (e) {
    let t = `M${e[0][0]} ${e[0][1]}`;
    for (let s = 0; s < e.length - 1; s++) {
      let r = e[s - 1] || e[s],
        n = e[s],
        a = e[s + 1],
        i = e[s + 2] || a,
        Comp_O = [n[0] + (a[0] - r[0]) / 3, n[1] + (a[1] - r[1]) / 3],
        Comp_L = [a[0] - (i[0] - n[0]) / 3, a[1] - (i[1] - n[1]) / 3];
      t += ` C${Comp_O[0]} ${Comp_O[1]} ${Comp_L[0]} ${Comp_L[1]} ${a[0]} ${a[1]}`;
    }
    return t;
  }(a);
function Comp_O({
  s: e,
  Comp_X: r,
  y: n,
  on: a
}) {
  let [i, Comp_L] = useState(!1),
    [Comp_C, Comp_H] = useState({
      Comp_X: 0,
      y: 0
    }),
    Comp_U = r > 800;
  return <div className="group absolute flex flex-col items-center rounded-[28px] bg-[#FDF8F5] px-6 pb-4 pt-1 text-center" onMouseEnter={() => Comp_L(!0)} onMouseLeave={() => Comp_L(!1)} onMouseMove={e => {
    let t = e.currentTarget.getBoundingClientRect(),
      s = t.width / 480;
    Comp_H({
      Comp_X: (e.clientX - t.left) / s,
      y: (e.clientY - t.top) / s
    });
  }} style={{
    left: r - 240,
    top: n - 44,
    width: 480,
    zIndex: i ? 20 : 1,
    opacity: a ? 1 : .15,
    transform: a ? "none" : "translateY(30px) scale(0.94)",
    transition: "opacity 600ms ease, transform 900ms cubic-bezier(0.16,1,0.3,1)"
  }}>{<span className={`${d} cursor-default text-[72px] font-[800] uppercase leading-[1.05] text-[#FF5400] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-2 group-hover:scale-105`}>{e.title}</span>}{<span className="mt-1 max-w-[380px] text-[16px] font-medium leading-[1.4] text-[#111111]">{e.text}</span>}{<div className="pointer-events-none absolute left-0 top-0 h-[330px] w-[260px] overflow-hidden rounded-[24px] border-[5px] border-[#111111] bg-[#FF5400] shadow-[10px_10px_0_#FF5400]" style={{
      transform: `translate(${Comp_C.Comp_X + (Comp_U ? -300 : 40)}px, ${Comp_C.y - 165}px) rotate(${i ? Comp_U ? -6 : 6 : 0}deg) scale(${i ? 1 : .4})`,
      opacity: +!!i,
      transition: "transform 600ms cubic-bezier(0.16,1,0.3,1), opacity 300ms ease"
    }}>{<img src={e.image} alt={e.title} className="h-full w-full object-cover" />}</div>}</div>;
}
function Comp_L() {
  let [e, r] = Comp_P(.75, .75),
    Comp_L = Comp_F() ? 1 : r,
    Comp_C = useRef(null),
    [Comp_H, Comp_M] = useState(a[0]),
    [b, v] = useState(n.map((e, t) => (t + 1) / (a.length - 1)));
  return useEffect(() => {
    let e = Comp_C.current;
    if (!e) return;
    let t = e.getTotalLength(),
      s = Array.from({
        length: 600
      }, (s, r) => {
        let n = e.getPointAtLength(r / 599 * t);
        return [n.Comp_X, n.y, r / 599];
      });
    v(a.slice(1, n.length + 1).map(([e, t]) => {
      let r = s[0],
        n = 1 / 0;
      for (let a of s) {
        let s = (a[0] - e) ** 2 + (a[1] - t) ** 2;
        s < n && (n = s, r = a);
      }
      return r[2];
    }));
  }, []), useEffect(() => {
    let e = Comp_C.current;
    if (!e) return;
    let t = e.getPointAtLength(Comp_L * e.getTotalLength());
    Comp_M([t.Comp_X, t.y]);
  }, [Comp_L]), <Comp_X height={1560} className="bg-[#FDF8F5]">{<Comp_G style={Comp_U(80, 150, 360)}>{<Comp_J>Services</Comp_J>}{<p className="mt-4 text-[17px] leading-[1.45] text-[#111111]/70">Mix and match — every package can be tailored to your launch.</p>}</Comp_G>}{<Comp_G delay={200} style={Comp_U(560, 120, 960)}>{<h2 className={`${d} text-[124px] font-[800] uppercase leading-[0.86]`}>This is my thing</h2>}</Comp_G>}{<div ref={e} style={Comp_U(0, 300, 1600, 1200)} />}{<svg className="pointer-events-none absolute left-0 top-0" width={1600} height={1560} viewBox="0 0 1600 1560" fill="none" aria-hidden={!0}>{<path d={i} stroke="#FF5400" strokeOpacity={.18} strokeWidth={10} strokeLinecap="round" />}{<path ref={Comp_C} d={i} pathLength={1} stroke="#FF5400" strokeWidth={10} strokeLinecap="round" style={{
        strokeDasharray: 1,
        strokeDashoffset: 1 - Comp_L
      }} />}</svg>}{n.map((e, s) => {
      let [r, n] = a[s + 1];
      return <Comp_O key={s} s={e} x={r} y={n} on={Comp_L >= b[s] - .02} />;
    })}{<span className="pointer-events-none absolute h-8 w-8 rounded-full border-4 border-[#111111] bg-[#FF5400] shadow-[0_0_0_6px_rgba(255,84,0,0.25)]" style={{
      left: Comp_H[0] - 16,
      top: Comp_H[1] - 16
    }} />}</Comp_X>;
}
function Comp_C() {
  let [e, s] = Comp_P(.8, .6),
    r = Comp_F() ? 1 : s;
  return <section className="isolate overflow-hidden relative bg-[#FDF8F5] px-5 py-20">{<Comp_G>{<Comp_J>Services</Comp_J>}{<h2 className={`${d} mt-3 text-[54px] font-[800] uppercase leading-[0.88]`}>This is my thing</h2>}</Comp_G>}{<ol ref={e} className="relative mt-10 pl-9">{<span className="absolute bottom-2 left-[9px] top-2 w-[4px] rounded-full bg-[#FF5400]/20" />}{<span className="absolute left-[9px] top-2 w-[4px] origin-top rounded-full bg-[#FF5400]" style={{
        bottom: 8,
        transform: `scaleY(${r})`
      }} />}{n.map((e, s) => {
        let a = r >= (s + .3) / n.length;
        return <li key={s} className="relative pb-9 last:pb-0">{<span className="absolute -left-9 top-2 h-[22px] w-[22px] rounded-full border-[3px] border-[#111111] transition-colors duration-300" style={{
            background: a ? "#FF5400" : "#FDF8F5"
          }} />}{<div className="flex items-center gap-3">{<h3 className={`${d} flex-1 text-[38px] font-[800] uppercase leading-none text-[#FF5400]`}>{e.title}</h3>}{<img src={e.image} alt="" className="h-[64px] w-[52px] shrink-0 rotate-3 rounded-[12px] border-[3px] border-[#111111] object-cover" />}</div>}{<p className="mt-2 text-[16px] leading-[1.45]">{e.text}</p>}</li>;
      })}</ol>}</section>;
}
let d = "font-['MD_Nichrome','Bricolage_Grotesque',sans-serif] [font-stretch:75%]";
function Comp_H() {
  let e = () => "u" < typeof document ? 1600 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_U(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_X({
  height: e,
  className: s = "",
  children: r
}) {
  let n = Comp_H() / 1600;
  return <section className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{r}</div>}</section>;
}
function Comp_M({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let i = Comp_H() >= 768;
  return <div id={a} className="font-['Neue_Montreal','Inter_Tight',sans-serif] text-[#111111] antialiased">{i ? e : n}</div>;
}
function Comp_F() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = useState(() => window.matchMedia(e).matches);
  return useEffect(() => {
    let t = window.matchMedia(e),
      s = () => r(t.matches);
    return t.addEventListener("change", s), () => t.removeEventListener("change", s);
  }, []), t;
}
function Comp_P(e = .85, t = .4) {
  let r = useRef(null),
    [n, a] = useState(0);
  return useEffect(() => {
    let s = 0,
      n = () => {
        cancelAnimationFrame(s), s = requestAnimationFrame(() => {
          let s = r.current;
          if (!s) return;
          let n = s.getBoundingClientRect(),
            i = window.innerHeight;
          a(Math.min(1, Math.max(0, (i * e - n.top) / (n.height + i * (e - t)))));
        });
      };
    return n(), window.addEventListener("scroll", n, {
      passive: !0
    }), window.addEventListener("resize", n), () => {
      cancelAnimationFrame(s), window.removeEventListener("scroll", n), window.removeEventListener("resize", n);
    };
  }, [e, t]), [r, n];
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
    Comp_L = Comp_F(),
    Comp_C = Comp_L || Comp_O,
    d = e => `${e} 1100ms cubic-bezier(0.16,1,0.3,1) ${r}ms`;
  return <div ref={i} className={n} style={{
    ...a,
    opacity: +!!Comp_C,
    transform: Comp_C ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_C ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : [d("opacity"), d("transform"), d("filter")].join(", ")
  }}>{e}</div>;
}
function Comp_J({
  children: e,
  className: s = ""
}) {
  return <span className={`block text-[14px] font-semibold uppercase tracking-[0.04em] ${s}`}>{e}</span>;
}
export default function Section05_Services() {
  return <Comp_M id="services" desktop={<Comp_L />} mobile={<Comp_C />} />;
}