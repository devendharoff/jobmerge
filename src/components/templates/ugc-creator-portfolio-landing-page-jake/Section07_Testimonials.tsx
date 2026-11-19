// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo } from "react";
let r = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Inter+Tight:wght@400;500;600&display=swap",
  n = [{
    quote: "Jake’s first video beat every ad we’d run that quarter. He just gets how our customers talk.",
    name: "Sarah Ahmed",
    role: "Growth Lead",
    brand: "GlowLab",
    photo: "https://images.unsplash.com/photo-1758600587839-56ba05596c69?w=160&h=160&fit=facearea&facepad=2.6&q=70&fm=jpg"
  }, {
    quote: "Brief on Monday, five hooks on Friday. The easiest creator collaboration we’ve ever had.",
    name: "Imran Hossain",
    role: "Founder",
    brand: "Petal Pop",
    photo: "https://images.unsplash.com/photo-1653055645127-54ec96add7b5?w=160&h=160&fit=crop&crop=faces&q=70&fm=jpg"
  }, {
    quote: "His hook variations gave our paid team weeks of testing material from a single shoot.",
    name: "Maya Chen",
    role: "Performance Marketer",
    brand: "Kōra Skin",
    photo: "https://images.unsplash.com/photo-1589525231707-f2de2428f59c?w=160&h=160&fit=crop&crop=faces&q=70&fm=jpg"
  }, {
    quote: "Warm, honest and on-brand every single time. We’ve booked him for four launches now.",
    name: "Tanvir Karim",
    role: "Brand Manager",
    brand: "Mellow",
    photo: "https://images.unsplash.com/photo-1757744705465-ea08b0ddc38a?w=160&h=160&fit=crop&crop=faces&q=70&fm=jpg"
  }, {
    quote: "Our TikTok finally feels like real people, not a catalogue. Comments went through the roof.",
    name: "Lena Fischer",
    role: "Social Media Lead",
    brand: "Fern Home",
    photo: "https://images.unsplash.com/photo-1553514029-1318c9127859?w=160&h=160&fit=crop&crop=faces&q=70&fm=jpg"
  }];
