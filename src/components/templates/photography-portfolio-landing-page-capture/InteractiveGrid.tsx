// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Manrope:wght@500&display=swap",
  a = e => `https://cdn.jiro.build/Capture/All%20Images/${e}.webp`,
  n = [a("why-grid-12"), a("why-grid-02"), a("why-grid-04"), a("why-grid-09"), a("why-grid-08"), a("why-grid-03"), a("why-grid-06"), a("why-grid-13"), a("why-grid-01"), a("about-photo"), a("why-grid-07"), a("project-professional"), a("why-grid-11"), a("why-grid-05")],
  l = [90, 120, 150, 180, 0, 30, 60];
function Comp_I() {
  let e = useRef(null),
    r = useRef(null),
    a = useRef(null),
    Comp_I = useRef(0),
    [Comp_O, Comp_C] = useState(!1),
    [Comp_D, Comp_X] = useState(!1),
    Comp_P = Comp_U();
  return useEffect(() => {
    let t = r.current;
    if (!t) return;
    let s = 0,
      n = 0,
      l = 0,
      Comp_O = !1,
      Comp_C = 0,
      Comp_D = performance.now(),
      Comp_M = !0,
      Comp_U = () => {
        e.current && (e.current.style.transform = `rotateY(${Comp_I.current}deg)`);
      },
      Comp_F = e => {
        let t = Math.min(64, e - Comp_D) / 16.667;
        Comp_D = e, !Comp_O && Comp_M && (l *= Math.pow(.94, t), Comp_I.current += l * t + (Comp_P ? 0 : .035 * t), Comp_U()), Comp_C = requestAnimationFrame(Comp_F);
      };
    Comp_C = requestAnimationFrame(Comp_F);
    let h = new IntersectionObserver(([e]) => Comp_M = e.isIntersecting);
    h.observe(t);
    let g = e => {
        Comp_O = !0, Comp_X(!0), s = e.clientX, n = performance.now(), l = 0, t.setPointerCapture(e.pointerId);
      },
      b = e => {
        if (a.current) {
          let s = t.getBoundingClientRect(),
            r = s.width / 1670;
          a.current.style.transform = `translate(${(e.clientX - s.left) / r}px, ${(e.clientY - s.top) / r}px) translate(-50%, -50%)`;
        }
        if (!Comp_O) return;
        let r = performance.now(),
          Comp_C = t.getBoundingClientRect().width / 1670,
          Comp_D = (e.clientX - s) / Comp_C * .12;
        Comp_I.current += Comp_D, l = Comp_D / Math.max(1, (r - n) / 16), s = e.clientX, n = r, Comp_U();
      },
      v = () => {
        Comp_O && (Comp_O = !1, Comp_X(!1));
      };
    return t.addEventListener("pointerdown", g), t.addEventListener("pointermove", b), t.addEventListener("pointerup", v), t.addEventListener("pointercancel", v), () => {
      cancelAnimationFrame(Comp_C), h.disconnect(), t.removeEventListener("pointerdown", g), t.removeEventListener("pointermove", b), t.removeEventListener("pointerup", v), t.removeEventListener("pointercancel", v);
    };
  }, [Comp_P]), <div ref={r} onPointerEnter={() => Comp_C(!0)} onPointerLeave={() => Comp_C(!1)} className={`relative select-none touch-pan-y ${Comp_D ? "cursor-grabbing" : "cursor-grab"}`} style={{
    width: 1670,
    height: 640
  }}>{<div className="absolute" style={{
      left: 115,
      top: 200,
      width: 1440,
      height: 240,
      perspective: 500,
      perspectiveOrigin: "720px 120px"
    }}>{<div ref={e} className="absolute inset-0" style={{
        transformStyle: "preserve-3d",
        transformOrigin: "720px 120px"
      }}>{l.map((e, s) => <div key={s} className="absolute" style={{
          left: 20,
          top: 0,
          width: 1400,
          height: 240,
          transformStyle: "preserve-3d",
          transformOrigin: "700px 120px",
          transform: `rotateY(${e}deg)`
        }}>{[0, 1].map(e => <div className="absolute overflow-hidden rounded-[20px] bg-[#e4e4e4]" style={{
            left: 1140 * (0 !== e),
            top: -65,
            width: 260,
            height: 370,
            transform: `rotateY(${0 === e ? 90 : -90}deg)`,
            backfaceVisibility: "hidden"
          }}>{<img src={n[2 * s + e]} alt="" draggable={!1} className="pointer-events-none h-full w-full object-cover" />}</div>)}</div>)}</div>}</div>}{<div ref={a} className="pointer-events-none absolute left-0 top-0 z-10" style={{
      transform: `translate(${1085}px, ${320}px) translate(-50%, -50%)`
    }}>{<div className="whitespace-nowrap rounded-[999px] bg-[rgba(255,255,255,0.75)] px-[20px] py-[11px] text-[18px] font-medium leading-[24px] tracking-[-0.18px] text-[#030303] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.25)] backdrop-blur-[6px] transition-[opacity,transform] duration-300" style={{
        opacity: Comp_O && !Comp_D ? 1 : 0,
        transform: Comp_O && !Comp_D ? "scale(1)" : "scale(0.85)"
      }}>Drag to view</div>}</div>}</div>;
}
function Comp_O() {
  return <Comp_M id="gallery" height={585} className="bg-[#f1f1f1]">{<Comp_F style={{
      position: "absolute",
      left: 94,
      top: 52,
      width: 1252.5,
      height: 480
    }}>{<div style={{
        transform: "scale(0.75)",
        transformOrigin: "top left",
        width: 1670,
        height: 640
      }}>{<Comp_I />}</div>}</Comp_F>}</Comp_M>;
}
function Comp_C() {
  let e = Math.max(Comp_X() / 1670, .42);
  return <section id="gallery" className="relative overflow-hidden bg-[#f1f1f1] py-[24px] md:py-[48px]">{<Comp_F>{<div className="relative" style={{
        height: 440 * e
      }}>{<div className="absolute left-1/2 top-0" style={{
          width: 1670,
          height: 640,
          transform: `translate(-50%, ${-100 * e}px) scale(${e})`,
          transformOrigin: "top center"
        }}>{<Comp_I />}</div>}</div>}</Comp_F>}</section>;
}
function Comp_D() {
  return "u" < typeof document ? 1440 : document.documentElement.clientWidth;
}
function Comp_X() {
  let [e, t] = useState(Comp_D);
  return useEffect(() => {
    let e = () => t(Comp_D());
    e(), window.addEventListener("resize", e);
    let s = new ResizeObserver(e);
    return s.observe(document.documentElement), () => {
      window.removeEventListener("resize", e), s.disconnect();
    };
  }, []), e;
}
function Comp_P({
  desktop: e,
  mobile: a
}: any) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let n = Comp_X();
  return <div className="font-['Manrope',sans-serif] text-[#030303] antialiased">{n >= 1024 ? e : a}</div>;
}
function Comp_M({
  id: e,
  height: r,
  className: a = "",
  children: n
}: any) {
  let l = Comp_X() / 1440,
    Comp_I = useRef(null),
    [Comp_O, Comp_C] = useState(r);
  return useEffect(() => {
    let e = Comp_I.current;
    if (!e) return;
    let t = new ResizeObserver(() => Comp_C(Math.max(r, e.offsetHeight)));
    return t.observe(e), () => t.disconnect();
  }, [r]), <section id={e} className={`relative w-full overflow-hidden ${a}`} style={{
    height: Comp_O * l
  }}>{<div ref={Comp_I} className="absolute left-0 top-0" style={{
      width: 1440,
      minHeight: r,
      transform: `scale(${l})`,
      transformOrigin: "top left"
    }}>{n}</div>}</section>;
}
function Comp_U() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_F({
  children: e,
  delay: r = 0,
  className: a = "",
  style: n
}: any) {
  let l = useRef(null),
    Comp_I = Comp_U(),
    [Comp_O, Comp_C] = useState(!1);
  useEffect(() => {
    let e = l.current;
    if (!e || Comp_I) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [Comp_I]);
  let Comp_D = Comp_I || Comp_O,
    Comp_X = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={l} className={a} style={{
    ...n,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: Comp_I ? void 0 : `opacity 1100ms ${Comp_X} ${r}ms, transform 1100ms ${Comp_X} ${r}ms, filter 1100ms ${Comp_X} ${r}ms`,
    willChange: "opacity, transform, filter"
  }}>{e}</div>;
}
export default function InteractiveGrid() {
  return <Comp_P desktop={<Comp_O />} mobile={<Comp_C />} />;
}