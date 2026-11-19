// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap",
  n = "https://cdn.jiro.build/Arcfield/image/av2.png",
  a = "https://cdn.jiro.build/Arcfield/image/av3.png",
  i = "https://cdn.jiro.build/Arcfield/image/av4.png",
  l = [{
    before: "“Arcfield turned our finance function from a monthly fire drill into a ",
    highlight: "real advantage",
    after: ". We raised our Series B with numbers nobody questioned.”",
    name: "Lucía Ferreira",
    role: "CEO & Co-founder, Ordinal",
    avatar: "https://cdn.jiro.build/Arcfield/image/av1.png"
  }, {
    before: "“Within one quarter we went from guessing our runway to ",
    highlight: "planning every hire",
    after: " around it. Our board meetings finally feel calm and short.”",
    name: "Marcus Reid",
    role: "Founder & CEO, Fernlight",
    avatar: n
  }, {
    before: "“Nia’s team rebuilt our month-end close in just five weeks. Now our Mondays go to ",
    highlight: "making decisions",
    after: ", not reconciling spreadsheets.”",
    name: "Hana Kim",
    role: "COO, Quillio",
    avatar: a
  }, {
    before: "“The driver-based model they built is now the ",
    highlight: "template our lead investor",
    after: " asks every portfolio company to copy. That says it all.”",
    name: "Clara Jensen",
    role: "CFO, Tessera",
    avatar: i
  }],
  o = "border border-white shadow-[0_16px_36px_-4px_rgba(56,36,102,0.08)] backdrop-blur-[12px]";