function Comp_A({
  t: e,
  size: s
}) {
  let r = e.name.split(" ").map(e => e[0]).join("");
  return e.photo ? <img src={e.photo} alt={e.name} className="shrink-0 rounded-full object-cover object-[50%_25%]" style={{
    width: s,
    height: s
  }} /> : <span className={`${d} grid shrink-0 place-items-center rounded-full bg-[#FF5400] font-[800] text-[#FDF8F5]`} style={{
    width: s,
    height: s,
    fontSize: .4 * s
  }}>{r}</span>;
}
function Comp_I({
  mobile: e = !1
}) {
  let [r, Comp_L] = useState(0),
    [Comp_C, Comp_H] = useState(!1),
    Comp_U = n.length,
    Comp_X = e => Comp_L(t => (t + e + Comp_U) % Comp_U);
  return useEffect(() => {
    if (Comp_C) return;
    let e = window.setInterval(() => Comp_L(e => (e + 1) % Comp_U), 6e3);
    return () => window.clearInterval(e);
  }, [Comp_C, Comp_U]), <div onMouseEnter={() => Comp_H(!0)} onMouseLeave={() => Comp_H(!1)}>{<div className={`relative mx-auto ${e ? "h-[380px] w-full" : "h-[400px] w-[760px]"}`}>{n.map((s, n) => {
        let Comp_I = (n - r + Comp_U) % Comp_U,
          Comp_O = Comp_I === Comp_U - 1;
        return <figure key={n} aria-hidden={0 !== Comp_I} className={`absolute inset-0 flex flex-col justify-between rounded-[28px] border-[1.5px] border-[#111111] bg-[#FDF8F5] shadow-[0_8px_0_#111111] ${e ? "p-6" : "p-10"}`} style={{
          ...(Comp_O ? {
            transform: "translateX(-70%) translateY(40px) rotate(-16deg)",
            opacity: 0,
            zIndex: 5
          } : 0 === Comp_I ? {
            transform: "none",
            opacity: 1,
            zIndex: 4
          } : 1 === Comp_I ? {
            transform: "translateY(-22px) rotate(4deg) scale(0.96)",
            opacity: 1,
            zIndex: 3
          } : 2 === Comp_I ? {
            transform: "translateY(-40px) rotate(-5deg) scale(0.92)",
            opacity: 1,
            zIndex: 2
          } : {
            transform: "translateY(-40px) scale(0.9)",
            opacity: 0,
            zIndex: 1
          }),
          transition: "transform 900ms cubic-bezier(0.16,1,0.3,1), opacity 600ms ease"
        }}>{<blockquote className={`${d} font-[700] leading-[1.02] text-[#FF5400] ${e ? "text-[32px]" : "text-[52px]"}`}>“{s.quote}”</blockquote>}{<figcaption className="flex items-center gap-4">{<Comp_A t={s} size={e ? 48 : 60} />}{<span>{<span className="block text-[18px] font-semibold text-[#111111]">{s.name}</span>}{<span className="block text-[15px] text-[#111111]/60">{s.role}, {s.brand}</span>}</span>}</figcaption>}</figure>;
      })}</div>}{<div className={`flex items-center justify-center gap-5 ${e ? "mt-8" : "mt-12"}`}>{<Comp_O label="Previous" onClick={() => Comp_X(-1)} flip={!0} />}{<div className="flex gap-2">{n.map((e, s) => <button key={s} type="button" aria-label={`Show testimonial ${s + 1}`} onClick={() => Comp_L(s)} className="h-[22px] rounded-full bg-[#FDF8F5] transition-[width,opacity] duration-500" style={{
          width: s === r ? 40 : 6,
          opacity: s === r ? 1 : .5
        }} />)}</div>}{<Comp_O label="Next" onClick={() => Comp_X(1)} />}</div>}</div>;
}
function Comp_O({
  label: e,
  onClick: s,
  flip: r = !1
}) {
  return <button type="button" aria-label={e} onClick={s} className="group grid h-14 w-14 place-items-center rounded-full bg-[#111111] text-[#FDF8F5] transition-[transform,background-color] duration-300 hover:-translate-y-[3px] hover:bg-[#FDF8F5] hover:text-[#111111] active:scale-95">{<Comp_B className={`h-5 w-5 transition-transform duration-300 ${r ? "rotate-180 group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"}`} />}</button>;
}
function Comp_L() {
  return <Comp_X height={1180} className="bg-[#F8EEE8]">{<Comp_G side="left" className="-z-10" />}{<Comp_G side="right" className="-z-10" />}{<Comp_P style={Comp_U(80, 150, 360)}>{<Comp_J>Testimonials</Comp_J>}</Comp_P>}{<Comp_P delay={200} style={Comp_U(560, 120, 960)}>{<h2 className={`${d} text-[124px] font-[800] uppercase leading-[0.86]`}>Apparently,{<br />}{<span className="text-[#FF5400]">they like me</span>}</h2>}</Comp_P>}{<Comp_P delay={300} style={Comp_U(80, 400, 1440, 700)}>{<div className="relative h-full overflow-hidden rounded-[44px] bg-[#FF5400] pt-[120px]">{<Comp_I />}</div>}</Comp_P>}</Comp_X>;
}
function Comp_C() {
  return <section className="isolate overflow-hidden relative bg-[#F8EEE8] px-3 py-20">{<Comp_G side="left" k={.42} className="-z-10" />}{<Comp_G side="right" k={.42} className="-z-10" />}{<Comp_P className="px-2">{<Comp_J>Testimonials</Comp_J>}{<h2 className={`${d} mt-3 text-[54px] font-[800] uppercase leading-[0.88]`}>Apparently, {<span className="text-[#FF5400]">they like me</span>}</h2>}</Comp_P>}{<Comp_P delay={150} className="mt-8">{<div className="overflow-hidden rounded-[32px] bg-[#FF5400] px-4 pb-10 pt-14">{<Comp_I mobile={!0} />}</div>}</Comp_P>}</section>;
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
  id: Comp_A
}) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_I = Comp_H() >= 768;
  return <div id={Comp_A} className="font-['Neue_Montreal','Inter_Tight',sans-serif] text-[#111111] antialiased">{Comp_I ? e : n}</div>;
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
function Comp_P({
  children: e,
  delay: r = 0,
  className: n = "",
  style: Comp_A
}) {
  let [Comp_I, Comp_O] = function (e = .15) {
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
  return <div ref={Comp_I} className={n} style={{
    ...Comp_A,
    opacity: +!!Comp_C,
    transform: Comp_C ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_C ? "none" : "blur(12px)",
    transition: Comp_L ? "none" : [d("opacity"), d("transform"), d("filter")].join(", ")
  }}>{e}</div>;
}
function Comp_G({
  side: e,
  k: r = 1,
  stroke: n = "#FF5400",
  className: Comp_A = ""
}) {
  let Comp_I = 640 / (2 * Math.PI),
    Comp_O = 1.7 * Comp_I,
    Comp_L = useRef(null),
    Comp_C = Comp_F(),
    [d, Comp_H] = useState({
      top: 0,
      Comp_H: 0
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
            Comp_A = (s.top + window.scrollY) / n;
          Comp_H(e => Math.abs(e.top - Comp_A) > .5 || Math.abs(e.Comp_H - t) > .5 ? {
            top: Comp_A,
            Comp_H: t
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
      if (!d.Comp_H) return null;
      let t = "left" === e ? 0 : Math.PI,
        s = "left" === e ? 1 : -1,
        r = (d.top - 2 * Comp_O) / Comp_I,
        n = (d.top + d.Comp_H + 2 * Comp_O) / Comp_I,
        Comp_A = Math.ceil((n - r) * 24),
        Comp_L = "",
        Comp_C = [],
        Comp_H = [],
        Comp_U = 0,
        Comp_X = 0,
        Comp_M = 0;
      for (let e = 0; e <= Comp_A; e++) {
        let Comp_F = r + (n - r) * e / Comp_A,
          Comp_P = 162 + 140 * s * Math.sin(Comp_F + t),
          Comp_G = Comp_I * Comp_F - Comp_O * Math.sin(Comp_F) - d.top;
        e && (Comp_U += Math.hypot(Comp_P - Comp_X, Comp_G - Comp_M)), Comp_X = Comp_P, Comp_M = Comp_G, Comp_H.push(Comp_U), Comp_C.push(Comp_I * Comp_F), Comp_L += `${e ? "L" : "M"}${Comp_P.toFixed(1)} ${Comp_G.toFixed(1)}`;
      }
      return {
        d: Comp_L,
        base: Comp_C,
        cum: Comp_H,
        len: Comp_U
      };
    }, [d, e, 324, Comp_I, Comp_O]),
    Comp_P = 1;
  if (Comp_M && !Comp_C) {
    let e = Comp_M.base.findIndex(e => e >= Comp_U);
    Comp_P = e < 0 ? 1 : Comp_M.cum[e] / Comp_M.len;
  }
  return <svg ref={Comp_L} aria-hidden={!0} className={`pointer-events-none absolute top-0 ${Comp_A}`} style={{
    width: 324 * r,
    height: "100%",
    [e]: -324 * r / 2
  }} viewBox={`0 0 324 ${d.Comp_H || 1}`} preserveAspectRatio="none" fill="none">{Comp_M && <path d={Comp_M.d} pathLength={1} stroke={n} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" style={{
      strokeDasharray: 1,
      strokeDashoffset: 1 - Comp_P
    }} />}</svg>;
}
function Comp_J({
  children: e,
  className: s = ""
}) {
  return <span className={`block text-[14px] font-semibold uppercase tracking-[0.04em] ${s}`}>{e}</span>;
}
function Comp_B({
  className: e = ""
}) {
  return <svg viewBox="0 0 24 24" fill="none" className={e} aria-hidden={!0}>{<path d="M4 12h15M13 5.5 19.5 12 13 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
export default function Section07_Testimonials() {
  return <Comp_M id="testimonials" desktop={<Comp_L />} mobile={<Comp_C />} />;
}