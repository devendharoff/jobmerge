// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useId } from "react";
let r = "https://fonts.googleapis.com/css2?family=Inter:wght@500&family=Manrope:wght@500;600&family=Playfair+Display:ital,wght@1,400&display=swap",
  a = "https://cdn.jiro.build/Capture",
  n = "capture@gmail.com",
  l = "mailto:capture@gmail.com?subject=Booking%20request",
  i = [{
    name: "Facebook",
    href: "https://facebook.com",
    src: `${a}/All%20SVG/social-facebook.svg`,
    Comp_W: 28,
    Comp_H: 29
  }, {
    name: "Instagram",
    href: "https://instagram.com",
    src: `${a}/All%20SVG/social-instagram.svg`,
    Comp_W: 24,
    Comp_H: 25
  }, {
    name: "LinkedIn",
    href: "https://linkedin.com",
    src: `${a}/All%20SVG/social-linkedin.svg`,
    Comp_W: 24,
    Comp_H: 24
  }, {
    name: "X",
    href: "https://x.com",
    src: `${a}/All%20SVG/social-x.svg`,
    Comp_W: 24,
    Comp_H: 24
  }],
  o = [{
    label: "Home",
    href: "#home"
  }, {
    label: "About me",
    href: "#about"
  }, {
    label: "Portfolio",
    href: "#portfolio"
  }],
  c = "font-['Playfair_Display',serif] italic font-normal",
  d = "text-[16px] font-medium leading-[22px] tracking-[-0.16px] text-[#767676]",
  x = "text-[18px] font-semibold leading-[28px] tracking-[-0.18px] text-[#f2f2f2]";