function Comp_C() {
  let [e, t] = useState(0),
    [r, n] = useState(!1);
  return useEffect(() => {
    if (r) return;
    let e = window.setInterval(() => t(e => (e + 1) % l.length), 7e3);
    return () => window.clearInterval(e);
  }, [r, e]), {
    index: e,
    setIndex: t,
    next: () => t(e => (e + 1) % l.length),
    prev: () => t(e => (e - 1 + l.length) % l.length),
    hover: {
      onMouseEnter: () => n(!0),
      onMouseLeave: () => n(!1)
    }
  };
}
function Comp_D({
  Comp_K: e,
  children: r,
  className: n = ""
}) {
  let a = useRef(null),
    i = useRef(!0);
  return useEffect(() => {
    if (i.current) {
      i.current = !1;
      return;
    }
    a.current?.animate([{
      opacity: 0,
      transform: "translateY(14px)",
      filter: "blur(8px)"
    }, {
      opacity: 1,
      transform: "none",
      filter: "blur(0px)"
    }], {
      duration: 800,
      easing: "cubic-bezier(0.16,1,0.3,1)"
    });
  }, [e]), <div ref={a} className={n}>{r}</div>;
}
function Comp_X({
  children: e,
  style: r,
  distance: n = 8,
  duration: a = 5,
  delay: i = 0
}) {
  let l = useRef(null),
    o = Comp_Y();
  return useEffect(() => {
    if (o || !l.current) return;
    let e = l.current.animate([{
      transform: "translateY(0)"
    }, {
      transform: `translateY(${-n}px)`
    }, {
      transform: "translateY(0)"
    }], {
      duration: 1e3 * a,
      delay: 1e3 * i,
      iterations: 1 / 0,
      easing: "ease-in-out"
    });
    return () => e.cancel();
  }, [o, n, a, i]), <div ref={l} style={r}>{e}</div>;
}
function Comp_P({
  src: e,
  size: s
}) {
  return <Comp_ src={e} alt="Client" size={s} border={4} className="shadow-[0_12px_28px_rgba(56,36,102,0.14)]" />;
}
function Comp_U({
  text: e
}) {
  return <div className={`whitespace-nowrap rounded-full bg-white/75 px-[14px] py-2 text-[13px] font-medium leading-[1.4] tracking-[-0.039px] ${o}`}>{e}</div>;
}
function Comp_H() {
  return <div className={`flex flex-col gap-[6px] rounded-[20px] bg-white/[0.72] px-5 py-[18px] ${o}`}>{<div className="flex items-center gap-2 whitespace-nowrap">{<p className="text-[26px] font-medium leading-[1.2] tracking-[-0.26px]">4.9</p>}{<p className="text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">/ 5</p>}</div>}{<div className="flex gap-[6px]">{[0, 1, 2, 3, 4].map(e => <D className="w-[17px] h-[17px]" />)}</div>}{<p className="whitespace-nowrap text-[12px] leading-[1.4] text-[#4E4760]">from 120+ client reviews</p>}</div>;
}
function Comp_M({
  i: e,
  mobile: s = !1
}) {
  let r = l[e];
  return <Comp_D Comp_K={e} className="flex flex-col items-center gap-7">{<p className={`text-center ${s ? "text-[23px] leading-[1.4] tracking-[-0.3px]" : "flex min-h-[141px] w-[900px] items-start justify-center text-[34px] leading-[1.38] tracking-[-0.51px]"}`}>{<span>{r.before}{<span className="text-[#6C4DF5]">{r.highlight}</span>}{r.after}</span>}</p>}{<div className="flex items-center gap-[14px]">{<Comp_ src={r.avatar} alt={r.name} size={52} />}{<div className="flex flex-col gap-[2px] whitespace-nowrap">{<p className="text-[15px] font-medium leading-[1.4] tracking-[-0.075px]">{r.name}</p>}{<p className="text-[14px] leading-[1.8] tracking-[-0.042px] text-[#4E4760]">{r.role}</p>}</div>}</div>}</Comp_D>;
}
function Comp_F({
  index: e,
  setIndex: s,
  prev: r,
  next: n
}) {
  let a = "group flex w-11 h-11 items-center justify-center rounded-full border border-white bg-white/70 transition-[background-color,transform] duration-300 hover:bg-white active:scale-95";
  return <div className="flex items-center gap-5">{<button type="button" aria-label="Previous testimonial" onClick={r} className={a}>{<E className="w-[18px] h-[18px] transition-transform duration-300 group-hover:-translate-x-[2px]" />}</button>}{<div className="flex items-center gap-[6px]">{l.map((r, n) => <button type="button" aria-label={`Show testimonial ${n + 1}`} onClick={() => s(n)} className={`h-2 rounded-[4px] transition-all duration-500 ${n === e ? "w-6 bg-[#6C4DF5]" : "w-2 bg-[rgba(29,22,48,0.18)] hover:bg-[rgba(29,22,48,0.35)]"}`} />)}</div>}{<button type="button" aria-label="Next testimonial" onClick={n} className={a}>{<L className="w-[18px] h-[18px] transition-transform duration-300 group-hover:translate-x-[2px]" />}</button>}</div>;
}
function Comp_G() {
  let e = Comp_C();
  return <Comp_W height={740}>{<div className="overflow-hidden rounded-[28px]" style={{
      ...Comp_V(12, 120, 1416, 620),
      backgroundImage: "linear-gradient(90deg, rgba(245,242,250,0.94) 0%, rgba(244,239,248,0.72) 38%, rgba(244,239,248,0) 62%), linear-gradient(180deg, #B9B6C8 0%, #D9C2C8 42%, #F2CDB9 72%, #F7C3A4 100%)"
    }} {...e.hover}>{<div className="flex w-[900px] flex-col items-center gap-7" style={Comp_V(258, 99, 900)}>{<Comp_K>{<F label="Testimonials" />}</Comp_K>}{<Comp_K delay={150}>{<span className="flex w-14 h-14 items-center justify-center rounded-full bg-[#92F0CF] text-[#1D1630]">{<M className="w-[22px] h-[22px]" />}</span>}</Comp_K>}{<Comp_K delay={250}>{<Comp_M i={e.index} />}</Comp_K>}{<Comp_K delay={350}>{<Comp_F index={e.index} setIndex={e.setIndex} prev={e.prev} next={e.next} />}</Comp_K>}</div>}{<Comp_X style={Comp_V(120, 96)} duration={6}>{<Comp_K delay={200}>{<Comp_P src={n} size={76} />}</Comp_K>}</Comp_X>}{<Comp_K delay={350} style={Comp_V(176, 172)}>{<Comp_U text="“Calm, clear, fast.”" />}</Comp_K>}{<Comp_X style={Comp_V(1186, 80)} duration={7} delay={1}>{<Comp_K delay={250}>{<Comp_P src={a} size={92} />}</Comp_K>}</Comp_X>}{<Comp_K delay={400} style={Comp_V(1086, 184)}>{<Comp_U text="“Best hire we never made.”" />}</Comp_K>}{<Comp_X style={Comp_V(1246, 440)} duration={5} delay={.5}>{<Comp_K delay={300}>{<Comp_P src={i} size={60} />}</Comp_K>}</Comp_X>}{<Comp_K delay={450} style={Comp_V(96, 400)}>{<Comp_H />}</Comp_K>}</div>}</Comp_W>;
}
function Comp_J() {
  let e = Comp_C();
  return <div className="px-3 pt-16">{<div className="overflow-hidden rounded-[24px] px-5 pb-10 pt-12" style={{
      backgroundImage: "linear-gradient(180deg, rgba(245,242,250,0.94) 0%, rgba(244,239,248,0.6) 50%, rgba(244,239,248,0) 80%), linear-gradient(180deg, #B9B6C8 0%, #D9C2C8 42%, #F2CDB9 72%, #F7C3A4 100%)"
    }}>{<div className="flex flex-col items-center gap-6">{<Comp_K>{<F label="Testimonials" />}</Comp_K>}{<Comp_K className="flex items-center">{<Comp_P src={n} size={48} />}{<span className="-ml-2 flex w-14 h-14 items-center justify-center rounded-full border-4 border-white bg-[#92F0CF] text-[#1D1630]">{<M className="w-[22px] h-[22px]" />}</span>}{<span className="-ml-2">{<Comp_P src={a} size={48} />}</span>}</Comp_K>}{<Comp_K>{<Comp_M i={e.index} mobile={!0} />}</Comp_K>}{<Comp_K>{<Comp_F index={e.index} setIndex={e.setIndex} prev={e.prev} next={e.next} />}</Comp_K>}{<Comp_K className="mt-2 flex flex-wrap justify-center gap-2">{<Comp_U text="“Calm, clear, fast.”" />}{<Comp_U text="“Best hire we never made.”" />}</Comp_K>}{<Comp_K>{<Comp_H />}</Comp_K>}</div>}</div>}</div>;
}
function Comp_B() {
  let e = () => "u" < typeof document ? 1440 : document.documentElement.clientWidth,
    [t, r] = useState(e);
  return useEffect(() => {
    let t = () => r(e());
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, []), t;
}
function Comp_V(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
function Comp_W({
  height: e,
  children: s,
  className: r = ""
}) {
  let n = Comp_B() / 1440;
  return <div className={`relative w-full overflow-hidden ${r}`} style={{
    height: e * n
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1440,
      height: e,
      transform: `scale(${n})`,
      transformOrigin: "top left"
    }}>{s}</div>}</div>;
}
function N({
  desktop: e,
  mobile: n,
  id: a
}) {
  useEffect(() => {
    if (Array.from(document.head.querySelectorAll('link[rel="stylesheet"]')).some(e => e.href === r)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let i = Comp_B() >= 768;
  return <section id={a} className="font-['Onest',system-ui,sans-serif] text-[#1D1630] antialiased">{i ? e : n}</section>;
}
function Comp_Y() {
  let e = "(prefers-reduced-motion: reduce)",
    [t, r] = useState(() => window.matchMedia(e).matches);
  return useEffect(() => {
    let t = window.matchMedia(e),
      s = () => r(t.matches);
    return s(), t.addEventListener("change", s), () => t.removeEventListener("change", s);
  }, []), t;
}
function Comp_K({
  children: e,
  delay: r = 0,
  className: n = "",
  style: a
}) {
  let i = useRef(null),
    l = Comp_Y(),
    [o, Comp_C] = useState(!1);
  useEffect(() => {
    if (l) return;
    let e = i.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [l]);
  let Comp_D = l || o,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={i} className={n} style={{
    ...a,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: l ? "none" : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`
  }}>{e}</div>;
}
function F({
  label: e,
  dark: s = !1,
  className: r = ""
}) {
  return <div className={`flex items-center gap-[10px] ${r}`}>{<span className={`w-[5px] h-[5px] shrink-0 rounded-full ${s ? "bg-[#92F0CF]" : "bg-[#6C4DF5]"}`} />}{<span className={`whitespace-nowrap text-[12px] font-medium uppercase leading-[1.4] tracking-[2.16px] ${s ? "text-white/60" : "text-[#8E879C]"}`}>{e}</span>}</div>;
}
function C({
  src: e,
  alt: s = "",
  className: r = "",
  style: n
}) {
  return e ? <img src={e} alt={s} loading="lazy" draggable={!1} className={`max-w-none ${r}`} style={n} /> : <div role="img" aria-label={s} className={`bg-[linear-gradient(135deg,#E9E3F5_0%,#F3D9CF_100%)] ${r}`} style={n} />;
}
function Comp_({
  src: e,
  alt: s = "",
  size: r,
  border: n = 2,
  className: a = ""
}) {
  return <span className={`relative block shrink-0 overflow-hidden rounded-full border-white ${a}`} style={{
    width: r,
    height: r,
    borderWidth: n
  }}>{<C src={e} alt={s} className="absolute inset-0 w-full h-full rounded-full object-cover" />}</span>;
}
function E({
  className: e = ""
}) {
  return <svg viewBox="0 0 20 20" fill="none" className={e} aria-hidden={!0}>{<path d="M15.8333 10H4.16663M9.16663 15L4.16663 10L9.16663 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function L({
  className: e = ""
}) {
  return <svg viewBox="0 0 18 18" fill="none" className={e} aria-hidden={!0}>{<path d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />}</svg>;
}
function M({
  className: e = ""
}) {
  return <svg viewBox="0 0 22 22" fill="none" className={e} aria-hidden={!0}>{<path d="M3.66669 16.4998V11.4582C3.66669 7.69984 5.68335 5.49984 9.16669 5.0415V7.42484C7.33335 7.88317 6.41669 9.07484 6.41669 11.0915H9.16669V16.4998H3.66669ZM12.8334 16.4998V11.4582C12.8334 7.69984 14.85 5.49984 18.3334 5.0415V7.42484C16.5 7.88317 15.5834 9.07484 15.5834 11.0915H18.3334V16.4998H12.8334Z" fill="currentColor" />}</svg>;
}
function D({
  className: e = ""
}) {
  return <svg viewBox="0 0 17 17" fill="none" className={e} aria-hidden={!0}>{<path d="M8.50005 1.98333L10.448 6.13416L14.9813 6.68666L11.638 9.80333L12.5021 14.2871L8.50005 12.0629L4.49797 14.2871L5.36213 9.80333L2.0188 6.68666L6.55213 6.13416L8.50005 1.98333Z" fill="#1FB988" />}</svg>;
}
export default function Section07_Testimonials() {
  return <N id="testimonials" desktop={<Comp_G />} mobile={<Comp_J />} />;
}