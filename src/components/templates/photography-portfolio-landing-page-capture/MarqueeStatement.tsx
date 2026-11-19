// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let r = "https://fonts.googleapis.com/css2?family=Manrope:wght@600&family=Playfair+Display:ital,wght@1,400&display=swap";
function Comp_A({
  big: e
}: any) {
  return <p className={`shrink-0 whitespace-nowrap font-semibold text-[#030303] ${e ? "pr-[96px] text-[120px] leading-[150px] tracking-[-7.2px]" : "pr-[40px] text-[64px] leading-[80px] tracking-[-3.84px] md:text-[88px] md:leading-[110px] md:tracking-[-5.28px]"}`}>I don’t shoot {<span className="font-['Playfair_Display',serif] font-normal italic text-[#a8a8a8]">images</span>}—I shoot truth.</p>;
}
function Comp_N() {
  return <Comp_D height={246} className="bg-[#f1f1f1]">{<Comp_X copies={3} duration={32e3} className="absolute left-0 top-[48px] w-[1440px]">{<Comp_A big={!0} />}</Comp_X>}</Comp_D>;
}
function Comp_L() {
  return <section className="bg-[#f1f1f1] py-[12px] md:py-[32px]">{<Comp_X copies={3} duration={2e4}>{<Comp_A big={!1} />}</Comp_X>}</section>;
}
function Comp_I() {
  return "u" < typeof document ? 1440 : document.documentElement.clientWidth;
}
function Comp_O() {
  let [e, t] = useState(Comp_I);
  return useEffect(() => {
    let e = () => t(Comp_I());
    e(), window.addEventListener("resize", e);
    let s = new ResizeObserver(e);
    return s.observe(document.documentElement), () => {
      window.removeEventListener("resize", e), s.disconnect();
    };
  }, []), e;
}
function Comp_C({
  desktop: e,
  mobile: Comp_A
}: any) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let Comp_N = Comp_O();
  return <div className="font-['Manrope',sans-serif] text-[#030303] antialiased">{Comp_N >= 1024 ? e : Comp_A}</div>;
}
function Comp_D({
  id: e,
  height: r,
  className: Comp_A = "",
  children: Comp_N
}: any) {
  let Comp_L = Comp_O() / 1440,
    Comp_I = useRef(null),
    [Comp_C, Comp_X] = useState(r);
  return useEffect(() => {
    let e = Comp_I.current;
    if (!e) return;
    let t = new ResizeObserver(() => Comp_X(Math.max(r, e.offsetHeight)));
    return t.observe(e), () => t.disconnect();
  }, [r]), <section id={e} className={`relative w-full overflow-hidden ${Comp_A}`} style={{
    height: Comp_C * Comp_L
  }}>{<div ref={Comp_I} className="absolute left-0 top-0" style={{
      width: 1440,
      minHeight: r,
      transform: `scale(${Comp_L})`,
      transformOrigin: "top left"
    }}>{Comp_N}</div>}</section>;
}
function Comp_X({
  children: e,
  copies: r = 3,
  duration: Comp_A = 3e4,
  reverse: Comp_N = !1,
  className: Comp_L = "",
  style: Comp_I
}: any) {
  let Comp_O = useRef(null),
    Comp_C = function () {
      let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
      return useEffect(() => {
        let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
          s = () => t(e.matches);
        return e.addEventListener("change", s), () => e.removeEventListener("change", s);
      }, []), e;
    }();
  return useEffect(() => {
    let e = Comp_O.current;
    if (!e || Comp_C) return;
    let t = e.animate([{
        transform: "translateX(0)"
      }, {
        transform: `translateX(-${100 / r}%)`
      }], {
        duration: Comp_A,
        iterations: 1 / 0,
        direction: Comp_N ? "reverse" : "normal"
      }),
      s = () => t.pause(),
      Comp_L = () => t.play();
    return e.addEventListener("mouseenter", s), e.addEventListener("mouseleave", Comp_L), () => {
      e.removeEventListener("mouseenter", s), e.removeEventListener("mouseleave", Comp_L), t.cancel();
    };
  }, [r, Comp_A, Comp_N, Comp_C]), <div className={`overflow-hidden ${Comp_L}`} style={Comp_I}>{<div ref={Comp_O} className="flex w-max">{Array.from({
        length: r
      }, (s, r) => <div key={r} className="flex shrink-0" aria-hidden={r > 0 || void 0}>{e}</div>)}</div>}</div>;
}
export default function MarqueeStatement() {
  return <Comp_C desktop={<Comp_N />} mobile={<Comp_L />} />;
}