function Comp_P() {
  return <div className="flex items-center gap-[16px]">{i.map(e => <a href={e.href} target="_blank" rel="noreferrer" aria-label={e.name} className="flex h-[48px] w-[48px] items-center justify-center rounded-[27px] bg-white transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[4px] hover:shadow-[0_10px_24px_-8px_rgba(255,255,255,0.45)] active:scale-95">{<img src={e.src} alt="" style={{
        width: e.Comp_W,
        height: e.Comp_H
      }} />}</a>)}</div>;
}
let m = ["c", "a", "p", "t", "u", "r", "e", "®"];
function Comp_U({
  shown: e,
  onLetter: s,
  style: r
}: any) {
  let a = N(),
    n = a || e;
  return <p aria-hidden={!0} className="absolute select-none text-white whitespace-nowrap font-['Inter',sans-serif] font-medium text-[354.711px] leading-[319.264px] tracking-[-24.8322px]" style={{
    left: 40,
    top: 0,
    ...r
  }}>{m.map((e, r) => <span key={r} data-letter={r} onMouseEnter={s ? () => s(r) : void 0} className="inline-block" style={{
      opacity: +!!n,
      transform: n ? "none" : "translateY(45%) rotate(6deg)",
      transition: a ? void 0 : `opacity 700ms cubic-bezier(0.16,1,0.3,1) ${90 * r}ms, transform 1100ms cubic-bezier(0.16,1,0.3,1) ${90 * r}ms`
    }}>{e}</span>)}</p>;
}
function Comp_F() {
  const e = useRef<any>(null);
  const r = N();
  const [a, setA] = useState("");
  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 4;
    canvas.height = 173;
    const s = canvas.getContext("2d");
    if (!s) return;
    const r = 33.92;
    for (let i = 0; i < 173; i++) {
      const t = i + 0.5;
      const dist = 173 - i - 0.5;
      let n = 0;
      if (t < 32) n += r * Math.pow(1 - t / 32, 4);
      if (dist < 32) n -= r * Math.pow(1 - dist / 32, 4);
      const l = Math.round(128 + (n / (2 * r)) * 255);
      s.fillStyle = `rgb(128,${Math.max(0, Math.min(255, l))},128)`;
      s.fillRect(0, i, 4, 1);
    }
    setA(canvas.toDataURL());
  }, []);

  const generatedId = useId();
  const n = `glass-${(generatedId || "filter").replace(/:/g, "")}`;
  const [l, i] = useState(false);
  useEffect(() => {
    let t = e.current;
    if (!t) return;
    let s = new IntersectionObserver(([e]) => i(e.isIntersecting), {
      threshold: .2
    });
    return s.observe(t), () => s.disconnect();
  }, []);
  let o = 67.84;
  return <div ref={e} className="relative overflow-hidden" style={{
    width: 1440,
    height: 313.6
  }}>{<svg width="0" height="0" className="absolute" aria-hidden={!0}>{<filter id={n} x="0" y="0" width="100%" height="100%" filterUnits="objectBoundingBox" primitiveUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">{a && <feImage href={a} x="0" y="0" width={1440} height={173} preserveAspectRatio="none" result="map" />}{[0, 1, 2].map(e => <feDisplacementMap in="SourceGraphic" in2="map" scale={o * (1 + (2 - e) * .15)} xChannelSelector="R" yChannelSelector="G" result={`d${e}`} />)}{<feColorMatrix in="d0" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />}{<feColorMatrix in="d1" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g" />}{<feColorMatrix in="d2" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b" />}{<feBlend in="r" in2="g" mode="screen" result="rg" />}{<feBlend in="rg" in2="b" mode="screen" />}</filter>}</svg>}{<Comp_U shown={l} onLetter={t => {
      !r && e.current && e.current.querySelectorAll(`[data-letter="${t}"]`).forEach(e => {
        e.getAnimations().some(e => "wave" === e.id) || (e.animate([{
          transform: "translateY(0) rotate(0deg)"
        }, {
          transform: "translateY(-16%) rotate(-4deg)",
          offset: .35
        }, {
          transform: "translateY(4%) rotate(2deg)",
          offset: .7
        }, {
          transform: "translateY(0) rotate(0deg)"
        }], {
          duration: 900,
          easing: "cubic-bezier(0.37,0,0.25,1)",
          composite: "add"
        }).id = "wave");
      });
    }} />}{<div className="pointer-events-none absolute overflow-hidden bg-[#080808]" style={{
      left: 10,
      top: 140.6,
      width: 1440,
      height: 173,
      filter: a ? `url(#${n})` : void 0
    }}>{<Comp_U shown={l} style={{
        left: 30,
        top: -140.6
      }} />}</div>}</div>;
}
function Comp_H() {
  let e = Comp_J() / 1320;
  return <div className="relative mx-[-16px] mt-[40px] overflow-hidden md:mx-[-40px]" style={{
    height: 313.6 * e
  }}>{<div className="absolute left-[-6px] top-0" style={{
      transform: `scale(${e})`,
      transformOrigin: "top left"
    }}>{<Comp_F />}</div>}</div>;
}
function Comp_G() {
  return <Comp_Y id="contact" height={988} className="bg-[#010101]">{<Comp_ style={E(135, 82, 465)}>{<p className="text-[54px] font-semibold leading-[68px] tracking-[-2.16px] text-[#f2f2f2]">Let’s capture your {<span className={`${c} text-[70px] leading-[80px] tracking-[-2.8px]`}>best moment</span>}</p>}</Comp_>}{<Comp_ delay={100} style={E(135, 317, 308)}>{<div className="flex flex-col gap-[14px]">{<p className={d}>Email</p>}{<a href={`mailto:${n}`} className={`${x} w-fit ${k}`}>{n}</a>}</div>}</Comp_>}{<Comp_ delay={200} style={E(556, 317, 308)}>{<div className="flex flex-col gap-[14px]">{<p className={d}>Call me</p>}{<a href={l} className={`${x} w-fit ${k}`}>Book Now</a>}</div>}</Comp_>}{<Comp_ delay={300} style={E(937, 317, 308)}>{<div className="flex flex-col gap-[14px]">{<p className={d}>Social</p>}{<Comp_P />}</div>}</Comp_>}{<div className="h-px bg-[#2c323b]" style={E(135, 458, 1170)} />}{<Comp_ delay={100} style={E(135, 533, 308)}>{<div className="flex flex-col gap-[14px]">{<p className={d}>Menu</p>}{o.map(e => <a href={e.href} className={`${x} w-fit ${k}`}>{e.label}</a>)}</div>}</Comp_>}{<Comp_ delay={200} style={E(937, 538)}>{<p className={`${x} whitespace-nowrap`}>© 2025 capture</p>}</Comp_>}{<div style={E(0, 674.4)}>{<Comp_F />}</div>}</Comp_Y>;
}
function Comp_B() {
  return <footer id="contact" className="relative overflow-hidden bg-[#010101] px-[16px] pt-[60px] md:px-[40px] md:pt-[80px]">{<Comp_>{<p className="max-w-[343px] text-[32px] font-semibold leading-[40px] tracking-[-1.28px] text-[#f2f2f2] md:max-w-[520px] md:text-[48px] md:leading-[58px]">Let’s capture your {<span className={`${c} text-[40px] leading-[40px] tracking-[-1.6px] md:text-[60px] md:leading-[68px]`}>best moment</span>}</p>}</Comp_>}{<div className="mt-[40px] grid grid-cols-1 gap-[30px] md:mt-[56px] md:grid-cols-3 md:gap-[24px]">{<Comp_>{<div className="flex flex-col gap-[10px]">{<p className={d}>Email</p>}{<a href={`mailto:${n}`} className={`${x} w-fit ${k}`}>{n}</a>}</div>}</Comp_>}{<Comp_ delay={100}>{<div className="flex flex-col gap-[10px]">{<p className={d}>Call me</p>}{<a href={l} className={`${x} w-fit ${k}`}>Book Now</a>}</div>}</Comp_>}{<Comp_ delay={200}>{<div className="flex flex-col gap-[14px]">{<p className={d}>Social</p>}{<Comp_P />}</div>}</Comp_>}</div>}{<div className="my-[40px] h-px bg-[#2c323b]" />}{<div className="grid grid-cols-1 gap-[40px] md:grid-cols-3 md:gap-[24px]">{<Comp_>{<div className="flex flex-col gap-[14px]">{<p className={d}>Menu</p>}{o.map(e => <a href={e.href} className={`${x} w-fit ${k}`}>{e.label}</a>)}</div>}</Comp_>}{<Comp_ delay={100} className="md:col-start-3">{<p className={x}>© 2025 capture</p>}</Comp_>}</div>}{<Comp_H />}</footer>;
}
function Comp_V() {
  return "u" < typeof document ? 1440 : document.documentElement.clientWidth;
}
function Comp_J() {
  let [e, t] = useState(Comp_V);
  return useEffect(() => {
    let e = () => t(Comp_V());
    e(), window.addEventListener("resize", e);
    let s = new ResizeObserver(e);
    return s.observe(document.documentElement), () => {
      window.removeEventListener("resize", e), s.disconnect();
    };
  }, []), e;
}
function Comp_W({
  desktop: e,
  mobile: a
}: any) {
  useEffect(() => {
    if (document.querySelector(`link[href="${r}"]`)) return;
    let e = document.createElement("link");
    e.rel = "stylesheet", e.href = r, document.head.appendChild(e);
  }, []);
  let n = Comp_J();
  return <div className="font-['Manrope',sans-serif] text-[#030303] antialiased">{n >= 1024 ? e : a}</div>;
}
function Comp_Y({
  id: e,
  height: r,
  className: a = "",
  children: n
}: any) {
  let l = Comp_J() / 1440,
    i = useRef(null),
    [o, c] = useState(r);
  return useEffect(() => {
    let e = i.current;
    if (!e) return;
    let t = new ResizeObserver(() => c(Math.max(r, e.offsetHeight)));
    return t.observe(e), () => t.disconnect();
  }, [r]), <section id={e} className={`relative w-full overflow-hidden ${a}`} style={{
    height: o * l
  }}>{<div ref={i} className="absolute left-0 top-0" style={{
      width: 1440,
      minHeight: r,
      transform: `scale(${l})`,
      transformOrigin: "top left"
    }}>{n}</div>}</section>;
}
function N() {
  let [e, t] = useState(() => typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false);
  return useEffect(() => {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
      s = () => t(e.matches);
    return e.addEventListener("change", s), () => e.removeEventListener("change", s);
  }, []), e;
}
function Comp_({
  children: e,
  delay: r = 0,
  className: a = "",
  style: n
}) {
  let l = useRef(null),
    i = N(),
    [o, c] = useState(!1);
  useEffect(() => {
    let e = l.current;
    if (!e || i) return;
    let t = new IntersectionObserver(([e]) => c(e.isIntersecting), {
      threshold: .15
    });
    return t.observe(e), () => t.disconnect();
  }, [i]);
  let d = i || o,
    x = "cubic-bezier(0.16,1,0.3,1)";
  return <div ref={l} className={a} style={{
    ...n,
    opacity: +!!d,
    transform: d ? "none" : "translateY(64px) scale(0.96)",
    filter: d ? "none" : "blur(12px)",
    transition: i ? void 0 : `opacity 1100ms ${x} ${r}ms, transform 1100ms ${x} ${r}ms, filter 1100ms ${x} ${r}ms`,
    willChange: "opacity, transform, filter"
  }}>{e}</div>;
}
let k = "bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[position:0_92%] bg-[length:0%_2px] hover:bg-[length:100%_2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";
function E(e, t, s, r) {
  return {
    position: "absolute",
    left: e,
    top: t,
    width: s,
    height: r
  };
}
export default function Footer() {
  return <Comp_W desktop={<Comp_G />} mobile={<Comp_B />} />;
}