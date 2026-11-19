// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = "https://fonts.googleapis.com/css2?family=Gilda+Display&family=Inter+Tight:wght@400;500;600&display=swap",
  i = ["Clarity", "Growth", "Transformation", "Purpose"],
  a = ["I help brands break through the noise, gain clarity,", "and create meaningful growth through thoughtful", "identity, packaging and campaign design."],
  r = [{
    label: "Home",
    href: "#home"
  }, {
    label: "About",
    href: "#about"
  }, {
    label: "Work",
    href: "#work"
  }, {
    label: "Contact",
    href: "#contact"
  }],
  l = [{
    label: "Instagram",
    href: "https://instagram.com/"
  }, {
    label: "Facebook",
    href: "https://facebook.com/"
  }, {
    label: "LinkedIn",
    href: "https://linkedin.com/"
  }],
  o = "mailto:hello@miles.design";
function Comp_C({
  links: e,
  small: n = !1
}) {
  return <ul className={`m-0 flex list-none flex-wrap items-center p-0 ${n ? "gap-x-[12px] gap-y-[4px]" : "gap-[16px]"}`}>{e.map((e, s) => <li className={`flex items-center ${n ? "gap-[12px]" : "gap-[16px]"}`}>{s > 0 && <span className="block size-[8px] rounded-full bg-white" />}{<a href={e.href} className={`bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat text-white no-underline transition-[background-size] duration-300 hover:bg-[length:100%_2px] font-medium tracking-[0.01em] ${n ? "text-[18px] leading-[1.5]" : "text-[24px] leading-[1.5]"}`}>{e.label}</a>}</li>)}</ul>;
}
function Comp_D({
  children: e,
  href: n
}) {
  return <a href={n} className="group relative inline-flex items-center overflow-hidden rounded-full bg-white px-[20px] py-[12px] text-[16px] leading-[26px] text-[#e83f20] no-underline transition-[transform,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:text-white hover:shadow-[0_14px_28px_-12px_rgba(15,2,0,0.55)] active:scale-[0.97]">{<span className="absolute inset-0 origin-left scale-x-0 bg-[#0f0200] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />}{<span className="relative block overflow-hidden whitespace-nowrap">{<span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{e}</span>}{<span aria-hidden={!0} className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">{e}</span>}</span>}</a>;
}
let x = {
  color: "rgba(246,240,213,0.3)",
  WebkitTextStroke: "6px rgba(246,240,213,0.3)",
  paintOrder: "stroke fill"
};
function Comp_P() {
  return <Comp_F id="footer" height={1021} className="bg-[#e83f20] text-white">{<Comp_V className="flex justify-between px-[64px] text-[22px] font-semibold leading-[27px]" style={Comp_M(0, 80, 1600)}>{i.map(e => <p className="m-0 whitespace-nowrap">{e}</p>)}</Comp_V>}{<div className="bg-[rgba(246,240,213,0.1)]" style={Comp_M(0, 131, 1600, 2)} />}{<Comp_V delay={150} style={Comp_M(483, 221, 634)}>{<p className="m-0 text-center text-[24px] font-medium leading-[1.5] text-[#f6f0d5]">{a.map(e => <span className="block">{e}</span>)}</p>}</Comp_V>}{<Comp_V delay={250} className="flex justify-center" style={Comp_M(0, 361, 1600)}>{<Comp_D href={o}>Book Free Consultation</Comp_D>}</Comp_V>}{<div className="bg-[rgba(246,240,213,0.1)]" style={Comp_M(0, 466, 1600, 2)} />}{<div className="flex items-start justify-between px-[64px]" style={Comp_M(0, 500, 1600)}>{<Comp_V>{<p className="m-0 font-['Gilda_Display',serif] text-[30px] uppercase leading-[28px]">Quick Links</p>}{<div className="mt-[10px]">{<Comp_C links={r} />}</div>}</Comp_V>}{<Comp_V delay={120} className="flex flex-col items-end">{<p className="m-0 font-['Gilda_Display',serif] text-[30px] uppercase leading-[28px]">Social Media</p>}{<div className="mt-[10px]">{<Comp_C links={l} />}</div>}</Comp_V>}</div>}{<Comp_V delay={200} style={Comp_M(9, 574, 1590, 430)}>{<p aria-hidden={!0} className="m-0 select-none whitespace-nowrap text-center font-['Gilda_Display',serif] text-[523px] uppercase leading-[523px]" style={x}>Miles</p>}</Comp_V>}</Comp_F>;
}
function Comp_U() {
  return <footer id="footer" className="overflow-hidden bg-[#e83f20] pt-[48px] text-white">{<div className="grid grid-cols-2 gap-y-[10px] px-[20px] text-[18px] font-semibold">{i.map(e => <p className="m-0">{e}</p>)}</div>}{<div className="mt-[24px] h-[2px] bg-[rgba(246,240,213,0.1)]" />}{<div className="px-[20px] py-[40px] text-center">{<Comp_V>{<p className="m-0 text-[19px] font-medium leading-[1.5] text-[#f6f0d5]">{a.join(" ")}</p>}</Comp_V>}{<Comp_V delay={150} className="mt-[24px] flex justify-center">{<Comp_D href={o}>Book Free Consultation</Comp_D>}</Comp_V>}</div>}{<div className="h-[2px] bg-[rgba(246,240,213,0.1)]" />}{<div className="flex flex-col gap-[28px] px-[20px] pt-[32px]">{<div>{<p className="m-0 font-['Gilda_Display',serif] text-[24px] uppercase leading-[28px]">Quick Links</p>}{<div className="mt-[8px]">{<Comp_C links={r} small={!0} />}</div>}</div>}{<div>{<p className="m-0 font-['Gilda_Display',serif] text-[24px] uppercase leading-[28px]">Social Media</p>}{<div className="mt-[8px]">{<Comp_C links={l} small={!0} />}</div>}</div>}</div>}{<p aria-hidden={!0} className="m-0 mt-[16px] select-none whitespace-nowrap text-center font-['Gilda_Display',serif] text-[30vw] uppercase leading-[1]" style={{
      ...x,
      WebkitTextStroke: "2px rgba(246,240,213,0.3)"
    }}>Miles</p>}</footer>;
}
function Comp_H() {
  let [e, t] = React.useState(() => "u" < typeof document ? 1600 : document.documentElement.clientWidth);
  return React.useEffect(() => {
    let e = () => t(document.documentElement.clientWidth);
    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []), e;
}
function Comp_M(e, t, n, s) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: n,
    height: s
  };
}
function Comp_F({
  height: e,
  id: n,
  className: s = "",
  children: i
}) {
  let a = Comp_H() / 1600;
  return <section id={n} className={`relative w-full overflow-hidden ${s}`} style={{
    height: e * a
  }}>{<div className="absolute left-0 top-0" style={{
      width: 1600,
      height: e,
      transform: `scale(${a})`,
      transformOrigin: "top left"
    }}>{i}</div>}</section>;
}
function Comp_G({
  desktop: e,
  mobile: i
}) {
  React.useEffect(() => {
    if (document.querySelector(`link[href="${s}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = s, document.head.appendChild(e);
  }, []);
  let a = Comp_H() >= 768;
  return <div className="font-['Inter_Tight',sans-serif] text-[#312c2c] antialiased">{a ? e : i}</div>;
}
function Comp_J() {
  return typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
}
function Comp_V({
  children: e,
  delay: s = 0,
  className: i = "",
  style: a
}) {
  let r = React.useRef(null),
    [l] = React.useState(Comp_J),
    [o, Comp_C] = React.useState(!1);
  React.useEffect(() => {
    if (l) return;
    let e = r.current;
    if (!e) return;
    let t = new IntersectionObserver(([e]) => Comp_C(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [l]);
  let Comp_D = l || o,
    x = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={r} className={i} style={{
    ...a,
    opacity: +!!Comp_D,
    transform: Comp_D ? "none" : "translateY(64px) scale(0.96)",
    filter: Comp_D ? "none" : "blur(12px)",
    transition: l ? void 0 : `opacity 1100ms ${x} ${s}ms, transform 1100ms ${x} ${s}ms, filter 1100ms ${x} ${s}ms`
  }}>{e}</div>;
}
export default function Section09_Footer() {
  return <Comp_G desktop={<Comp_P />} mobile={<Comp_U />} />;
}